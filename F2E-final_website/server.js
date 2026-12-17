require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { createClient } = require('@supabase/supabase-js');

const app = express();
app.use(cors());
app.use(express.json());

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

const VALID_COUPONS = {
  'WANDER1000': { type: 'fixed', value: 1000, minSpend: 10000, label: '新戶見面禮折 $1,000' },
  'JOURNAL88':  { type: 'percent', value: 0.88, minSpend: 0, label: '旅人手札回饋 88 折' },
  'SUMMER500':  { type: 'fixed', value: 500, minSpend: 5000, label: '仲夏出走折 $500' }
};

async function authenticateUser(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: '未登入或缺少驗證憑證' });
  }
  const token = authHeader.split(' ')[1];
  const { data: { user }, error } = await supabase.auth.getUser(token);
  if (error || !user) {
    return res.status(401).json({ error: '登入憑證無效或已過期' });
  }
  req.user = user;
  next();
}

// 【API 1】從 profiles.cart_items 取得購物車
app.get('/api/cart', authenticateUser, async (req, res) => {
  const { data, error } = await supabase
    .from('profiles')
    .select('cart_items')
    .eq('id', req.user.id)
    .single();

  if (error) return res.status(500).json({ error: error.message });
  res.json({ items: data?.cart_items || [] });
});

// 【API 2】刪除 profiles.cart_items 中的單筆項目
app.delete('/api/cart/:id', authenticateUser, async (req, res) => {
  const { data: profile, error: fetchErr } = await supabase
    .from('profiles')
    .select('cart_items')
    .eq('id', req.user.id)
    .single();

  if (fetchErr) return res.status(500).json({ error: fetchErr.message });

  const updatedCart = (profile.cart_items || []).filter(
    item => String(item.id) !== String(req.params.id)
  );

  const { error: updateErr } = await supabase
    .from('profiles')
    .update({ cart_items: updatedCart })
    .eq('id', req.user.id);

  if (updateErr) return res.status(500).json({ error: updateErr.message });
  res.json({ success: true, items: updatedCart });
});

// 【API 3】執行付款結帳：從 profiles.cart_items 結算並轉入 profiles.completed_activities
app.post('/api/pay/checkout', authenticateUser, async (req, res) => {
  try {
    const { itemIds, couponCode, cardNumber, cardHolder, cardExpiry, cardCvc } = req.body;

    const cleanCard = (cardNumber || '').replace(/\s+/g, '');
    if (cleanCard.length < 13 || !cardHolder || !cardExpiry || !cardCvc) {
      return res.status(400).json({ error: '信用卡資訊填寫不完整' });
    }

    // 1. 讀取該會員目前的 profiles 資料
    const { data: profile, error: fetchErr } = await supabase
      .from('profiles')
      .select('cart_items, completed_activities')
      .eq('id', req.user.id)
      .single();

    if (fetchErr) throw fetchErr;

    const allCart = profile.cart_items || [];
    const payableItems = allCart.filter(item => {
      const type = item.item_type || item.type;
      const isPayable = type !== 'custom';
      const isSelected = !Array.isArray(itemIds) || itemIds.length === 0 || itemIds.map(String).includes(String(item.id));
      return isPayable && isSelected;
    });

    if (payableItems.length === 0) {
      return res.status(400).json({ error: '購物車內沒有可結帳的行程' });
    }

    // 2. 後端重新核算金額與優惠券
    const subtotal = payableItems.reduce((sum, item) => sum + Number(item.total_price ?? item.price ?? 0), 0);
    let discountAmount = 0;
    let appliedCoupon = null;

    if (couponCode) {
      const code = couponCode.trim().toUpperCase();
      const coupon = VALID_COUPONS[code];
      if (!coupon) return res.status(400).json({ error: '無效的優惠券代碼' });
      if (subtotal < coupon.minSpend) {
        return res.status(400).json({ error: `此優惠券需消費滿 NT$ ${coupon.minSpend.toLocaleString()} 才能使用` });
      }
      appliedCoupon = code;
      discountAmount = coupon.type === 'fixed'
        ? Math.min(subtotal, coupon.value)
        : Math.round(subtotal * (1 - coupon.value));
    }

    const finalAmount = Math.max(0, subtotal - discountAmount);
    const orderNo = 'WL' + Date.now().toString().slice(-8) + Math.floor(10 + Math.random() * 90);

    // 3. 寫入交易收據紀錄表
    const { data: receipt, error: receiptErr } = await supabase
      .from('payment_receipts')
      .insert([{
        order_no: orderNo,
        user_id: req.user.id,
        items: payableItems,
        subtotal,
        discount_amount: discountAmount,
        coupon_code: appliedCoupon,
        final_amount: finalAmount,
        card_last4: cleanCard.slice(-4)
      }])
      .select()
      .single();

    if (receiptErr) throw receiptErr;

    // 4. 將已結帳項目加入 profiles.completed_activities，並從 profiles.cart_items 移除
    const paidIds = new Set(payableItems.map(i => String(i.id)));
    const remainingCart = allCart.filter(i => !paidIds.has(String(i.id)));

    const newlyCompleted = payableItems.map(item => ({
      ...item,
      order_no: orderNo,
      paid_at: new Date().toISOString(),
      status: 'completed'
    }));

    const updatedCompleted = [
      ...newlyCompleted,
      ...(profile.completed_activities || [])
    ];

    const { error: updateErr } = await supabase
      .from('profiles')
      .update({
        cart_items: remainingCart,
        completed_activities: updatedCompleted
      })
      .eq('id', req.user.id);

    if (updateErr) throw updateErr;

    res.json({
      success: true,
      message: '付款成功！登機證已開立',
      order: receipt
    });

  } catch (err) {
    console.error('Checkout error:', err);
    res.status(500).json({ error: '結帳處理發生錯誤，請稍後再試' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Wanderlust Cart & Pay Backend running on http://localhost:${PORT}`);
});