/* ============================================================
   作品データ
   play: null の場合は GitHub リンクのみ表示
   ============================================================ */
const PROJECTS = {
  game: [
    {
      id: "echo-abyss",
      no: "01",
      title: "ECHO//ABYSS",
      jp: "エコーアビス",
      genre: "時間アクション・ローグライト",
      desc: "数秒前の自分の移動と射撃を再生する「残響」と共闘するブラウザゲーム。オート射撃と手動照準の二刀流で深淵を切り拓け。",
      tech: ["TypeScript", "Vite", "Canvas"],
      thumb: "assets/thumb-echo-abyss.jpg",
      badge: "NEW",
      play: "https://kokilux.github.io/ECHO-ABYSS/",
      github: "https://github.com/kokilux/ECHO-ABYSS"
    },
    {
      id: "night-aquarium",
      no: "02",
      title: "よるの水族館",
      jp: "NIGHT AQUARIUM",
      genre: "静かな収集系",
      desc: "296種の生き物と14の展示室。静かな探索・お世話・収集を楽しむ、夜の水族館ブラウザ作品。",
      tech: ["JavaScript", "Canvas"],
      thumb: "assets/thumb-night-aquarium.jpg",
      play: "https://kokilux.github.io/night-aquarium/",
      github: "https://github.com/kokilux/night-aquarium"
    },
    {
      id: "hoshi-tsugi",
      no: "03",
      title: "星継",
      jp: "HOSHI-TSUGI",
      genre: "星図アドベンチャー",
      desc: "星々を継ぐ旅へ。和風フォントと星図の世界を、PWA対応・モバイル最適化で届ける。",
      tech: ["TypeScript", "Vite", "PWA"],
      thumb: "assets/thumb-hoshi-tsugi.jpg",
      play: "https://kokilux.github.io/hoshi-tsugi/",
      github: "https://github.com/kokilux/hoshi-tsugi"
    },
    {
      id: "ephemere",
      no: "04",
      title: "EPHÉMÈRE",
      jp: "泡沫の残響",
      genre: "一画面パズル",
      desc: "同色の星を結んでループを閉じ、蝕を解く一画面ゲーム。Web Audioで鳴る星屑の音色。",
      tech: ["Vanilla JS", "Canvas", "Web Audio"],
      thumb: "assets/thumb-ephemere.jpg",
      play: "https://kokilux.github.io/game2/",
      github: "https://github.com/kokilux/game2"
    },
    {
      id: "asteria",
      no: "05",
      title: "ASTERIA",
      jp: "ほしのちいさな宿",
      genre: "やさしい一画面ゲーム",
      desc: "旅人の小さなお願いをかなえて、5つの夜の思い出を集める。ほっとする一画面の宿物語。",
      tech: ["HTML", "CSS", "JavaScript"],
      thumb: "assets/thumb-asteria.jpg",
      play: null,
      github: "https://github.com/kokilux/game1"
    },
    {
      id: "game3",
      no: "06",
      title: "1日1本",
      jp: "DAILY GAME ARCADE",
      genre: "ミニゲーム集",
      desc: "「リンクを開けばすぐ遊べる」を1日1本。ドミノや10秒チャレンジなど小粒ゲームを量産中。",
      tech: ["HTML", "JavaScript"],
      thumb: "assets/thumb-game3.jpg",
      play: "https://kokilux.github.io/game3/",
      github: "https://github.com/kokilux/game3"
    },
    {
      id: "game4",
      no: "07",
      title: "KA — 夜の蚊取り",
      jp: "KA / NIGHT MOSQUITO",
      genre: "45秒アクション",
      desc: "着地の直前に「止まる」一瞬が狙い目。10晩の寝室で蚊を叩く45秒アクション。飛蚊を叩けば+130、空振りすると蚊は逃げる。",
      tech: ["JavaScript", "Canvas"],
      thumb: "assets/thumb-game4.jpg",
      play: "https://kokilux.github.io/game4/",
      github: "https://github.com/kokilux/game4"
    }
  ],

  board: [
    {
      id: "pyrga",
      no: "01",
      title: "Pyrga",
      jp: "ピルガ",
      genre: "4×4戦略ボード",
      desc: "4×4盤に駒を打ち、パターンを学ぶAIと対局。alpha-beta探索と軽量学習を搭載した戦略ゲーム。",
      tech: ["React 19", "TypeScript", "Tailwind"],
      thumb: "assets/thumb-pyrga.jpg",
      play: "https://kokilux.github.io/pyrga-game/",
      github: "https://github.com/kokilux/pyrga-game"
    },
    {
      id: "azul-ai",
      no: "02",
      title: "Azul AI",
      jp: "アズールAI",
      genre: "ボードゲーム × AI",
      desc: "AzulのWeb実装。人間対戦・AI対戦に加え、自己対戦による強化学習を備える。",
      tech: ["React", "TypeScript", "Vite"],
      thumb: "assets/thumb-azul.jpg",
      play: null,
      github: "https://github.com/kokilux/azul-ai"
    }
  ],

  site: [
    {
      id: "pitwall",
      no: "01",
      title: "PITWALL",
      jp: "F1 Fan Hub",
      genre: "ファンサイト",
      desc: "「F1のすべてを、ピットウォールから。」長年ファンも新規ファンも、チームファンもドライバーファンも遊べるF1オールインワン。",
      tech: ["JavaScript", "Vite"],
      thumb: "assets/thumb-pitwall.jpg",
      play: "https://kokilux.github.io/F1/",
      github: "https://github.com/kokilux/F1"
    },
    {
      id: "cinecard",
      no: "02",
      title: "CineCard",
      jp: "シネカード",
      genre: "作成ツール",
      desc: "映画の「好き」を1枚の画像にする、X投稿向けテンプレ作成ツール集。好きな映画9選など。",
      tech: ["HTML", "JavaScript"],
      thumb: "assets/thumb-cinecard.jpg",
      play: "https://kokilux.github.io/film1/",
      github: "https://github.com/kokilux/film1"
    }
  ],

  /* 施錠エリア（パスコード解放後に表示） */
  tool: [
    {
      id: "gametree",
      no: "01",
      title: "Game Tree Explorer",
      jp: "ゲームツリー解析",
      genre: "解析ツール",
      desc: "NeutreekoとPyrgaのゲームツリーを構築・解析する研究用ツール。フロントエンド＋バックエンド構成。",
      tech: ["React", "TypeScript"],
      thumb: "assets/thumb-gametree.jpg",
      play: "https://neutreeko-react.vercel.app",
      github: "https://github.com/kokilux/neutreeko-react"
    },
    {
      id: "kurashi",
      no: "02",
      title: "暮らしの棚",
      jp: "KURASHI NO TANA",
      genre: "記録アプリ",
      desc: "器や生活道具を写真とともに記録し、「いつ・どんな場面で使ったか」を振り返るWebアプリ。",
      tech: ["HTML", "JavaScript"],
      thumb: "assets/thumb-kurashi.jpg",
      play: "https://kurashi-no-tana.vercel.app/",
      github: "https://github.com/kokilux/kurashi-no-tana"
    },
    {
      id: "labiru",
      no: "03",
      title: "ラボいる？",
      jp: "LAB IRU?",
      genre: "在室共有アプリ",
      desc: "研究室の「いま誰かいる？」をワンタップ申告で解決。履歴は残さない、J.A.R.V.I.S風ホログラムUI。",
      tech: ["JavaScript", "Supabase"],
      thumb: "assets/thumb-labiru.jpg",
      play: "https://kokilux.github.io/vr-lab/",
      github: "https://github.com/kokilux/vr-lab"
    },
    {
      id: "stock-predict",
      no: "04",
      title: "stock-predict",
      jp: "株価予測ダッシュボード",
      genre: "デイトレーダー支援",
      desc: "東証プライム銘柄のスクリーニング／バックテスト研究。J.A.R.V.I.S.風デイトレーダーダッシュボード搭載。",
      tech: ["Python", "Jupyter", "JavaScript"],
      thumb: "assets/thumb-stock.jpg",
      play: "https://stock-predict-live-api.vercel.app/",
      github: "https://github.com/kokilux/stock-predict"
    },
    {
      id: "soccer",
      no: "05",
      title: "PLAYBOOK",
      jp: "Mickey Football Club",
      genre: "チーム運営アプリ",
      desc: "フットサル・ソサイチのチーム運営アプリ。イベント募集、参加者・キャンセル待ち、試合結果、経費精算をまとめる。",
      tech: ["JavaScript", "Node.js"],
      thumb: "assets/thumb-soccer.jpg",
      play: "https://soccer-liard-theta.vercel.app/#dashboard",
      github: "https://github.com/kokilux/soccer_dashboard"
    },
    {
      id: "betnote",
      no: "06",
      title: "BETNOTE",
      jp: "ベット記録ツール",
      genre: "収支トラッカー",
      desc: "ベットと収支を端末内で記録。手法ごとのベット目安、セッションの損益や履歴を振り返れるダッシュボード。",
      tech: ["HTML", "CSS", "JavaScript"],
      thumb: "assets/thumb-betnote.jpg",
      play: "https://kokilux.github.io/casino/",
      github: "https://github.com/kokilux/casino"
    },
    {
      id: "stylistai",
      no: "07",
      title: "stylistai",
      jp: "AI パーソナルスタイリスト",
      genre: "デジタルワードローブ",
      desc: "持っている服をデジタル化し、AIが着こなしを提案。ワードローブからコーデを組み立てるスタイリングアプリ。",
      tech: ["Next.js", "TypeScript", "AI"],
      thumb: "assets/thumb-stylistai.jpg",
      play: "https://stylistai-sooty.vercel.app/",
      github: "https://github.com/kokilux/stylistai"
    }
  ]
};
