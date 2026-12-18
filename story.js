// Story data for 《轉學攻略竟然!!!???》
// {P} will be replaced with the player's chosen name.

const CHARACTERS = {
  崴崴: {
    name: "崴崴",
    images: {
      預設: "cutouts/崴崴(預設.png",
      樂: "cutouts/崴崴樂.png",
      哀: "cutouts/崴崴哀.png",
      怒: "cutouts/崴崴怒.png"
    }
  },
  孟孟: {
    name: "孟孟",
    images: {
      預設: "cutouts/孟孟(預設.png",
      樂: "cutouts/孟孟樂.png",
      哀: "cutouts/孟孟哀.png",
      怒: "cutouts/孟孟怒.png"
    }
  },
  瑋瑋: {
    name: "瑋瑋",
    images: {
      預設: "cutouts/瑋瑋(預設.png",
      樂: "cutouts/瑋瑋樂.png",
      哀: "cutouts/瑋瑋哀.png",
      怒: "cutouts/瑋瑋怒.png"
    }
  },
  哲哲: {
    name: "哲哲",
    images: {
      預設: "cutouts/哲哲(預設.png",
      樂: "cutouts/哲哲樂.png",
      哀: "cutouts/哲哲哀.png",
      怒: "cutouts/哲哲怒.png"
    }
  },
  坤坤: {
    name: "坤坤",
    images: {
      預設: "cutouts/坤坤.png",
      樂: "cutouts/坤坤.png",
      哀: "cutouts/坤坤.png",
      怒: "cutouts/坤坤.png"
    }
  }
};

const BGM_TRACKS = {
  theme: "audio/崴孟三白天禮物（鋼琴.m4a",
  basketball: "audio/只因你太美.m4a",
  courtyard: "audio/崴孟之歌（鋼琴.m4a",
  be: "audio/崴孟三百天禮物.m4a",
  he: "audio/崴孟星球來的幸福兵.m4a",
  op1: "audio/崴孟之歌.m4a",
  op2: "audio/崴崴仔寶貝.m4a",
  op3: "audio/不專心.m4a",
  op4: "audio/我的新座位.m4a",
  hidden: "audio/情人.m4a"
};

const ENDING_CATALOG = [
  {
    id: "end_be",
    badge: "BAD END",
    title: "《不該存在的第五人》",
    photos: ["【BE結局：不該存在的第五人】.jpg"]
  },
  {
    id: "end_he",
    badge: "HAPPY END",
    title: "《五個人的青春》",
    photos: ["【HE結局：各自的幸福】.jpg"]
  },
  {
    id: "end_op1",
    badge: "OP-1・崴崴線",
    title: "《溫室裡的偏愛》",
    photos: ["【OP-1：崴崴線｜溫室裡的偏愛】.jpg"]
  },
  {
    id: "end_op2",
    badge: "OP-2・孟孟線",
    title: "《走調的協奏曲》",
    photos: ["【OP-2：孟孟線｜走調的協奏曲】.jpg"]
  },
  {
    id: "end_op3",
    badge: "OP-3・瑋瑋線",
    title: "《眼淚的歸屬》",
    photos: ["【OP-3：瑋瑋線｜眼淚的歸屬】.jpg"]
  },
  {
    id: "end_op4",
    badge: "OP-4・哲哲線",
    title: "《融化的極地冰川》",
    photos: ["【OP-4：哲哲線｜融化的極地冰川】.png"]
  },
  {
    id: "end_hidden",
    badge: "HIDDEN END",
    title: "《暗夜裡的獨佔欲（坤坤的陰謀）》",
    photos: ["【隱藏結局：坤坤的陰謀】.jpg"]
  }
];

const STORY_NODES = {
  // ==================== 第一幕：溫室花園 ====================
  act1_start: {
    sceneTitle: "第一幕・溫室花園（早晨）",
    bg: "bg-garden",
    bgm: BGM_TRACKS.theme,
    chars: [],
    lines: [
      { speaker: null, text: "清晨的陽光透過玻璃花房灑落，空氣中漂浮著細小的水霧與泥土的芬芳。{P}手裡捏著皺巴巴的入學通知單，額角滲出細汗，在錯綜複雜的歐式迴廊前停下腳步。" },
      { speaker: "{P}", text: "（嘆氣，抓了抓頭髮）奇怪……地圖上明明寫往左轉就是高二教學樓，怎麼走進花園裡了？這間學校也太大了吧……" },
      { speaker: null, text: "不遠處，一叢盛開的藍雪花後方，傳來「沙沙」的水聲。一個人穿著微濕的圍裙，正踮著腳尖替高處的盆栽澆水，陽光落在他毛茸茸的栗色頭髮上，像鍍了一層金邊。" }
    ],
    next: "act1_meet_wei"
  },

  act1_meet_wei: {
    sceneTitle: "第一幕・溫室花園（早晨）",
    bg: "bg-garden",
    chars: [{ id: "崴崴", emotion: "預設" }],
    lines: [
      { speaker: "崴崴", char: "崴崴", emotion: "預設", text: "咦？你是……新來的同學嗎？我好像沒見過你。" },
      { speaker: "{P}", char: "崴崴", emotion: "預設", text: "（愣了一下，隨即露出有些窘迫的笑）對啊，我今天剛轉來。本來想早點去報到，結果完全迷路了。" },
      { speaker: "崴崴", char: "崴崴", emotion: "樂", text: "嘿嘿，沒事！這裡確實像迷宮一樣，我剛入學的時候也迷路過好幾次！你要找哪裡？我帶你去！" },
      { speaker: "{P}", char: "崴崴", emotion: "預設", text: "二年A班的教室。不會耽誤你照顧花嗎？" },
      { speaker: "崴崴", char: "崴崴", emotion: "樂", text: "沒關係的，它們剛喝飽水！走吧走吧，再不走早自習就要打鐘囉！" },
      { speaker: "崴崴", char: "崴崴", emotion: "預設", text: "對了，你叫什麼名字呀？我是園藝社的崴崴！" },
      { speaker: "{P}", char: "崴崴", emotion: "預設", text: "我叫{P}，朋友都說我長得像折木奉太郎www 嘛，我是覺得沒那麼誇張啦ww（汗顏）" },
      { speaker: "崴崴", char: "崴崴", emotion: "樂", text: "{P}？好特別的名字！感覺很好記呢。" }
    ],
    choice: {
      prompt: "面對熱心帶路的崴崴，你打算怎麼回應？",
      options: [
        {
          label: "「你的名字也很可愛，跟剛剛那些花一樣。」",
          effects: { affection: { 崴崴: 10 }, tags: ["溫和"] },
          next: "act1_choice_good"
        },
        {
          label: "「謝謝，希望今天能順利交到朋友。」",
          effects: { affection: { 崴崴: 5 }, tags: ["觀察"] },
          next: "act1_choice_mid"
        },
        {
          label: "「崴崴？這名字真土。對了，二年級教室到底在哪？我很急。」",
          effects: { affection: { 崴崴: -5 }, tags: ["強硬"] },
          next: "act1_choice_bad"
        }
      ]
    }
  },

  act1_choice_good: {
    sceneTitle: "第一幕・二年A班教室外",
    bg: "bg-garden",
    chars: [{ id: "崴崴", emotion: "樂" }],
    lines: [
      { speaker: null, char: "崴崴", emotion: "樂", text: "崴崴的臉瞬間紅透，慌忙把水壺抱在胸前。" },
      { speaker: "崴崴", char: "崴崴", emotion: "樂", text: "謝、謝謝……到了！如果中午不知道要去哪裡吃飯，可以來溫室找我喔，那裡很涼快的！" },
      { speaker: "{P}", char: "崴崴", emotion: "預設", text: "真的嗎？太謝謝你了，崴崴。" },
      { speaker: "崴崴", char: "崴崴", emotion: "樂", text: "不客氣！那我先回去收水壺啦，拜拜！" },
      { speaker: null, text: "看著崴崴離開的背影，{P}心底湧起一股暖意。" }
    ],
    next: "act2_start"
  },

  act1_choice_mid: {
    sceneTitle: "第一幕・二年A班教室外",
    bg: "bg-garden",
    chars: [{ id: "崴崴", emotion: "預設" }],
    lines: [
      { speaker: "崴崴", char: "崴崴", emotion: "樂", text: "一定可以的！對了，如果中午不知道要去哪裡吃飯，可以來溫室找我喔，那裡很涼快的！" },
      { speaker: "{P}", char: "崴崴", emotion: "預設", text: "真的嗎？太謝謝你了，崴崴。" },
      { speaker: "崴崴", char: "崴崴", emotion: "預設", text: "不客氣！那我先回去收水壺啦，拜拜！" }
    ],
    next: "act2_start"
  },

  act1_choice_bad: {
    sceneTitle: "第一幕・二年A班教室外",
    bg: "bg-garden",
    chars: [{ id: "崴崴", emotion: "哀" }],
    lines: [
      { speaker: null, char: "崴崴", emotion: "哀", text: "崴崴被嚇了一跳，表情有些尷尬地指了指前方。" },
      { speaker: "崴崴", char: "崴崴", emotion: "哀", text: "前面左轉就是了……如果中午想找地方休息，溫室那邊很涼快……那我先回去收水壺了，拜拜。" }
    ],
    next: "act2_start"
  },

  // ==================== 第二幕：音樂教室（抉擇 2） ====================
  act2_start: {
    sceneTitle: "第二幕・舊校舍三樓・音樂教室外（午休時間）",
    bg: "bg-music",
    chars: [],
    lines: [
      { speaker: null, text: "午後的陽光有些慵懶，走廊上空無一人。一陣清澈而略帶憂傷的鋼琴聲從走廊盡頭傳來，像山間流淌的溪水，瞬間撫平了轉學第一天的緊張感。" },
      { speaker: null, text: "循著鋼琴聲來到琴房門口，木門虛掩著。門內的身影正專注地在黑白鍵上彈奏。" }
    ],
    choice: {
      prompt: "站在琴房門口，你會怎麼做？",
      dynamicGenerator: (state) => {
        const opts = [
          {
            label: "禮貌敲門：「琴聲很美，不好意思打擾了。」",
            effects: { affection: { 孟孟: 10 }, tags: ["孟孟好感"] },
            next: "act2_friendly"
          },
          {
            label: "靜靜站在門口聽完，等曲子結束再輕輕鼓掌。",
            effects: { affection: { 孟孟: 5 }, tags: ["孟孟好感"] },
            next: "act2_friendly"
          }
        ];
        if (state.tags.includes("溫和")) {
          opts.push({
            label: "帶著微笑推門問候：「崴崴帶我逛校園，順路聽到琴聲！」",
            effects: { affection: { 孟孟: 10 }, tags: ["孟孟好感"] },
            next: "act2_friendly"
          });
        } else if (state.tags.includes("觀察")) {
          opts.push({
            label: "默默拿出手機，想把這段鋼琴聲錄下來。",
            effects: { affection: { 孟孟: 0 } },
            next: "act2_neutral_cold"
          });
        } else {
          opts.push({
            label: "直接推門問話：「你是誰？午休可以這樣彈琴嗎？」",
            effects: { affection: { 孟孟: -10 }, tags: ["孟孟反感"] },
            next: "act2_bad"
          });
        }
        return opts;
      }
    }
  },

  act2_friendly: {
    sceneTitle: "第二幕・舊校舍三樓・音樂教室",
    bg: "bg-music",
    chars: [{ id: "孟孟", emotion: "預設" }],
    lines: [
      { speaker: null, char: "孟孟", emotion: "預設", text: "琴房內，白色窗簾隨風輕揚。孟孟穿著整齊的制服，修長的手指從琴鍵上緩緩抬起。最後一個音符落下，在空氣中久久迴盪。" },
      { speaker: "孟孟", char: "孟孟", emotion: "預設", text: "（沒有回頭，聲音低沉而溫潤）門外的同學，站了很久了吧？進來吧，不用客氣。" },
      { speaker: "{P}", char: "孟孟", emotion: "預設", text: "（有些局促地走進去）抱歉！我不是故意偷聽的，只是剛才的曲子太好聽了，忍不住就停下來了。" },
      { speaker: "孟孟", char: "孟孟", emotion: "樂", text: "（轉過身，唇角勾起一抹極具親和力的微笑）謝謝。你是今天剛轉來二年A班的{P}吧？早上在學生會聽老師提過。歡迎來到楠桃。" },
      { speaker: "{P}", char: "孟孟", emotion: "預設", text: "學長連我的名字都知道？（走到鋼琴旁）剛才那首曲子叫什麼名字？聽起來……好像有很多心事。" },
      { speaker: "孟孟", char: "孟孟", emotion: "哀", text: "（指尖輕輕摩挲著琴鍵）只是隨手彈的即興曲。在學校裡，大家總覺得學生會副會長應該隨時保持完美、隨時微笑。只有坐在這裡的時候，我才覺得自己可以不用偽裝。" },
      { speaker: "{P}", char: "孟孟", emotion: "預設", text: "（看著他的眼睛，認真地說）那學長現在不用對我維持「完美微笑」也沒關係。" },
      { speaker: "孟孟", char: "孟孟", emotion: "樂", text: "（微微一怔，隨即低聲笑了出來）你這個人……真的很特別。" },
      { speaker: null, char: "孟孟", emotion: "預設", text: "兩人靠在窗邊聊了一整個午休，從音樂聊到校園趣事。預備鐘聲響起。" },
      { speaker: "孟孟", char: "孟孟", emotion: "預設", text: "（抬手看了看錶）時間過得真快。" },
      { speaker: "{P}", char: "孟孟", emotion: "預設", text: "是啊，跟學長聊天很放鬆。" },
      { speaker: "孟孟", char: "孟孟", emotion: "樂", text: "（輕輕幫{P}撥掉肩膀上沾到的櫻花瓣）以後午休如果覺得吵，隨時可以來琴房找我。這裡……只對你開放。" }
    ],
    next: "act3_start"
  },

  act2_neutral_cold: {
    sceneTitle: "第二幕・舊校舍三樓・音樂教室",
    bg: "bg-music",
    chars: [{ id: "孟孟", emotion: "預設" }],
    lines: [
      { speaker: "孟孟", char: "孟孟", emotion: "哀", text: "（停下琴聲，淡淡地看過來）同學，未經允許在門口錄音，不太禮貌喔。" },
      { speaker: "{P}", char: "孟孟", emotion: "預設", text: "抱歉！我只是覺得曲子很好聽，馬上收起來！" },
      { speaker: "孟孟", char: "孟孟", emotion: "預設", text: "你是今天轉來的{P}吧？預備鐘快響了，先回教室吧。" }
    ],
    next: "act3_start"
  },

  act2_bad: {
    sceneTitle: "第二幕・舊校舍三樓・音樂教室",
    bg: "bg-music",
    chars: [{ id: "孟孟", emotion: "怒" }],
    lines: [
      { speaker: "孟孟", char: "孟孟", emotion: "怒", text: "（眼神瞬間變冷，合上琴蓋）我是學生會副會長孟孟。音樂教室午休有申請使用許可，倒是這位轉學生，講話還真是直接啊。" },
      { speaker: "{P}", char: "孟孟", emotion: "怒", text: "……呃，打擾了。" },
      { speaker: null, text: "教室裡的空氣降到冰點，{P}只好默默退了出去。" }
    ],
    next: "act3_start"
  },

  // ==================== 第三幕：室外籃球場（抉擇 3 + 小遊戲） ====================
  act3_start: {
    sceneTitle: "第三幕・室外籃球場（下午體育課）",
    bg: "bg-court",
    chars: [{ id: "哲哲", emotion: "預設" }],
    lines: [
      { speaker: null, char: "哲哲", emotion: "預設", text: "烈日當空，蟬鳴喧囂。體育老師吹響哨子，宣布進行三對三鬥牛賽。哲哲獨自站在球場邊緣的陰影下，正冷著臉纏繞手腕上的運動繃帶。" },
      { speaker: "{P}", char: "哲哲", emotion: "預設", text: "（走過去）你好，我們這組剛好缺一個人，可以一起嗎？" },
      { speaker: "哲哲", char: "哲哲", emotion: "預設", text: "（眼皮都沒抬，聲音冷得像冰）隨便。別拖後腿就行。" },
      { speaker: "{P}", char: "哲哲", emotion: "預設", text: "（挑了挑眉）你好像對轉學生很有偏見？" },
      { speaker: "哲哲", char: "哲哲", emotion: "預設", text: "（終於抬起頭，漆黑的眸子銳利地審視著{P}）我只看實力，不看交情。上場吧。" }
    ],
    choice: {
      prompt: "體育課分組籃球賽即將開始，你決定如何應對？",
      dynamicGenerator: (state) => {
        const opts = [
          {
            label: "主動配合：「哲哲，我們一隊吧！我會負責傳球給你的！」",
            effects: { affection: { 哲哲: 10 }, tags: ["哲哲好感"] },
            next: "act3_minigame"
          },
          {
            label: "默默做好防守站位，用場上的行動證明自己。",
            effects: { affection: { 哲哲: 5 }, tags: ["哲哲好感"] },
            next: "act3_minigame"
          }
        ];
        if (state.tags.includes("孟孟好感")) {
          opts.push({
            label: "提起琴房的話題：「哲哲，剛才孟孟學長有提到你打球很厲害呢。」",
            effects: { affection: { 哲哲: 10 }, tags: ["哲哲好感"] },
            next: "act3_minigame"
          });
        } else {
          opts.push({
            label: "不甘示弱地回嘴：「看什麼看，沒看過轉學生打球？」",
            effects: { affection: { 哲哲: -10 }, tags: ["哲哲反感"] },
            next: "act3_minigame"
          });
        }
        return opts;
      }
    }
  },

  act3_minigame: {
    type: "minigame",
    bgm: BGM_TRACKS.basketball,
    onWin: "act3_win",
    onLose: "act3_lose"
  },

  act3_win: {
    sceneTitle: "第三幕・室外籃球場（比賽勝利）",
    bg: "bg-court",
    bgm: BGM_TRACKS.theme,
    chars: [{ id: "哲哲", emotion: "預設" }],
    lines: [
      { speaker: null, char: "哲哲", emotion: "預設", text: "比賽最後十秒，對方兩人包夾哲哲。{P}敏銳地跑出空檔，一個精準的背後不看人傳球，直接穿透防線送到哲哲手中！哲哲起跳、灌籃，籃框發出劇烈的震動。" },
      { speaker: null, char: "哲哲", emotion: "預設", text: "哨聲響起，比賽結束。哲哲接過{P}遞過來的礦泉水，仰頭喝了一口，汗水順著他冷峻的下顎線滑落。" },
      { speaker: "哲哲", char: "哲哲", emotion: "預設", text: "（沉默了幾秒，別過臉去）剛才那記傳球，視野不錯。" },
      { speaker: "{P}", char: "哲哲", emotion: "預設", text: "（笑著調侃）哲哲同學，你這是在誇我嗎？" },
      { speaker: "哲哲", char: "哲哲", emotion: "樂", text: "（耳根微微泛紅，語氣依然硬邦邦的）少得意忘形，只是勉強合格而已。……下次體育課，繼續一組。" },
      { speaker: "{P}", char: "哲哲", emotion: "樂", text: "（看著他略顯倉促的背影，忍不住笑了）好，一言為定！" }
    ],
    next: "act4_start"
  },

  act3_lose: {
    sceneTitle: "第三幕・室外籃球場（比賽失利）",
    bg: "bg-court",
    bgm: BGM_TRACKS.theme,
    chars: [{ id: "哲哲", emotion: "怒" }],
    lines: [
      { speaker: null, char: "哲哲", emotion: "怒", text: "關鍵時刻，{P}的傳球失誤被對手抄截。哲哲冷冷地看了一眼，什麼也沒說便轉身離開。" },
      { speaker: null, text: "球場邊的鐵絲網旁，一個神秘的身影靠在欄杆上，發出一聲輕蔑又玩味的低笑，隨即轉身消失在走廊盡頭。" }
    ],
    next: "act4_start"
  },

  // ==================== 第四幕：紫藤花架下（抉擇 4 & 5） ====================
  act4_start: {
    sceneTitle: "第四幕・舊圖書館後方・紫藤花架下（放學時間）",
    bg: "bg-wisteria",
    chars: [{ id: "瑋瑋", emotion: "哀" }],
    lines: [
      { speaker: null, char: "瑋瑋", emotion: "哀", text: "夕陽將天空染成溫柔的橘紅色，喧鬧的校園漸漸安靜下來。{P}正準備回家，卻聽見花架後方傳來壓抑到極致的抽泣聲。平日裡總是笑嘻嘻的瑋瑋正抱著膝蓋縮在長椅角落，肩膀劇烈地顫抖著。" }
    ],
    choice: {
      prompt: "看見獨自哭泣的瑋瑋，你會怎麼做？",
      dynamicGenerator: (state) => {
        const opts = [
          {
            label: "放輕腳步遞上面紙：「瑋瑋，開朗的人也可以難過，我陪你。」",
            effects: { affection: { 瑋瑋: 10 } },
            next: "act4_comfort"
          },
          {
            label: "假裝沒看見，悄悄在旁邊的長椅留下飲料後離開。",
            effects: { affection: { 瑋瑋: 5 } },
            next: "act4_leave_drink"
          }
        ];
        if (!state.tags.includes("哲哲反感")) {
          opts.push({
            label: "坐下來試著逗他：「是哲哲欺負你嗎？剛才打球他臉超臭的。」",
            effects: { affection: { 瑋瑋: 10 }, tags: ["兩人心結"] },
            next: "act4_comfort"
          });
        } else {
          opts.push({
            label: "皺眉問道：「你在哭什麼啊？這學校的人怎麼都這麼難相處？」",
            effects: { affection: { 瑋瑋: -10 }, tags: ["瑋瑋負好感"] },
            next: "act4_scold"
          });
        }
        return opts;
      }
    }
  },

  act4_comfort: {
    sceneTitle: "第四幕・紫藤花架下",
    bg: "bg-wisteria",
    chars: [{ id: "瑋瑋", emotion: "哀" }],
    lines: [
      { speaker: "瑋瑋", char: "瑋瑋", emotion: "哀", text: "（猛地抬起頭，用袖子胡亂抹著臉，強行擠出笑容）啊！是{P}啊！哈哈，沒事啦，剛剛風太大，沙子吹進眼睛裡了！" },
      { speaker: "{P}", char: "瑋瑋", emotion: "哀", text: "（安靜地在他身邊坐下）你知道嗎？我以前也常常這樣。明明心裡很難過，卻怕破壞氣氛，所以拼命笑給別人看。" },
      { speaker: "瑋瑋", char: "瑋瑋", emotion: "哀", text: "（眼眶裡的淚水再也忍不住）……為什麼你要說這種話啊。大家每天都說『有瑋瑋在真好』，久而久之，我就連哭都不敢讓別人看見了……我覺得自己好累，真的好累……" },
      { speaker: "{P}", char: "瑋瑋", emotion: "預設", text: "（輕輕拍了拍他的背）累了就不用笑。在我面前，你可以想哭就哭，我不會告訴任何人的。" },
      { speaker: "瑋瑋", char: "瑋瑋", emotion: "樂", text: "（露出一抹真正放鬆的、帶著淚痕的笑）謝謝你，{P}……你真的是個很溫柔的人。" }
    ],
    next: "act4_zhe_arrives"
  },

  act4_leave_drink: {
    sceneTitle: "第四幕・紫藤花架下",
    bg: "bg-wisteria",
    chars: [{ id: "瑋瑋", emotion: "預設" }],
    lines: [
      { speaker: null, char: "瑋瑋", emotion: "預設", text: "{P}把溫熱的飲料放在長椅旁，正準備轉身時，瑋瑋突然叫住了你。" },
      { speaker: "瑋瑋", char: "瑋瑋", emotion: "樂", text: "謝謝你的飲料，{P}……被你發現了真不好意思，不過現在好多了！" }
    ],
    next: "act4_zhe_arrives"
  },

  act4_scold: {
    sceneTitle: "第四幕・紫藤花架下",
    bg: "bg-wisteria",
    chars: [{ id: "瑋瑋", emotion: "怒" }],
    lines: [
      { speaker: "瑋瑋", char: "瑋瑋", emotion: "怒", text: "（嚇了一跳，立刻防備地往後縮）不、不用你管！我沒事！" }
    ],
    next: "act4_zhe_arrives"
  },

  act4_zhe_arrives: {
    sceneTitle: "第四幕・紫藤花架下（抉擇時刻）",
    bg: "bg-wisteria",
    chars: [
      { id: "瑋瑋", emotion: "預設" },
      { id: "哲哲", emotion: "預設" }
    ],
    lines: [
      { speaker: null, chars: [{ id: "瑋瑋", emotion: "預設" }, { id: "哲哲", emotion: "預設" }], text: "就在這時，一陣沉穩的腳步聲逼近。哲哲提著兩個書包從轉角走出來，眉頭緊鎖。" },
      { speaker: "哲哲", char: "哲哲", emotion: "預設", text: "瑋瑋，找你半天了。" },
      { speaker: "瑋瑋", char: "瑋瑋", emotion: "樂", text: "（立刻收起情緒）哲哲！你怎麼知道我在這裡？" },
      { speaker: "哲哲", char: "哲哲", emotion: "預設", text: "（冷冷地掃了{P}一眼，隨後自然地揉了揉瑋瑋的頭髮、順手幫他整理歪掉的領帶）笨蛋，你每次躲起來不就是這幾個地方。走了，回家。" }
    ],
    choice: {
      prompt: "看著哲哲要帶走瑋瑋，此時你會？",
      dynamicGenerator: (state) => {
        const opts = [
          {
            label: "笑著成全：「瑋瑋交給你了，明天見！」",
            effects: { affection: { 哲哲: 5, 瑋瑋: 5 } },
            next: "act4_depart_good"
          },
          {
            label: "默默點頭示意，保持距離看著兩人離開。",
            effects: { affection: {} },
            next: "act4_depart_neutral"
          }
        ];
        if (state.tags.includes("兩人心結")) {
          opts.push({
            label: "忍不住提醒：「哲哲，瑋瑋剛剛心情不好，你對他溫柔點喔！」",
            effects: { affection: { 哲哲: 5, 瑋瑋: 5 } },
            next: "act4_depart_good"
          });
        } else if (state.tags.includes("瑋瑋負好感")) {
          opts.push({
            label: "伸手拉住瑋瑋：「別跟這冰山走，跟我走！」",
            effects: { affection: { 哲哲: -10, 瑋瑋: -5 }, beRisk: 1 },
            next: "act4_depart_bad"
          });
        }
        return opts;
      }
    }
  },

  act4_depart_good: {
    sceneTitle: "第四幕・紫藤花架下",
    bg: "bg-wisteria",
    chars: [
      { id: "瑋瑋", emotion: "樂" },
      { id: "哲哲", emotion: "預設" }
    ],
    lines: [
      { speaker: null, text: "哲哲微微點頭示意，拉起瑋瑋的手腕並肩離去。瑋瑋回頭對{P}悄悄比了個「明天見」的手勢。" },
      { speaker: "{P}", text: "（看著兩人緊扣的手腕，心裡隱隱浮現一絲疑惑）……他們兩個的關係，好像比想像中還要親密？" }
    ],
    next: "act5_start"
  },

  act4_depart_neutral: {
    sceneTitle: "第四幕・紫藤花架下",
    bg: "bg-wisteria",
    chars: [],
    lines: [
      { speaker: null, text: "兩人並肩離去，{P}看著他們的背影，若有所思地收拾書包回家。" }
    ],
    next: "act5_start"
  },

  act4_depart_bad: {
    sceneTitle: "第四幕・紫藤花架下",
    bg: "bg-wisteria",
    chars: [{ id: "哲哲", emotion: "怒" }],
    lines: [
      { speaker: "哲哲", char: "哲哲", emotion: "怒", text: "（直接把{P}的手揮開，眼神冷酷）管好你自己的事，別多管閒事。" },
      { speaker: null, text: "哲哲護著瑋瑋快步離開，氣氛瞬間降至冰點。" }
    ],
    next: "act5_start"
  },

  // ==================== 第五幕：學校中庭噴水池旁（抉擇 6 & 7） ====================
  act5_start: {
    sceneTitle: "第五幕・學校中庭噴水池旁（隔天中午）",
    bg: "bg-courtyard",
    bgm: BGM_TRACKS.courtyard,
    chars: [
      { id: "崴崴", emotion: "預設" },
      { id: "孟孟", emotion: "預設" }
    ],
    lines: [
      { speaker: null, chars: [{ id: "崴崴", emotion: "預設" }], text: "陽光明媚，買完午餐經過中庭，一眼就看見正蹲在花圃邊跟小貓說話的崴崴。" },
      { speaker: "{P}", char: "崴崴", emotion: "樂", text: "崴崴！" },
      { speaker: "崴崴", char: "崴崴", emotion: "樂", text: "（驚喜地站起來）{P}！你今天也有來找我！" },
      { speaker: null, chars: [{ id: "崴崴", emotion: "樂" }, { id: "孟孟", emotion: "預設" }], text: "孟孟端著兩杯冰拿鐵從走廊走來，自然地將其中一杯插好吸管遞到崴崴嘴邊。" },
      { speaker: "孟孟", char: "孟孟", emotion: "樂", text: "崴~，別蹲太久，會頭暈。" },
      { speaker: "崴崴", char: "崴崴", emotion: "樂", text: "（就著孟孟的手喝了一口，臉頰微紅）謝謝孟~！學長最好了！" },
      { speaker: "孟孟", char: "孟孟", emotion: "預設", text: "（抬頭看見{P}，禮貌地微笑點頭）{P}也來了？" }
    ],
    choice: {
      prompt: "看著孟孟與崴崴親暱的互動，你上前搭話的態度是？",
      dynamicGenerator: (state) => {
        const opts = [
          {
            label: "笑著打趣：「孟孟學長跟崴崴感情真好呢！」",
            effects: { affection: { 崴崴: 5, 孟孟: 5 } },
            next: "act5_part2"
          },
          {
            label: "自然地聊起花圃與校園日常，融入談話。",
            effects: { affection: { 崴崴: 5 } },
            next: "act5_part2"
          }
        ];
        if ((state.affection["崴崴"] || 0) >= 10 && (state.affection["孟孟"] || 0) >= 10) {
          opts.push({
            label: "開玩笑說：「學長只給崴崴買飲料，我的呢？」",
            effects: { affection: { 崴崴: 5, 孟孟: 5 } },
            next: "act5_part2"
          });
        } else if (state.tags.includes("孟孟反感") || state.tags.includes("強硬")) {
          opts.push({
            label: "伸手拿走另一杯：「我也很熱，這瓶給我喝吧！」",
            effects: { affection: { 崴崴: -5, 孟孟: -10 }, beRisk: 1 },
            next: "act5_part2_awkward"
          });
        }
        return opts;
      }
    }
  },

  act5_part2_awkward: {
    sceneTitle: "第五幕・學校中庭噴水池旁",
    bg: "bg-courtyard",
    bgm: BGM_TRACKS.courtyard,
    chars: [
      { id: "崴崴", emotion: "哀" },
      { id: "孟孟", emotion: "怒" }
    ],
    lines: [
      { speaker: "孟孟", char: "孟孟", emotion: "怒", text: "（收斂起笑容，語氣淡漠）……那原本是我自己的。" }
    ],
    next: "act5_part2"
  },

  act5_part2: {
    sceneTitle: "第五幕・學校中庭噴水池旁",
    bg: "bg-courtyard",
    bgm: BGM_TRACKS.courtyard,
    chars: [
      { id: "崴崴", emotion: "預設" },
      { id: "孟孟", emotion: "預設" },
      { id: "瑋瑋", emotion: "樂" },
      { id: "哲哲", emotion: "預設" }
    ],
    lines: [
      { speaker: null, text: "話音剛落，瑋瑋拉著一臉無奈的哲哲跑了過來。" },
      { speaker: "瑋瑋", char: "瑋瑋", emotion: "樂", text: "崴崴！孟孟學長！哎，{P}也在啊！太好了，省得我們再去班上找你！" },
      { speaker: "哲哲", char: "哲哲", emotion: "預設", text: "（順手幫瑋瑋把跑亂的衣領翻好，隨後目光冷峻地看向{P}）放學後，來一趟舊校舍音樂教室。" },
      { speaker: "{P}", text: "（看著眼前這兩對氣氛微妙、肢體接觸親密無間的組合，心臟猛地漏跳一拍）……" }
    ],
    choice: {
      prompt: "面對四人的邀約，你的回應是？",
      dynamicGenerator: (state) => {
        const opts = [
          {
            label: "爽快答應：「好啊，放學音樂教室見！」",
            effects: { affection: { 崴崴: 5, 孟孟: 5, 瑋瑋: 5, 哲哲: 5 } },
            next: "act6_start"
          },
          {
            label: "謹慎提問：「感覺大家氣氛有些嚴肅，發生什麼事了嗎？」",
            effects: { affection: {} },
            next: "act6_start"
          }
        ];
        if (state.beRisk >= 2) {
          opts.push({
            label: "冷笑拒絕：「沒空，你們這群人怪裏怪氣的。」",
            effects: { affection: { 哲哲: -10 }, beRisk: 1 },
            next: "act6_start"
          });
        } else {
          opts.push({
            label: "預先笑著說：「是不是要把你們的秘密告訴我了？我期待很久囉！」",
            effects: { affection: { 崴崴: 5, 孟孟: 5, 瑋瑋: 5, 哲哲: 5 } },
            next: "act6_start"
          });
        }
        return opts;
      }
    }
  },

  // ==================== 第六幕：黃昏的審判（抉擇 8 & 9 & 10） ====================
  act6_start: {
    sceneTitle: "第六幕・舊校舍音樂教室（放學後）",
    bg: "bg-twilight",
    bgm: BGM_TRACKS.theme,
    chars: [
      { id: "崴崴", emotion: "預設" },
      { id: "孟孟", emotion: "預設" },
      { id: "瑋瑋", emotion: "預設" },
      { id: "哲哲", emotion: "預設" }
    ],
    lines: [
      { speaker: null, text: "夕陽將整間教室染成深沉的暗紅色。崴崴、孟孟、瑋瑋、哲哲四人站在鋼琴旁，氣氛凝重得讓人喘不過氣。{P}推門而入。" },
      { speaker: "孟孟", char: "孟孟", emotion: "預設", text: "（深吸一口氣，眼神複雜地看著{P}）{P}，謝謝你願意來。今天叫你來，是因為我們四個人之間，有一個瞞了全校的秘密。在告訴你之前，我們想確定……你真的把我們當成最重要的朋友嗎？" },
      { speaker: "{P}", text: "（看著四人緊張又隱含期待的眼神，點了點頭）當然，你們是我轉學後最珍惜的人。" },
      { speaker: "孟孟", char: "孟孟", emotion: "預設", text: "其實……我和崴崴正在交往。而瑋瑋和哲哲，也是秘密情侶。" }
    ],
    choice: {
      prompt: "聽完四人的坦白，你的第一反應是？",
      dynamicGenerator: (state) => {
        const opts = [
          {
            label: "真切祝福：「太好了！其實我早就看出來了，祝你們幸福！」",
            effects: { affection: { 崴崴: 5, 孟孟: 5, 瑋瑋: 5, 哲哲: 5 } },
            next: "act6_check_threshold"
          },
          {
            label: "震驚但承諾保密：「欸？！居然是這樣……放心我絕對不說出去！」",
            effects: { affection: {} },
            next: "act6_check_threshold"
          }
        ];
        if (state.beRisk >= 2) {
          opts.push({
            label: "憤怒質問：「所以你們這幾天把我當傻子耍嗎？」",
            effects: { beRisk: 2 },
            next: "act6_force_bad_branch"
          });
        } else if ((state.affection["哲哲"] || 0) >= 15) {
          opts.push({
            label: "眼神緊盯著哲哲：「崴崴跟孟孟在一起我可以理解……但哲哲你也是嗎？」",
            effects: { affection: { 哲哲: 10 } },
            next: "act6_check_threshold"
          });
        }
        return opts;
      }
    }
  },

  act6_force_bad_branch: {
    type: "branch",
    evaluate: (state) => {
      const total = getTotalAffection(state);
      if (total < 50 && !state.basketballWon) return "end_hidden";
      return "end_be";
    }
  },

  act6_check_threshold: {
    type: "branch",
    evaluate: (state) => {
      const total = getTotalAffection(state);
      // 好感度小於 50 觸發 BE（若籃球賽失敗則觸發隱藏結局）
      if (total < 50 || state.beRisk >= 2) {
        if (!state.basketballWon && total < 50) {
          return "end_hidden";
        }
        return "end_be";
      }
      return "act6_question9";
    }
  },

  act6_question9: {
    sceneTitle: "第六幕・舊校舍音樂教室（靈魂拷問）",
    bg: "bg-twilight",
    chars: [
      { id: "崴崴", emotion: "預設" },
      { id: "孟孟", emotion: "預設" },
      { id: "瑋瑋", emotion: "預設" },
      { id: "哲哲", emotion: "預設" }
    ],
    lines: [
      { speaker: "孟孟", char: "孟孟", emotion: "預設", text: "既然如此，我最後想問你一件事……這段時間，你有沒有對我們其中一個人，產生特別的感情？" }
    ],
    choice: {
      prompt: "面對孟孟的提問，你內心真正的答案是？",
      dynamicGenerator: (state) => {
        const total = getTotalAffection(state);
        const opts = [
          {
            label: "坦白心聲：「其實……在這段時間裡，我確實對其中一個人動心了。」",
            effects: {},
            next: total > 80 ? "act6_question10" : "end_he"
          },
          {
            label: "守護友情：「大家都是我很珍貴的朋友，能認識你們真好！」",
            effects: {},
            next: "end_he"
          },
          {
            label: "挑釁反問：「如果我有，你們打算怎麼處置我？」",
            effects: { beRisk: 2 },
            next: "act6_force_bad_branch"
          }
        ];
        return opts;
      }
    }
  },

  act6_question10: {
    sceneTitle: "第六幕・最終告白",
    bg: "bg-twilight",
    chars: [
      { id: "崴崴", emotion: "預設" },
      { id: "孟孟", emotion: "預設" },
      { id: "瑋瑋", emotion: "預設" },
      { id: "哲哲", emotion: "預設" }
    ],
    lines: [
      { speaker: null, text: "四人同時一震，空氣瞬間凝結。{P}一步步走向那個他最在意的人——" }
    ],
    choice: {
      prompt: "鼓起勇氣邁出步伐，你決定看向誰？",
      dynamicGenerator: (state) => {
        // 好感度大於 80 與好感度最高者觸發 OP
        const entries = Object.entries(state.affection);
        const maxVal = Math.max(...entries.map(([, v]) => v));
        const topChars = entries.filter(([, v]) => v === maxVal).map(([k]) => k);

        const mapRoute = {
          崴崴: { label: "走向花園裡那個單純善良的笑容——崴崴", next: "end_op1" },
          孟孟: { label: "走向琴房裡那個溫柔包容的身影——孟孟", next: "end_op2" },
          瑋瑋: { label: "走向那個終於不再逞強、對你露出真心笑容的人——瑋瑋", next: "end_op3" },
          哲哲: { label: "走向那座終於被你融化的冰山——哲哲", next: "end_op4" }
        };

        return topChars.map((charId) => ({
          label: mapRoute[charId].label,
          effects: {},
          next: mapRoute[charId].next
        }));
      }
    }
  },

  // ==================== 第七幕：多重結局 ====================
  end_be: {
    sceneTitle: "第七幕・不該存在的第五人",
    bg: "bg-twilight",
    bgm: BGM_TRACKS.be,
    chars: [
      { id: "崴崴", emotion: "哀" },
      { id: "孟孟", emotion: "預設" },
      { id: "瑋瑋", emotion: "哀" },
      { id: "哲哲", emotion: "怒" }
    ],
    lines: [
      { speaker: null, text: "孟孟牽起崴崴的手，哲哲也將瑋瑋拉進懷裡。" },
      { speaker: "孟孟", char: "孟孟", emotion: "預設", text: "（語氣疏離而客氣）我們四個一直是兩對秘密情侶。" },
      { speaker: "{P}", text: "（瞳孔驟縮，退後半步）……所以，這幾天你們對我的好，都只是出於同情？或者只是把我當成無聊時的消遣？" },
      { speaker: "崴崴", char: "崴崴", emotion: "哀", text: "（慌張地想上前）不是的！{P}，你聽我解釋——" },
      { speaker: "哲哲", char: "哲哲", emotion: "怒", text: "（一把攔住崴崴，眼神冷酷如刀，逼近{P}揪住他的衣領將他狠狠按在牆上）夠了。既然你已經知道了，就管好你的嘴巴。原本我們四個人的世界就很完整，不需要多餘的第五個人來攪局。" },
      { speaker: "{P}", text: "（背脊撞上牆壁傳來劇痛，心徹底涼了）……原來是這樣。我明白了，對不起，打擾你們了。" },
      { speaker: null, text: "哲哲冷哼一聲鬆開手，{P}狼狽地跌坐在地。當晚，哲哲動用家裡在董事會的關係施壓，加上{P}心灰意冷，隔天一早，二年A班的座位便徹底空了。楠桃高中再也沒有人提起過那個曾經笑得很溫柔的轉學生。" }
    ],
    ending: {
      id: "end_be",
      badge: "BAD END",
      title: "《不該存在的第五人》",
      chars: [
        { name: "哲哲", photo: "【BE結局：不該存在的第五人】.jpg" }
      ]
    }
  },

  end_he: {
    sceneTitle: "第七幕・各自的幸福",
    bg: "bg-courtyard",
    bgm: BGM_TRACKS.he,
    chars: [
      { id: "崴崴", emotion: "樂" },
      { id: "孟孟", emotion: "樂" },
      { id: "瑋瑋", emotion: "樂" },
      { id: "哲哲", emotion: "樂" }
    ],
    lines: [
      { speaker: "孟孟", char: "孟孟", emotion: "樂", text: "（微笑著牽起崴崴的手）其實，我和崴~正在交往。" },
      { speaker: "瑋瑋", char: "瑋瑋", emotion: "樂", text: "（吐了吐舌頭，挽住哲哲的手臂）我跟哲哲也是喔！" },
      { speaker: "{P}", text: "（忍不住「噗哧」一聲笑了出來）難怪！我就說你們四個的氣氛怎麼這麼粉紅，原來我早就一直在吃狗糧了啊！" },
      { speaker: "崴崴", char: "崴崴", emotion: "樂", text: "（臉爆紅）欸？！你早就看出來了嗎？！" },
      { speaker: "孟孟", char: "孟孟", emotion: "樂", text: "（鬆了一口氣，露出真誠的笑容）謝謝你沒有覺得我們奇怪，也沒有因此疏遠我們。" },
      { speaker: "哲哲", char: "哲哲", emotion: "樂", text: "（嘴角微微上揚）既然知道了，以後就幫我們打掩護。" },
      { speaker: "瑋瑋", char: "瑋瑋", emotion: "樂", text: "對啊對啊！以後我們五個人要永遠在一起當最好的朋友！" },
      { speaker: null, text: "夕陽下，五個少年的影子被拉得很長。雖然沒有跨越友情的界線，但這份純粹而熱烈的青春羈絆，成為了彼此生命中最溫暖的光。" }
    ],
    ending: {
      id: "end_he",
      badge: "HAPPY END",
      title: "《五個人的青春》",
      chars: [
        { name: "崴崴・孟孟・瑋瑋・哲哲", photo: "【HE結局：各自的幸福】.jpg" }
      ]
    }
  },

  end_op1: {
    sceneTitle: "第七幕・溫室裡的偏愛",
    bg: "bg-garden",
    bgm: BGM_TRACKS.op1,
    chars: [{ id: "崴崴", emotion: "樂" }],
    lines: [
      { speaker: "{P}", char: "崴崴", emotion: "預設", text: "（停在崴崴面前，輕輕握住他微涼的手指）崴崴，每次看見你對著花微笑，我都希望你的目光能多停在我身上一秒。" },
      { speaker: "崴崴", char: "崴崴", emotion: "哀", text: "（眼眶泛紅，回頭看了一眼沉默的孟孟，最終反手緊緊回握住{P}的手）對不起，孟孟學長……可是，當{P}牽起我的手時，我的心跳得比任何時候都要快……" }
    ],
    ending: {
      id: "end_op1",
      badge: "TRUE LOVE END・OP-1",
      title: "《溫室裡的偏愛》",
      chars: [{ name: "崴崴", photo: "【OP-1：崴崴線｜溫室裡的偏愛】.jpg" }]
    }
  },

  end_op2: {
    sceneTitle: "第七幕・走調的協奏曲",
    bg: "bg-music",
    bgm: BGM_TRACKS.op2,
    chars: [{ id: "孟孟", emotion: "樂" }],
    lines: [
      { speaker: "{P}", char: "孟孟", emotion: "預設", text: "（走到鋼琴旁，看著孟孟）學長，你說琴房只對我開放。那你的心，能不能也為我留一個位置？" },
      { speaker: "孟孟", char: "孟孟", emotion: "樂", text: "（閉上眼長嘆一口氣，再睜眼時伸手將{P}拉入懷中，下巴抵在肩窩低語）……你真是個壞孩子，明明知道我有顧慮，卻還是硬闖進來。我輸給你了。" }
    ],
    ending: {
      id: "end_op2",
      badge: "TRUE LOVE END・OP-2",
      title: "《走調的協奏曲》",
      chars: [{ name: "孟孟", photo: "【OP-2：孟孟線｜走調的協奏曲】.jpg" }]
    }
  },

  end_op3: {
    sceneTitle: "第七幕・眼淚的歸屬",
    bg: "bg-wisteria",
    bgm: BGM_TRACKS.op3,
    chars: [{ id: "瑋瑋", emotion: "樂" }],
    lines: [
      { speaker: "{P}", char: "瑋瑋", emotion: "哀", text: "（走到瑋瑋面前，指腹輕柔地擦過他的眼角）瑋瑋，以後你所有的眼淚，能不能都只留給我一個人看？" },
      { speaker: "瑋瑋", char: "瑋瑋", emotion: "樂", text: "（猛地撲進{P}懷裡，在哲哲震驚的目光中哽咽道）哲哲很好……可是只有你，願意陪我一起淋雨。{P}，不要離開我……" }
    ],
    ending: {
      id: "end_op3",
      badge: "TRUE LOVE END・OP-3",
      title: "《眼淚的歸屬》",
      chars: [{ name: "瑋瑋", photo: "【OP-3：瑋瑋線｜眼淚的歸屬】.jpg" }]
    }
  },

  end_op4: {
    sceneTitle: "第七幕・融化的極地冰川",
    bg: "bg-court",
    bgm: BGM_TRACKS.op4,
    chars: [{ id: "哲哲", emotion: "樂" }],
    lines: [
      { speaker: "{P}", char: "哲哲", emotion: "預設", text: "（無視哲哲周身的寒氣，仰頭直視他的眼睛）哲哲，你說你不喜歡沒實力的人。那我有沒有資格，把你從別人身邊搶過來？" },
      { speaker: "哲哲", char: "哲哲", emotion: "樂", text: "（死死盯著{P}，半晌猛地伸手扣住{P}的後腦勺按向自己，聲音低啞）……這可是你先招惹我的，這輩子都別想逃。" }
    ],
    ending: {
      id: "end_op4",
      badge: "TRUE LOVE END・OP-4",
      title: "《融化的極地冰川》",
      chars: [{ name: "哲哲", photo: "【OP-4：哲哲線｜融化的極地冰川】.png" }]
    }
  },

  end_hidden: {
    sceneTitle: "隱藏結局・夜晚的校門口",
    bg: "bg-rain",
    bgm: BGM_TRACKS.hidden,
    chars: [{ id: "坤坤", emotion: "預設" }],
    lines: [
      { speaker: null, chars: [], text: "在音樂教室被四人冷漠驅逐後，{P}獨自一人失魂落魄地走在夜晚的校門口，大雨傾盆而下，淋濕了他的全身。" },
      { speaker: "？？？", chars: [{ id: "坤坤", emotion: "預設" }], text: "喲，這不是我們的大轉學生嗎？怎麼像隻落湯雞一樣被趕出來了？" },
      { speaker: null, chars: [{ id: "坤坤", emotion: "預設" }], text: "一把黑色的雨傘遮住了{P}頭頂的雨幕。坤坤單手插在口袋裡，另一隻手撐著傘，嘴角掛著一抹邪肆又迷人的壞笑，俯身湊近{P}的耳畔。" },
      { speaker: "{P}", char: "坤坤", emotion: "預設", text: "（抬起頭，眼神空洞）坤坤……？你怎麼在這裡？" },
      { speaker: "坤坤", char: "坤坤", emotion: "預設", text: "（伸出冰涼的手指挑起{P}的下巴）我一直在看著你啊。從你轉學第一天在球場上出糗開始，我就覺得你特別可愛。那四個虛偽的傢伙不懂得珍惜你，沒關係——" },
      { speaker: null, char: "坤坤", emotion: "預設", text: "坤坤猛地收緊手臂，將{P}緊緊禁錮在懷裡，傘面壓低，遮住了外界所有的視線，聲音低沉而危險。" },
      { speaker: "坤坤", char: "坤坤", emotion: "預設", text: "以後，你只要看著我一個人就夠了。這所學校裡，沒有人敢再欺負你……因為你是「我的人」了。" }
    ],
    ending: {
      id: "end_hidden",
      badge: "HIDDEN END",
      title: "《暗夜裡的獨佔欲（坤坤的陰謀）》",
      chars: [{ name: "坤坤", photo: "【隱藏結局：坤坤的陰謀】.jpg" }]
    }
  }
};

function getTotalAffection(state) {
  return Object.values(state.affection).reduce((sum, v) => sum + v, 0);
}
