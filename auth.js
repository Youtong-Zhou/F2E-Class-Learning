// ==========================================
// 全域模組: 中英雙語系統 (i18n) + RWD Header (手機漢堡選單 & 頭像) + 跨頁登入狀態 + 購物車、優惠券、行程評價與旅人手札連動 + 全域搜尋 + AI 旅遊小管家
// ==========================================

(function injectJournalFonts() {
  if (!document.getElementById('journal-font-styles')) {
    const fontLink = document.createElement('link');
    fontLink.id = 'journal-font-styles';
    fontLink.rel = 'stylesheet';
    fontLink.href = 'https://fonts.googleapis.com/css2?family=Caveat:wght@600&family=Noto+Serif+TC:wght@500;700&display=swap';
    document.head.appendChild(fontLink);
  }

  // 手機版 (<768px) Header 改為單排 h-16 (64px)，自動調整 body 上方留白避免出現過大空隙
  if (!document.getElementById('wl-rwd-header-style')) {
    const rwdStyle = document.createElement('style');
    rwdStyle.id = 'wl-rwd-header-style';
    rwdStyle.textContent = `
      @media (max-width: 767px) {
        body {
          padding-top: 64px !important;
        }
      }
    `;
    document.head.appendChild(rwdStyle);
  }
})();

// ==========================================
// 1. 全站中英雙語字典與核心切換器 (zh / en)
// ==========================================
(function initI18nSystem() {
  const LANG_STORAGE_KEY = 'wanderlust_lang';

  window.I18N_DICTIONARY = {
    zh: {
      // 導覽列與共用 Header
      nav_home: '首頁',
      nav_theme: '主題團旅',
      nav_theme_flower: '賞花 (flower)',
      nav_theme_snow: '雪景 (snow)',
      nav_theme_food: '美食 (food)',
      nav_theme_culture: '文化 (culture)',
      nav_theme_others: '其他 (others)',
      nav_free: '自由行',
      nav_custom: '客製團旅',
      nav_notes: '旅人手札',
      nav_lang_label: '網站語言',
      search_placeholder: '搜尋國家、行程...',
      search_title: '全站搜尋',
      lang_switch_title: 'Switch to English',

      // 會員下拉選單與彈窗
      menu_login_register: '會員登入 / 註冊',
      menu_cart: '我的購物車',
      menu_journal: '行程足跡與評價',
      menu_my_journal: '我的旅行日誌',
      menu_coupons: '我的優惠券',
      menu_logout: '登出帳號',
      modal_login_title: '會員登入',
      modal_login_sub: '🔒 預訂主題團旅與自由行前請先登入會員帳號',
      modal_email_label: '電子信箱',
      modal_email_ph: '請輸入 Email',
      modal_pwd_label: '密碼',
      modal_pwd_ph: '請輸入密碼',
      modal_login_btn: '登入帳號',
      modal_no_account: '還沒有會員帳號？',
      modal_go_register: '立即免費註冊',
      modal_reg_title: '註冊新會員',
      modal_reg_sub: '✨ 免費加入會員即可解鎖預訂主題團旅與自由行權限',
      modal_name_label: '姓名',
      modal_name_ph: '請輸入姓名',
      modal_reg_pwd_label: '設定密碼',
      modal_reg_pwd_ph: '請設定密碼',
      modal_reg_btn: '完成註冊並登入',
      modal_has_account: '已有會員帳號？',
      modal_go_login: '點此直接登入',
      modal_coupons_title: '我的優惠券清單',
      modal_review_title: '行程心得與評價',

      // 各頁面常用字典
      notes_badge: 'WANDERLUST LIBRARY ARCHIVE',
      notes_title: '旅人手札書櫃｜世界漫遊典藏館',
      notes_subtitle: '切換「依國家」或「依主題」重新整理書櫃陳列，點選書架上的手札翻閱旅人的私房照片與手帳故事。',
      notes_count_label: '館藏公開手札',
      notes_write_btn: '撰寫我的旅行日誌',
      shelf_group_label: '書櫃分層方式：',
      shelf_mode_country: '依國家陳列',
      shelf_mode_theme: '依主題陳列',
      notes_search_placeholder: '搜尋書名、景點、標籤或作者...',
      sort_newest: '最新上架',
      sort_popular: '最多人喜歡',
      quick_jump_label: '快捷跳轉書層：',
      quick_all_shelves: '全部書層',
      notes_empty_title: '書櫃中找不到符合條件的手札',
      notes_empty_desc: '試試其他國家、主題標籤或關鍵字，或點選下方按鈕顯示完整書櫃',
      notes_reset_btn: '顯示完整書櫃'
    },
    en: {
      // 導覽列與共用 Header
      nav_home: 'Home',
      nav_theme: 'Themed Tours',
      nav_theme_flower: 'Blossoms',
      nav_theme_snow: 'Snowscapes',
      nav_theme_food: 'Culinary',
      nav_theme_culture: 'Culture',
      nav_theme_others: 'Others',
      nav_free: 'Self-Guided',
      nav_custom: 'Custom Tours',
      nav_notes: 'Travel Notes',
      nav_lang_label: 'Language',
      search_placeholder: 'Search destination, tour...',
      search_title: 'Global Search',
      lang_switch_title: '切換為繁體中文',

      // 會員下拉選單與彈窗
      menu_login_register: 'Sign In / Register',
      menu_cart: 'My Cart',
      menu_journal: 'Footprints & Reviews',
      menu_my_journal: 'My Travel Journal',
      menu_coupons: 'My Coupons',
      menu_logout: 'Sign Out',
      modal_login_title: 'Member Sign In',
      modal_login_sub: '🔒 Please sign in before booking themed or self-guided tours',
      modal_email_label: 'Email Address',
      modal_email_ph: 'Enter your email',
      modal_pwd_label: 'Password',
      modal_pwd_ph: 'Enter your password',
      modal_login_btn: 'Sign In',
      modal_no_account: 'Don’t have an account?',
      modal_go_register: 'Join for Free',
      modal_reg_title: 'Create Account',
      modal_reg_sub: '✨ Join free to unlock booking access for themed & self-guided tours',
      modal_name_label: 'Full Name',
      modal_name_ph: 'Enter your name',
      modal_reg_pwd_label: 'Password',
      modal_reg_pwd_ph: 'Set a password',
      modal_reg_btn: 'Register & Sign In',
      modal_has_account: 'Already have an account?',
      modal_go_login: 'Sign In Here',
      modal_coupons_title: 'My Coupons',
      modal_review_title: 'Tour Review & Feedback',

      // 各頁面常用字典
      notes_badge: 'WANDERLUST LIBRARY ARCHIVE',
      notes_title: 'Traveler’s Bookshelf | World Archive',
      notes_subtitle: 'Switch between Country or Theme shelves, and pull any journal to explore photos and travel stories.',
      notes_count_label: 'Public Journals',
      notes_write_btn: 'Write My Journal',
      shelf_group_label: 'Shelf Layout:',
      shelf_mode_country: 'By Country',
      shelf_mode_theme: 'By Theme',
      notes_search_placeholder: 'Search title, place, tag or author...',
      sort_newest: 'Newest First',
      sort_popular: 'Most Liked',
      quick_jump_label: 'Quick Jump:',
      quick_all_shelves: 'All Shelves',
      notes_empty_title: 'No matching journals found',
      notes_empty_desc: 'Try another country, theme tag, or keyword, or reset filters below.',
      notes_reset_btn: 'Show Full Bookshelf'
    }
  };

  window.getSiteLang = function () {
    return localStorage.getItem(LANG_STORAGE_KEY) || 'zh';
  };

  window.t = function (key, fallback = '') {
    const lang = window.getSiteLang();
    return (window.I18N_DICTIONARY[lang] && window.I18N_DICTIONARY[lang][key]) || fallback || key;
  };

  window.applySiteLanguage = function () {
    const lang = window.getSiteLang();
    const dict = window.I18N_DICTIONARY[lang] || window.I18N_DICTIONARY.zh;
    document.documentElement.lang = lang === 'en' ? 'en' : 'zh-TW';

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key]) el.setAttribute('placeholder', dict[key]);
    });

    document.querySelectorAll('[data-i18n-title]').forEach(el => {
      const key = el.getAttribute('data-i18n-title');
      if (dict[key]) el.setAttribute('title', dict[key]);
    });

    document.querySelectorAll('[data-lang-toggle-btn]').forEach(btn => {
      btn.textContent = lang === 'zh' ? 'EN' : '繁中';
    });
  };

  window.toggleSiteLanguage = function () {
    const next = window.getSiteLang() === 'zh' ? 'en' : 'zh';
    localStorage.setItem(LANG_STORAGE_KEY, next);
    window.applySiteLanguage();
    window.dispatchEvent(new CustomEvent('wanderlust:langchange', { detail: { lang: next } }));
  };
})();

// 若尚未載入 search.js，提供基礎單向同義詞備援
if (!window.SEARCH_SYNONYMS) {
  window.SEARCH_SYNONYMS = {
    '日本': ['日本', '東京', '大阪', '京都', '奈良', '北海道', '札幌', '小樽', '沖繩', '關西', '東北', '飛驒', '高山', '白川鄉'],
    '韓國': ['韓國', '首爾', '釜山', '濟州島', '明洞', '弘大', '韓風'],
    '泰國': ['泰國', '曼谷', '清邁', '芭達雅', '普吉島', '洽圖洽'],
    '印尼': ['印尼', '峇里島', '巴里島', '巴厘島', '八里島', '烏布', '水明漾'],
    '峇里島': ['峇里島', '巴里島', '巴厘島', '八里島', '印尼', '烏布', '水明漾'],
    '巴里島': ['峇里島', '巴里島', '巴厘島', '八里島', '印尼', '烏布', '水明漾'],
    '八里島': ['峇里島', '巴里島', '巴厘島', '八里島', '印尼', '烏布', '水明漾'],
    '新加坡': ['新加坡', '濱海灣', '聖淘沙'],
    '澳洲': ['澳洲', '雪梨', '藍山'],
    '歐洲': ['歐洲', '法國', '巴黎', '普羅旺斯', '荷蘭', '庫肯霍夫', '芬蘭', '羅瓦涅米', '西班牙', '巴塞隆納', '瑞士', '蘇黎世', '少女峰', '冰島', '英國', '倫敦', '北歐', '地中海'],
    '瑞士': ['瑞士', '蘇黎世', '少女峰', '冰河列車'],
    '加拿大': ['加拿大', '溫哥華', '班夫'],
    '美國': ['美國', '夏威夷', '紐約'],
    '中東': ['中東', '杜拜', '迪拜', '埃及', '開羅'],
    '杜拜': ['杜拜', '迪拜'],
    '迪拜': ['杜拜', '迪拜']
  };
}

if (typeof window.expandSearchTerms !== 'function') {
  window.expandSearchTerms = function(searchTerms) {
    let expanded = [];
    searchTerms.forEach(term => {
      const cleanTerm = term.trim();
      if (!cleanTerm) return;
      expanded.push(cleanTerm);
      Object.keys(window.SEARCH_SYNONYMS).forEach(key => {
        if (cleanTerm.toLowerCase() === key.toLowerCase() || (key.length >= 2 && cleanTerm.toLowerCase().includes(key.toLowerCase()))) {
          expanded = expanded.concat(window.SEARCH_SYNONYMS[key]);
        }
      });
    });
    return [...new Set(expanded)];
  };
}

document.addEventListener('DOMContentLoaded', () => {
  loadHeader();
  initClaimedCoupons();
  initMockCompletedActivities();
  initSearchEventListener();
  window.applySiteLanguage();
});

// 切換語言時同步更新已領取的優惠券按鈕與開啟中的優惠券彈窗
window.addEventListener('wanderlust:langchange', () => {
  initClaimedCoupons();
  const couponsModal = document.getElementById('coupons-modal');
  if (couponsModal && couponsModal.style.display === 'flex') {
    window.openCouponsModal();
  }
});

// 手機版漢堡選單與子選單控制
window.toggleMobileNav = function(forceState) {
  const drawer = document.getElementById('mobile-nav-drawer');
  const icon = document.getElementById('mobile-hamburger-icon');
  const userMenu = document.getElementById('mobile-user-dropdown');
  if (!drawer) return;

  // 若會員下拉選單正開啟則先關閉
  if (userMenu && !userMenu.classList.contains('hidden')) {
    userMenu.classList.add('hidden');
  }

  const willOpen = typeof forceState === 'boolean' ? forceState : drawer.classList.contains('hidden');
  if (willOpen) {
    drawer.classList.remove('hidden');
    if (icon) icon.className = 'fa-solid fa-xmark text-xl';
  } else {
    drawer.classList.add('hidden');
    if (icon) icon.className = 'fa-solid fa-bars text-xl';
  }
};

window.toggleMobileThemeSub = function() {
  const sub = document.getElementById('mobile-theme-submenu');
  const arrow = document.getElementById('mobile-theme-arrow');
  if (!sub) return;
  const isHidden = sub.classList.toggle('hidden');
  if (arrow) {
    arrow.classList.toggle('rotate-180', !isHidden);
  }
};

window.toggleMobileUserMenu = function() {
  const userMenu = document.getElementById('mobile-user-dropdown');
  const drawer = document.getElementById('mobile-nav-drawer');
  const icon = document.getElementById('mobile-hamburger-icon');
  if (!userMenu) return;

  if (drawer && !drawer.classList.contains('hidden')) {
    drawer.classList.add('hidden');
    if (icon) icon.className = 'fa-solid fa-bars text-xl';
  }
  userMenu.classList.toggle('hidden');
};

function loadHeader() {
  const container = document.getElementById('header-container');
  if (!container) return;

  const headerHTML = `
  <header class="bg-[#FAF6EE]/95 backdrop-blur-md fixed top-0 left-0 right-0 z-40 border-b border-stone-300">
    
    <!-- ================= 手機版頂部列 (< 768px)：Logo + 會員頭像 + 漢堡按鈕 ================= -->
    <div class="md:hidden px-4 h-16 flex items-center justify-between relative">
      <!-- 左側 Logo -->
      <a href="index.html" class="flex items-center gap-2 group">
        <i class="fa-solid fa-compass text-[#2B2B2B] text-lg transition-transform group-hover:rotate-45"></i>
        <span class="text-xl font-bold tracking-widest text-[#2B2B2B] uppercase" style="font-family: 'Noto Serif TC', serif;">
          WANDERLUST<span class="text-[#9A4141]">.</span>
        </span>
      </a>

      <!-- 右側：會員頭像 + 漢堡選單鈕 -->
      <div class="flex items-center gap-2">
        <!-- 手機版會員頭像區（未登入點擊開啟登入/註冊彈窗；已登入展開會員選單） -->
        <div id="mobile-user-auth-area" class="relative">
          <button type="button" onclick="openAuthModal('login')" data-i18n-title="menu_login_register" title="會員登入 / 註冊"
            class="w-9 h-9 rounded-full bg-stone-200/80 hover:bg-[#9A4141] text-[#2B2B2B] hover:text-white border border-stone-300 flex items-center justify-center transition cursor-pointer">
            <i class="fa-solid fa-user text-sm"></i>
          </button>
        </div>

        <!-- 漢堡按鈕 -->
        <button type="button" id="mobile-menu-toggle" onclick="toggleMobileNav()" aria-label="開啟選單"
          class="w-9 h-9 flex items-center justify-center text-[#2B2B2B] hover:text-[#9A4141] transition cursor-pointer">
          <i id="mobile-hamburger-icon" class="fa-solid fa-bars text-xl"></i>
        </button>
      </div>
    </div>

    <!-- ================= 手機版漢堡展開抽屜 (< 768px) ================= -->
    <div id="mobile-nav-drawer" class="hidden md:hidden bg-[#FAF6EE] border-t border-dashed border-stone-300 px-4 pt-3 pb-5 space-y-3 shadow-xl max-h-[calc(100vh-4rem)] overflow-y-auto">
      <!-- 手機版全站搜尋框 -->
      <div class="relative flex items-center bg-white border border-stone-300 focus-within:border-[#9A4141] px-3 py-2">
        <input type="text" id="mobileSearchInput" data-i18n-placeholder="search_placeholder" placeholder="搜尋國家、行程..." class="w-full pr-8 text-sm bg-transparent outline-none text-[#2B2B2B] placeholder-stone-400">
        <button type="button" id="mobileSearchBtn" data-i18n-title="search_title" class="absolute right-3 text-stone-700 hover:text-[#9A4141] transition cursor-pointer" title="全站搜尋">
          <i class="fa-solid fa-magnifying-glass text-sm"></i>
        </button>
      </div>

      <!-- 原網站導覽列連結 -->
      <nav class="flex flex-col divide-y divide-dashed divide-stone-300">
        <a href="index.html" data-page="index" data-i18n="nav_home" onclick="toggleMobileNav(false)"
          class="mobile-nav-btn py-2.5 text-base font-medium text-stone-700 hover:text-[#9A4141] transition">首頁</a>

        <!-- 主題團旅（可展開子選單） -->
        <div class="py-2.5">
          <div class="flex items-center justify-between">
            <a href="theme.html" data-page="theme" data-i18n="nav_theme" onclick="toggleMobileNav(false)"
              class="mobile-nav-btn text-base font-medium text-stone-700 hover:text-[#9A4141] transition">主題團旅</a>
            <button type="button" onclick="toggleMobileThemeSub()" aria-label="展開主題團旅子選單"
              class="w-8 h-8 flex items-center justify-center text-stone-500 hover:text-[#9A4141] cursor-pointer">
              <i id="mobile-theme-arrow" class="fa-solid fa-chevron-down text-xs transition-transform duration-200"></i>
            </button>
          </div>
          <div id="mobile-theme-submenu" class="hidden mt-2 pl-3 border-l-2 border-[#9A4141]/40 space-y-1.5">
            <a href="theme.html#flower" onclick="toggleMobileNav(false)" class="flex items-center py-1 text-sm text-stone-600 hover:text-[#9A4141]"><i class="fa-solid fa-fan text-[#9A4141] w-5"></i> <span data-i18n="nav_theme_flower">賞花 (flower)</span></a>
            <a href="theme.html#snow" onclick="toggleMobileNav(false)" class="flex items-center py-1 text-sm text-stone-600 hover:text-[#9A4141]"><i class="fa-regular fa-snowflake text-[#9A4141] w-5"></i> <span data-i18n="nav_theme_snow">雪景 (snow)</span></a>
            <a href="theme.html#food" onclick="toggleMobileNav(false)" class="flex items-center py-1 text-sm text-stone-600 hover:text-[#9A4141]"><i class="fa-solid fa-utensils text-[#9A4141] w-5"></i> <span data-i18n="nav_theme_food">美食 (food)</span></a>
            <a href="theme.html#culture" onclick="toggleMobileNav(false)" class="flex items-center py-1 text-sm text-stone-600 hover:text-[#9A4141]"><i class="fa-solid fa-torii-gate text-[#9A4141] w-5"></i> <span data-i18n="nav_theme_culture">文化 (culture)</span></a>
            <a href="theme.html#others" onclick="toggleMobileNav(false)" class="flex items-center py-1 text-sm text-stone-600 hover:text-[#9A4141]"><i class="fa-solid fa-compass text-[#9A4141] w-5"></i> <span data-i18n="nav_theme_others">其他 (others)</span></a>
          </div>
        </div>

        <a href="free.html" data-page="free" data-i18n="nav_free" onclick="toggleMobileNav(false)"
          class="mobile-nav-btn py-2.5 text-base font-medium text-stone-700 hover:text-[#9A4141] transition">自由行</a>
        <a href="custom.html" data-page="custom" data-i18n="nav_custom" onclick="toggleMobileNav(false)"
          class="mobile-nav-btn py-2.5 text-base font-medium text-stone-700 hover:text-[#9A4141] transition">客製團旅</a>
        <a href="notes.html" data-page="notes" data-i18n="nav_notes" onclick="toggleMobileNav(false)"
          class="mobile-nav-btn py-2.5 text-base font-medium text-stone-700 hover:text-[#9A4141] transition">旅人手札</a>
      </nav>

      <!-- 漢堡選單底部：中英雙語切換鍵 -->
      <div class="pt-3 border-t border-stone-300 flex items-center justify-between">
        <span class="text-sm font-medium text-stone-600 flex items-center gap-2">
          <i class="fa-solid fa-globe text-[#9A4141]"></i>
          <span data-i18n="nav_lang_label">網站語言</span>
        </span>
        <button type="button" onclick="window.toggleSiteLanguage()" data-i18n-title="lang_switch_title"
          class="px-3.5 py-1.5 bg-white hover:bg-[#9A4141] text-[#2B2B2B] hover:text-white border border-stone-300 hover:border-[#9A4141] rounded text-xs font-mono font-bold transition cursor-pointer flex items-center gap-1.5 shadow-2xs">
          <i class="fa-solid fa-language text-sm"></i>
          <span data-lang-toggle-btn>EN</span>
        </button>
      </div>
    </div>

    <!-- ================= 平板與桌機版頂部列 (≥ 768px) ================= -->
    <div class="hidden md:block w-full max-w-[95%] xl:max-w-[1600px] 2xl:max-w-[1800px] mx-auto px-6 lg:px-10">
      <div class="flex items-center justify-between h-20 border-b border-dashed border-stone-300">
        <!-- 手帳風 Logo -->
        <a href="index.html" class="flex-shrink-0 flex items-center gap-3 group">
          <i class="fa-solid fa-compass text-[#2B2B2B] text-xl transition-transform group-hover:rotate-45"></i>
          <span class="text-2xl font-bold tracking-widest text-[#2B2B2B] uppercase" style="font-family: 'Noto Serif TC', serif;">
            WANDERLUST<span class="text-[#9A4141]">.</span>
          </span>
        </a>

        <!-- 右側工具區 -->
        <div class="flex items-center space-x-4 lg:space-x-5">
          <div id="user-auth-area" class="relative">
            <div class="flex items-center space-x-3 lg:space-x-4">
              <button type="button" onclick="openAuthModal('register')" class="text-sm font-medium text-[#2B2B2B] hover:text-[#9A4141] transition cursor-pointer">
                JOIN
              </button>
              <span class="text-stone-300">|</span>
              <button type="button" onclick="openAuthModal('login')" class="px-4 py-2 bg-[#9A4141] hover:bg-[#7D3333] text-white text-sm font-medium transition cursor-pointer shadow-sm">
                LOGIN
              </button>
            </div>
          </div>

          <!-- 中英雙語切換鈕 -->
          <button type="button" onclick="window.toggleSiteLanguage()" data-i18n-title="lang_switch_title"
            class="px-2.5 py-1.5 bg-white hover:bg-[#9A4141] text-[#2B2B2B] hover:text-white border border-stone-300 hover:border-[#9A4141] rounded text-xs font-mono font-bold transition cursor-pointer flex items-center gap-1.5 flex-shrink-0"
            title="Switch to English">
            <i class="fa-solid fa-globe text-[11px]"></i>
            <span data-lang-toggle-btn>EN</span>
          </button>

          <!-- 鋼筆線風格全站搜尋框 -->
          <div class="relative flex items-center border-b border-[#2B2B2B]/40 focus-within:border-[#9A4141] transition py-1">
            <input type="text" id="searchInput" data-i18n-placeholder="search_placeholder" placeholder="搜尋國家、行程..." class="w-36 lg:w-44 pr-7 text-sm bg-transparent outline-none text-[#2B2B2B] placeholder-stone-400">
            <button type="button" id="searchBtn" data-i18n-title="search_title" class="absolute right-0 text-stone-700 hover:text-[#9A4141] transition cursor-pointer" title="全站搜尋">
              <i class="fa-solid fa-magnifying-glass text-sm"></i>
            </button>
          </div>
        </div>
      </div>

      <!-- 下排導覽選單 -->
      <nav class="flex items-center justify-start space-x-6 py-3 overflow-visible">
        <a href="index.html" data-page="index" data-i18n="nav_home" class="nav-btn text-base font-medium transition text-stone-700 hover:text-[#9A4141] inline-flex items-center whitespace-nowrap">首頁</a>
        
        <div class="relative group inline-block">
          <a href="theme.html" data-page="theme" class="nav-btn text-base font-medium transition text-stone-700 hover:text-[#9A4141] inline-flex items-center gap-1 whitespace-nowrap">
            <span data-i18n="nav_theme">主題團旅</span> <i class="fa-solid fa-chevron-down text-sm transition-transform group-hover:rotate-180"></i>
          </a>
          <div class="dropdown-menu absolute left-0 top-full pt-1 w-48 opacity-0 invisible group-hover:opacity-100 group-hover:visible z-50 transition-all duration-200">
            <div class="bg-[#FAF6EE] border border-stone-300 py-2 space-y-0.5 shadow-md">
              <a href="theme.html#flower" class="flex items-center px-4 py-2 text-sm text-stone-700 hover:bg-stone-200/60 hover:text-[#9A4141] transition"><i class="fa-solid fa-fan text-[#9A4141] w-6"></i> <span data-i18n="nav_theme_flower">賞花 (flower)</span></a>
              <a href="theme.html#snow" class="flex items-center px-4 py-2 text-sm text-stone-700 hover:bg-stone-200/60 hover:text-[#9A4141] transition"><i class="fa-regular fa-snowflake text-[#9A4141] w-6"></i> <span data-i18n="nav_theme_snow">雪景 (snow)</span></a>
              <a href="theme.html#food" class="flex items-center px-4 py-2 text-sm text-stone-700 hover:bg-stone-200/60 hover:text-[#9A4141] transition"><i class="fa-solid fa-utensils text-[#9A4141] w-6"></i> <span data-i18n="nav_theme_food">美食 (food)</span></a>
              <a href="theme.html#culture" class="flex items-center px-4 py-2 text-sm text-stone-700 hover:bg-stone-200/60 hover:text-[#9A4141] transition"><i class="fa-solid fa-torii-gate text-[#9A4141] w-6"></i> <span data-i18n="nav_theme_culture">文化 (culture)</span></a>
              <a href="theme.html#others" class="flex items-center px-4 py-2 text-sm text-stone-700 hover:bg-stone-200/60 hover:text-[#9A4141] transition"><i class="fa-solid fa-compass text-[#9A4141] w-6"></i> <span data-i18n="nav_theme_others">其他 (others)</span></a>
            </div>
          </div>
        </div>

        <a href="free.html" data-page="free" data-i18n="nav_free" class="nav-btn text-base font-medium transition text-stone-700 hover:text-[#9A4141] whitespace-nowrap">自由行</a>
        <a href="custom.html" data-page="custom" data-i18n="nav_custom" class="nav-btn text-base font-medium transition text-stone-700 hover:text-[#9A4141] whitespace-nowrap">客製團旅</a>
        <a href="notes.html" data-page="notes" data-i18n="nav_notes" class="nav-btn text-base font-medium transition text-stone-700 hover:text-[#9A4141] whitespace-nowrap">旅人手札</a>
      </nav>
    </div>
  </header>

  <!-- 會員登入 Modal -->
  <div id="login-modal" class="fixed inset-0 bg-black/40 backdrop-blur-sm z-[10000] flex items-center justify-center p-4" style="display: none;">
    <div class="bg-[#FAF6EE] max-w-md w-full p-6 sm:p-8 shadow-xl relative space-y-5 sm:space-y-6 border-2 border-stone-300">
      <button type="button" onclick="closeAuthModal()" class="absolute top-4 right-4 sm:top-5 sm:right-5 text-stone-400 hover:text-[#2B2B2B] text-base font-bold cursor-pointer"><i class="fa-solid fa-xmark"></i></button>
      <div class="text-center space-y-1 border-b border-dashed border-stone-300 pb-4">
        <h3 data-i18n="modal_login_title" class="text-xl sm:text-2xl font-bold text-[#2B2B2B]" style="font-family: 'Noto Serif TC', serif;">會員登入</h3>
        <p data-i18n="modal_login_sub" class="text-xs sm:text-sm text-[#9A4141] font-medium">🔒 預訂主題團旅與自由行前請先登入會員帳號</p>
      </div>
      <form onsubmit="handleLoginSubmit(event)" class="space-y-4">
        <div><label data-i18n="modal_email_label" class="block text-sm font-medium text-stone-700 mb-1">電子信箱</label><input type="email" id="login-email" required data-i18n-placeholder="modal_email_ph" placeholder="請輸入 Email" class="w-full px-4 py-2.5 bg-white border border-stone-300 text-sm focus:outline-none focus:border-[#9A4141]"></div>
        <div><label data-i18n="modal_pwd_label" class="block text-sm font-medium text-stone-700 mb-1">密碼</label><input type="password" id="login-password" required data-i18n-placeholder="modal_pwd_ph" placeholder="請輸入密碼" class="w-full px-4 py-2.5 bg-white border border-stone-300 text-sm focus:outline-none focus:border-[#9A4141]"></div>
        <button type="submit" data-i18n="modal_login_btn" class="w-full py-3 bg-[#9A4141] hover:bg-[#7D3333] text-white font-medium transition shadow-sm text-base mt-2 cursor-pointer">登入帳號</button>
      </form>
      <div class="text-center pt-3 border-t border-dashed border-stone-300">
        <p class="text-sm text-stone-600"><span data-i18n="modal_no_account">還沒有會員帳號？</span> <button onclick="openAuthModal('register')" data-i18n="modal_go_register" class="text-[#9A4141] font-medium hover:underline cursor-pointer">立即免費註冊</button></p>
      </div>
    </div>
  </div>

  <!-- 會員註冊 Modal -->
  <div id="register-modal" class="fixed inset-0 bg-black/40 backdrop-blur-sm z-[10000] flex items-center justify-center p-4" style="display: none;">
    <div class="bg-[#FAF6EE] max-w-md w-full p-6 sm:p-8 shadow-xl relative space-y-5 sm:space-y-6 border-2 border-stone-300">
      <button type="button" onclick="closeAuthModal()" class="absolute top-4 right-4 sm:top-5 sm:right-5 text-stone-400 hover:text-[#2B2B2B] text-base font-bold cursor-pointer"><i class="fa-solid fa-xmark"></i></button>
      <div class="text-center space-y-1 border-b border-dashed border-stone-300 pb-4">
        <h3 data-i18n="modal_reg_title" class="text-xl sm:text-2xl font-bold text-[#2B2B2B]" style="font-family: 'Noto Serif TC', serif;">註冊新會員</h3>
        <p data-i18n="modal_reg_sub" class="text-xs sm:text-sm text-[#9A4141] font-medium">✨ 免費加入會員即可解鎖預訂主題團旅與自由行權限</p>
      </div>
      <form onsubmit="handleRegisterSubmit(event)" class="space-y-4">
        <div><label data-i18n="modal_name_label" class="block text-sm font-medium text-stone-700 mb-1">姓名</label><input type="text" id="register-name" required data-i18n-placeholder="modal_name_ph" placeholder="請輸入姓名" class="w-full px-4 py-2.5 bg-white border border-stone-300 text-sm focus:outline-none focus:border-[#9A4141]"></div>
        <div><label data-i18n="modal_email_label" class="block text-sm font-medium text-stone-700 mb-1">電子信箱</label><input type="email" id="register-email" required data-i18n-placeholder="modal_email_ph" placeholder="請輸入 Email" class="w-full px-4 py-2.5 bg-white border border-stone-300 text-sm focus:outline-none focus:border-[#9A4141]"></div>
        <div><label data-i18n="modal_reg_pwd_label" class="block text-sm font-medium text-stone-700 mb-1">設定密碼</label><input type="password" id="register-password" required data-i18n-placeholder="modal_reg_pwd_ph" placeholder="請設定密碼" class="w-full px-4 py-2.5 bg-white border border-stone-300 text-sm focus:outline-none focus:border-[#9A4141]"></div>
        <button type="submit" data-i18n="modal_reg_btn" class="w-full py-3 bg-[#9A4141] hover:bg-[#7D3333] text-white font-medium transition shadow-sm text-base mt-2 cursor-pointer">完成註冊並登入</button>
      </form>
      <div class="text-center pt-3 border-t border-dashed border-stone-300">
        <p class="text-sm text-stone-600"><span data-i18n="modal_has_account">已有會員帳號？</span> <button onclick="openAuthModal('login')" data-i18n="modal_go_login" class="text-[#9A4141] font-medium hover:underline cursor-pointer">點此直接登入</button></p>
      </div>
    </div>
  </div>

  <!-- 我的優惠券 Modal -->
  <div id="coupons-modal" class="fixed inset-0 bg-black/40 backdrop-blur-sm z-[10000] flex items-center justify-center p-4" style="display: none;">
    <div class="bg-[#FAF6EE] max-w-md w-full p-6 sm:p-8 shadow-xl relative space-y-5 sm:space-y-6 border-2 border-stone-300">
      <button type="button" onclick="closeAuthModal()" class="absolute top-4 right-4 sm:top-5 sm:right-5 text-stone-400 hover:text-[#2B2B2B] text-base font-bold cursor-pointer"><i class="fa-solid fa-xmark"></i></button>
      <div class="flex items-center gap-3 border-b border-dashed border-stone-300 pb-4">
        <i class="fa-solid fa-ticket text-[#9A4141] text-2xl"></i>
        <div><h3 data-i18n="modal_coupons_title" class="text-xl sm:text-2xl font-bold text-[#2B2B2B]" style="font-family: 'Noto Serif TC', serif;">我的優惠券清單</h3></div>
      </div>
      <div id="coupons-list-container" class="space-y-3 max-h-[60vh] overflow-y-auto pr-1"></div>
    </div>
  </div>

  <!-- 給予評價 Modal -->
  <div id="review-modal" class="fixed inset-0 bg-black/40 backdrop-blur-sm z-[10001] flex items-center justify-center p-4" style="display: none;">
    <div class="bg-[#FAF6EE] max-w-lg w-full p-6 sm:p-8 shadow-xl relative space-y-5 sm:space-y-6 border-2 border-stone-300 max-h-[90vh] overflow-y-auto">
      <button type="button" onclick="closeReviewModal()" class="absolute top-4 right-4 sm:top-5 sm:right-5 text-stone-400 hover:text-[#2B2B2B] text-base font-bold cursor-pointer"><i class="fa-solid fa-xmark"></i></button>
      <div class="border-b border-dashed border-stone-300 pb-3">
        <h3 data-i18n="modal_review_title" class="text-xl sm:text-2xl font-bold text-[#2B2B2B]" style="font-family: 'Noto Serif TC', serif;">行程心得與評價</h3>
        <p id="review-tour-title" class="text-sm font-medium text-[#9A4141] mt-1">行程名稱</p>
      </div>

      <form onsubmit="submitReview(event)" class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-stone-700 mb-1.5"><span class="text-[#9A4141] mr-1">*</span>整體滿意度</label>
          <div class="flex items-center gap-2 text-2xl text-stone-300" id="star-rating-container">
            <i class="fa-solid fa-star cursor-pointer hover:text-amber-500 transition" onclick="setRating(1)"></i>
            <i class="fa-solid fa-star cursor-pointer hover:text-amber-500 transition" onclick="setRating(2)"></i>
            <i class="fa-solid fa-star cursor-pointer hover:text-amber-500 transition" onclick="setRating(3)"></i>
            <i class="fa-solid fa-star cursor-pointer hover:text-amber-500 transition" onclick="setRating(4)"></i>
            <i class="fa-solid fa-star cursor-pointer hover:text-amber-500 transition" onclick="setRating(5)"></i>
          </div>
          <span id="star-rating-text" class="text-sm font-medium text-amber-600 mt-1 block">5.0 分 (非常滿意)</span>
        </div>

        <div>
          <label class="block text-sm font-medium text-stone-700 mb-1"><span class="text-[#9A4141] mr-1">*</span>實際參與日期</label>
          <input type="date" id="review-date" required class="w-full px-4 py-2.5 bg-white border border-stone-300 text-sm focus:outline-none focus:border-[#9A4141]">
        </div>

        <div>
          <div class="flex justify-between items-center mb-1">
            <label class="block text-sm font-medium text-stone-700">
              旅遊心得 <span class="text-[#9A4141] font-medium">(🎁 填寫超過 30 字即贈 88 折折扣券！)</span>
            </label>
            <span id="char-count" class="text-sm font-medium text-stone-400">目前 0 字 / 門檻 30 字</span>
          </div>
          <textarea id="review-comment" rows="4" oninput="updateCharCount()" placeholder="請分享您的精彩旅程體驗，填寫滿 30 字即可自動獲得 88 折優惠券..." class="w-full px-4 py-2.5 bg-white border border-stone-300 text-sm focus:outline-none focus:border-[#9A4141]"></textarea>
        </div>

        <div>
          <label class="block text-sm font-medium text-stone-700 mb-1">上傳活動精彩照片</label>
          <input type="file" id="review-photo-input" accept="image/*" onchange="previewReviewPhoto(event)" class="w-full text-sm text-stone-500 file:mr-3 file:py-2 file:px-4 file:border-0 file:text-sm file:font-medium file:bg-stone-200 file:text-stone-800 hover:file:bg-stone-300 cursor-pointer">
          <div id="photo-preview-container" class="mt-3 hidden">
            <div class="inline-block p-2 bg-white border border-stone-300 shadow-md transform -rotate-1">
              <img id="review-photo-img" class="w-24 h-24 object-cover" alt="Preview">
            </div>
          </div>
        </div>

        <button type="submit" class="w-full py-3 bg-[#9A4141] hover:bg-[#7D3333] text-white font-medium transition shadow-sm text-base mt-2 cursor-pointer">
          送出評價
        </button>
      </form>
    </div>
  </div>
  `;

  container.innerHTML = headerHTML;
  highlightCurrentNav();
  checkSavedUser();
  window.applySiteLanguage();
}

function initSearchEventListener() {
  const desktopInput = document.getElementById('searchInput');
  const desktopBtn = document.getElementById('searchBtn');
  const mobileInput = document.getElementById('mobileSearchInput');
  const mobileBtn = document.getElementById('mobileSearchBtn');

  if (window.location.pathname.includes('allsearch')) {
    const urlParams = new URLSearchParams(window.location.search);
    const currentQuery = urlParams.get('query') || '';
    if (currentQuery) {
      if (desktopInput) desktopInput.value = currentQuery;
      if (mobileInput) mobileInput.value = currentQuery;
    }
  }

  const executeGlobalSearch = (sourceInput) => {
    const query = (sourceInput ? sourceInput.value : '').trim();
    if (desktopInput && sourceInput !== desktopInput) desktopInput.value = query;
    if (mobileInput && sourceInput !== mobileInput) mobileInput.value = query;

    if (typeof window.toggleMobileNav === 'function') {
      window.toggleMobileNav(false);
    }

    if (window.location.pathname.includes('allsearch') && typeof window.runAllSearch === 'function') {
      const nextUrl = query ? `allsearch.html?query=${encodeURIComponent(query)}` : 'allsearch.html';
      window.history.replaceState({}, '', nextUrl);
      window.runAllSearch(query);
      return;
    }

    if (query) {
      window.location.href = `allsearch.html?query=${encodeURIComponent(query)}`;
    } else {
      window.location.href = 'allsearch.html';
    }
  };

  if (desktopInput) {
    if (desktopBtn) desktopBtn.addEventListener('click', () => executeGlobalSearch(desktopInput));
    desktopInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        executeGlobalSearch(desktopInput);
      }
    });
  }

  if (mobileInput) {
    if (mobileBtn) mobileBtn.addEventListener('click', () => executeGlobalSearch(mobileInput));
    mobileInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        executeGlobalSearch(mobileInput);
      }
    });
  }
}

function highlightCurrentNav() {
  const path = window.location.pathname;
  let page = '';
  if (!path.includes('allsearch') && !path.includes('cart') && !path.includes('journal') && !path.includes('pay')) {
    if (path.includes('theme')) page = 'theme';
    else if (path.includes('free')) page = 'free';
    else if (path.includes('custom')) page = 'custom';
    else if (path.includes('notes')) page = 'notes';
    else page = 'index';
  }

  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.className = "nav-btn text-base font-medium transition text-stone-700 hover:text-[#9A4141] inline-flex items-center whitespace-nowrap";
  });

  document.querySelectorAll('.mobile-nav-btn').forEach(btn => {
    btn.classList.remove('text-[#9A4141]', 'font-bold');
    btn.classList.add('text-stone-700', 'font-medium');
  });

  if (page) {
    const activeBtn = document.querySelector(`.nav-btn[data-page="${page}"]`);
    if (activeBtn) {
      activeBtn.className = "nav-btn text-base font-bold transition text-[#9A4141] border-b-2 border-[#9A4141] pb-0.5 inline-flex items-center whitespace-nowrap";
    }
    const activeMobileBtn = document.querySelector(`.mobile-nav-btn[data-page="${page}"]`);
    if (activeMobileBtn) {
      activeMobileBtn.classList.remove('text-stone-700', 'font-medium');
      activeMobileBtn.classList.add('text-[#9A4141]', 'font-bold');
    }
  }
}

function checkSavedUser() {
  const savedUser = localStorage.getItem('currentUser');
  if (savedUser) updateHeaderUser(savedUser);
}

window.closeAuthModal = function() {
  ['login-modal', 'register-modal', 'coupons-modal', 'review-modal'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.style.display = 'none';
  });
};

window.openAuthModal = function(type) {
  window.closeAuthModal();
  if (typeof window.toggleMobileNav === 'function') {
    window.toggleMobileNav(false);
  }
  const modal = document.getElementById(`${type}-modal`);
  if (modal) modal.style.display = 'flex';
};

window.handleRegisterSubmit = async function(event) {
  event.preventDefault();
  const nameInput = document.getElementById('register-name');
  const emailInput = document.getElementById('register-email');
  const pwdInput = document.getElementById('register-password');
  const userName = (nameInput && nameInput.value.trim()) ? nameInput.value.trim() : "新夥伴";
  const email = emailInput ? emailInput.value.trim() : "";
  const password = pwdInput ? pwdInput.value : "";

  try {
    if (window.FirebaseBridge && email && password) {
      await window.FirebaseBridge.registerUser(email, password, userName);
    }
    localStorage.setItem('currentUser', userName);
    closeAuthModal();
    updateHeaderUser(userName);
    initClaimedCoupons();
    initMockCompletedActivities();
    alert(`🎉 歡迎加入 Wanderlust！${userName}，您現在已享有主題團旅與自由行的預訂權限。`);
  } catch (err) {
    alert("註冊失敗：" + err.message);
  }
};

window.handleLoginSubmit = async function(event) {
  event.preventDefault();
  const emailInput = document.getElementById('login-email');
  const pwdInput = document.getElementById('login-password');
  const email = emailInput ? emailInput.value.trim() : "";
  const password = pwdInput ? pwdInput.value : "";

  try {
    let userName = email ? email.split('@')[0] : "夥伴";
    if (window.FirebaseBridge && email && password) {
      const user = await window.FirebaseBridge.loginUser(email, password);
      userName = user.displayName || userName;
    }
    localStorage.setItem('currentUser', userName);
    closeAuthModal();
    updateHeaderUser(userName);
    initClaimedCoupons();
    initMockCompletedActivities();
    alert(`🎉 歡迎回來，${userName}！您已成功登入會員。`);
  } catch (err) {
    alert("登入失敗：" + err.message);
  }
};

function updateHeaderUser(name) {
  // 1. 更新桌機版會員選單
  const authArea = document.getElementById('user-auth-area');
  if (authArea) {
    authArea.innerHTML = `
    <div class="relative group inline-block">
      <button type="button" class="flex items-center gap-2 text-sm font-medium text-[#2B2B2B] hover:text-[#9A4141] transition cursor-pointer">
        <i class="fa-regular fa-user text-sm"></i>
        <span>${name}</span>
        <i class="fa-solid fa-chevron-down text-sm transition-transform group-hover:rotate-180"></i>
      </button>
      <div class="dropdown-menu absolute right-0 top-full pt-1 w-52 opacity-0 invisible group-hover:opacity-100 group-hover:visible z-50 transition-all duration-200">
        <div class="bg-[#FAF6EE] shadow-lg border border-stone-300 py-2 space-y-1">
          <a href="cart.html" class="flex items-center justify-between px-4 py-2 text-sm text-stone-700 hover:bg-stone-200/60 transition cursor-pointer">
            <span class="flex items-center gap-2"><i class="fa-solid fa-cart-shopping text-[#9A4141] w-4 text-center"></i><span data-i18n="menu_cart">我的購物車</span></span>
            <span id="cart-badge" class="hidden bg-[#9A4141] text-white text-sm font-bold px-2 py-0.5 rounded-full">0</span>
          </a>
          <a href="journal.html" class="flex items-center gap-2 px-4 py-2 text-sm text-stone-700 hover:bg-stone-200/60 transition cursor-pointer">
            <i class="fa-solid fa-stamp text-[#9A4141] w-4 text-center"></i><span data-i18n="menu_journal">行程足跡與評價</span>
          </a>
          <a href="my-journal.html" class="flex items-center gap-2 px-4 py-2 text-sm text-stone-700 hover:bg-stone-200/60 transition cursor-pointer">
            <i class="fa-solid fa-feather-pointed text-[#9A4141] w-4 text-center"></i><span data-i18n="menu_my_journal">我的旅行日誌</span>
          </a>
          <button type="button" onclick="openCouponsModal()" class="w-full flex items-center justify-between px-4 py-2 text-sm text-stone-700 hover:bg-stone-200/60 transition cursor-pointer text-left">
            <span class="flex items-center gap-2"><i class="fa-solid fa-ticket text-[#9A4141] w-4 text-center"></i><span data-i18n="menu_coupons">我的優惠券</span></span>
            <span id="coupon-badge" class="hidden bg-stone-600 text-white text-sm font-bold px-2 py-0.5 rounded-full">0</span>
          </button>
          <div class="border-t border-dashed border-stone-300 my-1"></div>
          <button type="button" onclick="logoutUser()" class="w-full flex items-center gap-2 px-4 py-2 text-sm text-[#9A4141] hover:bg-stone-200/60 font-medium transition text-left cursor-pointer">
            <i class="fa-solid fa-right-from-bracket w-4 text-center"></i><span data-i18n="menu_logout">登出帳號</span>
          </button>
        </div>
      </div>
    </div>
    `;
  }

  // 2. 更新手機版頭像與下拉選單
  const mobileAuthArea = document.getElementById('mobile-user-auth-area');
  if (mobileAuthArea) {
    mobileAuthArea.innerHTML = `
      <button type="button" onclick="toggleMobileUserMenu()" title="${name}"
        class="relative w-9 h-9 rounded-full bg-[#9A4141] text-white border border-[#7D3333] flex items-center justify-center text-xs font-bold shadow-2xs cursor-pointer">
        <span>${name.charAt(0).toUpperCase()}</span>
        <span id="mobile-avatar-dot" class="hidden absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-amber-400 border border-white"></span>
      </button>
      <div id="mobile-user-dropdown" class="hidden absolute right-0 top-full mt-2 w-52 bg-[#FAF6EE] shadow-xl border border-stone-300 py-2 space-y-1 z-50">
        <div class="px-4 py-1.5 border-b border-dashed border-stone-300 text-xs font-bold text-[#2B2B2B] truncate">
          <i class="fa-regular fa-user text-[#9A4141] mr-1.5"></i>${name}
        </div>
        <a href="cart.html" class="flex items-center justify-between px-4 py-2 text-sm text-stone-700 hover:bg-stone-200/60 transition">
          <span class="flex items-center gap-2"><i class="fa-solid fa-cart-shopping text-[#9A4141] w-4 text-center"></i><span data-i18n="menu_cart">我的購物車</span></span>
          <span id="mobile-cart-badge" class="hidden bg-[#9A4141] text-white text-xs font-bold px-2 py-0.5 rounded-full">0</span>
        </a>
        <a href="journal.html" class="flex items-center gap-2 px-4 py-2 text-sm text-stone-700 hover:bg-stone-200/60 transition">
          <i class="fa-solid fa-stamp text-[#9A4141] w-4 text-center"></i><span data-i18n="menu_journal">行程足跡與評價</span>
        </a>
        <a href="my-journal.html" class="flex items-center gap-2 px-4 py-2 text-sm text-stone-700 hover:bg-stone-200/60 transition">
          <i class="fa-solid fa-feather-pointed text-[#9A4141] w-4 text-center"></i><span data-i18n="menu_my_journal">我的旅行日誌</span>
        </a>
        <button type="button" onclick="toggleMobileUserMenu(); openCouponsModal();" class="w-full flex items-center justify-between px-4 py-2 text-sm text-stone-700 hover:bg-stone-200/60 transition text-left cursor-pointer">
          <span class="flex items-center gap-2"><i class="fa-solid fa-ticket text-[#9A4141] w-4 text-center"></i><span data-i18n="menu_coupons">我的優惠券</span></span>
          <span id="mobile-coupon-badge" class="hidden bg-stone-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">0</span>
        </button>
        <div class="border-t border-dashed border-stone-300 my-1"></div>
        <button type="button" onclick="logoutUser()" class="w-full flex items-center gap-2 px-4 py-2 text-sm text-[#9A4141] hover:bg-stone-200/60 font-medium transition text-left cursor-pointer">
          <i class="fa-solid fa-right-from-bracket w-4 text-center"></i><span data-i18n="menu_logout">登出帳號</span>
        </button>
      </div>
    `;
  }

  updateCartBadge();
  updateCouponBadge();
  window.applySiteLanguage();
}

window.updateCartBadge = function() {
  const currentUser = localStorage.getItem('currentUser');
  if (!currentUser) return;

  const cartItems = JSON.parse(localStorage.getItem(`user_cart_${currentUser}`) || '[]');
  ['cart-badge', 'mobile-cart-badge'].forEach(id => {
    const badge = document.getElementById(id);
    if (!badge) return;
    if (cartItems.length > 0) {
      badge.textContent = cartItems.length;
      badge.classList.remove('hidden');
    } else {
      badge.classList.add('hidden');
    }
  });

  const dot = document.getElementById('mobile-avatar-dot');
  if (dot) {
    dot.classList.toggle('hidden', cartItems.length === 0);
  }
};

window.updateCouponBadge = function() {
  const currentUser = localStorage.getItem('currentUser');
  if (!currentUser) return;

  const claimed = JSON.parse(localStorage.getItem(`claimed_coupons_${currentUser}`) || '[]');
  ['coupon-badge', 'mobile-coupon-badge'].forEach(id => {
    const badge = document.getElementById(id);
    if (!badge) return;
    if (claimed.length > 0) {
      badge.textContent = claimed.length;
      badge.classList.remove('hidden');
    } else {
      badge.classList.add('hidden');
    }
  });
};

window.addToUserCart = function(itemData, silent = false) {
  const currentUser = localStorage.getItem('currentUser');

  if (!currentUser) {
    if (itemData && itemData.type === 'custom_request') {
      return false;
    }
    alert("🔒 預訂主題團旅與自由行需要會員身分！\n請先登入或免費註冊帳號。");
    openAuthModal('login');
    return false;
  }

  const userCartKey = `user_cart_${currentUser}`;
  let cart = JSON.parse(localStorage.getItem(userCartKey) || '[]');
  cart.push(itemData);
  localStorage.setItem(userCartKey, JSON.stringify(cart));
  if (window.FirebaseBridge) window.FirebaseBridge.syncCartToCloud(cart);

  updateCartBadge();
  if (!silent && !itemData.silent) {
    alert(`🎉 成功將【${itemData.title || '行程'}】加入購物車！`);
  }
  return true;
};

let currentRating = 5;
let activeReviewActivityIndex = -1;
let uploadedPhotoBase64 = '';

function initMockCompletedActivities() {
  const currentUser = localStorage.getItem('currentUser');
  if (!currentUser) return;

  const key = `completed_activities_${currentUser}`;
  if (!localStorage.getItem(key)) {
    localStorage.setItem(key, JSON.stringify([]));
  }
}

window.openReviewModal = function(index) {
  const currentUser = localStorage.getItem('currentUser');
  if (!currentUser) {
    openAuthModal('login');
    return;
  }

  activeReviewActivityIndex = index;
  const key = `completed_activities_${currentUser}`;
  const activities = JSON.parse(localStorage.getItem(key) || '[]');
  const act = activities[index];

  if (!act) return;

  document.getElementById('review-tour-title').textContent = act.title;
  document.getElementById('review-date').value = act.date || new Date().toISOString().split('T')[0];
  document.getElementById('review-comment').value = '';
  document.getElementById('review-photo-input').value = '';
  document.getElementById('photo-preview-container').classList.add('hidden');
  uploadedPhotoBase64 = '';

  updateCharCount();
  setRating(5);
  document.getElementById('review-modal').style.display = 'flex';
};

window.closeReviewModal = function() {
  const modal = document.getElementById('review-modal');
  if (modal) modal.style.display = 'none';
};

window.setRating = function(rating) {
  currentRating = rating;
  const stars = document.querySelectorAll('#star-rating-container i');
  const text = document.getElementById('star-rating-text');

  stars.forEach((s, idx) => {
    if (idx < rating) {
      s.className = "fa-solid fa-star text-amber-500 cursor-pointer transition";
    } else {
      s.className = "fa-regular fa-star text-stone-300 cursor-pointer transition";
    }
  });

  const ratingLabels = ['1.0 分 (需要改善)', '2.0 分 (尚可)', '3.0 分 (普通)', '4.0 分 (滿意讚賞)', '5.0 分 (非常完美推薦)'];
  text.textContent = ratingLabels[rating - 1];
};

window.updateCharCount = function() {
  const comment = document.getElementById('review-comment').value;
  const countEl = document.getElementById('char-count');
  if (!countEl) return;

  const length = comment.length;
  if (length >= 30) {
    countEl.className = 'text-sm font-medium text-stone-800';
    countEl.textContent = `已達 ${length} 字 (符合贈券資格 🎉)`;
  } else {
    countEl.className = 'text-sm font-medium text-[#9A4141]';
    countEl.textContent = `目前 ${length} 字 / 還差 ${30 - length} 字即可領券`;
  }
};

window.previewReviewPhoto = function(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    uploadedPhotoBase64 = e.target.result;
    document.getElementById('review-photo-img').src = uploadedPhotoBase64;
    document.getElementById('photo-preview-container').classList.remove('hidden');
  };
  reader.readAsDataURL(file);
};

window.submitReview = function(event) {
  event.preventDefault();
  const currentUser = localStorage.getItem('currentUser');
  if (!currentUser) return;

  const comment = document.getElementById('review-comment').value.trim();
  const date = document.getElementById('review-date').value;

  const key = `completed_activities_${currentUser}`;
  let activities = JSON.parse(localStorage.getItem(key) || '[]');
  const act = activities[activeReviewActivityIndex];

  if (!act) return;

  act.reviewed = true;
  act.reviewRating = currentRating;
  act.reviewComment = comment;
  act.reviewDate = date;

  if (uploadedPhotoBase64) {
    act.reviewPhoto = uploadedPhotoBase64;
    act.photo = uploadedPhotoBase64;
  }

  localStorage.setItem(key, JSON.stringify(activities));

  let giftCoupon = false;

  if (comment.length >= 30) {
    giftCoupon = true;
    const userCouponKey = `claimed_coupons_${currentUser}`;
    let claimed = JSON.parse(localStorage.getItem(userCouponKey) || '[]');
    if (!claimed.includes('btn-coupon-review')) {
      claimed.push('btn-coupon-review');
      localStorage.setItem(userCouponKey, JSON.stringify(claimed));
    }
  }

  if (currentRating >= 4) {
    const homeReviewsKey = 'homepage_reviews';
    let homeReviews = JSON.parse(localStorage.getItem(homeReviewsKey) || '[]');
    
    homeReviews.unshift({
      userName: currentUser,
      title: act.title,
      rating: currentRating,
      comment: comment || '這是一趟超乎期待的完美行程，專業導遊細心照顧！',
      date: date,
      photo: uploadedPhotoBase64 || act.img
    });

    localStorage.setItem(homeReviewsKey, JSON.stringify(homeReviews));
  }

  closeReviewModal();
  updateCouponBadge();

  if (typeof renderJournalPage === 'function') {
    renderJournalPage();
  }

  if (giftCoupon) {
    alert(`🎉 感謝您的深度評價（字數達 ${comment.length} 字）！\n已成功將【心得回饋 88 折優惠券】發放至您的「我的優惠券」帳戶！`);
  } else {
    alert(`🎉 感謝您的寶貴評價！\n(提示：心得滿 30 字即可自動獲得 88 折優惠券喔！)`);
  }
};

window.openCouponsModal = function() {
  const isEn = (typeof window.getSiteLang === 'function' ? window.getSiteLang() : 'zh') === 'en';
  const currentUser = localStorage.getItem('currentUser');
  if (!currentUser) {
    alert(isEn ? "Please sign in to view your claimed coupons!" : "請先登入會員以查看已領取的優惠券！");
    openAuthModal('login');
    return;
  }

  const couponsModal = document.getElementById('coupons-modal');
  const container = document.getElementById('coupons-list-container');
  if (!couponsModal || !container) return;

  const userCouponKey = `claimed_coupons_${currentUser}`;
  const claimedIds = JSON.parse(localStorage.getItem(userCouponKey) || '[]');

  const couponData = isEn ? {
    'btn-coupon-1': { title: 'Early Bird Voucher', code: 'WANDER2026', desc: 'NT$1,000 off sitewide bookings', tag: 'Early Bird' },
    'btn-coupon-2': { title: 'VIP 5% OFF Code', code: 'VIP95OFF', desc: '5% off all tours & packages', tag: 'VIP Exclusive' },
    'btn-coupon-3': { title: 'Free Japan SIM Voucher', code: 'JAPANSIM5D', desc: 'Free 5-day unlimited data SIM', tag: 'Free Gift' },
    'btn-coupon-review': { title: '12% OFF Review Reward', code: 'REVIEW88', desc: 'Special gift for sharing a detailed review', tag: 'Review Bonus' }
  } : {
    'btn-coupon-1': { title: '早鳥專屬折價券', code: 'WANDER2026', desc: '全站預訂立減 NT$1,000', tag: '早鳥禮' },
    'btn-coupon-2': { title: 'VIP 95折優惠碼', code: 'VIP95OFF', desc: '全館行程皆可享 95 折', tag: 'VIP專屬' },
    'btn-coupon-3': { title: '日本上網卡免費券', code: 'JAPANSIM5D', desc: '免費兌換 5 日吃到飽網卡', tag: '好禮相送' },
    'btn-coupon-review': { title: '心得回饋 88 折優惠券', code: 'REVIEW88', desc: '感謝深度分享心得特別贈送', tag: '評價獎勵' }
  };

  const emptyText = isEn ? 'No claimed coupons yet' : '目前尚無已領取的優惠券';
  const codeLabel = isEn ? 'Code: ' : '代碼：';
  const copyLabel = isEn ? 'Copy' : '複製';

  container.innerHTML = '';

  if (claimedIds.length === 0) {
    container.innerHTML = `<div class="text-center py-8 text-sm text-stone-400">${emptyText}</div>`;
  } else {
    claimedIds.forEach(id => {
      const item = couponData[id];
      if (item) {
        container.innerHTML += `
          <div class="ticket-stub bg-white border border-stone-300 p-4 flex items-center justify-between shadow-sm">
            <div class="pr-3 border-r border-dashed border-stone-300 flex-1 space-y-1">
              <span class="text-sm font-bold text-[#9A4141] border border-[#9A4141] px-2 py-0.5">${item.tag}</span>
              <h4 class="text-base font-bold text-[#2B2B2B]" style="font-family: 'Noto Serif TC', serif;">${item.title}</h4>
              <p class="text-sm text-stone-600">${item.desc}</p>
              <div class="text-sm font-mono text-[#9A4141]">${codeLabel}${item.code}</div>
            </div>
            <div class="pl-4 flex-shrink-0">
              <button type="button" onclick="copyCouponCode('${item.code}')" class="px-3.5 py-1.5 bg-[#9A4141] hover:bg-[#7D3333] text-white text-sm font-medium transition cursor-pointer">
                ${copyLabel}
              </button>
            </div>
          </div>
        `;
      }
    });
  }

  window.applySiteLanguage();
  couponsModal.style.display = 'flex';
};

window.copyCouponCode = function(code) {
  const isEn = (typeof window.getSiteLang === 'function' ? window.getSiteLang() : 'zh') === 'en';
  navigator.clipboard.writeText(code).then(() => {
    alert(isEn
      ? `Coupon code copied: ${code}\nYou can paste it directly at checkout!`
      : `成功複製折扣碼：${code}\n可以在結帳頁面直接貼上使用！`
    );
  });
};

window.logoutUser = async function() {
  if (window.FirebaseBridge) {
    await window.FirebaseBridge.logoutUser().catch(() => {});
  }
  localStorage.removeItem('currentUser');
  location.reload();
};

window.claimCoupon = function(couponTitle, couponCode, buttonId) {
  const isEn = (typeof window.getSiteLang === 'function' ? window.getSiteLang() : 'zh') === 'en';
  const currentUser = localStorage.getItem('currentUser');
  if (!currentUser) {
    alert(isEn ? "🔒 Please sign in to claim exclusive coupons!" : "🔒 請先登入會員才能領取專屬優惠券！");
    openAuthModal('login');
    return;
  }
  const btn = document.getElementById(buttonId);
  if (!btn || btn.disabled) return;
  
  btn.innerText = isEn ? 'Claimed' : '已領取';
  btn.disabled = true;
  btn.className = 'px-3 py-1 md:px-3.5 md:py-2 bg-stone-200 text-stone-500 text-xs md:text-sm font-medium cursor-not-allowed claimed';
  
  alert(`\n【${couponTitle}】\n${isEn ? 'Code' : '優惠碼'}: ${couponCode}`);
  
  const userCouponKey = `claimed_coupons_${currentUser}`;
  let claimedIds = JSON.parse(localStorage.getItem(userCouponKey) || '[]');
  if (!claimedIds.includes(buttonId)) {
    claimedIds.push(buttonId);
    localStorage.setItem(userCouponKey, JSON.stringify(claimedIds));
    if (window.FirebaseBridge) window.FirebaseBridge.syncCouponsToCloud(claimedIds);
  }

  updateCouponBadge();
};

function initClaimedCoupons() {
  const isEn = (typeof window.getSiteLang === 'function' ? window.getSiteLang() : 'zh') === 'en';
  const currentUser = localStorage.getItem('currentUser');
  if (!currentUser) return;

  const userCouponKey = `claimed_coupons_${currentUser}`;
  let claimedIds = JSON.parse(localStorage.getItem(userCouponKey) || '[]');
  claimedIds.forEach(id => {
    const btn = document.getElementById(id);
    if (btn) {
      btn.innerText = isEn ? 'Claimed' : '已領取';
      btn.disabled = true;
      btn.className = 'px-3 py-1 md:px-3.5 md:py-2 bg-stone-200 text-stone-500 text-xs md:text-sm font-medium cursor-not-allowed claimed';
    }
  });

  updateCouponBadge();
}

/**
 * Wanderlust Travel - 全站右下角 AI 旅遊小管家前端模組（支援中英雙語同步切換）
 */
(function () {
    const CHAT_CONFIG = {
        USE_MOCK_BACKEND: true,
        API_ENDPOINT: '/api/chat',
        STORAGE_KEY: 'wanderlust_ai_chat_history'
    };

    const BOT_I18N = {
        zh: {
            botName: 'Wanderlust 旅人小管家',
            botSubtitle: 'AI 行程規劃與手札顧問・在線中',
            launcherBadge: 'AI GUIDE',
            launcherTitle: '旅遊小管家',
            tryAsking: '你可以試著問我：',
            inputPlaceholder: '輸入旅遊問題、目的地或手札疑問...',
            clearTitle: '清除對話紀錄',
            minimizeTitle: '縮小視窗',
            welcomeMsg: '嗨！我是 Wanderlust 旅人小管家 🧭\n無論你想尋找下一次旅行的目的地、規劃行程天數，或是想知道怎麼排版「旅人手札」，都可以隨時問我喔！',
            errorMsg: '抱歉，小管家暫時連線不順暢，請稍後再試一次或檢查後端伺服器狀態 🙏',
            quickQuestions: [
                '推薦春秋季日本賞花或賞楓行程',
                '想找適合放空的海島度假',
                '怎麼在網站上寫自己的旅人手札？',
                '自由行行前準備有哪些注意事項？'
            ]
        },
        en: {
            botName: 'Wanderlust Concierge',
            botSubtitle: 'AI Travel & Journal Guide・Online',
            launcherBadge: 'AI GUIDE',
            launcherTitle: 'Travel Concierge',
            tryAsking: 'Try asking me:',
            inputPlaceholder: 'Ask about destinations, itineraries, or journals...',
            clearTitle: 'Clear chat history',
            minimizeTitle: 'Minimize',
            welcomeMsg: 'Hi there! I am your Wanderlust Travel Concierge 🧭\nAsk me anything about planning your next trip, recommended destinations, or how to create your own Travel Journal!',
            errorMsg: 'Sorry, I am having trouble connecting right now. Please try again shortly 🙏',
            quickQuestions: [
                'Recommend Japan cherry blossom or autumn trips',
                'Best relaxing island getaway ideas',
                'How do I write my own Travel Journal here?',
                'Essential checklist for self-guided travel'
            ]
        }
    };

    let isChatOpen = false;
    let isWaitingReply = false;

    function getLangPack() {
        const lang = (typeof window.getSiteLang === 'function') ? window.getSiteLang() : 'zh';
        return BOT_I18N[lang] || BOT_I18N.zh;
    }

    document.addEventListener('DOMContentLoaded', () => {
        injectAssistantStyles();
        injectAssistantDOM();
        renderChatHistory();
    });

    window.addEventListener('wanderlust:langchange', () => {
        const root = document.getElementById('wl-ai-assistant-root');
        if (root) {
            root.remove();
            injectAssistantDOM();
            if (isChatOpen) {
                const panel = document.getElementById('wl-ai-chat-panel');
                if (panel) {
                    panel.classList.remove('hidden');
                    panel.classList.add('flex');
                }
            }
            renderChatHistory();
        }
    });

    function injectAssistantStyles() {
        if (document.getElementById('wl-ai-assistant-style')) return;
        const style = document.createElement('style');
        style.id = 'wl-ai-assistant-style';
        style.textContent = `
            @keyframes wlBotFloat {
                0%, 100% { transform: translateY(0px); }
                50% { transform: translateY(-4px); }
            }
            @keyframes wlPanelPopIn {
                0% { opacity: 0; transform: translateY(16px) scale(0.95); }
                100% { opacity: 1; transform: translateY(0) scale(1); }
            }
            @keyframes wlTypingDot {
                0%, 80%, 100% { transform: scale(0.6); opacity: 0.4; }
                40% { transform: scale(1); opacity: 1; }
            }
            .wl-bot-launcher {
                animation: wlBotFloat 3.4s ease-in-out infinite;
            }
            .wl-bot-launcher:hover {
                animation-play-state: paused;
            }
            .wl-chat-panel-open {
                animation: wlPanelPopIn 0.26s cubic-bezier(0.22, 1, 0.36, 1) forwards;
            }
            .wl-typing-dot {
                display: inline-block;
                width: 6px;
                height: 6px;
                border-radius: 9999px;
                background-color: #9A4141;
                animation: wlTypingDot 1.3s infinite ease-in-out;
            }
            .wl-typing-dot:nth-child(2) { animation-delay: 0.18s; }
            .wl-typing-dot:nth-child(3) { animation-delay: 0.36s; }
        `;
        document.head.appendChild(style);
    }

    function injectAssistantDOM() {
        if (document.getElementById('wl-ai-assistant-root')) return;
        const pack = getLangPack();

        const root = document.createElement('div');
        root.id = 'wl-ai-assistant-root';
        root.className = 'fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-[9999] flex flex-col items-end font-sans';

        const quickBtnsHTML = pack.quickQuestions.map(q => `
            <button type="button" onclick="window.wlAssistantSendQuick('${q.replace(/'/g, "\\'")}')"
                class="text-left text-[11px] bg-white hover:bg-[#F7ECEB] text-stone-700 hover:text-[#9A4141] border border-stone-300 hover:border-[#9A4141]/50 rounded-full px-3 py-1 transition cursor-pointer shadow-2xs">
                ${q}
            </button>
        `).join('');

        root.innerHTML = `
            <div id="wl-ai-chat-panel"
                class="hidden mb-3 w-[340px] sm:w-[380px] max-w-[calc(100vw-2.5rem)] bg-[#FAF6EE] border-2 border-stone-300 rounded-2xl shadow-2xl overflow-hidden flex-col">
                
                <div class="bg-[#9A4141] text-white px-4 py-3.5 flex items-center justify-between border-b-2 border-[#7D3333]">
                    <div class="flex items-center gap-2.5 min-w-0">
                        <div class="w-9 h-9 rounded-full bg-[#FAF6EE] border-2 border-[#E2A99B] flex items-center justify-center flex-shrink-0 shadow-xs">
                            ${getBotAvatarSVG(24)}
                        </div>
                        <div class="min-w-0">
                            <div class="text-xs sm:text-sm font-bold font-serif tracking-wide truncate" style="font-family: 'Noto Serif TC', serif;">
                                ${pack.botName}
                            </div>
                            <div class="text-[10px] font-mono text-rose-100/90 flex items-center gap-1.5">
                                <span class="w-2 h-2 rounded-full bg-emerald-400 inline-block shadow-2xs"></span>
                                <span>${pack.botSubtitle}</span>
                            </div>
                        </div>
                    </div>

                    <div class="flex items-center gap-1 flex-shrink-0">
                        <button type="button" onclick="window.wlAssistantClearHistory()" title="${pack.clearTitle}"
                            class="w-7 h-7 rounded-full hover:bg-white/15 text-rose-100 hover:text-white flex items-center justify-center text-xs transition cursor-pointer">
                            <i class="fa-solid fa-rotate-right"></i>
                        </button>
                        <button type="button" onclick="window.wlAssistantToggle()" title="${pack.minimizeTitle}"
                            class="w-7 h-7 rounded-full hover:bg-white/15 text-rose-100 hover:text-white flex items-center justify-center text-sm transition cursor-pointer">
                            <i class="fa-solid fa-chevron-down"></i>
                        </button>
                    </div>
                </div>

                <div id="wl-ai-messages-box"
                    class="p-4 space-y-3.5 h-[330px] overflow-y-auto bg-[#FAF6EE] text-xs sm:text-[13px] leading-relaxed">
                </div>

                <div class="px-3.5 py-2.5 bg-[#F3EDE0] border-t border-dashed border-stone-300">
                    <div class="text-[10px] font-mono text-stone-500 mb-1.5">${pack.tryAsking}</div>
                    <div class="flex flex-wrap gap-1.5">
                        ${quickBtnsHTML}
                    </div>
                </div>

                <form onsubmit="window.wlAssistantSubmit(event)"
                    class="p-2.5 bg-white border-t border-stone-300 flex items-center gap-2">
                    <input type="text" id="wl-ai-input" autocomplete="off"
                        placeholder="${pack.inputPlaceholder}"
                        class="flex-grow px-3 py-2 bg-[#FAF6EE] border border-stone-300 rounded-lg text-xs text-[#2B2B2B] focus:outline-none focus:border-[#9A4141] focus:bg-white">
                    <button type="submit" id="wl-ai-send-btn"
                        class="w-9 h-9 rounded-lg bg-[#9A4141] hover:bg-[#7D3333] disabled:opacity-40 text-white flex items-center justify-center transition cursor-pointer flex-shrink-0 shadow-2xs">
                        <i class="fa-solid fa-paper-plane text-xs"></i>
                    </button>
                </form>
            </div>

            <button type="button" id="wl-ai-launcher-btn" onclick="window.wlAssistantToggle()"
                aria-label="${pack.launcherTitle}"
                class="wl-bot-launcher group relative flex items-center gap-2.5 bg-[#9A4141] hover:bg-[#7D3333] text-white p-1.5 pr-4 rounded-full shadow-xl border-2 border-[#FAF6EE] transition-all duration-300 cursor-pointer">
                <div class="w-11 h-11 rounded-full bg-[#FAF6EE] border border-[#E2A99B] flex items-center justify-center relative shadow-inner transition-transform duration-300 group-hover:scale-105">
                    ${getBotAvatarSVG(30)}
                    <span class="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-white"></span>
                </div>
                <div class="text-left leading-tight">
                    <span class="block text-[10px] font-mono text-rose-100/90 uppercase tracking-wider">${pack.launcherBadge}</span>
                    <span class="block text-xs font-bold font-serif" style="font-family: 'Noto Serif TC', serif;">${pack.launcherTitle}</span>
                </div>
            </button>
        `;

        document.body.appendChild(root);
    }

    function getBotAvatarSVG(size = 28) {
        return `
            <svg width="${size}" height="${size}" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 16C12 10 20 7 29 8C36 9 39 13 37 17H12V16Z" fill="#9A4141"/>
                <path d="M27 6L29 8" stroke="#7D3333" stroke-width="2.5" stroke-linecap="round"/>
                <rect x="10" y="16" width="28" height="22" rx="8" fill="#7D3333"/>
                <rect x="13" y="19" width="22" height="15" rx="5" fill="#FAF6EE"/>
                <circle cx="19.5" cy="26" r="2.3" fill="#2B2B2B"/>
                <circle cx="28.5" cy="26" r="2.3" fill="#2B2B2B"/>
                <circle cx="20.2" cy="25.2" r="0.8" fill="#FFFFFF"/>
                <circle cx="29.2" cy="25.2" r="0.8" fill="#FFFFFF"/>
                <path d="M21.5 29.5C22.8 31 25.2 31 26.5 29.5" stroke="#9A4141" stroke-width="1.8" stroke-linecap="round"/>
                <circle cx="16.5" cy="28.5" r="1.5" fill="#E2A99B" opacity="0.85"/>
                <circle cx="31.5" cy="28.5" r="1.5" fill="#E2A99B" opacity="0.85"/>
                <path d="M18 39L24 42L30 39" stroke="#9A4141" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
        `;
    }

    function escapeHTML(str = '') {
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function getHistory() {
        const raw = sessionStorage.getItem(CHAT_CONFIG.STORAGE_KEY);
        if (raw) {
            try { return JSON.parse(raw); } catch (e) { /* ignore */ }
        }
        return [{ role: 'assistant', content: getLangPack().welcomeMsg }];
    }

    function saveHistory(list) {
        sessionStorage.setItem(CHAT_CONFIG.STORAGE_KEY, JSON.stringify(list));
    }

    function renderChatHistory() {
        const box = document.getElementById('wl-ai-messages-box');
        if (!box) return;
        const history = getHistory();

        box.innerHTML = history.map(msg => {
            if (msg.role === 'user') {
                return `
                    <div class="flex justify-end">
                        <div class="max-w-[82%] bg-[#9A4141] text-white px-3.5 py-2.5 rounded-2xl rounded-br-xs shadow-2xs whitespace-pre-line">
                            ${escapeHTML(msg.content)}
                        </div>
                    </div>
                `;
            }
            return `
                <div class="flex items-start gap-2">
                    <div class="w-7 h-7 rounded-full bg-white border border-stone-300 flex items-center justify-center flex-shrink-0 mt-0.5 shadow-2xs">
                        ${getBotAvatarSVG(19)}
                    </div>
                    <div class="max-w-[82%] bg-white border border-stone-300 text-[#2B2B2B] px-3.5 py-2.5 rounded-2xl rounded-tl-xs shadow-2xs whitespace-pre-line">
                        ${escapeHTML(msg.content)}
                    </div>
                </div>
            `;
        }).join('');

        if (isWaitingReply) {
            box.innerHTML += `
                <div class="flex items-start gap-2">
                    <div class="w-7 h-7 rounded-full bg-white border border-stone-300 flex items-center justify-center flex-shrink-0 mt-0.5">
                        ${getBotAvatarSVG(19)}
                    </div>
                    <div class="bg-white border border-stone-300 px-3.5 py-2.5 rounded-2xl rounded-tl-xs flex items-center gap-1">
                        <span class="wl-typing-dot"></span>
                        <span class="wl-typing-dot"></span>
                        <span class="wl-typing-dot"></span>
                    </div>
                </div>
            `;
        }

        box.scrollTop = box.scrollHeight;
    }

    window.wlAssistantToggle = function () {
        const panel = document.getElementById('wl-ai-chat-panel');
        if (!panel) return;
        isChatOpen = !isChatOpen;

        if (isChatOpen) {
            panel.classList.remove('hidden');
            panel.classList.add('flex', 'wl-chat-panel-open');
            renderChatHistory();
            setTimeout(() => {
                const input = document.getElementById('wl-ai-input');
                if (input) input.focus();
            }, 120);
        } else {
            panel.classList.add('hidden');
            panel.classList.remove('flex', 'wl-chat-panel-open');
        }
    };

    window.wlAssistantClearHistory = function () {
        sessionStorage.removeItem(CHAT_CONFIG.STORAGE_KEY);
        renderChatHistory();
    };

    window.wlAssistantSendQuick = function (text) {
        if (isWaitingReply) return;
        processUserMessage(text);
    };

    window.wlAssistantSubmit = function (event) {
        event.preventDefault();
        if (isWaitingReply) return;
        const input = document.getElementById('wl-ai-input');
        const text = (input.value || '').trim();
        if (!text) return;

        input.value = '';
        processUserMessage(text);
    };

    async function processUserMessage(userText) {
        const history = getHistory();
        history.push({ role: 'user', content: userText });
        saveHistory(history);

        isWaitingReply = true;
        document.getElementById('wl-ai-send-btn').disabled = true;
        renderChatHistory();

        try {
            let replyText = '';
            if (CHAT_CONFIG.USE_MOCK_BACKEND) {
                replyText = await getMockBotReply(userText);
            } else {
                replyText = await fetchBackendAIReply(history);
            }

            const updated = getHistory();
            updated.push({ role: 'assistant', content: replyText });
            saveHistory(updated);
        } catch (err) {
            const updated = getHistory();
            updated.push({
                role: 'assistant',
                content: getLangPack().errorMsg
            });
            saveHistory(updated);
        } finally {
            isWaitingReply = false;
            document.getElementById('wl-ai-send-btn').disabled = false;
            renderChatHistory();
        }
    }

    async function fetchBackendAIReply(history) {
        const lang = (typeof window.getSiteLang === 'function') ? window.getSiteLang() : 'zh';
        const response = await fetch(CHAT_CONFIG.API_ENDPOINT, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                lang: lang,
                messages: history.slice(-10)
            })
        });

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
        const data = await response.json();
        return data.reply || '';
    }

    function getMockBotReply(question) {
        const lang = (typeof window.getSiteLang === 'function') ? window.getSiteLang() : 'zh';
        return new Promise((resolve) => {
            setTimeout(() => {
                const q = question.toLowerCase();
                if (lang === 'en') {
                    if (q.includes('japan') || q.includes('blossom') || q.includes('autumn')) {
                        resolve('Japan shines in every season! 🍁\n• Spring (Mar–Apr): Early morning walks in Arashiyama, Kyoto.\n• Autumn (Nov): Lake Kawaguchiko Mount Fuji reflections & maple corridor.\nCheck out the "Japan" shelf in Travel Notes for real traveler stories!');
                    } else if (q.includes('island') || q.includes('relax')) {
                        resolve('For a pure slow-living island escape, Ubud in Bali is wonderful! 🌴\nEnjoy floating breakfast overlooking emerald rice terraces and unwind with a traditional herbal spa.');
                    } else if (q.includes('journal') || q.includes('write')) {
                        resolve('Writing a journal is super easy ✍️\n1. Sign in and click "Write My Journal" at the top.\n2. Add your destination, travel dates, and photos.\n3. Decorate with cute travel stickers and publish it to the bookshelf!');
                    } else {
                        resolve(`Got your question: "${question}" ✨\nI am currently in frontend preview mode. Once connected to /api/chat, I can craft custom itineraries for you in English or Chinese!`);
                    }
                } else {
                    if (q.includes('日本') || q.includes('賞花') || q.includes('賞楓')) {
                        resolve('日本四季都非常迷人！🍁\n• 春季（3-4月）：推薦京都嵐山清晨散步與哲學之道賞櫻。\n• 秋季（11月）：推薦山梨河口湖逆富士搭配夜間楓葉迴廊。\n你可以到「旅人手札」切換「日本」書層看看其他旅人的實拍心得喔！');
                    } else if (q.includes('海島') || q.includes('放空')) {
                        resolve('想徹底放空的話，非常推薦「印尼・巴里島烏布」的梯田獨棟 Villa！🌴\n早上在私人泳池享用漂浮早餐，下午體驗傳統草本 SPA，把手機關機好好充電三天兩夜。');
                    } else if (q.includes('手札') || q.includes('日誌') || q.includes('寫')) {
                        resolve('撰寫手札超簡單 ✍️\n1. 先登入會員，點擊頁面右上方的「撰寫我的旅行日誌」。\n2. 填入目的地、旅遊日期，並上傳封面與內文照片。\n3. 還能拖曳可愛的手帳貼紙裝飾書頁，勾選「公開」就會自動上架到旅人書櫃囉！');
                    } else {
                        resolve(`收到你的問題：「${question}」✨\n目前我正處於「前端介面展示模式」，等你把後端 /api/chat 接上後，我就能根據即時資料為你量身規劃完整行程囉！`);
                    }
                }
            }, 750);
        });
    }
})();