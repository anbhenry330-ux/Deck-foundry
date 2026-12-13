import { tierList } from "./tier-list";

export interface DeckGuide {
  /** 對應 tierList 的 slug。 */
  slug: string;
  /** 牌組定位標籤，例如「快攻型」「控場型」。 */
  archetype: string;
  /** 一句話的牌組打法概述。 */
  summary: string;
  /** 致勝關鍵，條列 2–4 點。 */
  winConditions: string[];
  /** 有利對局的牌組 slug（吃得動的牌組）。 */
  favorableSlugs: string[];
  /** 不利對局的牌組 slug（容易被剋制的牌組）。 */
  unfavorableSlugs: string[];
}

// 攻略內容依 tierList 屬性分組排序，方便跟索引頁比對維護。
// 招式／特性中文名稱、傷害數值等具體遊戲機制皆逐一比對官方卡表（asia.pokemon-card.com／
// pokemon-card.com）與 limitlesstcg.com、wiki.52poke.com 等來源查證後撰寫（2026-08-28），
// 非憑印象杜撰；少數尚無正式繁中譯名的最新卡片，以效果描述代替，不杜撰卡名。
export const deckGuides: DeckGuide[] = [
  // 龍系
  {
    slug: "dragapult-ex",
    archetype: "組合技型",
    summary:
      "有別於傳統的土龍多龍及魔靈多龍，透過投入不同寶可夢配合多龍巴魯托EX招式【幻影奇襲】靈活運用拿取獎賞卡。",
    winConditions: [
      "多龍巴魯托EX招式【幻影奇襲】200傷害配合招式效果60點傷分配傷害指示物在對方備戰區寶可夢上一次拿取多張獎賞卡",
      "前期透過赤松；後期透過鳴伊快速完成填能需求",
      "投入皮皮EX以在內戰中獲取優勢",
      "鎖鏈糬配合桃歹郎EX讓寶可夢增加傷害",
      "多元工具怪：貓頭夜鷹、土龍軸、喵喵EX、吉雉雞EX確保運作順暢",
    ],
    favorableSlugs: ["decidueye", "cryogonal", "grimmsnarl", "archaludon", "aegislash"],
    unfavorableSlugs: ["mega-diancie", "slowking", "alakazam", "hua-yin", "zamazenta-trevenant", "garchomp", "lucario", "tera-box", "clefairy-grass-box", "crustle", "dragon-diglett"],
  },
  {
    slug: "ground-dragapult",
    archetype: "穩定續航型",
    summary:
      "透過土龍節節及多龍奇特性快速抽濾獲取大量手牌以養成多龍巴魯托EX，即使後期被對手使用不公印章或是紅牌干擾也可順利運作。",
    winConditions: [
      "多龍巴魯托EX招式【幻影奇襲】200傷害配合招式效果60點傷分配傷害指示物在對方備戰區寶可夢上一次拿取多張獎賞卡",
      "前期透過赤松；後期透過鳴伊快速完成填能需求",
      "可投入土龍節節EX以對抗EX寶可夢數量較多牌組及岩殿居蟹",
      "險惡廢墟配合願增猿特性轉傷加上多龍巴魯托EX招式快速拿取獎賞卡",
      "多元工具怪：土龍軸、喵喵EX、吉雉雞EX確保運作順暢",
    ],
    favorableSlugs: ["rayquaza", "mega-kangaskhan"],
    unfavorableSlugs: ["garchomp", "lucario"],
  },
  {
    slug: "blaziken-dragapult",
    archetype: "能量加速型",
    summary:
      "火焰雞EX特性【沸騰鬥志】可從棄牌區填能給場上寶可夢，解決傳統上多龍牌組過度依賴赤松問題，火焰雞EX招式可造成200點傷害，屬於穩定運作的多龍構築",
    winConditions: [
      "多龍巴魯托EX招式【幻影奇襲】200傷害配合招式效果60點傷分配傷害指示物在對方備戰區寶可夢上一回合拿取多張獎賞卡",
      "前期透過赤松；後期透過鳴伊快速完成填能需求",
      "火焰雞EX配合多龍巴魯托EX穩定輸出傷害",
      "投入火焰鳥可針對草碰等EX寶可夢取得輪次領先",
      "多元工具怪：土龍軸、喵喵EX、吉雉雞EX確保運作順暢",
    ],
    favorableSlugs: ["dragapult-ex", "ghost-dragapult"],
    unfavorableSlugs: ["garchomp", "cryogonal"],
  },
  {
    slug: "ghost-dragapult",
    archetype: "特殊狀態控場型",
    summary:
      "黑夜魔靈特性【咒詛炸彈】可在對手一隻寶可夢身上放置13個傷害指示物，可解決多龍巴魯托EX招式傷害不足問題，若想一回合取得2張以上獎勵卡可先使用特性，配合不公印章、紅牌干擾，刻意不昏厥對手使吉雉雞EX特性無法發動，降低下回合自己寶可夢被昏厥機率。",
    winConditions: [
      "多龍巴魯托EX招式【幻影奇襲】200傷害配合招式效果60點傷分配傷害指示物在對方備戰區寶可夢上一回合拿取多張獎賞卡",
      "配合徬徨夜靈及黑夜魔靈特性一回合拿取多張獎賞卡",
      "不公印章、紅牌後期自己寶可夢被昏厥時干擾對手",
      "監視塔使對手無法使用土龍節節、喵喵EX特性",
      "多元工具怪：土龍軸、喵喵EX、吉雉雞EX確保運作順暢",
    ],
    favorableSlugs: ["bellibolt", "festival-dance"],
    unfavorableSlugs: ["garchomp", "raging-bolt"],
  },
  {
    slug: "dragonite",
    archetype: "重擊終結型",
    summary:
      "哈克龍特性【進化指引】每回合可從牌庫抓取一張進化寶可夢，配合神奇糖果可讓快龍快速進化完成，填能可需求投入杖尾鱗甲龍、火焰雞、麻麻鰻、赤松、鳴伊快速完成填能需求，使快龍能使出【龍之滑翔】招式對對手造成330高傷害。",
    winConditions: [
      "前期快速養出快龍、杖尾鱗甲龍、麻麻鰻，對對手穩定輸出傷害",
      "透過快龍EX【龍之滑翔】昏厥2獎以上寶可夢",
      "麻麻鰻EX、火焰雞EX、銃嘴大鳥等多元打手保持續航力確保能拿取獎賞卡",
    ],
    favorableSlugs: ["cinccino", "toucannon"],
    unfavorableSlugs: ["zoroark", "raging-bolt"],
  },
  {
    slug: "raging-bolt",
    archetype: "能量清空爆發型",
    summary:
      "猛雷鼓EX招式【極降駕】透過將自己場上任意數量能量丟棄能對對方戰鬥場寶可夢造成極高傷害，配合草碰EX、烈空坐、鳳王特性和赤松快速完成造成傷害需求能量",
    winConditions: [
      "太晶BOX軸向透過草碰和袋獸EX快速抽濾完成養成猛雷鼓EX所需資源",
      "烈空坐軸向前期可透過烈箭鷹EX拿取獎賞卡及關鍵資源",
      "支援者投入赤松可快速完成猛雷鼓EX招式能量需求、席蘭滿足鋪場需求",
      "多元工具怪：喵喵EX、吉雉雞EX、袋獸EX確保運作順暢",
    ],
    favorableSlugs: ["aegislash"],
    unfavorableSlugs: ["zoroark", "grimmsnarl"],
  },
  // 電系
  {
    slug: "zeraora",
    archetype: "後期爆發型",
    summary:
      "搭配奇樹電肚蛙、大電海燕軸可快速將場上寶可夢賦予大量雷能量，投入Ace急進開關可將任意數量雷能量轉移至捷拉奧拉身上，完成招式需求能量，若是搭配麻麻鰻軸，Ace可投入頂尖槍，抓取對方關鍵寶可夢造成昏厥。",
    winConditions: [
      "透過奇樹電肚蛙、麻麻鰻特性快速填能給場上雷屬性寶可夢",
      "利用捷拉奧拉【閃電拳】招式昏厥2獎以上寶可夢",
      "泥巴魚【飛撲圈套】、傑拉奧拉【閃電急襲】確保輪次有優勢",
      "抽濾系統：大電海燕、米粒龍、喵喵EX、吉雉雞EX確保運作順暢",
    ],
    favorableSlugs: ["wailord", "dragonite"],
    unfavorableSlugs: ["lucario", "garchomp"],
  },
  {
    slug: "mega-manectric",
    archetype: "快攻型",
    summary:
      "超級雷電獸是雷屬性牌組中除了電肚蛙外少數能造成高傷害的寶可夢，配合麻麻鰻或是三合一磁怪特性可快速滿足填能需求，並投入泥巴魚、捷拉奧拉、卡璞鳴鳴等小打手以換取獎賞卡，支援者可投入卡娜莉、鬥子快速抓取雷屬性寶可夢，丹瑜配合高級球可快速累積棄牌區雷能量，使麻麻鰻特性可發動。",
    winConditions: [
      "前期透過超級雷電獸【狂暴噴射】招式快速拿取2張以上獎賞卡",
      "後期透過泥巴魚、捷拉奧拉等小打手拿取獎賞卡",
      "超級雷電獸【閃光射線】和雷電獸【閃光屏蔽】可封鎖對方攻擊",
      "多元工具怪：喵喵EX、吉雉雞EX、袋獸EX確保運作順暢",
    ],
    favorableSlugs: ["cinccino", "mega-kangaskhan"],
    unfavorableSlugs: ["garchomp", "lucario"],
  },
  {
    slug: "bellibolt",
    archetype: "能量佈署型",
    summary:
      "收錄於對戰搭檔及超級夢想擴充包裡的電肚蛙EX，本身具有自己的軸向，搭配奇樹大電海燕和奇樹霹靂電球完成構築，同時滿足填能、抽濾、攻擊需求，額外也可和猛雷鼓EX和烈空坐EX搭配，增加牌組靈活性。",
    winConditions: [
      "透過電肚蛙EX特性可不限次數將手牌雷能量賦予場上奇樹寶可夢上",
      "奇樹霹靂電球、猛雷鼓EX和烈空坐EX對對方戰鬥寶可夢造成高傷害",
      "支援者可投入卡娜莉、鬥子快速抓取雷屬性寶可夢完成鋪場",
      "可投入可達鴨和謝米防止前期被多龍、甲賀忍蛙、水碰清場",
    ],
    favorableSlugs: ["slowking", "alakazam"],
    unfavorableSlugs: ["lucario", "garchomp"],
  },
  // 鬥系
  {
    slug: "lucario",
    archetype: "重擊型",
    summary:
      "路卡利歐EX招式【波動突刺】可將棄牌區鬥能量填給備戰區寶可夢，太陽岩和月石體系每回合可將鬥能量快速累積至棄牌區，必要時太陽岩可做為小打手在後攻第一回合或是路卡利歐被昏厥時確保能拿取獎賞卡。",
    winConditions: [
      "路卡利歐EX招式【波動突刺】可填能給鐵掌力士，避免不被斷檔",
      "路卡利歐EX招式【超級勇氣】配合蛋白飲和腰帶可昏厥3獎寶可夢",
      "鐵掌力士特性和老大的指令可使路卡利歐昏厥對手備戰區吉雉雞EX和喵喵EX",
      "場地投入引力山岳減少對手二階寶可夢血量；熔岩洞則封鎖對手特性",
      "可投入投擲猿、固拉多、啪嚓海膽、鐵掌力士換取獎賞卡優勢",
    ],
    favorableSlugs: ["zeraora", "mega-manectric"],
    unfavorableSlugs: ["alakazam", "mega-diancie"],
  },
  {
    slug: "garchomp",
    archetype: "進化抽牌型",
    summary:
      "尖牙陸鯊特性配合寶芬、戰鬥鑼、寶可平板可快速完成鋪場，烈咬陸鯊ＥＸ招式【螺旋俯衝】可昏厥一獎寶可夢並補充自己手牌，【龍之爆發】招式配合羅絲雷朵特性、蛋白飲可昏厥2獎以上寶可夢。",
    winConditions: [
      "新衝天軸可投入鬥子快速抓取烈咬陸鯊和新衝天能量、硬岩鬥能量完成填能",
      "壯偉樹木軸可投入阿克羅馬、拉姆達避免被斷檔，確保每回合能攻擊",
      "投入硬岩鬥能量可防止混亂和克制胡地牌組",
      "多元工具怪：喵喵EX、吉雉雞EX、土龍軸確保運作順暢",
    ],
    favorableSlugs: ["dragapult-ex", "ghost-dragapult"],
    unfavorableSlugs: ["venusaur", "golisopod"],
  },
  {
    slug: "zygarde",
    archetype: "重砲爆擊型",
    summary:
      "超級基格爾德EX招式【虛無歸零】有機會一回合清場對手基礎和一階打手寶可夢，阻礙對手進攻節奏，若遇到攜帶大量EX寶可夢牌組，則可使用兩次招式一次拿取多獎獎賞卡。",
    winConditions: [
      "可投入超級差不多娃娃、超級路卡利歐、龜足巨鎧、閃焰王牌以快速填能",
      "道具核心記憶碟可裝備給基格爾德打出高傷害昏厥2獎以上寶可夢",
      "可投入太陽岩、鐵掌力士、夠讚狗等小打手換取對手獎賞卡",
      "多元工具怪：喵喵EX、吉雉雞EX、土龍軸、月石確保運作順暢",
    ],
    favorableSlugs: ["toucannon", "cinccino"],
    unfavorableSlugs: ["venusaur", "honey-serpent"],
  },
  {
    slug: "gou-zan-gou",
    archetype: "惡能量強化型",
    summary:
      "夠讚狗特性腎上腺腦力當夠讚狗身上有惡屬性能量，其血量和招式都加100，搭配龜足巨鎧及稜鏡能可快速在一回合完成招式能量需求，穩定造成170傷害，若遇到高血量EX寶可夢，則可使用太陽岩招式打70傷害後，使用月月熊小閃招式昏厥對手。",
    winConditions: [
      "夠讚狗特性配合稜鏡能量可使其血量和招式增加100點，穩定對對手造成170傷害",
      "月月熊配合塔拉剛可昏厥2獎以上對手身上有傷害指示物寶可夢",
      "投入火焰鳥以針對妙蛙花、狙射樹梟、蜜集大蛇等草系牌組",
      "搶後攻有機會用太陽岩昏厥對手戰鬥寶可夢獲取獎賞卡輪次優勢",
    ],
    favorableSlugs: ["zeraora", "mega-manectric"],
    unfavorableSlugs: ["alakazam", "mega-diancie"],
  },
  {
    slug: "greninja",
    archetype: "控場型",
    summary:
      "超級甲賀忍蛙EX特性搭配大量換位手段，可快速清場對手基礎和一階關鍵寶可夢，鬥忍蛙EX可穿傷昏厥對手多獎寶可夢，屬於快攻速度節奏快的牌組。",
    winConditions: [
      "超級甲賀忍蛙EX特性可清場對手基礎寶可夢，拖慢對手進攻節奏",
      "鬥系甲賀忍蛙招式【分身連打】可配合超級甲賀忍蛙EX特性可清場對手寶可夢",
      "投入新衝天能量可一回合完成超級甲賀忍蛙招式需求，並回手下回合繼續使用",
      "投入寶可夢交易、氣球、AZ的平和、衝浪海灘使甲賀忍蛙EX特性可使用多次",
    ],
    favorableSlugs: ["festival-dance", "tera-box"],
    unfavorableSlugs: ["zeraora", "mega-manectric"],
  },
  {
    slug: "fossil-box",
    archetype: "封鎖控制型",
    summary:
      "戰槌龍EX特性擲硬幣正面可敲掉對手戰鬥寶可夢身上能量，並搭配護城龍特性，自己所有寶可夢不會受到附2能以上寶可夢招式傷害，屬於干擾型牌組。",
    winConditions: [
      "場地化石採掘場可快速鋪場陳舊的化石物品卡至備戰區",
      "古空棘魚招式【化石律動】備戰區滿場可每回合穩定輸出160傷害",
      "投入原蓋海龜針對攜帶大量物品卡牌組",
      "護城龍只要在備戰區可避免場上寶可夢受到對手附兩能以下寶可夢傷害",
      "戰錘龍EX特性若擲硬幣正面可敲掉一個對手戰鬥寶可夢能量，拖延對手進攻節奏",
    ],
    favorableSlugs: ["zoroark", "bellibolt"],
    unfavorableSlugs: ["venusaur", "golisopod"],
  },
  // 草系
  {
    slug: "venusaur",
    archetype: "耐久控場型",
    summary:
      "超級妙蛙花EX特性可不限次數轉移自身寶可夢能量，搭配草碰特性可填能抽濾、大竺葵小閃可使場上寶可夢草能量數量乘2，可使草碰和大竺葵EX傷害增加，並投入蓋諾賽克特、卡璞哞哞、雷吉奇卡斯等多元小打手獲取獎賞卡優勢。",
    winConditions: [
      "妙蛙花EX特性配合大竺葵特性可使草碰打出高傷害",
      "妙蛙花EX招式【叢林拋擲】可穩定輸出240傷害，並幫自身回血30點",
      "時拉比、大量物品卡、小光、杜若配合活力森林可一回合快速養成進化鏈",
      "投入蓋諾賽克特、吉雉雞EX可穿傷對手備戰區關鍵寶可夢",
      "投入雷吉奇卡斯可一回合昏厥多龍巴魯托等太晶寶可夢",
    ],
    favorableSlugs: ["cinccino", "zoroark"],
    unfavorableSlugs: ["blaziken-dragapult"],
  },
  {
    slug: "decidueye",
    archetype: "狙擊控場型",
    summary:
      "狙射樹梟特性配合彩粉蝶特性、裁判可降低招式能量需求穩定輸出240傷害並干擾對手手牌，投入活力森林和小光可一回合養成草系寶可夢進化鏈，避免被對手清場時斷檔。",
    winConditions: [
      "狙射樹梟特性配合彩粉蝶特性、裁判可使狙射樹梟招式能量改為一草",
      "狙射樹梟招式【粉碎劍】可穩定對對手戰鬥寶可夢輸出240傷害",
      "古空棘魚特性可使狙射樹梟使出投羽梟招式【羽毛射擊】穿傷對手備戰寶可夢",
      "投入擔架、聖灰、釣竿Max、水蓮等訓練家卡以快速回收棄牌區寶可夢",
      "多元工具怪：喵喵EX、吉雉雞EX、土龍軸、確保運作順暢",
    ],
    favorableSlugs: ["cinccino"],
    unfavorableSlugs: ["blaziken-dragapult"],
  },
  {
    slug: "honey-serpent",
    archetype: "能量爆發型",
    summary:
      "草碰搭配大竺葵特性可使自身草能量數量增加，使蜜集大蛇和草碰傷害增加，可昏厥對手多獎寶可夢，並可投入裹蜜蟲、蓋諾賽克特、卡璞哞哞、雷吉奇卡斯等多元小打手以換取獎賞卡優勢。",
    winConditions: [
      "大竺葵特性可使蜜集大蛇EX、草碰EX打出高傷害昏厥對手2獎以上寶可夢",
      "蜜集大蛇EX特性可手填草能量給草寶可夢回血30點，避免被對手拿取多張獎賞卡",
      "多元小打手：卡璞哞哞、蓋諾賽克特、雷吉奇卡斯可針對不同牌組",
      "投入白蕾亞可避免被對手2-2-2拿取所有獎賞卡，後期落後有機會反轉局勢",
      "大量抽濾：喵喵EX、吉雉雞EX、草碰特性、確保運作順暢",
    ],
    favorableSlugs: ["aegislash"],
    unfavorableSlugs: ["blaziken-dragapult"],
  },
  {
    slug: "crustle",
    archetype: "高耐久控場型",
    summary:
      "岩殿居蟹特性可使自身避免受到對手EX寶可夢傷害，特殊草能量配合英雄斗篷可增加岩殿居蟹血量，並投入超大冰淇淋、美味飯糰、寶可夢中心姊姊等回血手段，避免被對手昏厥，並透過薄霧能、硬岩鬥能量避免被多龍點傷及願增猿混亂。",
    winConditions: [
      "岩殿居蟹特性可使自身避免受到對手EX寶可夢傷害，能克制多數主流牌組",
      "英雄斗篷搭配美味飯糰、冰淇淋、寶可夢中心姐姐使對手無法昏厥岩殿居蟹",
      "粉碎之錘、改造之錘、手持循環扇、可怕的哥哥控制對手場上能量",
      "投入薄霧、硬岩鬥能量以對抗胡地招式、多龍點傷、願增猿招式",
      "投入鬥碰可針對攜帶大量有特性寶可夢牌組",
    ],
    favorableSlugs: ["dragonite"],
    unfavorableSlugs: ["zoroark", "gou-zan-gou"],
  },
  {
    slug: "festival-dance",
    archetype: "連續攻擊型",
    summary:
      "裹蜜蟲招式【朋友之環】配合祭典樂舞場地可一回合使用招式兩次，並投入烏栗、格拉吉歐使傷害達到可昏厥對手2獎以上寶可夢，啪咚猴特性則可每回合指定抓取所需關鍵卡牌，使牌組運作順利。",
    winConditions: [
      "啪咚猴特性只要戰鬥場寶可夢有祭典樂舞特性可指定檢索關鍵卡牌（老大、格拉基翁等）",
      "裹蜜蟲招式【朋友之環】配合祭典樂舞場地可一回合使用招式兩次",
      "透過高級球、秘密箱使手牌僅剩一張配合格拉基翁可使裹蜜蟲昏厥3獎寶可夢",
      "金魚王招式【快速抽出】可針對火系、1獎寶可夢並增加手牌數量",
      "投入大量寶可夢交替、氣球、烏栗等換位手段可避免啪咚猴被抓罰站",
      "投入擔架、聖灰、水蓮等以回收棄牌區寶可夢、草能量",
      "薄霧能量、蟲甲聖可避免被多龍清場",
    ],
    favorableSlugs: ["toucannon", "bellibolt"],
    unfavorableSlugs: ["blaziken-dragapult"],
  },
  {
    slug: "beedrill-arboliva",
    archetype: "展開火力型",
    summary:
      "大針鋒EX招式【針鋒轟鳴】可造成自身大針鋒數量*110傷害，搭配小光、時拉比、活力森林可一回合養成多組大針鋒，抽濾部分投入大量捕蟲組合、平板、土龍軸以快速養成大針鋒進化鏈，Ace部分可投入釣竿Max回收棄牌區草系寶可夢和能量；或是投入不公印章以干擾對手。",
    winConditions: [
      "前期養成奧利瓦以清場對手進攻打手基礎寶可夢",
      "後期養成大量大針鋒以昏厥對手2獎以上寶可夢拿取獎賞卡",
      "投入大量寶芬、平板、捕蟲組合、高級球以快速過濾牌寶可夢",
      "小光配合活力森林可一回合養成大針鋒、奧利瓦進化鏈",
      "大量抽濾：喵喵EX、吉雉雞EX、土龍軸、時拉比確保運作順暢",
    ],
    favorableSlugs: ["mega-kangaskhan", "wailord"],
    unfavorableSlugs: ["blaziken-dragapult"],
  },
  {
    slug: "tera-box",
    archetype: "組合技型",
    summary:
      "袋獸EX搭配烈箭鷹EX配合能量轉移、赤松可在後攻第一回合完成招式需求，並投入皮皮EX針對多龍EX、路卡利歐EX；火焰鳥針對草系寶可夢；猛雷鼓EX和草碰EX以針對高血量寶可夢，屬於多元打手互相配合的牌組。",
    winConditions: [
      "支援者赤松搭配草碰特性及能量轉移可快速完成打手能量需求",
      "前期可利用水碰雙穿或抓對手備戰區工具怪罰站",
      "烈箭鷹配合袋獸有機會在後攻第一回合昏厥對手一獎寶可夢",
      "投入皮皮EX以針對多龍和路卡利歐、火焰鳥可針對草系牌組",
      "大空洞配合古劍豹可使備戰區受傷寶可夢和工具怪丟棄至棄牌區，避免被昏厥",
      "多元工具怪：貓頭夜鷹軸、袋獸EX、喵喵EX確保抽濾順暢",
    ],
    favorableSlugs: ["archaludon", "garchomp"],
    unfavorableSlugs: ["fossil-box", "cinccino"],
  },
  {
    slug: "clefairy-grass-box",
    archetype: "雙核心穩定型",
    summary:
      "皮皮EX搭配莉莉艾的珍珠可減少被獲取獎賞卡數量，投入席藍搭配大空洞以快速鋪場，赤松搭配能量轉移以快速完成填能需求，遇到攜帶血量較高寶可夢打手，則可透過草碰進攻，屬於多元打手互相配合的牌組。",
    winConditions: [
      "皮皮EX招式【滿月輪舞】配合大空洞可對對手造成高傷害",
      "投入草碰、卡璞鳴鳴、故勒頓等多元屬性打手以針對對手牌組弱點",
      "支援者投入席藍、小剛以快速鋪場",
      "赤松搭配草碰特性及能量轉移可快速完成打手能量需求",
      "前期可利用水碰雙穿或抓對手備戰區工具怪罰站",
      "大空洞配合古劍豹可使備戰區受傷寶可夢和工具怪丟棄至棄牌區，避免被昏厥",
      "多元工具怪：貓頭夜鷹軸、袋獸EX、喵喵EX確保抽濾順暢",
    ],
    favorableSlugs: ["dragapult-ex", "dragonite"],
    unfavorableSlugs: ["malamar"],
  },
  {
    slug: "golisopod",
    archetype: "快攻控場型",
    summary:
      "具甲武者EX【致命刺擊】招式可對身上有傷害指示物戰鬥寶可夢造成220傷害，可搭配雪妖女小閃和願增猿補足昏厥所需傷害，副打手部分可投入超級雪妖女EX針對大量手牌牌組；寶石海星EX、奧利瓦EX前期阻礙對手進攻節奏以養成具甲武者EX。",
    winConditions: [
      "前期養成具甲武者EX階段可利用含羞苞和Y鳥控制、拖延對手進攻節奏",
      "雪妖女小閃配合願增猿及具甲武者【致命刺擊】招式可快速昏厥對手",
      "副打手可投入寶石海星EX、雪妖女EX、奧利瓦EX以在前期快速拿取獎賞卡",
      "增強草能量配合滿充可避免具甲武者EX一回合被對手昏厥",
      "大量抽濾：喵喵EX、吉雉雞EX、土龍軸確保運作順暢",
    ],
    favorableSlugs: ["archaludon", "aegislash"],
    unfavorableSlugs: ["blaziken-dragapult"],
  },
  {
    slug: "bug-panic",
    archetype: "翻牌爆發型",
    summary:
      "大量投入雨翅蛾、三蜜蜂、圓絲蛛、燒火蚣等擁有招式【蟲蟲恐慌】的寶可夢，招式翻開牌庫下方7張卡，依其中擁有【蟲蟲恐慌】寶可夢張數×50造成傷害，牌組內此類寶可夢越多傷害越穩定。",
    winConditions: [
      "各投入4張雨翅蛾、三蜜蜂、圓絲蛛、燒火蚣，翻到3張即可造成150傷害",
      "翻到的寶可夢會洗回牌庫、其餘卡丟棄，需注意牌庫剩餘張數",
      "溜溜糖球招式【增長】可從牌庫放置2張溜溜糖球至備戰區快速鋪場",
      "雨翅蛾招式【恐怖花紋】使對手寶可夢下回合無法使用招式，拖延對手進攻節奏",
    ],
    favorableSlugs: [],
    unfavorableSlugs: [],
  },
  // 水系
  {
    slug: "abomasnow",
    archetype: "磨牌爆發型",
    summary:
      "暴雪王牌組屬於拉霸機牌型，暴雪王和冰岩怪招式可分別造成牌庫上方6張中丟棄的水能量張數乘以100點、60點傷害，60張卡牌中投入近半數水能量以增加招式傷害，並投入蓋歐卡、豐收漁網以回收器牌區水能量，確保續航力。",
    winConditions: [
      "冰岩怪、暴雪王EX招式可翻牌庫上方6張計算水能量張數，造成高傷害",
      "投入閃焰王牌以在後攻第一回合填能給雪笠怪，完成下回合暴雪王能量需求",
      "投入蓋歐卡小閃將棄牌區大量水能量洗回牌組並避免被3-3拿取獎賞卡",
      "支援者投入小光、青木、小剛以快速養成暴雪王和冰岩怪",
      "火箭隊接收器配合拉姆達抓取貴重手推車可在後攻第一回合完成鋪場",
    ],
    favorableSlugs: ["fossil-box", "zoroark"],
    unfavorableSlugs: ["archaludon"],
  },
  {
    slug: "cryogonal",
    archetype: "磨牌控場型",
    summary:
      "暴雪王牌組屬於拉霸機牌型，暴雪王和冰岩怪招式可分別造成牌庫上方6張中丟棄的水能量張數乘以100點、60點傷害，60張卡牌中投入近半數水能量以增加招式傷害，並投入蓋歐卡、豐收漁網以回收器牌區水能量，確保續航力。",
    winConditions: [
      "冰岩怪、暴雪王EX招式可翻牌庫上方6張計算水能量張數，造成高傷害",
      "投入閃焰王牌以在後攻第一回合填能給雪笠怪，完成下回合暴雪王能量需求",
      "投入蓋歐卡小閃將棄牌區大量水能量洗回牌組並避免被3-3拿取獎賞卡",
      "支援者投入小光、青木、小剛以快速養成暴雪王和冰岩怪",
      "火箭隊接收器配合拉姆達抓取貴重手推車可在後攻第一回合完成鋪場",
    ],
    favorableSlugs: ["dragonite", "fossil-box"],
    unfavorableSlugs: ["archaludon"],
  },
  {
    slug: "relicanth",
    archetype: "快攻爆發型",
    summary:
      "古空棘魚為水屬性基礎寶可夢，招式【化石律動】只需1個無色能量，依備戰區化石寶可夢數量每隻增加30傷害，備戰區滿場可造成160傷害，配合化石採掘場快速鋪場陳舊的化石物品卡，屬於開局即可輸出的速攻牌組。",
    winConditions: [
      "場地化石採掘場可快速鋪場陳舊的化石物品卡至備戰區",
      "古空棘魚招式【化石律動】只需1個無色能量，備戰區滿場每回合穩定輸出160傷害",
      "投入原蓋海龜針對攜帶大量物品卡牌組",
      "支援者投入裁判、青木的手法、阿克羅瑪的執著確保運作順暢",
    ],
    favorableSlugs: ["slowking", "alakazam"],
    unfavorableSlugs: ["lucario", "zeraora"],
  },
  {
    slug: "starmie-froslass",
    archetype: "持續傷害型",
    summary:
      "主打低能量啟動與全場傷害控管的「寶石海星雪妖女」，是一套節奏緊湊且極具操作感的牌組。前期依靠雪妖女在後排不斷透過特性磨血，削弱對手核心寶可夢的血線；中後期則派出超級寶石海星EX靈活切換前排輸出與後排狙擊，並視戰況投入超級雪妖女EX給予致命一擊。只要掌握好傷害計算的節奏，就能體驗將對手陣型徹底瓦解的快感！",
    winConditions: [
      "前期利用寶石海星EX招式【噴射打擊】穿傷清場對手基礎寶可夢",
      "後期利用雪妖取EX招式【怨言】昏厥對手2獎以上寶可夢",
      "雪妖女小閃配合願增猿轉傷避免雪妖女和寶石海星傷害不足",
      "投入夢幻EX避免被對手3-3拿取獎賞卡",
      "Ace旋風回收機、滿充、AZ可避免超級進化寶可夢在一回合被對手昏厥",
      "多元工具怪：喵喵EX、吉雉雞EX、土龍軸確保抽濾順暢",
    ],
    favorableSlugs: ["mega-diancie", "aegislash"],
    unfavorableSlugs: ["fossil-box", "zoroark"],
  },
  {
    slug: "froslass-lopunny",
    archetype: "組合技型",
    summary:
      "「雪妖女長耳兔」是一套兼具高爆發傷害與穩定性的牌組。前期可先透過長耳兔EX透過換位達成招式需求穩定輸出230傷害，中後期則讓雪妖女EX針對對手手排數量拿取2獎以上獎賞卡。若對手控制手牌數量則可繼續透過長耳兔攻擊，只要掌握好雙打手使用時機，就能輕鬆體驗順暢連貫的進攻節奏。",
    winConditions: [
      "拉帝亞斯、寶可夢交替、氣球、回收機可使超級長耳兔每回合可穩定使出【疾風直撞】招式，對對手戰鬥寶可夢造成230點傷害",
      "填薄霧能量給超級長耳兔可避免被胡地昏厥及多龍點傷",
      "後期可用雪妖女招式【怨言】昏厥對手2獎以上寶可夢",
      "若搭配魔靈軸和青銅鐘可投入感應超能量快速鋪場",
      "多元工具怪：喵喵EX、吉雉雞EX、土龍軸確保抽濾順暢",
    ],
    favorableSlugs: ["slowking", "hua-yin"],
    unfavorableSlugs: ["honchkrow", "rayquaza"],
  },
  {
    slug: "wailord",
    archetype: "耐久型",
    summary:
      "「吼鯨王」是一套以高血量生存與直接重擊為核心、操作直覺的牌組。前期專注展開與累積能量，讓吼鯨王在場上站穩腳步；中後期則發揮高血量的優勢，持續與對手進行正面交換並收下獎賞卡。非常適合喜歡穩定推進、享受高傷害的玩家！",
    winConditions: [
      "投入小霞的朝氣和閃焰王牌可快速完成吼鯨王招式能量需求",
      "火箭隊接收器配合拉姆達抓取貴重手推車可在一回合完成鋪場",
      "後期可用雪妖女招式【怨言】昏厥對手2獎以上寶可夢",
      "投入以豐收漁網、夜間擔架、能量回收器回收棄牌區大量水能量",
      "多元工具怪：喵喵EX、吉雉雞EX、土龍軸確保抽濾順暢",
    ],
    favorableSlugs: ["zoroark", "cinccino"],
    unfavorableSlugs: ["zeraora", "mega-manectric"],
  },
  // 惡系
  {
    slug: "zoroark",
    archetype: "快攻型",
    summary:
      "圍繞索羅亞克EX的惡系抽濾牌組，透過特性抽牌與N的PP劑快速填能並維持手牌流轉。可搭配桃歹郎、鎖鏈糬、萊希拉姆或達摩狒狒等打手，兼具節奏推進與多獎賞收割彈性。",
    winConditions: [
      "索羅亞克EX特性、高級球搭配N的PP劑可回填棄牌區惡能給索羅亞克EX",
      "桃歹郎使戰鬥場索羅亞克中毒搭配空手道及鎖鏈糬可一次昏厥2獎以上寶可夢",
      "若索羅亞克EX身上有傷害則可使用萊希拉姆招式造成高傷害",
      "前期可透過達摩狒狒穿傷對手關鍵基礎及1階寶可夢，拖延對手進攻節奏",
      "Ace可投入秘密箱抓取關鍵養成資源或是不公印章在關鍵時刻干擾對手手牌",
      "投入氣球及N的城堡、桃歹郎使索羅亞克能快速換位，解除捷克羅姆招式限制",
    ],
    favorableSlugs: ["toucannon", "tera-box"],
    unfavorableSlugs: ["venusaur", "mega-diancie"],
  },
  {
    slug: "dark-box",
    archetype: "組合技型",
    summary:
      "以超級阿勃梭魯EX為核心的惡系控場與打擊牌組，前期透過【惡之鉤爪】造成200傷害並干擾對手資源，中後期再以【死亡終局】配合願增猿轉傷完成收頭。常搭配超級差不多娃娃、顫弦蠑螈填能與猛惡菇、伊裴爾塔爾等，兼顧干擾與高輸出。",
    winConditions: [
      "投入超級差不多娃娃及顫弦蠑螈以完成填能需求",
      "前期透過超級阿勃縮魯EX招式【惡之鉤爪】造成200傷害並丟棄對手關鍵資源",
      "後期使用超級阿勃縮魯EX招式【死亡終局】配合願增猿昏厥對手2獎以上寶可夢",
      "投入猛惡菇、桃歹郎、古玉魚等換取獎賞卡優勢",
      "伊菲爾塔爾、含羞苞搭配暗黑鈴可拖慢對手進攻節奏，以養成自身打手",
      "拉姆達搭配貴重手推車可快速在後攻第一回合完成鋪場需求",
    ],
    favorableSlugs: ["alakazam", "rocket-mewtwo", "slowking"],
    unfavorableSlugs: ["garchomp", "lucario", "gou-zan-gou"],
  },
  {
    slug: "grimmsnarl",
    archetype: "控場型",
    summary:
      "以長毛巨魔EX為核心的惡系鋪傷與控場牌組，透過招式對戰鬥場輸出180點傷害並穿傷備戰區30點，再結合雪妖女小閃、願增猿與伊裴爾塔爾持續點傷轉傷。搭配拉姆達與秘密箱快速成型，屬於步步壓低對手血線的控場型構築。",
    winConditions: [
      "拉姆達抓取秘密箱再抓取糖果和場地即可快速養成長毛巨魔EX",
      "長毛巨魔EX招式可對對手戰鬥寶可夢造成180傷害並穿傷30傷害給備戰區寶可夢",
      "伊菲爾塔爾搭配願增猿及雪妖女小閃可控制對手不能撤退並持續點傷轉傷",
      "投入土龍節節以確保抽濾順暢",
    ],
    favorableSlugs: ["alakazam", "hua-yin", "slowking"],
    unfavorableSlugs: ["garchomp", "zygarde", "greninja"],
  },
  {
    slug: "darkrai",
    archetype: "爆發型",
    summary:
      "以超級達克萊伊EX為核心的惡系高壓打擊牌組，透過超級差不多娃娃、顫弦蠑螈等能量支援快速備戰，並結合【深淵之瞳】與暗黑鈴在關鍵回合收割多張獎賞卡。亦可搭配伊裴爾塔爾、猛惡菇等干擾對手節奏，屬於高傷害與控場兼具的牌組。",
    winConditions: [
      "投入超級差不多娃娃及顫弦蠑螈以完成填能需求",
      "超級達克萊伊EX招式【深淵之瞳】搭配暗黑鈴可一回合昏厥2獎以上寶可夢",
      "投入猛惡菇、桃歹郎、古玉魚等換取獎賞卡優勢",
      "伊菲爾塔爾、含羞苞搭配暗黑鈴可拖慢對手進攻節奏，以養成自身打手",
      "拉姆達搭配貴重手推車可快速在後攻第一回合完成鋪場需求",
    ],
    favorableSlugs: ["mega-diancie", "slowking", "rocket-mewtwo"],
    unfavorableSlugs: ["zoroark", "greninja", "hua-yin"],
  },
  {
    slug: "honchkrow",
    archetype: "快攻型",
    summary:
      "以烏鴉頭頭為核心的火箭隊體系牌組，投入大量火箭隊支援者強化【火箭羽毛】輸出，並以火箭隊接收器、寶可齒輪3.0快速調度資源。中後期可銜接多邊獸【R指令】或火箭隊迷你Q針對特定牌型，屬於節奏明快且干擾性高的構築。",
    winConditions: [
      "投入20張火箭隊的支援者使烏鴉頭頭招式【火箭羽毛】傷害增加",
      "前期透過烏鴉頭頭招式【火箭羽毛】丟棄手上火箭隊支援者攻擊",
      "後期透過多邊獸招式【R指令】拿取最後的獎賞卡",
      "投入火箭隊的迷你Q和急凍鳥以針對多龍牌組",
      "火箭隊接收器、洛拍棒、寶可齒輪3.0以快速從牌庫抓取支援者",
      "能量部分投入火箭隊和燃火能量以一回合完成填能需求",
    ],
    favorableSlugs: ["lucario", "garchomp", "mega-diancie"],
    unfavorableSlugs: ["zeraora", "mega-manectric"],
  },
  {
    slug: "malamar",
    archetype: "鋪場剋星型",
    summary:
      "以超級烏賊王EX為核心的惡系控場與傷害連動牌組，搭配配樂之笛、顫弦蠑螈與阿杏等調度資源與填能。透過【精神傀儡】配合鎖鏈糬、桃歹郎與願增猿轉傷補足收頭門檻，屬於重視節奏控管與精準收割的牌組。",
    winConditions: [
      "投入配樂之笛配合超級烏賊王EX招式【精神傀儡】對對手戰鬥寶可夢造成高傷害",
      "投入顫弦蠑螈、阿杏以完成填能需求",
      "投入猛惡菇、桃歹郎、古玉魚等換取獎賞卡優勢",
      "伊菲爾塔爾、含羞苞搭配暗黑鈴可拖慢對手進攻節奏，以養成自身打手",
      "阿杏、桃歹郎搭配鎖鏈糬可使超級烏賊王傷害增加40點，補足昏厥所需傷害",
      "能量轉移搭配願增猿可轉傷自身傷害給對手寶可夢",
    ],
    favorableSlugs: ["toucannon", "festival-dance"],
    unfavorableSlugs: ["rayquaza"],
  },
  // 超系
  {
    slug: "mega-diancie",
    archetype: "坦克型",
    summary:
      "以超級蒂安希EX為核心的穩健輸出與干擾牌組，透過鬥子、阿克羅馬與感應超能量、神秘花園等組件快速成型，並以穩定240傷害與減傷維持前線。可搭配魔靈進化鏈阻礙對手基礎與1階打手，並投入皮皮EX針對太晶與多龍牌組。",
    winConditions: [
      "投入鬥子、阿克羅馬可抓取感應超能量快速完成鋪場需求",
      "高級球、丹瑜、神秘花園丟棄手上超能量到棄牌區給奇跡修正檔回填",
      "投入大量魔靈進化鏈針對對手基礎和1階打手，阻礙其進攻節奏",
      "遇到高血量牌組使用超級蒂安希穩定輸出240傷害，並自身減傷30",
      "皮皮EX可克制太晶BOX及多龍牌組",
      "投入振義髮配合老大可解除對手攜帶可達鴨導致魔靈特性無法使用問題",
    ],
    favorableSlugs: ["garchomp", "lucario", "gou-zan-gou"],
    unfavorableSlugs: ["darkrai", "malamar", "dark-box"],
  },
  {
    slug: "slowking",
    archetype: "應變型",
    summary:
      "以呆呆王為核心的智謀調度與多打手應變牌組，透過袋獸EX、拉蒂亞斯EX與暗碼迷快速抽濾並指定檢索關鍵卡牌。能依對局切換酋雷姆、巨金怪或巴布土撥等打手處理不同陣型，屬於操作彈性與戰術變化極高的牌組。",
    winConditions: [
      "袋獸EX搭配拉蒂亞斯EX可在前期快速抽濾獲取關鍵資源",
      "投入暗碼迷搭配袋獸EX特性可指定抓取關鍵卡牌，或是呆呆王招式對象",
      "打手部分投入酋雷姆以在前期穿傷對手基礎和1階寶可夢，拿取3張獎賞卡",
      "打手部分投入巨金怪以一回合昏厥對手2獎寶可夢",
      "若遇到難以厥的戰鬥寶可夢則可用巴布土撥招式使其麻痺無法進攻及撤退",
    ],
    favorableSlugs: ["garchomp", "lucario", "fossil-box"],
    unfavorableSlugs: ["dark-box", "grimmsnarl", "malamar"],
  },
  {
    slug: "alakazam",
    archetype: "後排核心型",
    summary:
      "以胡地為核心的超能系手牌與傷害操作牌組，透過小光、鬥子與土龍節節、富裕能量累積手牌資源並加速進化鏈。搭配改造之槌、蓋諾賽克特道具干擾與圓形競技場／夜間礦山等場地，在前後場精準分配傷害完成收割。",
    winConditions: [
      "支援者部分投入大量小光及鬥子，抓取胡地進化鏈及土龍軸",
      "投入改造之槌避免對手使用薄霧能量或硬岩鬥能量阻礙胡地招式效果",
      "土龍節節搭配富裕能量可大量增加手牌數量，滿足胡地招式傷害需求",
      "投入蓋諾賽克特搭配氣球、手持循環扇、幸運頭盔、莉莉艾珍珠等道具卡使對手無法使用Ace卡",
      "皮皮EX搭配莉莉艾的珍珠可減少1張獎賞卡，在胡地無法進攻時可用其進攻",
      "場地卡投入圓形競技場或是夜間礦山可針對多龍牌組",
    ],
    favorableSlugs: ["garchomp", "lucario", "gou-zan-gou"],
    unfavorableSlugs: ["dark-box", "grimmsnarl", "honchkrow"],
  },
  {
    slug: "hua-yin",
    archetype: "資源循環型",
    summary:
      "主打快節奏突襲與資源丟棄連動的牌組，透過高級球、沐淨、丹瑜、探險家與稜鏡塔快速將化隱特性寶可夢送入棄牌區。前中期可藉破破舵輪或來悲粗茶鋪傷搶佔先機，並搭配皮皮EX、火焰鳥針對特定主流牌型。",
    winConditions: [
      "高級球、沐淨、丹瑜、探險家、稜鏡塔可快速丟棄化隱特性寶可夢到棄牌區",
      "破破舵輪招式有機會在後攻第一回合使出，獲得獎賞卡輪次優勢",
      "投入皮皮EX針對多龍及太晶BOX牌組",
      "來悲粗茶招式可對對手寶可夢鋪傷4個傷害指示物，必要時可使出",
      "投入火焰鳥搭配稜鏡能量以針對草系牌組",
    ],
    favorableSlugs: ["darkrai", "starmie-froslass", "wailord"],
    unfavorableSlugs: ["malamar", "rayquaza"],
  },
  {
    slug: "rocket-mewtwo",
    archetype: "組合技型",
    summary:
      "以火箭隊超夢EX為核心的超能系高爆發牌組，先攻可藉蘭斯與物品卡快速鋪場，並透過操陷珠特性回填能量與前期穿傷。中後期由超夢EX打出高傷害昏厥對手2獎以上寶可夢，並視對局投入皮皮EX與迷你Q搶下多張獎賞卡。",
    winConditions: [
      "先攻第一回合可透過蘭斯及平板、捕蟲組合快速完成鋪場需求",
      "操陷珠特性可回填能量給自己或是超夢EX，完成填能需求",
      "前期可透過操陷珠招式針對對手尚未養成的基礎、1階寶可夢",
      "後期使用超夢招式昏厥對手2獎以上寶可夢",
      "若遇多龍牌組可使用皮皮EX搭配迷你Q在1回合拿取3張獎賞卡",
    ],
    favorableSlugs: ["garchomp", "lucario", "fossil-box"],
    unfavorableSlugs: ["zoroark", "dark-box", "honchkrow"],
  },
  {
    slug: "zamazenta-trevenant",
    archetype: "封鎖組合型",
    summary:
      "結合前期小木靈干擾與中後期朽木妖、古玉鳥高血量收割的牌組，前期可藉赫普頭戴與化郎鎮配合小木靈招式壓制對手基礎寶可夢並爭取防禦判定。搭配拉姆達抓秘密箱與薄霧能量防點傷、混亂，屬於節奏穩健的構築。",
    winConditions: [
      "前期使用小木靈招式搭配卡比獸、赫普頭戴及化郎鎮打出70點傷害昏厥對手基礎寶可夢並可擲一次硬幣若為正面則下回合不會受到招式傷害",
      "後期使用朽木妖、古玉鳥昏厥對手高血量寶可夢",
      "拉姆達抓取秘密箱可快速獲得關鍵資源",
      "投入薄霧能量可避免被多龍點傷、願增猿混亂及受到胡地招式傷害",
    ],
    favorableSlugs: ["zoroark", "dark-box"],
    unfavorableSlugs: ["raging-bolt", "fossil-box"],
  },
  // 一般系
  {
    slug: "cinccino",
    archetype: "耐久消耗型",
    summary:
      "以奇諾栗鼠為核心的鋼系連擊與填能牌組，透過火箭隊接收器、拉姆達與貴重手推車搶攻鋪場，並由金屬怪特性大量灌注鋼能量。後期可銜接超級大嘴娃EX【貪心】拿取最後獎賞卡，並以能量回收器與擔架維持續航。",
    winConditions: [
      "火箭隊接收器抓取拉姆達再拿取手推車可在後攻第一回合完成鋪場需求",
      "金屬怪特性可大量填能給奇諾栗鼠，滿足其招式傷害需求",
      "可投入超級大嘴娃EX以在後期使用【貪心】招式拿取最後的獎賞卡",
      "投入能量回收器及擔架以回收棄牌區鋼能量",
    ],
    favorableSlugs: ["archaludon"],
    unfavorableSlugs: ["lopunny", "zoroark"],
  },
  {
    slug: "lopunny",
    archetype: "快攻游擊型",
    summary:
      "以超級長耳兔EX【疾風直撞】為核心的高機動打擊牌組，搭配大量換位手段穩定輸出230點傷害，並視戰況切換超級雪妖女EX【怨言】處理高血量目標。可投入夢幻、皮皮EX、土龍節節EX與滿充、AZ、英雄斗篷提升容錯與續航。",
    winConditions: [
      "前期使用超級長耳兔EX招式【疾風直撞】搭配大量換位手段穩定輸出230傷害",
      "後期使用超級雪妖女EX招式【怨言】針對對手高血量寶可夢",
      "可投入夢幻及皮皮EX、土龍節節EX作為副打手",
      "投入滿充及AZ搭配英雄斗篷可使超級進化寶可夢不容易被對手一回合昏厥",
    ],
    favorableSlugs: ["cinccino", "mega-diancie"],
    unfavorableSlugs: ["dragon-diglett"],
  },
  {
    slug: "mega-kangaskhan",
    archetype: "運氣爆發型",
    summary:
      "超級袋獸EX特性【跑腿衝刺】在戰鬥場時每回合可抽2張卡，招式【機槍連段】持續擲硬幣，每次正面追加50傷害，配合300高HP與月月熊 赫月EX、皮卡丘EX等多元打手，兼具抽濾與爆發傷害。",
    winConditions: [
      "超級袋獸EX特性【跑腿衝刺】每回合抽2張卡維持手牌資源",
      "招式【機槍連段】正面次數越多傷害越高，有機會昏厥2獎以上寶可夢",
      "300高HP可撐過對手前期攻擊",
      "投入月月熊 赫月EX、皮卡丘EX、願增猿等多元打手針對不同牌組",
      "超大冰淇淋、超級傷藥回復血量延長續航",
    ],
    favorableSlugs: ["aegislash", "archaludon"],
    unfavorableSlugs: ["dragon-diglett"],
  },
  {
    slug: "rayquaza",
    archetype: "能量爆發型",
    summary:
      "以超級烈空坐EX為核心的高爆發重砲牌組，結合袋獸EX、拉蒂亞斯EX與席蘭快速鋪場，並透過鳳王EX特性每回合手填火能、搭配赤松或能量轉移完成招式需求。只要順利累積能量就能打出極具壓迫感的傷害，主宰中後期戰局。",
    winConditions: [
      "袋獸EX搭配拉蒂亞斯EX可在前期快速抽濾獲取關鍵資源",
      "投入暗碼迷搭配袋獸EX特性可指定抓取關鍵卡牌",
      "後攻第一回合可使用能量轉移或是赤松完成烈箭鷹招式需求",
      "投入鳳王EX可透過特性每回合手填2火能給自己，增加烈空坐EX招式傷害",
      "投入席蘭以在前期快速完成鋪場需求",
    ],
    favorableSlugs: ["fossil-box", "wailord"],
    unfavorableSlugs: ["zoroark", "honchkrow"],
  },
  {
    slug: "toucannon",
    archetype: "後排鋪牌型",
    summary:
      "以銃嘴大鳥為核心的太晶連動打擊牌組，透過大空洞與場上太晶寶可夢提升招式傷害，並以旋轉洛托姆配合小光快速養成進化鏈。可搭配太樂巴戈斯、鬥碰、水碰、草碰等副打手與擔架、聖灰回收資源，屬於打擊靈活的構築",
    winConditions: [
      "太晶寶可夢搭配大空洞可使銃嘴大鳥招式傷害增加",
      "可投入太樂巴戈斯、鬥碰、水碰、草碰作為副打手",
      "投入旋轉洛托姆搭配小光可快速養成銃嘴大鳥",
      "投入擔架、聖灰、水蓮以回收棄牌區寶可夢及能量",
      "多元工具怪：貓頭夜鷹、土龍軸、太陽岩月石體系確保運作順暢",
    ],
    favorableSlugs: ["fossil-box", "tera-box"],
    unfavorableSlugs: ["raging-bolt"],
  },
  {
    slug: "igglybuff",
    archetype: "鋪場型",
    summary:
      "透過場上大量30血寶可夢放大寶寶丁招式傷害的快攻／針對型牌組，搭配可達鴨、謝米等組件與大量可寶捕捉器、老大精準狙擊對手備戰區。場地可投入中立中心干擾或圓形競技場防範點傷，屬於節奏直接且具針對性的牌組。",
    winConditions: [
      "投入大量30血寶可夢以增加寶寶丁招式傷害",
      "投入大量寶可捕捉器及老大以針對對手備戰區寶可夢",
      "攜帶擔架及聖灰確保能不斷檔",
      "場地部分投入中立中心阻礙對手進攻節奏；圓形競技場避免被多龍清場",
    ],
    favorableSlugs: [],
    unfavorableSlugs: [],
  },
  // 鋼系
  {
    slug: "archaludon",
    archetype: "高耐久控場型",
    summary:
      "鋁鋼橋龍EX從手牌進化時特性【合金構築】可將棄牌區最多2張基本能量附於場上寶可夢，招式【金屬防衛者】造成220傷害並使自己下回合不受弱點影響，配合300高HP兼具耐久與續航力。",
    winConditions: [
      "鋁鋼橋龍EX特性【合金構築】進化時快速完成填能需求",
      "招式【金屬防衛者】220傷害並使自身下回合不受弱點影響",
      "300高HP可撐過對手前期攻擊",
      "投入願增猿、超級大嘴娃EX作為輔助打手",
      "多元工具怪：喵喵EX、吉雉雞EX確保運作順暢",
    ],
    favorableSlugs: ["cinccino", "toucannon"],
    unfavorableSlugs: ["lucario", "garchomp"],
  },
  {
    slug: "dragon-diglett",
    archetype: "高火力主軸型",
    summary:
      "以超級龍頭地鼠為核心的鋼系重砲打擊牌組，透過火箭隊接收器與拉姆達抓手推車快速鋪場，並由蓋諾賽克特調度金屬怪加速填能。搭配巨金怪換取獎賞卡優勢與能量回收器、擔架回收鋼能量，屬於火力直接、節奏明快的牌組。",
    winConditions: [
      "火箭隊接收器搭配拉姆達抓取手推車可快速完成鋪場需求",
      "蓋諾賽克特抓取金屬怪加速填能速度",
      "投入擔架和能量回收器以回收棄牌區鋼能量",
      "投入巨金怪以換取獎賞卡優勢",
    ],
    favorableSlugs: ["aegislash"],
    unfavorableSlugs: ["zoroark"],
  },
  {
    slug: "aegislash",
    archetype: "增傷核心型",
    summary:
      "以雙劍鞘為核心的鋼系連擊與進化鏈牌組，透過小光、鬥子快速檢索進化組件，並以燃火能量與麻麻鰻回填棄牌區雷能量維持攻勢。搭配擔架、聖灰、釣竿Max、水蓮回收進化鏈與土龍軸、日月石抽濾，屬於持續施壓的構築。",
    winConditions: [
      "投入小光、鬥子抓取大量雙劍鞘招式所需之進化鏈",
      "填能部分投入燃火能量和麻麻鰻回填棄牌區雷能量",
      "投入擔架、聖灰、釣竿Max、水蓮以回收棄牌區雙劍鞘進化鏈",
      "抽濾部分可投入土龍軸、日月石",
    ],
    favorableSlugs: ["archaludon", "fossil-box"],
    unfavorableSlugs: ["zoroark", "honchkrow"],
  },
  // 火系
  {
    slug: "charizard",
    archetype: "能量爆發型",
    summary:
      "以超級噴火龍為核心的火系高爆發牌組，透過花舞鳥特性在場上有超級寶可夢時不限次數填火能給備戰區火系寶可夢，並以小光、鬥子搭配神奇糖果一回合進化成型。前期可藉超級袋獸、烈箭鷹穩定輸出150傷害，並以圓形競技場或熔岩洞控場。",
    winConditions: [
      "花舞鳥特性只要場上有超級寶可夢可不限次數填火能給備戰區火寶可夢身上",
      "投入小光和鬥子搭配神奇糖果可以一回合進化超級噴火龍",
      "超級袋獸搭配烈箭鷹及燃火能、新衝天能量可在前期穩定輸出150傷害",
      "場地部分可投入圓形競技場防止多龍點傷，或是熔岩洞封鎖進化寶可夢特性",
    ],
    favorableSlugs: [],
    unfavorableSlugs: [],
  },
];

export function getDeckGuide(slug: string): DeckGuide | undefined {
  return deckGuides.find((g) => g.slug === slug);
}

/** 依 tierList 的順序回傳「已收錄攻略」的牌組清單，用於索引頁排序顯示。 */
export function guidedDecks() {
  return tierList.filter((d) => deckGuides.some((g) => g.slug === d.slug));
}
