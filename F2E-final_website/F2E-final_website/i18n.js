// i18n.js - Wanderlust 全站全自動即時雙語翻譯引擎（精簡標籤與版面優化版）
(function () {
    if (window.__WL_AUTO_I18N_ACTIVE__) return;
    window.__WL_AUTO_I18N_ACTIVE__ = true;

    const LANG_KEY = 'wanderlust_lang';
    const CACHE_KEY = 'wl_auto_trans_cache_en_v3'; // 升級版本號，自動清除舊的過長翻譯快取

    // 記錄每個 DOM 節點的原始中文，切換回繁中時 100% 無損還原
    const origTextMap = new WeakMap();
    const origAttrMap = new WeakMap();

    let transCache = {};
    try {
        transCache = JSON.parse(localStorage.getItem(CACHE_KEY) || '{}');
    } catch (e) {
        transCache = {};
    }

    // 1. 品牌專有名詞、標題與出發地精簡固定譯法（避免單字過長或句型不統一）
    const FIXED_TERMS = {
        '自由行': 'Self-Guided',
        '主題團旅': 'Theme Tours',
        '客製團旅': 'Custom Tours',
        '旅人手札': 'Travel Notes',

        // 主題團旅分類標題（避免出現 snow (snow theme) 重複）
        'flower (賞花主題)': 'Blossom Tours',
        'snow (雪景主題)': 'Snowscape Tours',
        'food (美食主題)': 'Culinary Tours',
        'culture (文化主題)': 'Cultural Tours',
        'others (其他主題)': 'Special Tours',

        // 統一精簡出發地與出發時間
        '台北出發': 'From Taipei',
        '桃園出發': 'From Taoyuan',
        '高雄出發': 'From Kaohsiung',
        '台北/高雄': 'From TPE / KHH',
        '巴塞隆納登船': 'From Barcelona',
        '全年可出發': 'Year-Round',
        '每週出發': 'Weekly',

        // 首頁優惠券與卡片常用字
        '手帳優惠卡': 'Journal Coupons',
        '立減': 'Save',
        '全館行程': 'Sitewide',
        '95 折': '5% OFF',
        '免費': 'Free',
        '5日網卡': '5-Day SIM',
        '領取': 'Claim',
        '已領取': 'Claimed',
        '領取後登入即可跨頁面留存優惠碼': 'Log in after claiming to save codes across pages',
        '當季推薦行程': 'Seasonal Picks',
        '查看詳情': 'View Details',
        '查看行程': 'View Itinerary',
        '客製試算': 'Customize',
        '專人估價': 'Custom Quote',
        '起': 'up',
        '熱門目的地快速探索': 'Popular Destinations',
        '旅人來信與真心好評': 'Traveler Letters & Reviews',

        // 2. 三個頁面（主題團旅、自由行、客製團旅）所有 # 標籤精簡對照表
        '#賞櫻秘境': '#SakuraSpots',
        '#目黑川夜櫻': '#NightSakura',
        '#古都巡禮': '#HistoricTour',
        '#保證入宿二連泊': '#2NightStay',
        '#莊園住宿': '#ManorStay',
        '#酒莊品醇': '#WineTasting',
        '#索村花海': '#LavenderFields',
        '#米其林推薦': '#MichelinPick',
        '#風車村': '#WindmillVillage',
        '#運河遊船': '#CanalCruise',
        '#庫肯霍夫': '#Keukenhof',
        '#單車輕旅行': '#CyclingTour',
        '#秘境點燈': '#WinterLights',
        '#溫泉美食': '#OnsenAndDine',
        '#飛驒和牛': '#HidaBeef',
        '#奧飛驒溫泉': '#OkuhidaOnsen',
        '#古街漫步': '#OldTownWalk',
        '#玻璃屋': '#GlassIgloo',
        '#圓頂玻璃屋': '#GlassIgloo',
        '#雪橇犬': '#HuskySled',
        '#極光雪橇': '#AuroraSled',
        '#破冰船體驗': '#Icebreaker',
        '#跨越北極圈': '#ArcticCircle',
        '#帝王蟹吃到飽': '#KingCrabFeast',
        '#滑雪體驗': '#Skiing',
        '#GARINKO破冰船': '#GarinkoCruise',
        '#小樽音樂盒': '#OtaruMusicBox',
        '#三大名湯': '#TopOnsens',
        '#星級餐廳': '#MichelinDining',
        '#奢華酒店': '#LuxuryStay',
        '#米其林一星': '#1StarMichelin',
        '#無邊際泳池': '#InfinityPool',
        '#泰式頂級SPA': '#LuxuryThaiSpa',
        '#高空酒吧': '#SkyBar',
        '#海鮮燉飯': '#SeafoodPaella',
        '#酒品品鑑': '#WinePairing',
        '#西班牙燉飯': '#SpanishPaella',
        '#Tapas巡禮': '#TapasTour',
        '#高第建築': '#GaudiArt',
        '#CAVA酒莊': '#CavaWinery',
        '#經典茶餐廳': '#LocalCafe',
        '#夜景遊艇': '#NightCruise',
        '#米其林三星': '#3StarMichelin',
        '#半島酒店茶敘': '#PeninsulaTea',
        '#維港夜景': '#VictoriaHarbour',
        '#老字號茶餐廳': '#ClassicCafe',
        '#和服體驗': '#KimonoRental',
        '#茶道研修': '#TeaCeremony',
        '#清水寺': '#KiyomizuDera',
        '#伏見稻荷': '#FushimiInari',
        '#奈良餵鹿': '#NaraDeer',
        '#神殿遺跡': '#AncientTemples',
        '#五星遊輪': '#5StarCruise',
        '#金字塔內參觀': '#InsidePyramids',
        '#五星尼羅河遊輪': '#NileCruise',
        '#人面獅身像': '#GreatSphinx',
        '#帝王谷': '#ValleyOfKings',
        '#世界遺產': '#UNESCOSite',
        '#日出奇景': '#SunriseView',
        '#世界七大奇景': '#WorldWonder',
        '#小吳哥日出': '#AngkorSunrise',
        '#巴戎寺高棉微笑': '#BayonSmiles',
        '#塔普倫寺': '#TaProhm',
        '#蜜月推薦': '#Honeymoon',
        '#全包式服務': '#AllInclusive',
        '#水上屋連泊': '#WaterVilla',
        '#全包式AI服務': '#AllInclusive',
        '#水飛體驗': '#SeaplaneRide',
        '#浮潛尋鯨鯊': '#WhaleSharkDive',
        '#帳篷酒店': '#SafariCamp',
        '#Safari四輪驅動': '#4WDSafari',
        '#馬賽馬拉': '#MaasaiMara',
        '#帳篷渡假村': '#LuxuryCamp',
        '#大遷徙震撼': '#GreatMigration',
        '#多國之旅': '#MultiCountry',
        '#甲板娛樂': '#DeckFun',
        '#陽台艙房': '#BalconyCabin',
        '#多國精華巡禮': '#MedHighlights',
        '#全天候百匯': '#AllDayBuffet',
        '#百老匯劇院': '#BroadwayShow',
        '#主題團旅': '#ThemedTours',

        // 自由行頁面標籤
        '#含早餐': '#BreakfastIncl',
        '#地鐵站直達': '#NearSubway',
        '#私人泳池': '#PrivatePool',
        '#含接送': '#TransferIncl',
        '#無敵海景': '#OceanView',
        '#贈網卡': '#FreeSIM',
        '#傳統町家': '#MachiyaStay',
        '#含租車': '#CarRental',
        '#包含租車': '#CarRental',
        '#一泊二食': '#HalfBoard',
        '#商圈核心': '#CityCenter',
        '#贈交通卡': '#TransitCard',
        '#頂樓泳池': '#RooftopPool',
        '#含泰式SPA': '#ThaiSpa',
        '#鐵塔房型': '#EiffelView',
        '#羅浮宮門票': '#LouvreTicket',
        '#含下午茶': '#AfternoonTea',
        '#地鐵通票': '#TubePass',
        '#百老匯票券': '#BroadwayShow',
        '#景點通行證': '#CityPass',
        '#頭等火車票': '#1stClassRail',
        '#山景木屋': '#AlpineChalet',
        '#四驅車租用': '#4WDRental',
        '#藍湖門票': '#BlueLagoon',
        '#海景第一排': '#Oceanfront',
        '#遊艇浮潛': '#YachtSnorkel',
        '#晚餐巡航': '#DinnerCruise',
        '#貢多拉體驗': '#GondolaRide',
        '#水上巴士票': '#VaporettoPass',
        '#專業導覽': '#GuidedTour',
        '#衝浪課程': '#SurfLessons',
        '#海景陽台': '#OceanBalcony',
        '#沙漠衝沙': '#DesertSafari',
        '#高空觀景台': '#SkyDeck',
        '#自由行機加酒': '#FlightAndHotel',

        // 客製團旅頁面標籤
        '#晚宴安排': '#GalaDinner',
        '#專屬包機': '#PrivateCharter',
        '#專屬導遊': '#PrivateGuide',
        '#無障礙行程': '#Accessible',
        '#大師作品': '#Masterpieces',
        '#學術交流': '#StudyTour',
        '#泰式SPA': '#ThaiSpa',
        '#高空酒吧包場': '#SkyBarVenue',
        '#全包式頭等艙': '#AllInclusive1st',
        '#山景景觀飯店': '#AlpineHotel',
        '#保姆車全接送': '#PrivateVan',
        '#水族館VIP導覽': '#AquariumVIP'
    };

    function saveCache() {
        try {
            localStorage.setItem(CACHE_KEY, JSON.stringify(transCache));
        } catch (e) { /* 忽略容量上限 */ }
    }

    function isEnglishMode() {
        const lang = localStorage.getItem(LANG_KEY) || 'zh';
        return lang === 'en' || lang.startsWith('en');
    }

    function hasChinese(str) {
        return /[\u4e00-\u9fa5]/.test(str);
    }

    // 將未在字典中的新 #標籤 自動格式化為最多 2 個單字的緊湊駝峰標籤（避免換行）
    function formatCompactHashtag(enText) {
        const words = enText
            .replace(/[^a-zA-Z0-9\s]/g, '')
            .trim()
            .split(/\s+/)
            .filter(Boolean)
            .slice(0, 2);
        if (words.length === 0) return '#Travel';
        return '#' + words.map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join('');
    }

    // 批次呼叫自動翻譯服務
    async function batchTranslateToEn(texts) {
        const unique = [...new Set(texts)].filter(t => t && hasChinese(t) && !transCache[t]);
        if (unique.length === 0) return;

        const batches = [];
        let currentBatch = [];
        let currentLen = 0;

        for (const t of unique) {
            if (currentLen + t.length > 1200 && currentBatch.length > 0) {
                batches.push(currentBatch);
                currentBatch = [];
                currentLen = 0;
            }
            currentBatch.push(t);
            currentLen += t.length + 6;
        }
        if (currentBatch.length > 0) batches.push(currentBatch);

        const DELIM = '\n[[[WL_SEP]]]\n';

        for (const batch of batches) {
            if (!isEnglishMode()) return;
            try {
                // 若是 # 開頭的標籤，先去除 # 再送去翻譯，避免翻譯引擎卡住吐出簡體字
                const cleanBatch = batch.map(t => t.startsWith('#') ? t.slice(1) : t);
                const payload = cleanBatch.join(DELIM);
                const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=zh-TW&tl=en&dt=t&q=${encodeURIComponent(payload)}`;
                const res = await fetch(url);
                if (!res.ok) continue;

                const data = await res.json();
                const fullTranslated = (data[0] || []).map(part => part[0]).join('');
                const parts = fullTranslated.split(/\s*\[\[\[WL_SEP\]\]\]\s*/);

                batch.forEach((orig, idx) => {
                    let translated = (parts[idx] || '').trim();
                    if (translated) {
                        if (orig.startsWith('#')) {
                            translated = formatCompactHashtag(translated);
                        }
                        transCache[orig] = translated;
                    }
                });
                saveCache();
            } catch (err) {
                console.warn('Auto-translate batch skipped:', err);
            }
        }
    }

    let isApplying = false;
    let pendingTimer = null;

    function collectAndApply(root = document.body) {
        if (!root || isApplying) return;
        const toEn = isEnglishMode();

        if (!toEn) {
            // === 切換回繁體中文：100% 從 WeakMap 還原原始資料 ===
            isApplying = true;
            try {
                const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
                let node;
                while ((node = walker.nextNode())) {
                    if (origTextMap.has(node)) {
                        const orig = origTextMap.get(node);
                        if (node.nodeValue !== orig) node.nodeValue = orig;
                    }
                }
                if (root.querySelectorAll) {
                    root.querySelectorAll('[placeholder], [title]').forEach(el => {
                        const saved = origAttrMap.get(el);
                        if (!saved) return;
                        if (saved.placeholder !== undefined) el.setAttribute('placeholder', saved.placeholder);
                        if (saved.title !== undefined) el.setAttribute('title', saved.title);
                    });
                }
            } finally {
                isApplying = false;
            }
            return;
        }

        // === 英文模式：收集所有需要翻譯的 Text Node 與屬性 ===
        const textTargets = [];
        const attrTargets = [];
        const textsToFetch = [];

        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
        let node;
        while ((node = walker.nextNode())) {
            const parent = node.parentElement;
            if (!parent) continue;
            const tag = parent.tagName;
            if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT') continue;
            // Header 與客服機器人已由 auth.js 處理，跳過避免重複
            if (parent.closest('#header-container') || parent.closest('#wl-ai-assistant-root')) continue;

            const cur = node.nodeValue;
            if (!cur || !cur.trim()) continue;

            if (hasChinese(cur)) {
                origTextMap.set(node, cur);
            }
            const orig = origTextMap.get(node);
            if (!orig || !hasChinese(orig)) continue;

            const trimmed = orig.trim();
            textTargets.push({ node, orig, trimmed });

            if (FIXED_TERMS[trimmed]) {
                transCache[trimmed] = FIXED_TERMS[trimmed];
            } else if (!transCache[trimmed]) {
                textsToFetch.push(trimmed);
            }
        }

        if (root.querySelectorAll) {
            root.querySelectorAll('[placeholder], [title]').forEach(el => {
                if (el.closest('#header-container') || el.closest('#wl-ai-assistant-root')) return;
                const saved = origAttrMap.get(el) || {};

                ['placeholder', 'title'].forEach(attr => {
                    if (!el.hasAttribute(attr)) return;
                    const curVal = el.getAttribute(attr);
                    if (hasChinese(curVal)) saved[attr] = curVal;
                    const origVal = saved[attr];
                    if (origVal && hasChinese(origVal)) {
                        const trimmed = origVal.trim();
                        attrTargets.push({ el, attr, origVal, trimmed });
                        if (FIXED_TERMS[trimmed]) {
                            transCache[trimmed] = FIXED_TERMS[trimmed];
                        } else if (!transCache[trimmed]) {
                            textsToFetch.push(trimmed);
                        }
                    }
                });
                origAttrMap.set(el, saved);
            });
        }

        applyFromCache(textTargets, attrTargets);

        if (textsToFetch.length > 0) {
            batchTranslateToEn(textsToFetch).then(() => {
                if (isEnglishMode()) {
                    applyFromCache(textTargets, attrTargets);
                }
            });
        }
    }

    function applyFromCache(textTargets, attrTargets) {
        isApplying = true;
        try {
            textTargets.forEach(({ node, orig, trimmed }) => {
                const en = transCache[trimmed];
                if (en && node.isConnected) {
                    const nextVal = orig.replace(trimmed, en);
                    if (node.nodeValue !== nextVal) node.nodeValue = nextVal;
                }
            });
            attrTargets.forEach(({ el, attr, origVal, trimmed }) => {
                const en = transCache[trimmed];
                if (en && el.isConnected) {
                    el.setAttribute(attr, origVal.replace(trimmed, en));
                }
            });
        } finally {
            isApplying = false;
        }
    }

    function scheduleFullScan() {
        clearTimeout(pendingTimer);
        pendingTimer = setTimeout(() => collectAndApply(document.body), 80);
    }

    window.addEventListener('wanderlust:langchange', () => {
        collectAndApply(document.body);
    });

    function init() {
        if (isEnglishMode()) {
            collectAndApply(document.body);
        }

        const observer = new MutationObserver(() => {
            if (isApplying || !isEnglishMode()) return;
            scheduleFullScan();
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true,
            characterData: true
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();