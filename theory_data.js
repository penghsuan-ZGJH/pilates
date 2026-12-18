// 皮拉提斯解剖學 - 第 1～3 章理論與解剖資料庫 (theory_data.js)

const THEORY_PRINCIPLES = [
  {
    "id": "p-01",
    "type": "principle",
    "title": "呼吸 (Breath)",
    "summary": "身體發電所（powerhouse）的燃料，將所有基礎原則交織在一起的線。",
    "details": "呼吸肌是維持生命唯一必需的骨骼肌。將氧氣帶入並排除二氧化碳，在皮拉提斯中運用側呼吸法、固定呼吸模式與主動呼吸法，避免閉氣用力（Valsalva maneuver）並活化深層腹橫肌。",
    "image": "fig1-4.jpg"
  },
  {
    "id": "p-02",
    "type": "principle",
    "title": "專注 (Concentration)",
    "summary": "對單一事物的注意力，確保以最佳技巧正確執行每個動作。",
    "details": "從每個運動前的「思想檢查（mental checklist）」開始，感受呼吸模式與準備作用的肌肉。在整個運動過程中必須持續專注於身體排列與穩定性。",
    "image": null
  },
  {
    "id": "p-03",
    "type": "principle",
    "title": "核心 (Center)",
    "summary": "與身體重心及發電所（powerhouse）相關，所有動作能量的泉源。",
    "details": "站立時平均重心位於薦椎第二節前方（約身高 55% 處），每人構造不同會影響動作難易度。皮拉提斯中的核心包含腹腔、下背部與骨盆肌群。",
    "image": null
  },
  {
    "id": "p-04",
    "type": "principle",
    "title": "控制 (Control)",
    "summary": "執行特定動作時的精細調整，減少錯誤並避免過度肌肉張力。",
    "details": "高度控制力表現為精確的身體排列、較佳的協調與平衡感、用較少的力量完成複雜動作。透過大量練習建立精準的動作程式。",
    "image": null
  },
  {
    "id": "p-05",
    "type": "principle",
    "title": "精確 (Precision)",
    "summary": "分辨皮拉提斯與其他運動系統的關鍵，著重於執行動作的精準度。",
    "details": "瞭解解剖構造能知道哪些肌肉正在作用、哪些該收縮。精確度愈好，達成目標與獲得的好處愈大，也能活化單一肌肉並整合所有所需肌群。",
    "image": null
  },
  {
    "id": "p-06",
    "type": "principle",
    "title": "流暢 (Flow)",
    "summary": "從強而有力的核心向外湧出，平順且沒有阻斷的連貫動作。",
    "details": "需要對動作有深入了解，並運用精確的肌肉活化與適當收縮時機。熟練後不僅單一動作流暢，動作與動作之間的轉換也能創造整體課程的流暢度。",
    "image": null
  },
  {
    "id": "b-01",
    "type": "breathing",
    "title": "側呼吸法 (Lateral Breathing)",
    "summary": "肋間呼吸：吸吐氣時肋廓向外擴張，同時維持深層腹肌向內收縮。",
    "details": "與一般橫膈呼吸（放鬆腹肌讓肚子向外推）不同，側呼吸法讓執行運動時腹肌仍能維持收縮以保持核心穩定，猶如束腹支撐一般。",
    "image": "fig1-4.jpg"
  },
  {
    "id": "b-02",
    "type": "breathing",
    "title": "固定呼吸模式 (Set Breath Patterns)",
    "summary": "指定動作階段吸氣或吐氣，避免憋氣與血壓危險上升。",
    "details": "特別在最費力的階段吐氣，可避免閉氣用力（Valsalva maneuver），同時透過吐氣活化深層腹橫肌，並建立動態且有節奏的動作質感。",
    "image": null
  },
  {
    "id": "b-03",
    "type": "breathing",
    "title": "主動呼吸法／拍擊式呼吸 (Active Breathing)",
    "summary": "如「百式」5 吸 5 吐，有聲音、有節奏且更用力地強調呼吸節拍。",
    "details": "吐氣時內肋間肌與腹肌主動收縮，吸氣時外肋間肌加強出力。Ron Fletcher 發展的拍擊式呼吸如氣球小口穩定釋氣，應依學員張力狀況個別化調整。",
    "image": null
  }
];

const POSTURE_DEVIATIONS = [
  {
    "id": "pos-01",
    "title": "理想站立姿勢（鉛垂線對齊）",
    "description": "耳垂、肩膀上端中點、肋廓中心、股骨大轉子、膝蓋中間正前方、腳踝正前方皆落在垂直鉛垂線上。",
    "checkpoints": [
      "足部正中不內外旋",
      "膝部打直不超伸",
      "骨盆與脊椎弧度正中",
      "肩胛骨正中且肩膀打開",
      "頭在肩膀正上方"
    ],
    "target_muscles_to_filter": []
  },
  {
    "id": "pos-02",
    "title": "頭部前傾／胸椎過度後凸（駝背）",
    "description": "頸椎弧度過大導致耳垂與下巴位於鉛垂線前方，胸椎弧度增加形成駝背。",
    "checkpoints": [
      "下巴前突",
      "上背部圓拱",
      "常見於久坐或老化"
    ],
    "target_muscles_to_filter": [
      "半棘肌",
      "豎脊肌"
    ]
  },
  {
    "id": "pos-03",
    "title": "腰椎過度前凸（伴隨骨盆前傾）",
    "description": "下背部弧度過大，前上髂骨棘（ASIS）移到恥骨聯合（PS）前方，增加下背痛風險。",
    "checkpoints": [
      "下背過度拱起",
      "骨盆前傾",
      "需強化腹肌並放鬆髂腰肌與下脊椎伸肌"
    ],
    "target_muscles_to_filter": [
      "腹直肌",
      "腹斜肌",
      "腹橫肌"
    ]
  },
  {
    "id": "pos-04",
    "title": "平背姿勢 (Flat Back)",
    "description": "腰椎或其他脊椎弧度比正常程度小，影響脊椎吸收震力與自然功能。",
    "checkpoints": [
      "腰椎弧度消失變平",
      "目標並非消除自然弧度，而是維持正中平衡"
    ],
    "target_muscles_to_filter": [
      "豎脊肌",
      "髂腰肌"
    ]
  }
];

const PELVIC_LANDMARKS = [
  {
    "id": "lm-01",
    "name": "髂嵴 (Iliac crest)",
    "how_to_find": "雙手沿著腰部往下摸，可摸到骨盆上方如翅膀狀的大山脊上緣。"
  },
  {
    "id": "lm-02",
    "name": "前上髂骨棘 (ASIS)",
    "how_to_find": "沿著髂嵴前方向下滑，在每一邊骨盆前方摸到的明顯骨頭隆起。"
  },
  {
    "id": "lm-03",
    "name": "恥骨聯合 (PS)",
    "how_to_find": "骨盆下方最向前突出的軟骨連結處；側面觀時，ASIS 與 PS 垂直對齊即為「骨盆正中」。"
  },
  {
    "id": "lm-04",
    "name": "坐骨粗隆 (Ischial tuberosity)",
    "how_to_find": "即「坐骨」。身體前傾時從後方將指尖放骨盆底部，慢慢坐正即可感受到向下壓的突起。"
  },
  {
    "id": "lm-05",
    "name": "大轉子 (Greater trochanter)",
    "how_to_find": "大拇指放髂嵴，中指沿大腿側面往下摸，將大腿內外旋轉即可感覺到股骨上端突出的移動。用於定位能量核心底部。"
  }
];

const CUES_LIBRARY = [
  {
    "id": "cue-01",
    "cue": "將肚臍或腹部往脊椎方向內收或往內挖空",
    "purpose": "避免腹壁向外突出，最有效誘發深層腹橫肌收縮",
    "imagery": "想像肚臍內連一條細繩往脊椎拉緊，或像在沙灘上挖沙",
    "related_muscles": [
      "腹橫肌"
    ]
  },
  {
    "id": "cue-02",
    "cue": "將脊椎帶向地墊方向",
    "purpose": "仰躺時減少腰椎弧度、骨盆微後傾，避免腰椎過度後伸",
    "imagery": "用力將腹部內收，使腰椎更靠近或貼近地墊",
    "related_muscles": [
      "腹直肌",
      "腹斜肌",
      "腹橫肌"
    ]
  },
  {
    "id": "cue-03",
    "cue": "將腹部向上拉起",
    "purpose": "利用腹肌下端附著點產生骨盆後傾，鼓勵腰椎圓弧或限制前傾",
    "imagery": "把骨盆前側往上拉向胸口方向",
    "related_muscles": [
      "腹直肌",
      "腹斜肌"
    ]
  },
  {
    "id": "cue-04",
    "cue": "維持肋廓向下與向後",
    "purpose": "避免肋骨向前驅動（肋骨外翻），穩住軀幹或幫助脊椎屈曲",
    "imagery": "將前下側肋骨輕輕收向骨盆與脊椎方向",
    "related_muscles": [
      "腹直肌",
      "腹外斜肌",
      "腹內斜肌"
    ]
  },
  {
    "id": "cue-05",
    "cue": "作出 C 型弧度",
    "purpose": "避免只彎頸椎與上胸椎，將屈曲均勻分散至整個脊椎（特別是較緊的腰椎）",
    "imagery": "讓頭部、脊椎與骨盆一同彎曲形成流暢的 C 字形",
    "related_muscles": [
      "腹直肌",
      "腹外斜肌",
      "腹內斜肌"
    ]
  },
  {
    "id": "cue-06",
    "cue": "拉長你的脖子",
    "purpose": "改善頭部前傾與頸部過度前凸，收縮頸屈肌並放鬆頸伸肌",
    "imagery": "想像頸部後方拉長延伸，下巴微向下與向後收",
    "related_muscles": [
      "頸屈肌"
    ]
  },
  {
    "id": "cue-07",
    "cue": "將下巴帶往胸部",
    "purpose": "減少仰躺腹肌運動時的頸部壓力（下巴與胸腔保持一個小拳頭或檸檬的距離）",
    "imagery": "像輕輕夾住一顆檸檬，讓頭部對準胸椎弧線",
    "related_muscles": [
      "腹直肌",
      "頸屈肌"
    ]
  },
  {
    "id": "cue-08",
    "cue": "一次動一節的脊椎（平滑有順序地活動）",
    "purpose": "避免整片脊椎僵硬成一塊移動，達到每節脊椎的最大活動幅度",
    "imagery": "像珍珠項鍊一顆一顆依序提起或放回地墊",
    "related_muscles": [
      "腹肌",
      "豎脊肌",
      "多裂肌"
    ]
  },
  {
    "id": "cue-09",
    "cue": "保持骨盆與腰椎在正中位置",
    "purpose": "練習核心肌肉共同收縮，維持日常活動所需的自然脊椎弧度",
    "imagery": "腹部輕輕內收，同時讓坐骨遠離胸廓",
    "related_muscles": [
      "腹橫肌",
      "多裂肌",
      "豎脊肌"
    ]
  },
  {
    "id": "cue-10",
    "cue": "坐直",
    "purpose": "避免坐姿下脊椎垮掉與骨盆後傾，平衡上背伸肌與腹肌",
    "imagery": "將上背部與耳後頭頂向天花板拉直，重心穩穩落在坐骨上",
    "related_muscles": [
      "胸椎伸肌",
      "多裂肌",
      "腹橫肌",
      "髂腰肌"
    ]
  },
  {
    "id": "cue-11",
    "cue": "維持平背姿勢",
    "purpose": "在跪姿、四足跪姿或坐姿中，讓肩膀側面、胸廓與骨盆維持一直線並保持延長感",
    "imagery": "腹部與背部同時用力，讓脊椎像拉長的直線（仍保留自然弧度）",
    "related_muscles": [
      "腹肌",
      "脊椎伸肌"
    ]
  },
  {
    "id": "cue-12",
    "cue": "保持肩胛骨在稍下方到正中的位置",
    "purpose": "避免抬手時不必要地聳肩，平衡上、下斜方肌與前鋸肌",
    "imagery": "保持肩膀與耳朵之間的距離",
    "related_muscles": [
      "下斜方肌",
      "前鋸肌"
    ]
  },
  {
    "id": "cue-13",
    "cue": "拉開或延伸你的手和腳",
    "purpose": "創造長線條與動態動作，維持四肢關節呈直線不過度屈曲或超伸",
    "imagery": "想像有人分別溫柔地拉著手指尖端與腳趾頭往反方向延伸",
    "related_muscles": [
      "全身核心穩定肌群"
    ]
  }
];

const JOINT_MUSCLE_MAP = [
  {
    "region": "脊椎",
    "movement": "脊椎屈曲 (Spinal flexion)",
    "primary": [
      "腹直肌",
      "腹外斜肌",
      "腹內斜肌"
    ],
    "secondary": [
      "髂腰肌"
    ]
  },
  {
    "region": "脊椎",
    "movement": "脊椎伸直 (Spinal extension)",
    "primary": [
      "豎脊肌（棘肌、最長肌、髂肋肌）"
    ],
    "secondary": [
      "半棘肌",
      "脊椎後方深層肌群（棘間肌、橫突間肌、旋轉肌、多裂肌）"
    ]
  },
  {
    "region": "脊椎",
    "movement": "脊椎側彎 (Spinal lateral flexion)",
    "primary": [
      "腹外斜肌（同側）",
      "腹內斜肌（同側）",
      "腰方肌（同側）",
      "豎脊肌（同側）"
    ],
    "secondary": [
      "半棘肌（同側）",
      "脊椎後方深層肌群（同側）",
      "腹直肌（同側）",
      "髂腰肌（同側）"
    ]
  },
  {
    "region": "脊椎",
    "movement": "脊椎旋轉 (Spinal rotation)",
    "primary": [
      "腹外斜肌（對側）",
      "腹內斜肌（同側）",
      "豎脊肌（同側：最長肌、髂肋肌）"
    ],
    "secondary": [
      "半棘肌（對側）",
      "脊椎後方深層肌群（對側：旋轉肌、多裂肌）"
    ]
  },
  {
    "region": "下肢",
    "movement": "髖屈曲 (Hip flexion)",
    "primary": [
      "髂腰肌",
      "股直肌"
    ],
    "secondary": [
      "縫匠肌",
      "闊筋膜張肌",
      "恥骨肌",
      "內收長肌與短肌（下段範圍）"
    ]
  },
  {
    "region": "下肢",
    "movement": "髖後伸 (Hip extension)",
    "primary": [
      "臀大肌",
      "大腿後肌群（半腱肌、半膜肌、股二頭肌）"
    ],
    "secondary": [
      "內收大肌（下纖維）"
    ]
  },
  {
    "region": "下肢",
    "movement": "髖外展 (Hip abduction)",
    "primary": [
      "臀中肌",
      "臀小肌"
    ],
    "secondary": [
      "闊筋膜張肌",
      "縫匠肌",
      "髂腰肌（上段範圍）"
    ]
  },
  {
    "region": "下肢",
    "movement": "髖內收 (Hip adduction)",
    "primary": [
      "內收長肌",
      "內收短肌",
      "內收大肌",
      "股薄肌"
    ],
    "secondary": [
      "恥骨肌"
    ]
  },
  {
    "region": "下肢",
    "movement": "髖外轉 (Hip external rotation)",
    "primary": [
      "臀大肌",
      "深層外轉肌群（梨狀肌、閉孔內外肌、上下孖肌、股方肌）"
    ],
    "secondary": [
      "縫匠肌",
      "股二頭肌"
    ]
  },
  {
    "region": "下肢",
    "movement": "髖內轉 (Hip internal rotation)",
    "primary": [
      "臀中肌（前方纖維）",
      "臀小肌（前方纖維）"
    ],
    "secondary": [
      "闊筋膜張肌",
      "半腱肌",
      "半膜肌"
    ]
  },
  {
    "region": "下肢",
    "movement": "膝屈曲 (Knee flexion)",
    "primary": [
      "大腿後肌群（半腱肌、半膜肌、股二頭肌）"
    ],
    "secondary": [
      "膕肌",
      "股薄肌",
      "縫匠肌",
      "腓腸肌"
    ]
  },
  {
    "region": "下肢",
    "movement": "膝伸直 (Knee extension)",
    "primary": [
      "股四頭肌（股直肌、股內側肌、股中間肌、股外側肌）"
    ],
    "secondary": [
      "闊筋膜張肌（上端）"
    ]
  },
  {
    "region": "下肢",
    "movement": "踝足背屈 (Ankle-foot dorsiflexion)",
    "primary": [
      "脛前肌",
      "伸趾長肌"
    ],
    "secondary": [
      "伸拇長肌",
      "第三腓骨肌"
    ]
  },
  {
    "region": "下肢",
    "movement": "踝足蹠屈 (Ankle-foot plantar flexion)",
    "primary": [
      "腓腸肌",
      "比目魚肌"
    ],
    "secondary": [
      "脛後肌",
      "屈拇長肌",
      "屈趾長肌",
      "腓骨長肌",
      "腓骨短肌"
    ]
  },
  {
    "region": "上肢",
    "movement": "肩屈曲 (Shoulder flexion)",
    "primary": [
      "前三角肌",
      "胸大肌（鎖骨段）"
    ],
    "secondary": [
      "喙肱肌",
      "肱二頭肌"
    ]
  },
  {
    "region": "上肢",
    "movement": "肩伸直 (Shoulder extension)",
    "primary": [
      "闊背肌",
      "大圓肌",
      "胸大肌（胸骨段）"
    ],
    "secondary": [
      "後三角肌",
      "肱三頭肌（長頭）"
    ]
  },
  {
    "region": "上肢",
    "movement": "肩外展 (Shoulder abduction)",
    "primary": [
      "中三角肌",
      "棘上肌"
    ],
    "secondary": [
      "前三角肌",
      "胸大肌（鎖骨段）",
      "肱二頭肌（肩外轉時）"
    ]
  },
  {
    "region": "上肢",
    "movement": "肩內收 (Shoulder adduction)",
    "primary": [
      "胸大肌",
      "闊背肌"
    ],
    "secondary": [
      "後三角肌",
      "前三角肌",
      "大圓肌",
      "喙肱肌",
      "肱二頭肌（短頭）",
      "肱三頭肌（長頭）"
    ]
  },
  {
    "region": "上肢",
    "movement": "肩外轉 (Shoulder external rotation)",
    "primary": [
      "棘下肌",
      "小圓肌"
    ],
    "secondary": [
      "後三角肌"
    ]
  },
  {
    "region": "上肢",
    "movement": "肩內轉 (Shoulder internal rotation)",
    "primary": [
      "肩胛下肌",
      "大圓肌"
    ],
    "secondary": [
      "前三角肌",
      "胸大肌",
      "闊背肌"
    ]
  },
  {
    "region": "上肢",
    "movement": "肩水平外展 (Shoulder horizontal abduction)",
    "primary": [
      "棘下肌",
      "小圓肌",
      "後三角肌"
    ],
    "secondary": [
      "中三角肌（後纖維）",
      "大圓肌",
      "闊背肌"
    ]
  },
  {
    "region": "上肢",
    "movement": "肩水平內收 (Shoulder horizontal adduction)",
    "primary": [
      "胸大肌",
      "前三角肌",
      "喙肱肌"
    ],
    "secondary": [
      "肱二頭肌（短頭）"
    ]
  },
  {
    "region": "上肢",
    "movement": "肩胛骨上抬 (Scapular elevation)",
    "primary": [
      "上斜方肌",
      "提肩胛肌",
      "菱形肌"
    ],
    "secondary": []
  },
  {
    "region": "上肢",
    "movement": "肩胛骨下壓 (Scapular depression)",
    "primary": [
      "下斜方肌",
      "前鋸肌（下段纖維）"
    ],
    "secondary": [
      "胸小肌"
    ]
  },
  {
    "region": "上肢",
    "movement": "肩胛骨外展／內收 (Scapular abduction/adduction)",
    "primary": [
      "前鋸肌（外展）",
      "斜方肌與菱形肌（內收）"
    ],
    "secondary": [
      "胸小肌（外展）",
      "提肩胛肌（內收）"
    ]
  },
  {
    "region": "上肢",
    "movement": "肩胛骨向上／向下旋轉",
    "primary": [
      "前鋸肌與斜方肌（向上）",
      "菱形肌（向下）"
    ],
    "secondary": [
      "提肩胛肌與胸小肌（向下）"
    ]
  },
  {
    "region": "上肢",
    "movement": "肘屈曲 (Elbow flexion)",
    "primary": [
      "肱二頭肌",
      "肱肌"
    ],
    "secondary": [
      "肱橈肌",
      "旋前圓肌"
    ]
  },
  {
    "region": "上肢",
    "movement": "肘伸直 (Elbow extension)",
    "primary": [
      "肱三頭肌"
    ],
    "secondary": [
      "肘肌"
    ]
  }
];

const HIGH_RISK_SAFETY = {
  "warning_title": "低骨密度／椎骨骨折與關節高風險警示（第 3 章）",
  "description": "部分古典動作雖忠於原著保留，但對骨密度低、年長者或脊椎退化族群具有椎骨骨折或過度負荷風險。建議排課時優先改用調整修正版（Modification），若有不適立即停止並尋求醫療諮詢。",
  "exercises": [
    {
      "name_zh": "戲弄者",
      "name_en": "Teaser",
      "risk_type": "從地板將雙腳抬起（高屈曲與長力臂轉矩）",
      "page": 92
    },
    {
      "name_zh": "搖擺式",
      "name_en": "Rocking",
      "risk_type": "將脊椎往後伸到最大範圍",
      "page": 187
    },
    {
      "name_zh": "天鵝潛水",
      "name_en": "Swan Dive",
      "risk_type": "將脊椎往後伸到最大範圍",
      "page": 190
    },
    {
      "name_zh": "控制平衡",
      "name_en": "Control Balance",
      "risk_type": "由頸部承載身體重量",
      "page": 120
    },
    {
      "name_zh": "折刀",
      "name_en": "Jackknife",
      "risk_type": "由頸部承載身體重量",
      "page": 123
    }
  ]
};
