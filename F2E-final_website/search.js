// ==========================================
// 全站共用模組: 統一行程資料庫 (31 筆全站行程) + 團旅詳情 + 單向階層同義詞搜尋
// ==========================================

window.SEARCH_SYNONYMS = {
    // 國家/大區域 -> 單向向下擴充子城市與常見別名（避免搜小城市反向撈出整個大洲）
    '日本': ['日本', '東京', '大阪', '京都', '奈良', '北海道', '札幌', '小樽', '美瑛', '沖繩', '關西', '關東', '東北', '飛驒', '高山', '白川鄉', '銀山溫泉'],
    '關西': ['關西', '大阪', '京都', '奈良', '環球影城', 'USJ', '清水寺'],
    '關東': ['關東', '東京', '新宿', '目黑川', '富士山'],
    '北海道': ['北海道', '札幌', '小樽', '美瑛', '破冰船', '帝王蟹'],
    '韓國': ['韓國', '首爾', '釜山', '濟州島', '明洞', '弘大', '韓風'],
    '泰國': ['泰國', '曼谷', '清邁', '芭達雅', '普吉島', '皮皮島', '洽圖洽'],
    '印尼': ['印尼', '峇里島', '巴里島', '巴厘島', '烏布', '水明漾'],
    '峇里島': ['峇里島', '巴里島', '巴厘島', '印尼', '烏布', '水明漾'],
    '巴里島': ['峇里島', '巴里島', '巴厘島', '印尼', '烏布', '水明漾'],
    '巴厘島': ['峇里島', '巴里島', '巴厘島', '印尼', '烏布', '水明漾'],
    '新加坡': ['新加坡', '濱海灣', '聖淘沙', '魚尾獅'],
    '香港': ['香港', '維多利亞港', '半島酒店', '港點', '港澳'],
    '柬埔寨': ['柬埔寨', '吳哥窟', '暹粒', '高棉'],
    '東南亞': ['東南亞', '泰國', '曼谷', '新加坡', '峇里島', '巴里島', '柬埔寨', '吳哥窟'],
    '澳洲': ['澳洲', '雪梨', '藍山', '歌劇院', '大洋洲'],
    '大洋洲': ['大洋洲', '澳洲', '雪梨'],
    '歐洲': ['歐洲', '法國', '巴黎', '普羅旺斯', '荷蘭', '阿姆斯特丹', '庫肯霍夫', '羊角村', '芬蘭', '羅瓦涅米', '西班牙', '巴塞隆納', '瑞士', '蘇黎世', '少女峰', '冰島', '英國', '倫敦', '丹麥', '瑞典', '北歐', '地中海'],
    '北歐': ['北歐', '芬蘭', '羅瓦涅米', '冰島', '丹麥', '瑞典'],
    '法國': ['法國', '巴黎', '普羅旺斯', '尼斯', '蔚藍海岸'],
    '英國': ['英國', '倫敦', '大英博物館', '泰晤士河'],
    '荷蘭': ['荷蘭', '阿姆斯特丹', '庫肯霍夫', '羊角村', '鬱金香'],
    '西班牙': ['西班牙', '巴塞隆納', '高第', 'Tapas'],
    '瑞士': ['瑞士', '蘇黎世', '少女峰', '冰河列車', '阿爾卑斯山'],
    '冰島': ['冰島', '藍湖溫泉', '極光', '歐若拉'],
    '芬蘭': ['芬蘭', '羅瓦涅米', '聖誕老人村', '極光', '玻璃屋'],
    '美洲': ['美洲', '北美', '美國', '紐約', '夏威夷', '加拿大', '溫哥華', '班夫'],
    '北美': ['北美', '美國', '紐約', '夏威夷', '加拿大', '溫哥華', '班夫'],
    '美國': ['美國', '夏威夷', '紐約', '威基基'],
    '加拿大': ['加拿大', '溫哥華', '班夫', '洛磯山脈'],
    '中東': ['中東', '杜拜', '迪拜', '埃及', '開羅'],
    '杜拜': ['杜拜', '迪拜'],
    '迪拜': ['杜拜', '迪拜'],
    '埃及': ['埃及', '開羅', '金字塔', '尼羅河'],
    '非洲': ['非洲', '肯亞', '馬賽馬拉', '埃及', '開羅'],
    '環球影城': ['環球影城', 'USJ', '大阪'],
    'USJ': ['USJ', '環球影城', '大阪'],
    '極光': ['極光', '歐若拉', '芬蘭', '冰島', '羅瓦涅米']
};

window.expandSearchTerms = function(searchTerms) {
    let expanded = [];
    searchTerms.forEach(term => {
        const cleanTerm = term.trim();
        if (!cleanTerm) return;
        expanded.push(cleanTerm);

        // 精準命中同義詞鍵值，或輸入詞完整包含鍵值（例如「去日本玩」包含「日本」）
        Object.keys(window.SEARCH_SYNONYMS).forEach(key => {
            if (cleanTerm.toLowerCase() === key.toLowerCase() || (key.length >= 2 && cleanTerm.toLowerCase().includes(key.toLowerCase()))) {
                expanded = expanded.concat(window.SEARCH_SYNONYMS[key]);
            }
        });
    });
    return [...new Set(expanded)];
};

// 全站主題團旅多日詳細行程字典 (16 筆)
window.TOUR_FULL_DETAILS = {
    'flower-1': {
        city: '台北出發',
        tags: ['#賞櫻秘境', '#目黑川夜櫻', '#古都巡禮', '#保證入宿二連泊'],
        dates: [
            { date: '2026/03/28 (六)', status: '即將完售', price: 36800 },
            { date: '2026/04/02 (四)', status: '最佳花期', price: 38800 },
            { date: '2026/04/08 (三)', status: '熱銷中', price: 35300 }
        ],
        timeline: [
            { day: 'Day 1', title: '桃園空港 ➔ 東京成田 ➔ 飯店 Check-in ➔ 夜漫目黑川粉紅櫻花隧道', desc: '搭乘豪華客機前往東京，抵達後開展櫻花季序幕，走訪東京第一夜櫻名所目黑川。' },
            { day: 'Day 2', title: '上野恩賜公園賞櫻 ➔ 新宿御苑庭園 ➔ 淺草觀音寺與隅田公園櫻花搭景', desc: '體驗滿開櫻花林下的日式野餐氛圍，欣賞各式不同品種之櫻花競相綻放。' },
            { day: 'Day 3', title: '富士山河口湖櫻花祭 ➔ 新倉山淺間公園遠眺富士山櫻景 ➔ 溫泉飯店極味料理', desc: '前往經典富士山賞櫻秘境，晚上安排溫泉名湯泡湯洗滌身心。' },
            { day: 'Day 4', title: '全日自由活動（推薦：銀座購物 或 東京迪士尼樂園櫻花季特別活動）', desc: '自由探索東京繁華街道或享用頂級和牛燒肉料理。' },
            { day: 'Day 5', title: '明治神宮外苑漫步 ➔ 成田空港 ➔ 返回台北', desc: '選購精緻伴手禮後專車前往空港，結束難忘的東京賞櫻之旅。' }
        ]
    },
    'flower-2': {
        city: '台北出發',
        tags: ['#莊園住宿', '#酒莊品醇', '#索村花海', '#米其林推薦'],
        dates: [
            { date: '2026/06/15 (一)', status: '預約中', price: 72000 },
            { date: '2026/07/01 (三)', status: '盛花期', price: 75500 }
        ],
        timeline: [
            { day: 'Day 1-2', title: '台北 ➔ 尼斯 ➔ 蔚藍海岸漫步 ➔ 聖保羅藝術山城', desc: '飛抵南法度假勝地尼斯，感受地中海溫暖陽光與山城藝術氣息。' },
            { day: 'Day 3-4', title: '瓦朗索爾薰衣草高原 ➔ 索村秘境花田 ➔ 古法精油工作坊', desc: '置身無邊無際紫色薰衣草花海，體驗南法浪漫鄉村步調。' },
            { day: 'Day 5-6', title: '亞維農教皇宮 ➔ 教皇新堡酒莊品鑑隆河頂級佳釀 ➔ 石頭城', desc: '巡禮古老城堡與世界遺產，品嚐優雅精緻的普羅旺斯風味料理。' },
            { day: 'Day 7-8', title: '馬賽港灣漫步 ➔ 機場 ➔ 台北', desc: '帶著滿滿的花香與回憶返抵國門。' }
        ]
    },
    'flower-3': {
        city: '桃園出發',
        tags: ['#風車村', '#運河遊船', '#庫肯霍夫', '#單車輕旅行'],
        dates: [
            { date: '2026/04/12 (日)', status: '熱銷中', price: 65500 },
            { date: '2026/04/25 (六)', status: '即將完售', price: 67300 }
        ],
        timeline: [
            { day: 'Day 1-2', title: '桃園 ➔ 阿姆斯特丹 ➔ 羊角村玻璃船悠遊水鄉秘境', desc: '抵達後前往「綠色威尼斯」羊角村，安排乘坐平底木船穿越蘆葦屋。' },
            { day: 'Day 3-4', title: '庫肯霍夫鬱金香公園 ➔ 花田單車輕騎體驗 ➔ 扎安斯斯漢斯風車村', desc: '探索百萬株鬱金香綻放的公園，騎行於繽紛花海農田間。' },
            { day: 'Day 5-7', title: '阿姆斯特丹運河巡航 ➔ 梵谷博物館 ➔ 返回桃園', desc: '參觀名畫珍藏，品嚐荷蘭煎餅與起司，畫下完美句點。' }
        ]
    },
    'snow-1': {
        city: '台北出發',
        tags: ['#秘境點燈', '#飛驒和牛', '#奧飛驒溫泉', '#古街漫步'],
        dates: [
            { date: '2026/12/20 (日)', status: '熱銷中', price: 42000 },
            { date: '2027/01/15 (五)', status: '限定點燈梯次', price: 46000 }
        ],
        timeline: [
            { day: 'Day 1', title: '台北 ➔ 中部國際空港 ➔ 飛驒高山老街散策', desc: '走訪「飛驒小京都」三町古街，品嚐現烤飛驒和牛握壽司。' },
            { day: 'Day 2', title: '世界遺產白川鄉合掌村 ➔ 夜間夜雪特別點燈儀式（保證入場）', desc: '宛如走進童話雪水晶球，親臨一年僅數夜的白川鄉浪漫點燈。' },
            { day: 'Day 3', title: '新穗高雙層纜車 ➔ 360度雪白阿爾卑斯連峰展望台 ➔ 露天溫泉', desc: '搭乘纜車穿梭雪白樹冰世界，晚間享用飛驒牛會席料理。' },
            { day: 'Day 4-5', title: '金澤兼六園雪吊絕景 ➔ 名古屋榮町購物 ➔ 台北', desc: '感受日本三大名園之冬日雪景，輕鬆採買伴手禮。' }
        ]
    },
    'snow-2': {
        city: '台北出發',
        tags: ['#圓頂玻璃屋', '#極光雪橇', '#破冰船體驗', '#跨越北極圈'],
        dates: [
            { date: '2026/11/18 (三)', status: '開放預約', price: 128000 },
            { date: '2026/12/24 (四)', status: '聖誕狂歡節', price: 136500 }
        ],
        timeline: [
            { day: 'Day 1-2', title: '台北 ➔ 赫爾辛基 ➔ 轉機至羅瓦涅米 ➔ 跨越北極圈證書', desc: '前往拉普蘭夢幻雪原，拜訪真正的聖誕老人並寄出極地明信片。' },
            { day: 'Day 3-4', title: '哈士奇犬拉雪橇 ➔ 馴鹿極光尋蹤 ➔ 入住全景玻璃穹頂屋', desc: '躺在溫暖的玻璃屋床舖上，仰望滿天星斗與舞動的璀璨綠色極光。' },
            { day: 'Day 5-8', title: '桑普號破冰船體驗 ➔ 極地冰浮 ➔ 赫爾辛基市區巡禮 ➔ 台北', desc: '穿上特殊防寒衣浮於冰海之中，感受極致極地冒險。' }
        ]
    },
    'snow-3': {
        city: '高雄出發',
        tags: ['#帝王蟹吃到飽', '#GARINKO破冰船', '#小樽音樂盒', '#三大名湯'],
        dates: [
            { date: '2026/12/10 (四)', status: '熱銷中', price: 48900 },
            { date: '2027/01/20 (三)', status: '流冰高峰期', price: 51400 }
        ],
        timeline: [
            { day: 'Day 1-2', title: '高雄 ➔ 新千歲 ➔ 浪漫小樽運河 ➔ 北一硝子館與音樂館', desc: '感受瓦斯燈映照下的運河浪漫雪景，品嚐夢幻甜點 LeTAO 蛋糕。' },
            { day: 'Day 3-5', title: '紋別GARINKO號破冰船 ➔ 旭山動物園企鵝散步 ➔ 札幌大通公園 ➔ 高雄', desc: '震撼切碎鄂霍次克海流冰，觀賞可愛企鵝雪地上遊行。' }
        ]
    },
    'snow-4': {
        city: '台北出發',
        tags: ['#極光玻璃屋', '#藍湖溫泉', '#黃金圈瀑布', '#冰川健行'],
        dates: [
            { date: '2026/11/25 (三)', status: '極光大爆發期', price: 128000 },
            { date: '2027/02/10 (三)', status: '熱銷中', price: 132000 }
        ],
        timeline: [
            { day: 'Day 1-2', title: '台北 ➔ 雷克雅維克 ➔ 藍湖地熱溫泉體驗', desc: '浸泡在乳藍色火山地熱礦物溫泉中，洗去長途飛行疲憊。' },
            { day: 'Day 3-5', title: '黃金圈間歇泉 ➔ 傑古沙龍冰河湖 ➔ 瓦特納冰川健行', desc: '深入冰與火之國度，近距離觸摸千年藍色冰洞奇景。' },
            { day: 'Day 6-8', title: '極光玻璃屋守候歐若拉 ➔ 雷克雅維克市區漫遊 ➔ 台北', desc: '遠離光害入住全景玻璃屋，捕捉幸福綠色極光舞動瞬間。' }
        ]
    },
    'food-1': {
        city: '台北出發',
        tags: ['#米其林一星', '#無邊際泳池', '#泰式頂級SPA', '#高空酒吧'],
        dates: [
            { date: '2026/05/10 (日)', status: '天天出發', price: 28500 },
            { date: '2026/06/18 (四)', status: '熱銷中', price: 29500 }
        ],
        timeline: [
            { day: 'Day 1-2', title: '台北 ➔ 曼谷 ➔ 米其林推薦泰式料理 ➔ 昭披耶河奢華遊艇晚餐', desc: '入住五星級奢華飯店，享用精緻泰國皇室風格美饌。' },
            { day: 'Day 3-5', title: 'Divana 頂級貴婦 SPA ➔ 高空 360 度觀景酒吧 ➔ ICONSIAM ➔ 台北', desc: '放鬆身心體驗全套香氛按摩，享受時尚泰國漫旅。' }
        ]
    },
    'food-2': {
        city: '台北出發',
        tags: ['#西班牙燉飯', '#Tapas巡禮', '#高第建築', '#CAVA酒莊'],
        dates: [
            { date: '2026/05/20 (三)', status: '熱銷中', price: 78000 },
            { date: '2026/09/15 (二)', status: '葡萄採收季', price: 81000 }
        ],
        timeline: [
            { day: 'Day 1-7', title: '聖家堂 ➔ 奎爾公園 ➔ 蘭布拉大道老饕 Tapas 吧 ➔ CAVA 氣泡酒莊', desc: '沉浸在高第建築狂想中，邊品嚐頂級伊比利火腿與香濃海鮮燉飯。' }
        ]
    },
    'food-3': {
        city: '台北/高雄',
        tags: ['#米其林三星', '#半島酒店茶敘', '#維港夜景', '#老字號茶餐廳'],
        dates: [
            { date: '2026/04/17 (五)', status: '週末出發', price: 16800 },
            { date: '2026/05/01 (五)', status: '連假熱門', price: 19000 }
        ],
        timeline: [
            { day: 'Day 1-3', title: '飛往香港 ➔ 龍景軒港點饗宴 ➔ 半島酒店經典英式下午茶 ➔ 維港天星小輪', desc: '舌尖上的香港饕客之旅，品嚐燒鵝、流沙包與道地鴛鴦奶茶。' }
        ]
    },
    'culture-1': {
        city: '台北出發',
        tags: ['#和服體驗', '#清水寺', '#伏見稻荷', '#奈良餵鹿'],
        dates: [
            { date: '2026/04/15 (三)', status: '熱銷中', price: 34000 },
            { date: '2026/05/10 (日)', status: '綠意新綠', price: 33000 }
        ],
        timeline: [
            { day: 'Day 1-5', title: '關西空港 ➔ 京都和服體驗 ➔ 清水寺 ➔ 千本鳥居 ➔ 奈良公園東大寺', desc: '換上正統和服穿梭古色古香的石板街道，親身體驗千年文化歷史沉澱。' }
        ]
    },
    'culture-2': {
        city: '台北出發',
        tags: ['#金字塔內參觀', '#五星尼羅河遊輪', '#人面獅身像', '#帝王谷'],
        dates: [
            { date: '2026/10/12 (一)', status: '涼爽旺季', price: 96000 },
            { date: '2026/11/05 (四)', status: '預約中', price: 97500 }
        ],
        timeline: [
            { day: 'Day 1-10', title: '開羅 ➔ 吉薩金字塔群 ➔ 埃及博物館 ➔ 亞斯文登尼羅河遊輪 ➔ 阿布辛貝神殿', desc: '乘坐五星級豪華遊輪沿尼羅河漂流，揭開四千年古埃及神秘法老面紗。' }
        ]
    },
    'culture-3': {
        city: '台北出發',
        tags: ['#世界七大奇景', '#小吳哥日出', '#巴戎寺高棉微笑', '#塔普倫寺'],
        dates: [
            { date: '2026/06/05 (五)', status: '天天出發', price: 29900 },
            { date: '2026/08/14 (五)', status: '熱銷中', price: 30700 }
        ],
        timeline: [
            { day: 'Day 1-5', title: '暹粒 ➔ 大吳哥城高棉的微笑 ➔ 塔普倫寺探秘 ➔ 小吳哥窟日出美景', desc: '感受石雕藝術頂峰與古老石窟被巨樹盤根錯節的驚嘆景致。' }
        ]
    },
    'others-1': {
        city: '台北出發',
        tags: ['#水上屋連泊', '#全包式AI服務', '#水飛體驗', '#浮潛尋鯨鯊'],
        dates: [
            { date: '2026/05/01 (五)', status: '蜜月首選', price: 115000 },
            { date: '2026/07/15 (三)', status: '熱銷中', price: 119000 }
        ],
        timeline: [
            { day: 'Day 1-6', title: '台北 ➔ 馬爾地夫 ➔ 水上飛機前往度假島 ➔ 水上Villa自由浮潛', desc: '沉浸在蒂芙尼藍色海洋中，獨享私人家用泳池與無限量星級美食饗宴。' }
        ]
    },
    'others-2': {
        city: '台北出發',
        tags: ['#Safari四輪驅動', '#馬賽馬拉', '#帳篷渡假村', '#大遷徙震撼'],
        dates: [
            { date: '2026/07/20 (一)', status: '遷徙黃金期', price: 145000 },
            { date: '2026/08/10 (一)', status: '即將完售', price: 151500 }
        ],
        timeline: [
            { day: 'Day 1-9', title: '奈洛比 ➔ 馬賽馬拉保護區 ➔ 追尋非洲五霸 Big 5 ➔ 瑪拉河牛羚渡河', desc: '乘坐吉普車親眼目睹百萬野生動物大遷徙橫渡狂暴河流的生命壯舉。' }
        ]
    },
    'others-3': {
        city: '巴塞隆納登船',
        tags: ['#陽台艙房', '#多國精華巡禮', '#全天候百匯', '#百老匯劇院'],
        dates: [
            { date: '2026/06/10 (三)', status: '熱銷中', price: 108000 },
            { date: '2026/08/01 (六)', status: '暑期熱門', price: 113000 }
        ],
        timeline: [
            { day: 'Day 1-11', title: '巴塞隆納 ➔ 馬賽 ➔ 熱那亞 ➔ 羅馬 ➔ 帕爾馬 ➔ 巴塞隆納', desc: '一晚解鎖一個地中海名城，免去搬行李勞頓，享受船上奢華娛樂與豐富美食。' }
        ]
    }
};

// ==========================================
// 全站共用模組: 統一行程資料庫 (31 筆全站行程) + 團旅詳情 + 單向階層同義詞搜尋
// ==========================================

window.SEARCH_SYNONYMS = {
    // 國家/大區域 -> 單向向下擴充子城市與常見別名（避免搜小城市反向撈出整個大洲）
    '日本': ['日本', '東京', '大阪', '京都', '奈良', '北海道', '札幌', '小樽', '美瑛', '沖繩', '關西', '關東', '東北', '飛驒', '高山', '白川鄉', '銀山溫泉'],
    '關西': ['關西', '大阪', '京都', '奈良', '環球影城', 'USJ', '清水寺'],
    '關東': ['關東', '東京', '新宿', '目黑川', '富士山'],
    '北海道': ['北海道', '札幌', '小樽', '美瑛', '破冰船', '帝王蟹'],
    '韓國': ['韓國', '首爾', '釜山', '濟州島', '明洞', '弘大', '韓風'],
    '泰國': ['泰國', '曼谷', '清邁', '芭達雅', '普吉島', '皮皮島', '洽圖洽'],
    '印尼': ['印尼', '峇里島', '巴里島', '巴厘島', '烏布', '水明漾'],
    '峇里島': ['峇里島', '巴里島', '巴厘島', '印尼', '烏布', '水明漾'],
    '巴里島': ['峇里島', '巴里島', '巴厘島', '印尼', '烏布', '水明漾'],
    '巴厘島': ['峇里島', '巴里島', '巴厘島', '印尼', '烏布', '水明漾'],
    '新加坡': ['新加坡', '濱海灣', '聖淘沙', '魚尾獅'],
    '香港': ['香港', '維多利亞港', '半島酒店', '港點', '港澳'],
    '柬埔寨': ['柬埔寨', '吳哥窟', '暹粒', '高棉'],
    '東南亞': ['東南亞', '泰國', '曼谷', '新加坡', '峇里島', '巴里島', '柬埔寨', '吳哥窟'],
    '澳洲': ['澳洲', '雪梨', '藍山', '歌劇院', '大洋洲'],
    '大洋洲': ['大洋洲', '澳洲', '雪梨'],
    '歐洲': ['歐洲', '法國', '巴黎', '普羅旺斯', '荷蘭', '阿姆斯特丹', '庫肯霍夫', '羊角村', '芬蘭', '羅瓦涅米', '西班牙', '巴塞隆納', '瑞士', '蘇黎世', '少女峰', '冰島', '英國', '倫敦', '丹麥', '瑞典', '北歐', '地中海'],
    '北歐': ['北歐', '芬蘭', '羅瓦涅米', '冰島', '丹麥', '瑞典'],
    '法國': ['法國', '巴黎', '普羅旺斯', '尼斯', '蔚藍海岸'],
    '英國': ['英國', '倫敦', '大英博物館', '泰晤士河'],
    '荷蘭': ['荷蘭', '阿姆斯特丹', '庫肯霍夫', '羊角村', '鬱金香'],
    '西班牙': ['西班牙', '巴塞隆納', '高第', 'Tapas'],
    '瑞士': ['瑞士', '蘇黎世', '少女峰', '冰河列車', '阿爾卑斯山'],
    '冰島': ['冰島', '藍湖溫泉', '雷克雅維克', '黃金圈', '傑古沙龍'],
    '芬蘭': ['芬蘭', '羅瓦涅米', '聖誕老人村', '赫爾辛基', '拉普蘭'],
    '美洲': ['美洲', '北美', '美國', '紐約', '夏威夷', '加拿大', '溫哥華', '班夫'],
    '北美': ['北美', '美國', '紐約', '夏威夷', '加拿大', '溫哥華', '班夫'],
    '美國': ['美國', '夏威夷', '紐約', '威基基'],
    '加拿大': ['加拿大', '溫哥華', '班夫', '洛磯山脈'],
    '中東': ['中東', '杜拜', '迪拜', '埃及', '開羅'],
    '杜拜': ['杜拜', '迪拜'],
    '迪拜': ['杜拜', '迪拜'],
    '埃及': ['埃及', '開羅', '金字塔', '尼羅河'],
    '非洲': ['非洲', '肯亞', '馬賽馬拉', '埃及', '開羅'],
    '環球影城': ['環球影城', 'USJ', '大阪'],
    'USJ': ['USJ', '環球影城', '大阪'],
    '極光': ['極光', '歐若拉', '芬蘭', '冰島', '羅瓦涅米']
};

window.expandSearchTerms = function(searchTerms) {
    let expanded = [];
    searchTerms.forEach(term => {
        const cleanTerm = term.trim();
        if (!cleanTerm) return;
        expanded.push(cleanTerm);

        // 精準命中同義詞鍵值，或輸入詞完整包含鍵值（例如「去日本玩」包含「日本」）
        Object.keys(window.SEARCH_SYNONYMS).forEach(key => {
            if (cleanTerm.toLowerCase() === key.toLowerCase() || (key.length >= 2 && cleanTerm.toLowerCase().includes(key.toLowerCase()))) {
                expanded = expanded.concat(window.SEARCH_SYNONYMS[key]);
            }
        });
    });
    return [...new Set(expanded)];
};

// 全站主題團旅多日詳細行程字典 (16 筆)
window.TOUR_FULL_DETAILS = {
    'flower-1': {
        city: '台北出發',
        tags: ['#賞櫻秘境', '#目黑川夜櫻', '#古都巡禮', '#保證入宿二連泊'],
        dates: [
            { date: '2026/03/28 (六)', status: '即將完售', price: 36800 },
            { date: '2026/04/02 (四)', status: '最佳花期', price: 38800 },
            { date: '2026/04/08 (三)', status: '熱銷中', price: 35300 }
        ],
        timeline: [
            { day: 'Day 1', title: '桃園空港 ➔ 東京成田 ➔ 飯店 Check-in ➔ 夜漫目黑川粉紅櫻花隧道', desc: '搭乘豪華客機前往東京，抵達後開展櫻花季序幕，走訪東京第一夜櫻名所目黑川。' },
            { day: 'Day 2', title: '上野恩賜公園賞櫻 ➔ 新宿御苑庭園 ➔ 淺草觀音寺與隅田公園櫻花搭景', desc: '體驗滿開櫻花林下的日式野餐氛圍，欣賞各式不同品種之櫻花競相綻放。' },
            { day: 'Day 3', title: '富士山河口湖櫻花祭 ➔ 新倉山淺間公園遠眺富士山櫻景 ➔ 溫泉飯店極味料理', desc: '前往經典富士山賞櫻秘境，晚上安排溫泉名湯泡湯洗滌身心。' },
            { day: 'Day 4', title: '全日自由活動（推薦：銀座購物 或 東京迪士尼樂園櫻花季特別活動）', desc: '自由探索東京繁華街道或享用頂級和牛燒肉料理。' },
            { day: 'Day 5', title: '明治神宮外苑漫步 ➔ 成田空港 ➔ 返回台北', desc: '選購精緻伴手禮後專車前往空港，結束難忘的東京賞櫻之旅。' }
        ]
    },
    'flower-2': {
        city: '台北出發',
        tags: ['#莊園住宿', '#酒莊品醇', '#索村花海', '#米其林推薦'],
        dates: [
            { date: '2026/06/15 (一)', status: '預約中', price: 72000 },
            { date: '2026/07/01 (三)', status: '盛花期', price: 75500 }
        ],
        timeline: [
            { day: 'Day 1-2', title: '台北 ➔ 尼斯 ➔ 蔚藍海岸漫步 ➔ 聖保羅藝術山城', desc: '飛抵南法度假勝地尼斯，感受地中海溫暖陽光與山城藝術氣息。' },
            { day: 'Day 3-4', title: '瓦朗索爾薰衣草高原 ➔ 索村秘境花田 ➔ 古法精油工作坊', desc: '置身無邊無際紫色薰衣草花海，體驗南法浪漫鄉村步調。' },
            { day: 'Day 5-6', title: '亞維農教皇宮 ➔ 教皇新堡酒莊品鑑隆河頂級佳釀 ➔ 石頭城', desc: '巡禮古老城堡與世界遺產，品嚐優雅精緻的普羅旺斯風味料理。' },
            { day: 'Day 7-8', title: '馬賽港灣漫步 ➔ 機場 ➔ 台北', desc: '帶著滿滿的花香與回憶返抵國門。' }
        ]
    },
    'flower-3': {
        city: '桃園出發',
        tags: ['#風車村', '#運河遊船', '#庫肯霍夫', '#單車輕旅行'],
        dates: [
            { date: '2026/04/12 (日)', status: '熱銷中', price: 65500 },
            { date: '2026/04/25 (六)', status: '即將完售', price: 67300 }
        ],
        timeline: [
            { day: 'Day 1-2', title: '桃園 ➔ 阿姆斯特丹 ➔ 羊角村玻璃船悠遊水鄉秘境', desc: '抵達後前往「綠色威尼斯」羊角村，安排乘坐平底木船穿越蘆葦屋。' },
            { day: 'Day 3-4', title: '庫肯霍夫鬱金香公園 ➔ 花田單車輕騎體驗 ➔ 扎安斯斯漢斯風車村', desc: '探索百萬株鬱金香綻放的公園，騎行於繽紛花海農田間。' },
            { day: 'Day 5-7', title: '阿姆斯特丹運河巡航 ➔ 梵谷博物館 ➔ 返回桃園', desc: '參觀名畫珍藏，品嚐荷蘭煎餅與起司，畫下完美句點。' }
        ]
    },
    'snow-1': {
        city: '台北出發',
        tags: ['#秘境點燈', '#飛驒和牛', '#奧飛驒溫泉', '#古街漫步'],
        dates: [
            { date: '2026/12/20 (日)', status: '熱銷中', price: 42000 },
            { date: '2027/01/15 (五)', status: '限定點燈梯次', price: 46000 }
        ],
        timeline: [
            { day: 'Day 1', title: '台北 ➔ 中部國際空港 ➔ 飛驒高山老街散策', desc: '走訪「飛驒小京都」三町古街，品嚐現烤飛驒和牛握壽司。' },
            { day: 'Day 2', title: '世界遺產白川鄉合掌村 ➔ 夜間夜雪特別點燈儀式（保證入場）', desc: '宛如走進童話雪水晶球，親臨一年僅數夜的白川鄉浪漫點燈。' },
            { day: 'Day 3', title: '新穗高雙層纜車 ➔ 360度雪白阿爾卑斯連峰展望台 ➔ 露天溫泉', desc: '搭乘纜車穿梭雪白樹冰世界，晚間享用飛驒牛會席料理。' },
            { day: 'Day 4-5', title: '金澤兼六園雪吊絕景 ➔ 名古屋榮町購物 ➔ 台北', desc: '感受日本三大名園之冬日雪景，輕鬆採買伴手禮。' }
        ]
    },
    'snow-2': {
        city: '台北出發',
        tags: ['#圓頂玻璃屋', '#極光雪橇', '#破冰船體驗', '#跨越北極圈'],
        dates: [
            { date: '2026/11/18 (三)', status: '開放預約', price: 128000 },
            { date: '2026/12/24 (四)', status: '聖誕狂歡節', price: 136500 }
        ],
        timeline: [
            { day: 'Day 1-2', title: '台北 ➔ 赫爾辛基 ➔ 轉機至羅瓦涅米 ➔ 跨越北極圈證書', desc: '前往拉普蘭夢幻雪原，拜訪真正的聖誕老人並寄出極地明信片。' },
            { day: 'Day 3-4', title: '哈士奇犬拉雪橇 ➔ 馴鹿極光尋蹤 ➔ 入住全景玻璃穹頂屋', desc: '躺在溫暖的玻璃屋床舖上，仰望滿天星斗與舞動的璀璨綠色極光。' },
            { day: 'Day 5-8', title: '桑普號破冰船體驗 ➔ 極地冰浮 ➔ 赫爾辛基市區巡禮 ➔ 台北', desc: '穿上特殊防寒衣浮於冰海之中，感受極致極地冒險。' }
        ]
    },
    'snow-3': {
        city: '高雄出發',
        tags: ['#帝王蟹吃到飽', '#GARINKO破冰船', '#小樽音樂盒', '#三大名湯'],
        dates: [
            { date: '2026/12/10 (四)', status: '熱銷中', price: 48900 },
            { date: '2027/01/20 (三)', status: '流冰高峰期', price: 51400 }
        ],
        timeline: [
            { day: 'Day 1-2', title: '高雄 ➔ 新千歲 ➔ 浪漫小樽運河 ➔ 北一硝子館與音樂館', desc: '感受瓦斯燈映照下的運河浪漫雪景，品嚐夢幻甜點 LeTAO 蛋糕。' },
            { day: 'Day 3-5', title: '紋別GARINKO號破冰船 ➔ 旭山動物園企鵝散步 ➔ 札幌大通公園 ➔ 高雄', desc: '震撼切碎鄂霍次克海流冰，觀賞可愛企鵝雪地上遊行。' }
        ]
    },
    'snow-4': {
        city: '台北出發',
        tags: ['#極光玻璃屋', '#藍湖溫泉', '#黃金圈瀑布', '#冰川健行'],
        dates: [
            { date: '2026/11/25 (三)', status: '極光大爆發期', price: 128000 },
            { date: '2027/02/10 (三)', status: '熱銷中', price: 132000 }
        ],
        timeline: [
            { day: 'Day 1-2', title: '台北 ➔ 雷克雅維克 ➔ 藍湖地熱溫泉體驗', desc: '浸泡在乳藍色火山地熱礦物溫泉中，洗去長途飛行疲憊。' },
            { day: 'Day 3-5', title: '黃金圈間歇泉 ➔ 傑古沙龍冰河湖 ➔ 瓦特納冰川健行', desc: '深入冰與火之國度，近距離觸摸千年藍色冰洞奇景。' },
            { day: 'Day 6-8', title: '極光玻璃屋守候歐若拉 ➔ 雷克雅維克市區漫遊 ➔ 台北', desc: '遠離光害入住全景玻璃屋，捕捉幸福綠色極光舞動瞬間。' }
        ]
    },
    'food-1': {
        city: '台北出發',
        tags: ['#米其林一星', '#無邊際泳池', '#泰式頂級SPA', '#高空酒吧'],
        dates: [
            { date: '2026/05/10 (日)', status: '天天出發', price: 28500 },
            { date: '2026/06/18 (四)', status: '熱銷中', price: 29500 }
        ],
        timeline: [
            { day: 'Day 1-2', title: '台北 ➔ 曼谷 ➔ 米其林推薦泰式料理 ➔ 昭披耶河奢華遊艇晚餐', desc: '入住五星級奢華飯店，享用精緻泰國皇室風格美饌。' },
            { day: 'Day 3-5', title: 'Divana 頂級貴婦 SPA ➔ 高空 360 度觀景酒吧 ➔ ICONSIAM ➔ 台北', desc: '放鬆身心體驗全套香氛按摩，享受時尚泰國漫旅。' }
        ]
    },
    'food-2': {
        city: '台北出發',
        tags: ['#西班牙燉飯', '#Tapas巡禮', '#高第建築', '#CAVA酒莊'],
        dates: [
            { date: '2026/05/20 (三)', status: '熱銷中', price: 78000 },
            { date: '2026/09/15 (二)', status: '葡萄採收季', price: 81000 }
        ],
        timeline: [
            { day: 'Day 1-7', title: '聖家堂 ➔ 奎爾公園 ➔ 蘭布拉大道老饕 Tapas 吧 ➔ CAVA 氣泡酒莊', desc: '沉浸在高第建築狂想中，邊品嚐頂級伊比利火腿與香濃海鮮燉飯。' }
        ]
    },
    'food-3': {
        city: '台北/高雄',
        tags: ['#米其林三星', '#半島酒店茶敘', '#維港夜景', '#老字號茶餐廳'],
        dates: [
            { date: '2026/04/17 (五)', status: '週末出發', price: 16800 },
            { date: '2026/05/01 (五)', status: '連假熱門', price: 19000 }
        ],
        timeline: [
            { day: 'Day 1-3', title: '飛往香港 ➔ 龍景軒港點饗宴 ➔ 半島酒店經典英式下午茶 ➔ 維港天星小輪', desc: '舌尖上的香港饕客之旅，品嚐燒鵝、流沙包與道地鴛鴦奶茶。' }
        ]
    },
    'culture-1': {
        city: '台北出發',
        tags: ['#和服體驗', '#清水寺', '#伏見稻荷', '#奈良餵鹿'],
        dates: [
            { date: '2026/04/15 (三)', status: '熱銷中', price: 34000 },
            { date: '2026/05/10 (日)', status: '綠意新綠', price: 33000 }
        ],
        timeline: [
            { day: 'Day 1-5', title: '關西空港 ➔ 京都和服體驗 ➔ 清水寺 ➔ 千本鳥居 ➔ 奈良公園東大寺', desc: '換上正統和服漫步於古都千本鳥居，親身體驗千年文化歷史沉澱。' }
        ]
    },
    'culture-2': {
        city: '台北出發',
        tags: ['#金字塔內參觀', '#五星尼羅河遊輪', '#人面獅身像', '#帝王谷'],
        dates: [
            { date: '2026/10/12 (一)', status: '涼爽旺季', price: 96000 },
            { date: '2026/11/05 (四)', status: '預約中', price: 97500 }
        ],
        timeline: [
            { day: 'Day 1-10', title: '開羅 ➔ 吉薩金字塔群 ➔ 埃及博物館 ➔ 亞斯文登尼羅河遊輪 ➔ 阿布辛貝神殿', desc: '乘坐五星級豪華遊輪沿尼羅河漂流，揭開四千年古埃及神秘法老面紗。' }
        ]
    },
    'culture-3': {
        city: '台北出發',
        tags: ['#世界七大奇景', '#小吳哥日出', '#巴戎寺高棉微笑', '#塔普倫寺'],
        dates: [
            { date: '2026/06/05 (五)', status: '天天出發', price: 29900 },
            { date: '2026/08/14 (五)', status: '熱銷中', price: 30700 }
        ],
        timeline: [
            { day: 'Day 1-5', title: '暹粒 ➔ 大吳哥城高棉的微笑 ➔ 塔普倫寺探秘 ➔ 小吳哥窟日出美景', desc: '感受石雕藝術頂峰與古老石窟被巨樹盤根錯節的驚嘆景致。' }
        ]
    },
    'others-1': {
        city: '台北出發',
        tags: ['#水上屋連泊', '#全包式AI服務', '#水飛體驗', '#浮潛尋鯨鯊'],
        dates: [
            { date: '2026/05/01 (五)', status: '蜜月首選', price: 115000 },
            { date: '2026/07/15 (三)', status: '熱銷中', price: 119000 }
        ],
        timeline: [
            { day: 'Day 1-6', title: '台北 ➔ 馬爾地夫 ➔ 水上飛機前往度假島 ➔ 水上Villa自由浮潛', desc: '沉浸在蒂芙尼藍色海洋中，獨享私人家用泳池與無限量星級美食饗宴。' }
        ]
    },
    'others-2': {
        city: '台北出發',
        tags: ['#Safari四輪驅動', '#馬賽馬拉', '#帳篷渡假村', '#大遷徙震撼'],
        dates: [
            { date: '2026/07/20 (一)', status: '遷徙黃金期', price: 145000 },
            { date: '2026/08/10 (一)', status: '即將完售', price: 151500 }
        ],
        timeline: [
            { day: 'Day 1-9', title: '奈洛比 ➔ 馬賽馬拉保護區 ➔ 追尋非洲五霸 Big 5 ➔ 瑪拉河牛羚渡河', desc: '乘坐吉普車親眼目睹百萬野生動物大遷徙橫渡狂暴河流的生命壯舉。' }
        ]
    },
    'others-3': {
        city: '巴塞隆納登船',
        tags: ['#陽台艙房', '#多國精華巡禮', '#全天候百匯', '#百老匯劇院'],
        dates: [
            { date: '2026/06/10 (三)', status: '熱銷中', price: 108000 },
            { date: '2026/08/01 (六)', status: '暑期熱門', price: 113000 }
        ],
        timeline: [
            { day: 'Day 1-11', title: '巴塞隆納 ➔ 馬賽 ➔ 熱那亞 ➔ 羅馬 ➔ 帕爾馬 ➔ 巴塞隆納', desc: '一晚解鎖一個地中海名城，免去搬行李勞頓，享受船上奢華娛樂與豐富美食。' }
        ]
    }
};

// 全站 31 筆行程統一資料庫 (主題團旅 16 + 自由行 9 + 客製小團 6)
window.WANDERLUST_TOURS = [
    // --- 主題團旅 (16 筆) ---
    { id: 'flower-1', category: 'theme', title: '東京目黑川櫻花祭雙飛5日', topic: 'topic: 櫻花盛宴', keywords: '日本 東京 目黑川 櫻花 富士山 新宿 亞洲 關東 團旅', price: 'TWD 36,800', tag: '#賞櫻秘境', img: 'https://images.unsplash.com/photo-1522383225653-ed111181a951?auto=format&fit=crop&w=600&q=80', desc: '走訪東京最受歡迎的賞櫻名所，包含目黑川櫻花隧道、新宿御苑與富士山河口湖櫻花祭。', city: '台北出發' },
    { id: 'flower-2', category: 'theme', title: '南法普羅旺斯紫色花田8日', topic: 'topic: 薰衣草花海', keywords: '法國 南法 普羅旺斯 薰衣草 歐洲 莊園 尼斯 亞維農 團旅', price: 'TWD 72,000', tag: '#莊園住宿', img: 'https://images.unsplash.com/photo-1499002238440-d264edd596ec?auto=format&fit=crop&w=600&q=80', desc: '徜徉在普羅旺斯無限延伸的薰衣草田，入住法式奢華莊園，品嚐在地名莊葡萄酒與米其林饗宴。', city: '台北出發' },
    { id: 'flower-3', category: 'theme', title: '荷蘭庫肯霍夫花園單車浪漫7日', topic: 'topic: 鬱金香公園', keywords: '荷蘭 庫肯霍夫 鬱金香 單車 歐洲 阿姆斯特丹 羊角村 風車村 團旅', price: 'TWD 65,500', tag: '#風車村', img: 'https://images.unsplash.com/photo-1520255870062-bd79d3865de7?auto=format&fit=crop&w=600&q=80', desc: '探索百萬株鬱金香綻放的公園，走訪綠色威尼斯羊角村與經典風車村。', city: '桃園出發' },
    { id: 'snow-1', category: 'theme', title: '飛驒高山白川鄉點燈銀白5日', topic: 'topic: 童話合掌村', keywords: '日本 飛驒 高山 白川鄉 合掌村 點燈 雪景 亞洲 中部 兼六園 溫泉 團旅', price: 'TWD 42,000', tag: '#秘境點燈', img: 'https://images.unsplash.com/photo-1483921020237-2ff51e8e4b22?auto=format&fit=crop&w=600&q=80', desc: '走進夢幻童話村！入住高山溫泉飯店，享用飛驒牛料理，獨家安排白川鄉冬季點燈專用通行證。', city: '台北出發' },
    { id: 'snow-2', category: 'theme', title: '芬蘭羅瓦涅米聖誕老人村極光8日', topic: 'topic: 追尋歐若拉', keywords: '芬蘭 羅瓦涅米 聖誕老人村 極光 歐若拉 玻璃屋 北極圈 歐洲 北歐 破冰船 團旅', price: 'TWD 128,000', tag: '#玻璃屋', img: 'https://images.unsplash.com/photo-1517411032315-54ef2cb783bb?auto=format&fit=crop&w=600&q=80', desc: '躺在溫暖的玻璃屋床舖上，仰望滿天星斗與舞動的璀璨綠色極光，體驗哈士奇雪橇與破冰船。', city: '台北出發' },
    { id: 'snow-3', category: 'theme', title: '小樽運河破冰船破雪賞景5日', topic: 'topic: 北海道雪紛飛', keywords: '日本 北海道 小樽 破冰船 帝王蟹 札幌 旭山動物園 亞洲 滑雪 團旅', price: 'TWD 48,900', tag: '#破冰船體驗', img: 'https://images.unsplash.com/photo-1548777123-e216912df7d8?auto=format&fit=crop&w=600&q=80', desc: '體驗搭乘紋別破冰船衝破流冰的極致震撼，享受小樽運河夜景與北海道帝王蟹吃到飽盛宴。', city: '高雄出發' },
    { id: 'snow-4', category: 'theme', title: '冰島追尋歐若拉極光與藍湖溫泉8日', topic: 'topic: 冰與火之歌', keywords: '冰島 藍湖溫泉 極光 歐若拉 玻璃屋 黃金圈 冰川 歐洲 北歐 溫泉 團旅', price: 'TWD 128,000', tag: '#極光玻璃屋', img: 'https://images.unsplash.com/photo-1476610182048-b716b8518aae?auto=format&fit=crop&w=600&q=80', desc: '入住全景極光玻璃屋守候舞動極光，浸泡在夢幻藍湖地熱溫泉，探索黃金圈與冰川奇景。', city: '台北出發' },
    { id: 'food-1', category: 'theme', title: '泰國曼谷美饌與星級SPA極致5日', topic: 'topic: 米其林饗宴', keywords: '泰國 曼谷 米其林 SPA 美食 渡假 東南亞 亞洲 泰式料理 團旅', price: 'TWD 28,500', tag: '#星級饗宴', img: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80', desc: '入住五星級奢華飯店，享用精緻泰國皇室風格美饌與全套香氛 SPA 按摩。', city: '台北出發' },
    { id: 'food-2', category: 'theme', title: '巴塞隆納Tapas與酒莊巡禮7日', topic: 'topic: 西班牙酒香', keywords: '西班牙 巴塞隆納 Tapas 酒莊 燉飯 葡萄酒 歐洲 高第 聖家堂 團旅', price: 'TWD 78,000', tag: '#美酒美食', img: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=600&q=80', desc: '沉浸在高第建築狂想中，邊品嚐頂級伊比利火腿與香濃海鮮燉飯。', city: '台北出發' },
    { id: 'food-3', category: 'theme', title: '香港米其林港點與酒店茶敘3日', topic: 'topic: 港式老饕', keywords: '香港 米其林 港點 半島酒店 港式飲茶 飲茶 美食 亞洲 港澳 維港 團旅', price: 'TWD 16,800', tag: '#港味經典', img: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=600&q=80', desc: '舌尖上的香港饕客之旅，品嚐米其林燒鵝、流沙包與半島酒店經典下午茶。', city: '台北/高雄' },
    { id: 'culture-1', category: 'theme', title: '京都奈良神社千年歷史探尋5日', topic: 'topic: 古都建築', keywords: '日本 京都 奈良 神社 和服 清水寺 千本鳥居 古都 亞洲 關西 團旅', price: 'TWD 34,000', tag: '#和服體驗', img: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=600&q=80', desc: '換上日式和服漫步於古都千本鳥居，探訪世界文化遺產清水寺，並在奈良公園與小鹿親密接觸。', city: '台北出發' },
    { id: 'culture-2', category: 'theme', title: '埃及金字塔與尼羅河遊輪10日', topic: 'topic: 埃及法老', keywords: '埃及 金字塔 尼羅河 遊輪 人面獅身 開羅 古文明 中東 非洲 團旅', price: 'TWD 96,000', tag: '#文明遺產', img: 'https://images.unsplash.com/photo-1539650116574-8efeb43e2750?auto=format&fit=crop&w=600&q=80', desc: '乘坐五星級豪華遊輪沿尼羅河漂流，揭開四千年古埃及神秘法老面紗。', city: '台北出發' },
    { id: 'culture-3', category: 'theme', title: '柬埔寨高棉微笑古蹟文明5日', topic: 'topic: 吳哥窟藝術', keywords: '柬埔寨 吳哥窟 暹粒 高棉微笑 古蹟 世界遺產 東南亞 亞洲 團旅', price: 'TWD 29,900', tag: '#世界奇景', img: 'https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&w=600&q=80', desc: '感受石雕藝術頂峰與古老石窟被巨樹盤根錯節的驚嘆景致。', city: '台北出發' },
    { id: 'others-1', category: 'theme', title: '馬爾地夫水上別墅奢華假期6日', topic: 'topic: 海島放鬆', keywords: '馬爾地夫 水上屋 水上別墅 海島 渡假 蜜月 印度洋 浮潛 團旅', price: 'TWD 115,000', tag: '#海島渡假', img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80', desc: '沉浸在蒂芙尼藍色海洋中，獨享私人家用泳池與無限量星級美食饗宴。', city: '台北出發' },
    { id: 'others-2', category: 'theme', title: '肯亞國家公園動物大遷徙9日', topic: 'topic: 野生動物狩獵', keywords: '肯亞 馬賽馬拉 野生動物 動物大遷徙 Safari 探索 非洲 國家公園 團旅', price: 'TWD 145,000', tag: '#原野探索', img: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=600&q=80', desc: '乘坐吉普車親眼目睹百萬野生動物大遷徙橫渡狂暴河流的生命壯舉。', city: '台北出發' },
    { id: 'others-3', category: 'theme', title: '地中海頂級郵輪奢華巡航11日', topic: 'topic: 郵輪體驗', keywords: '地中海 郵輪 巡航 巴塞隆納 馬賽 羅馬 義大利 法國 西班牙 歐洲 奢華 團旅', price: 'TWD 108,000', tag: '#海上皇宮', img: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=600&q=80', desc: '一晚解鎖一個地中海名城，免去搬行李勞頓，享受船上奢華娛樂與豐富美食。', city: '巴塞隆納登船' },

    // --- 自由行機加酒 (9 筆，與 free.html 100% 同步) ---
    { id: 'free-1', category: 'free', title: '倫敦大英博物館與泰晤士河畔6日自由行', topic: 'topic: 英倫經典自由行', keywords: '英國 倫敦 大英博物館 泰晤士河 下午茶 歐洲 自由行 機加酒', price: 'TWD 48,900', tag: '#地鐵站步行3分', img: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=600&q=80', desc: '入住大英博物館旁精品飯店，含每日英式早餐與牡蠣卡交通儲值。', city: '倫敦' },
    { id: 'free-2', category: 'free', title: '大阪環球影城USJ與道頓堀美食5日自由行', topic: 'topic: 關西超人氣機+酒', keywords: '日本 大阪 環球影城 USJ 道頓堀 心齋橋 美食 關西 亞洲 自由行 機加酒', price: 'TWD 21,800', tag: '#鄰近心齋橋商圈', img: 'https://images.unsplash.com/photo-1590559899731-a382839e5549?auto=format&fit=crop&w=600&q=80', desc: '直達難波心齋橋核心商圈，輕鬆前往大阪環球影城 USJ 暢玩瑪利歐園區。', city: '大阪' },
    { id: 'free-3', category: 'free', title: '新加坡濱海灣金沙與聖淘沙4日自由行', topic: 'topic: 獅城奢華小旅行', keywords: '新加坡 濱海灣 金沙 聖淘沙 魚尾獅 環球影城 東南亞 亞洲 自由行 機加酒', price: 'TWD 23,500', tag: '#贈送濱海灣花園門票', img: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=600&q=80', desc: '結合現代都會與海島渡假，含濱海灣花園門票與 EZ-Link 交通卡。', city: '新加坡' },
    { id: 'free-4', category: 'free', title: '首爾明洞潮流購物與弘大夜生活4日自由行', topic: 'topic: 韓流時尚快閃', keywords: '韓國 首爾 明洞 弘大 購物 韓風 美妝 交通卡 亞洲 自由行 機加酒', price: 'TWD 15,900', tag: '#明洞商圈核心住宿', img: 'https://images.unsplash.com/photo-1538485399081-7191377e8241?auto=format&fit=crop&w=600&q=80', desc: '下樓即達明洞潮流商圈，附贈 T-money 交通卡與機場快線車票。', city: '首爾' },
    { id: 'free-5', category: 'free', title: '曼谷高空酒吧與洽圖洽市集5日自由行', topic: 'topic: 泰式慵懶渡假', keywords: '泰國 曼谷 高空酒吧 洽圖洽 市集 五星飯店 SPA 泳池 東南亞 亞洲 自由行 機加酒', price: 'TWD 18,500', tag: '#無邊際泳池飯店', img: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=600&q=80', desc: '入住無邊際泳池設計酒店，白天逛洽圖洽市集、夜晚享受高空夜景微醺。', city: '曼谷' },
    { id: 'free-6', category: 'free', title: '雪梨歌劇院與藍山國家公園6日自由行', topic: 'topic: 南半球陽光之旅', keywords: '澳洲 雪梨 歌劇院 藍山 國家公園 海景 大洋洲 自由行 機加酒', price: 'TWD 39,800', tag: '#達令港景觀住宿', img: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=600&q=80', desc: '漫步雪梨港灣與歌劇院，可自由加購藍山國家公園一日遊與雪梨塔餐券。', city: '雪梨' },
    { id: 'free-7', category: 'free', title: '峇里島烏布梯田與水明漾Villa 5日自由行', topic: 'topic: 獨棟泳池Villa蜜月', keywords: '印尼 峇里島 巴里島 巴厘島 烏布 梯田 水明漾 Villa 獨棟 泳池 海島 蜜月 東南亞 自由行 機加酒', price: 'TWD 26,800', tag: '#含私人泳池與漂浮早餐', img: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=600&q=80', desc: '入住獨棟私人泳池 Villa，享受網美漂浮早餐與專車機場接送服務。', city: '峇里島' },
    { id: 'free-8', category: 'free', title: '蘇黎世老城與少女峰鐵道7日自由行', topic: 'topic: 瑞士阿爾卑斯山城', keywords: '瑞士 蘇黎世 少女峰 阿爾卑斯山 鐵道 歐洲 自由行 機加酒', price: 'TWD 62,000', tag: '#附瑞士旅行通行證', img: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=600&q=80', desc: '漫步蘇黎世湖畔老城，搭乘齒軌列車登上歐洲之巔少女峰。', city: '蘇黎世' },
    { id: 'free-9', category: 'free', title: '溫哥華市區與班夫國家公園8日自由行', topic: 'topic: 加拿大洛磯山脈', keywords: '加拿大 溫哥華 班夫 國家公園 洛磯山脈 露易絲湖 美洲 北美 自由行 機加酒', price: 'TWD 56,500', tag: '#含國內段機票', img: 'https://images.unsplash.com/photo-1503614472-8c93d56e92ce?auto=format&fit=crop&w=600&q=80', desc: '結合溫哥華港灣都會與班夫國家公園碧綠冰川湖泊的雙重享受。', city: '溫哥華' },

    // --- 精選客製小團案例 (6 筆，與 custom.html 100% 同步) ---
    { id: 'custom-1', category: 'custom', title: '夏威夷海島奢華渡假 7 日', topic: 'topic: 科技公司獎勵旅遊', keywords: '夏威夷 美國 科技公司 獎勵旅遊 海島 渡假 包機 晚宴 陽光 企業旅遊 北美 美洲 客製', price: 'NT$ 85,000起', tag: '#專屬包機', img: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=600&q=80', desc: '專為企業獎勵旅遊打造，含專屬包機與海灘星光晚宴。', city: '夏威夷' },
    { id: 'custom-2', category: 'custom', title: '日本東北秘境櫻花與銀山溫泉浪漫行', topic: 'topic: 三代同堂家庭聚會', keywords: '日本 東北 櫻花 銀山溫泉 溫泉 三代同堂 家庭 聚會 家族包團 專屬導遊 亞洲 客製', price: 'NT$ 78,800起', tag: '#無障礙行程', img: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=600&q=80', desc: '專車接送免除長輩奔波，入住大正浪漫銀山溫泉旅館。', city: '日本東北' },
    { id: 'custom-3', category: 'custom', title: '北歐現代建築與設計經典 9 日', topic: 'topic: 建築學會考察團', keywords: '北歐 丹麥 瑞典 建築 考察團 大師作品 學術交流 歐洲 設計 現代建築 客製', price: 'NT$ 112,000起', tag: '#學術交流', img: 'https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?auto=format&fit=crop&w=600&q=80', desc: '深入丹麥與瑞典拜訪當代建築大師作品，安排專業建築導覽。', city: '北歐多國' },
    { id: 'custom-4', category: 'custom', title: '泰國曼谷奢華 Villa 與高空晚宴 5 日', topic: 'topic: 企業高層獎勵員旅', keywords: '泰國 曼谷 奢華 Villa 員旅 企業旅遊 泰式 SPA 晚宴 東南亞 亞洲 客製', price: 'NT$ 42,000起', tag: '#泰式SPA', img: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=600&q=80', desc: '私人泳池別墅包棟體驗，結合頂級泰式 SPA 與昭披耶河包船晚宴。', city: '曼谷' },
    { id: 'custom-5', category: 'custom', title: '瑞士冰河列車與阿爾卑斯名峰 10 日', topic: 'topic: 尊榮家族深度漫遊', keywords: '瑞士 歐洲 冰河列車 阿爾卑斯山 少女峰 景觀列車 家族包團 鐵道漫遊 奢華 客製', price: 'NT$ 138,000起', tag: '#全包式頭等艙', img: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=600&q=80', desc: '全程頭等艙景觀列車席位，入住山城景觀木屋飯店。', city: '瑞士' },
    { id: 'custom-6', category: 'custom', title: '沖繩海景渡假村與水族館親自然 4 日', topic: 'topic: 親子多代同樂包團', keywords: '日本 沖繩 家族包團 海景渡假村 水族館 親子旅遊 亞洲 自駕 保姆車 客製', price: 'NT$ 28,500起', tag: '#保姆車全接送', img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80', desc: '專屬保姆車點對點接送，輕鬆暢遊美麗海水族館與海景渡假村。', city: '沖繩' }
];

// 全站搜尋比對函式
window.searchAllTours = function(queryString) {
    const cleanQuery = (queryString || '').trim().toLowerCase();
    if (!cleanQuery) return [...window.WANDERLUST_TOURS];

    const rawTerms = cleanQuery.split(/\s+/).filter(t => t.length > 0);
    return window.WANDERLUST_TOURS.filter(item => {
        const searchableText = `${item.title} ${item.topic} ${item.keywords} ${item.tag} ${item.city || ''} ${item.desc || ''}`.toLowerCase();
        return rawTerms.every(term => {
            const expandedTerms = window.expandSearchTerms([term]);
            return expandedTerms.some(syn => searchableText.includes(syn.toLowerCase()));
        });
    });
};