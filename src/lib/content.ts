export type Lang = "zh" | "en";

export type Honour = {
  year: string;
  date: string;
  medal: string;
  title: string;
  opponent: string;
  event: string;
  body: string;
};

export type Step = { n: string; title: string; body: string };

export type Law = { n: string; title: string; body: string };

export type League = {
  name: string;
  when: string;
  detail: string;
};

export type Circuit = { title: string; body: string };

export type Copy = {
  nav: { honours: string; side: string; path: string; laws: string; leagues: string; atlas: string; watch: string; join: string };
  heroKicker: string;
  heroLine1: string;
  heroLine2: string;
  heroDeck: string;
  heroPlate: string;
  heroScroll: string;
  marquee: string;
  honoursKicker: string;
  honoursTitle: string;
  honoursDeck: string;
  honours: Honour[];
  sideKicker: string;
  sideTitle: string;
  sideBody: string[];
  stats: { n: string; label: string }[];
  pathKicker: string;
  pathTitle: string;
  pathDeck: string;
  steps: Step[];
  lawsKicker: string;
  lawsTitle: string;
  lawsDeck: string;
  laws: Law[];
  cupTitle: string;
  cupToggle: string;
  cupHide: string;
  cup: string[];
  seatsTitle: string;
  seatsHint: string;
  seatsHome: string;
  seatsAway: string;
  seatsPremium: string;
  seatsOpen: string;
  seatsNote: string;
  leaguesKicker: string;
  leaguesTitle: string;
  leaguesDeck: string;
  leagues: League[];
  formatTitle: string;
  format: string[];
  atlasKicker: string;
  atlasTitle: string;
  atlasDeck: string;
  circuits: Circuit[];
  places: string[];
  watchKicker: string;
  watchTitle: string;
  watchDeck: string;
  watch: { title: string; meta: string; href?: string }[];
  joinKicker: string;
  joinTitle: string;
  joinBody: string;
  joinCta: string;
  joinNote: string;
  footerNote: string;
  archive: string;
  menu: string;
  close: string;
};

const places = [
  "Argentina",
  "Belgium",
  "Brasil",
  "Catalunya",
  "Colombia",
  "Czechia",
  "France",
  "Guatemala",
  "Hungary",
  "Japan",
  "Malaysia",
  "Mexico",
  "Portugal",
  "Spain",
  "Taiwan",
  "United Kingdom",
  "Ukraine",
];

export const copy: Record<Lang, Copy> = {
  zh: {
    nav: {
      honours: "榮譽",
      side: "這支隊伍",
      path: "入選",
      laws: "賽例",
      leagues: "聯賽",
      atlas: "地圖",
      watch: "轉播",
      join: "加入",
    },
    heroKicker: "香港代表隊 · Board Game Arena",
    heroLine1: "我們是",
    heroLine2: "香港。",
    heroDeck: "一群卡卡頌同好。網上切磋，然後把香港送上亞洲與世界的團體賽。",
    heroPlate: "2026 · 世界團體賽季軍 · 擊敗德國",
    heroScroll: "向下",
    marquee: "亞洲冠軍 2024   ·   亞洲季軍 2025   ·   世界季軍 2026   ·   香港代表隊   ·   ",
    honoursKicker: "01  —  榮譽室",
    honoursTitle: "三面獎牌。一面是史上第一。",
    honoursDeck: "以下三則，都寫在社群自己的公告上。沒有加料。",
    honours: [
      {
        year: "2026",
        date: "6 月 22 日",
        medal: "季軍",
        title: "世界團體賽",
        opponent: "德國",
        event: "World Team Carcassonne Online Championship",
        body: "季軍戰擊敗德國，取得 2026 世界團體網上錦標賽季軍。",
      },
      {
        year: "2025",
        date: "9 月 7 日",
        medal: "季軍",
        title: "亞洲盃",
        opponent: "台灣",
        event: "Carcassonne Asian Cup",
        body: "季軍戰擊敗台灣，取得亞洲盃季軍。",
      },
      {
        year: "2024",
        date: "9 月 8 日",
        medal: "冠軍",
        title: "亞洲盃",
        opponent: "泰國",
        event: "Carcassonne Asian Cup",
        body: "決賽擊敗泰國。該屆亞洲盃的第一支冠軍。",
      },
    ],
    sideKicker: "02  —  隊伍",
    sideTitle: "香港人的一張桌子。",
    sideBody: [
      "我們是香港的卡卡頌愛好者。在 Board Game Arena 上比賽、交流，並組成代表隊出戰網上團體賽。",
      "你如果身在香港、想落場，寫信來。你如果在別的地方、只想知道賽果，一樣歡迎追蹤。",
    ],
    stats: [
      { n: "03", label: "洲際或世界頒獎台" },
      { n: "07", label: "自 2023 年起的聯賽季" },
      { n: "05", label: "團體賽一場的對陣人數" },
      { n: "01", label: "亞洲盃首冠，2024" },
    ],
    pathKicker: "03  —  入選之路",
    pathTitle: "由聯賽走到代表隊。",
    pathDeck: "季節聯賽不是表演賽。打得多、打得齊的人，會被考慮放進香港網上錦標賽，再由那裡產生下一支代表隊。",
    steps: [
      {
        n: "01",
        title: "季節聯賽",
        body: "夏、冬兩季。Board Game Arena 一對一，基本版，即時慢速。費用全免。",
      },
      {
        n: "02",
        title: "香港網上錦標賽",
        body: "當季打得最多、或貫穿整個聯賽的棋手，會優先被考慮種子。",
      },
      {
        n: "03",
        title: "代表隊",
        body: "錦標賽用來選出香港隊，出戰下一屆亞洲盃或世界團體賽。",
      },
      {
        n: "04",
        title: "五人對陣",
        body: "團體賽一場五盤。每盤三局兩勝。先拿下三盤的一方贏下這場。",
      },
    ],
    lawsKicker: "04  —  賽例",
    lawsTitle: "像任務規格一樣寫清楚。",
    lawsDeck: "聯賽與亞洲盃用的是同一套桌上的語言。團體賽的陣式，則多一層。",
    laws: [
      { n: "01", title: "即時", body: "Real time。不是通訊棋。" },
      { n: "02", title: "慢速", body: "Slow speed。想清楚，但時鐘在走。" },
      { n: "03", title: "一對一", body: "每一盤都是兩個人。" },
      { n: "04", title: "基本版", body: "不加擴充。草地計分與兩格城，依國際例。" },
      { n: "05", title: "和局", body: "單局打和，後手勝。" },
      { n: "06", title: "平台", body: "全部在 Board Game Arena 上進行。" },
    ],
    cupTitle: "亞洲盃團體賽例",
    cupToggle: "展開 2024 賽制",
    cupHide: "收起賽制",
    cup: [
      "每隊 8 至 10 人，互選一位隊長。隊長交陣、對時、對賽會。",
      "全隊至少 3 人在賽期內持有 BGA Premium。主隊第 1、3、5 位必須是 Premium；客隊第 2、4 位必須是 Premium。這樣每一盤都至少有一位 Premium。",
      "陣式最遲於開賽 48 小時前交給對方，並於 24 小時前公開。周四 23:59 UTC 仍未約期，則自動訂於周日 11:00 UTC。",
      "每盤三局兩勝。先拿三盤者勝出該場。小組依次以勝場、勝盤、淨勝局排名。",
      "逾時：任何一局先走完時鐘的人輸掉該局。對手 15 分鐘未到，該盤以 2–0 計。",
      "自己下自己的棋。不接受場外指導，也不使用數牌或記憶輔助。賽果由雙方隊長用表格回報。",
    ],
    seatsTitle: "五個位子",
    seatsHint: "點一個位子。深色是該方必須派出 Premium 的位置。",
    seatsHome: "主隊",
    seatsAway: "客隊",
    seatsPremium: "Premium",
    seatsOpen: "不限",
    seatsNote: "每一盤三局兩勝。和局後手勝。先用完時間的人輸掉該局。",
    leaguesKicker: "05  —  聯賽",
    leaguesTitle: "夏與冬。桌子一直在。",
    leaguesDeck: "2026 年夏季聯賽同時是香港隊選拔，6 月 22 日至 7 月 26 日，五週，19 人，免費。更早的季節仍記在社群日曆上。下一季的召集，以電郵為準，這裡不虛構尚未公布的日期。",
    leagues: [
      { name: "2026 夏季聯賽", when: "6 月 22 日 – 7 月 26 日", detail: "五週 · 19 人 · 選拔賽 · 免費" },
      { name: "2025 冬季聯賽", when: "12 月 – 1 月", detail: "網上聯賽" },
      { name: "2025 夏季聯賽", when: "6 月 – 7 月", detail: "網上聯賽" },
      { name: "2024 冬季聯賽", when: "12 月 – 1 月", detail: "網上聯賽" },
      { name: "2024 夏季聯賽", when: "6 月 – 7 月", detail: "優勝者走向亞洲盃與冠軍聯賽" },
      { name: "2023 冬季聯賽", when: "11 月 – 12 月", detail: "網上聯賽" },
      { name: "2023 夏季聯賽", when: "7 月 – 8 月", detail: "網上聯賽" },
    ],
    formatTitle: "每一局",
    format: ["Board Game Arena 錦標賽", "一對一", "基本版", "即時", "慢速", "和局後手勝"],
    atlasKicker: "06  —  地圖",
    atlasTitle: "香港不是一座孤城。",
    atlasDeck: "卡卡頌在很多地方都有自己的社群。我們把他們的名字留在這裡，如同原站的名冊。",
    circuits: [
      {
        title: "埃森 SPIEL",
        body: "官方的世界之路，高潮在每年十月、德國埃森的 SPIEL 遊戲展。",
      },
      {
        title: "世界團體網上賽",
        body: "各國冠軍在 Board Game Arena 上對陣的網上世界賽。社群紀錄裡，這一條線由卡卡頌烏克蘭發起。",
      },
      {
        title: "冠軍聯賽",
        body: "2024 亞洲盃冠軍隊伍中的一位棋手，獲得 carcassonne.gg 2025 冠軍聯賽的一張入場券。",
      },
    ],
    places,
    watchKicker: "轉播",
    watchTitle: "有人把棋播出來。",
    watchDeck: "謝謝每一位轉播的人。連結只放我們核對過的頻道。",
    watch: [
      { title: "Carcassonne Hong Kong", meta: "香港隊自己的頻道", href: "https://www.youtube.com/@CarcassonneHK" },
      { title: "Alexey's Carcassonne Channel", meta: "曾轉播香港的熱身賽" },
      { title: "Nallerheim", meta: "社群名冊上的轉播" },
      { title: "SirMadnessTV", meta: "法語轉播" },
    ],
    joinKicker: "寫給下一個人",
    joinTitle: "桌子還有位子。",
    joinBody: "香港人想參賽，寫這封信。其他地方的朋友想知道賽事，也寫。我們會回。",
    joinCta: "carcassonnehongkong@gmail.com",
    joinNote: "沒有報名費。沒有會籍牆。先是一封信。",
    footerNote: "本站是香港同好社群。與遊戲出版方沒有從屬關係。獎項文字來自我們自己的公告。",
    archive: "舊站存檔",
    menu: "目錄",
    close: "關閉",
  },
  en: {
    nav: {
      honours: "Honours",
      side: "The side",
      path: "Selection",
      laws: "Laws",
      leagues: "Leagues",
      atlas: "Atlas",
      watch: "Watch",
      join: "Join",
    },
    heroKicker: "Representative side · Board Game Arena",
    heroLine1: "We are",
    heroLine2: "Hong Kong.",
    heroDeck: "A table of Carcassonne players. We compete online, then send Hong Kong into the continental and world team events.",
    heroPlate: "2026 · World team bronze · Germany",
    heroScroll: "Scroll",
    marquee: "ASIAN CHAMPIONS 2024   ·   ASIAN BRONZE 2025   ·   WORLD BRONZE 2026   ·   HONG KONG   ·   ",
    honoursKicker: "01  —  Honours",
    honoursTitle: "Three medals. One of them was the first.",
    honoursDeck: "Three results, as the community posted them. Nothing added.",
    honours: [
      {
        year: "2026",
        date: "22 June",
        medal: "Bronze",
        title: "World Team Championship",
        opponent: "Germany",
        event: "World Team Carcassonne Online Championship",
        body: "Bronze-medal match won against Germany.",
      },
      {
        year: "2025",
        date: "7 September",
        medal: "Bronze",
        title: "Asian Cup",
        opponent: "Taiwan",
        event: "Carcassonne Asian Cup",
        body: "Bronze-medal match won against Taiwan.",
      },
      {
        year: "2024",
        date: "8 September",
        medal: "Champions",
        title: "Asian Cup",
        opponent: "Thailand",
        event: "Carcassonne Asian Cup",
        body: "The final, against Thailand. The first Asian Cup title.",
      },
    ],
    sideKicker: "02  —  The side",
    sideTitle: "A Hong Kong table.",
    sideBody: [
      "We are enthusiasts of Carcassonne in Hong Kong. We play and spar on Board Game Arena, and we form the representative side for online team events.",
      "If you are here and want a game, write. If you are elsewhere and only want the news, you are welcome too.",
    ],
    stats: [
      { n: "03", label: "Continental or world podiums" },
      { n: "07", label: "League seasons since 2023" },
      { n: "05", label: "Players in a team match" },
      { n: "01", label: "First Asian Cup, 2024" },
    ],
    pathKicker: "03  —  Selection",
    pathTitle: "From a league to a side.",
    pathDeck: "The seasonal leagues are not exhibitions. Players who show up across a season are considered for the Hong Kong online championship, and that championship seeds the next representative side.",
    steps: [
      {
        n: "01",
        title: "Seasonal league",
        body: "Summer and winter. One against one on Board Game Arena, base game, real time, slow. Free.",
      },
      {
        n: "02",
        title: "Hong Kong championship",
        body: "Those who play the most, or stay through a whole season, are the ones we try to seed.",
      },
      {
        n: "03",
        title: "The representative side",
        body: "The championship is how Hong Kong picks the team for the next Asian Cup or world team event.",
      },
      {
        n: "04",
        title: "Five duels",
        body: "A team match is five duels. Each duel is best of three games. Three duels takes the match.",
      },
    ],
    lawsKicker: "04  —  The laws",
    lawsTitle: "Written like a mission spec.",
    lawsDeck: "Leagues and the Asian Cup share one language at the table. Team matches add a lineup.",
    laws: [
      { n: "01", title: "Real time", body: "Not correspondence." },
      { n: "02", title: "Slow speed", body: "Time to think. The clock still runs." },
      { n: "03", title: "One against one", body: "Every game is two players." },
      { n: "04", title: "Base game", body: "No expansions. Fields, and cities of two tiles, under the international rules." },
      { n: "05", title: "Ties", body: "If a game is tied, the player who started second wins." },
      { n: "06", title: "The table", body: "All of it on Board Game Arena." },
    ],
    cupTitle: "Asian Cup team laws",
    cupToggle: "Open the 2024 code",
    cupHide: "Close the code",
    cup: [
      "Eight to ten players a side. They elect a captain. The captain files lineups, agrees a time, and speaks to the organisers.",
      "At least three players keep BGA Premium for the tournament. Home must put Premium on seats 1, 3 and 5. Away must put Premium on seats 2 and 4. Every duel then has at least one Premium account.",
      "Lineups go to the other captain 48 hours ahead, and are published 24 hours ahead. If no time is agreed by 23:59 UTC Thursday, the match is Sunday at 11:00 UTC.",
      "Each duel is best of three and stops at 2–0. Three duels wins the match. Groups rank by matches, then duels, then game difference.",
      "The first player to run out of time loses that game. An opponent absent for 15 minutes loses the duel 0–2.",
      "Play your own game. No coaching, no tile-counting aids. Captains report the match on the form.",
    ],
    seatsTitle: "Five seats",
    seatsHint: "Choose a seat. Filled marks must be a Premium account for that side.",
    seatsHome: "Home",
    seatsAway: "Away",
    seatsPremium: "Premium",
    seatsOpen: "Open",
    seatsNote: "Best of three. A tied game goes to the second player. The first clock to expire loses that game.",
    leaguesKicker: "05  —  Leagues",
    leaguesTitle: "Summer and winter. The table stays set.",
    leaguesDeck: "The 2026 summer league doubled as Hong Kong selection: 22 June to 26 July, five weeks, 19 players, free. Earlier seasons stay on the calendar. The next call goes out by email — this page will not invent a date that has not been posted.",
    leagues: [
      { name: "Summer 2026", when: "22 June – 26 July", detail: "Five weeks · 19 players · selection · free" },
      { name: "Winter 2025", when: "December – January", detail: "Online league" },
      { name: "Summer 2025", when: "June – July", detail: "Online league" },
      { name: "Winter 2024", when: "December – January", detail: "Online league" },
      { name: "Summer 2024", when: "June – July", detail: "Winners toward the Asian Cup and the Champion League" },
      { name: "Winter 2023", when: "November – December", detail: "Online league" },
      { name: "Summer 2023", when: "July – August", detail: "Online league" },
    ],
    formatTitle: "Every game",
    format: ["BGA tournament", "One against one", "Base game", "Real time", "Slow speed", "Second player wins a tie"],
    atlasKicker: "06  —  Atlas",
    atlasTitle: "Hong Kong is not a walled garden.",
    atlasDeck: "Carcassonne has tables everywhere. The names below are the roll the old site kept.",
    circuits: [
      {
        title: "SPIEL, Essen",
        body: "The official world path, which finishes each October at SPIEL in Essen, Germany.",
      },
      {
        title: "World team online",
        body: "Country sides on Board Game Arena. In the community’s own notes, this line was organised by Carcassonne Ukraine.",
      },
      {
        title: "Champion League",
        body: "One player from the 2024 Asian Cup winning side earned a place in the 2025 Champion League at carcassonne.gg.",
      },
    ],
    places,
    watchKicker: "Broadcast",
    watchTitle: "Someone puts the games on air.",
    watchDeck: "Thank you to the people who commentate. Links are only the channels we could verify.",
    watch: [
      { title: "Carcassonne Hong Kong", meta: "The side’s own channel", href: "https://www.youtube.com/@CarcassonneHK" },
      { title: "Alexey's Carcassonne Channel", meta: "Called a Hong Kong pre-season" },
      { title: "Nallerheim", meta: "On the community list" },
      { title: "SirMadnessTV", meta: "French" },
    ],
    joinKicker: "For the next player",
    joinTitle: "There is a seat.",
    joinBody: "If you are in Hong Kong and want to play, write. If you are elsewhere and want the news, write anyway. We answer.",
    joinCta: "carcassonnehongkong@gmail.com",
    joinNote: "No entry fee. No membership wall. A letter first.",
    footerNote: "A Hong Kong community site. Not affiliated with the publisher. Results are taken from our own notices.",
    archive: "Previous site",
    menu: "Menu",
    close: "Close",
  },
};

export const MAIL = "mailto:carcassonnehongkong@gmail.com?subject=Carcassonne%20Hong%20Kong";
export const ARCHIVE = "https://sites.google.com/view/carcassonne-hong-kong/home";
export const BGA = "https://boardgamearena.com";

export type Film = { id: string; title: string };

/** Embeds from the original Carcassonne Hong Kong site, in page order. */
export const films: Film[] = [
  { id: "695ADTS5v4M", title: "WTCOC 2026 Bronze · Hong Kong – Germany" },
  { id: "7pyHHLy8Ldc", title: "Germany vs Hong Kong · 2026 bronze" },
  { id: "tnFnLG_oArk", title: "Asian Cup 2024 final · Hong Kong – Thailand" },
  { id: "X3JxfS1KF-0", title: "ATCOC 冠軍賽 香港 vs 泰國" },
  { id: "soH2O0NvyBM", title: "卡卡頌都有香港隊 · 亞洲盃冠軍" },
  { id: "lSj3TKxbVQ4", title: "2023 香港冬季網上聯賽 · 榜首打吡" },
  { id: "3IsTMcsBbbk", title: "World Cup · Hong Kong vs Finland" },
  { id: "XHDThRxoNag", title: "WTCOC 2025 · China – Hong Kong" },
  { id: "4gdkqN2k33g", title: "Asian Cup 2024 semi · China – Hong Kong" },
  { id: "7IC4gH8n-Oo", title: "Asian Cup 2024 · Hong Kong – Taiwan" },
  { id: "TPvi8rf5mdM", title: "Asian Cup 2024 · Hong Kong vs Australia" },
  { id: "ZI3BOs29xWY", title: "Asian Cup 2024 · Hong Kong – Vietnam" },
  { id: "M3LGBOcxBD0", title: "WTCOC · USA – Hong Kong" },
  { id: "-c1iuTSBraw", title: "ex-HK captain vs 2024 Hong Kong captain" },
  { id: "uirc-QMGtmw", title: "World Cup · Hong Kong vs Taiwan" },
  { id: "RXMm1vrt_1U", title: "World Cup · Brazil vs Hong Kong" },
  { id: "9thVrZ09LsI", title: "HK Winter 2023 · Monastery" },
  { id: "pwQn9NaOlas", title: "HK Winter 2023 · one point" },
  { id: "W0U3kHI5hiU", title: "HK Winter 2023 · 40+ points" },
];

export type OutLink = { name: string; href: string; note?: string };

export const communities: OutLink[] = [
  { name: "Argentina", href: "https://carcassonne.com.ar/" },
  { name: "Belgium", href: "https://carcassonnebelgium.weebly.com/" },
  { name: "Brasil", href: "https://www.carcassonnebrasil.com/" },
  { name: "Catalunya", href: "https://www.carcassonne.cat/" },
  { name: "Colombia", href: "http://carcassonnecolombia.com/?i=1" },
  { name: "Czechia", href: "https://carcassonne-czechia.netlify.app/" },
  { name: "France", href: "https://carcassonnefrance.wordpress.com/" },
  { name: "Guatemala", href: "https://guatessonne.com/" },
  { name: "Hungary", href: "https://www.carcassonne.hu/" },
  { name: "Japan", href: "https://sites.google.com/view/carcassonne-japan/" },
  { name: "Malaysia", href: "https://www.instagram.com/carcassonnemalaysia/" },
  { name: "Mexico", href: "https://carcassonnemex.zyrosite.com/" },
  { name: "Portugal", href: "https://www.facebook.com/profile.php?id=100091358781332" },
  { name: "Spain", href: "https://linktr.ee/CarcassonneSpain" },
  { name: "Taiwan", href: "https://www.facebook.com/groups/294976061600072/?locale=zh_TW" },
  { name: "United Kingdom", href: "https://carcassonne.uk/" },
  { name: "Ukraine", href: "https://carcassonne.com.ua/en/" },
];

export const circuits: OutLink[] = [
  { name: "World Champions", href: "https://carcassonne-meisterschaft.de/en/the-games.htm", note: "Essen" },
  { name: "Champions League", href: "https://carcassonne.gg/", note: "carcassonne.gg" },
  { name: "World Team Online", href: "https://www.carcassonne.cat/wtcoc/", note: "WTCOC" },
  { name: "Board Game Arena", href: "https://boardgamearena.com", note: "Where we play" },
];

export const interviews: OutLink[] = [
  { name: "Lam Chi Wo", href: "https://www.carcassonnebrasil.com/blog/lam-chi-wo", note: "Carcassonne Brazil" },
  { name: "2018 Hong Kong finalists", href: "https://www.youtube.com/watch?v=0WuEtg3WTI0", note: "BG Port HK" },
  { name: "Does starting matter?", href: "https://www.carcassonne.cat/2020/12/11/does-the-starting-player-have-an-advantage-in-carcassonne/", note: "carcassonne.cat" },
];

export const streamers: OutLink[] = [
  { name: "Carcassonne Hong Kong", href: "https://www.youtube.com/@CarcassonneHK/videos", note: "YouTube" },
  { name: "Alexey", href: "https://www.youtube.com/@AlexeysCarcassonneChannel", note: "YouTube" },
  { name: "Nallerheim", href: "https://www.youtube.com/@nallerheim", note: "YouTube" },
  { name: "SirMadnessTV", href: "https://www.twitch.tv/sirmadnesstv/videos", note: "Twitch" },
];

