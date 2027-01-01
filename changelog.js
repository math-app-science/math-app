window.CHANGELOG = [
  {
    date: "2027-01-01",
    version: "1.7.1",
    unit: "球の体積と表面積",
    category: "空間図形",
    level: "公立",
    summary: "四分球のSVG図を球全体の破線補助線と網掛け表現を用いた立体図に刷新し、辺の接続崩れを解消",
    changes: [
      "四分球SVG（公式・問題）を、球の破線輪郭・赤道楕円・ドット網掛け（<pattern>）を組み合わせた立体表現へ更新",
      "X/Y/Z軸まわりの回転調整および孤立していた半径線の接続修正を行い、頂点・中心O・外周弧を共有座標で統一",
      "6パターンのランダム出題（generateRandom）とGA4計測（sphere_random_generated）を維持",
      "解説・解答の表記を π 除外・約分済み形式に統一"
    ]
  },
  {
    version: "v1.7.0",
    date: "2027-01-01",
    summary: "「等円並列」を追加（応用問題ボタン切替・パターン3/4拡充）みんな、おけおめ",
    entries: [
      { type: "add", target: "円 / 等円並列", text: "応用問題に切替ボタン（もとの問題・内心I/垂線D・重ねた図）を追加しonclick方式で安定化" },
      { type: "fix", target: "円 / 等円並列", text: "内接円を△ABCの3辺に接する座標へ修正し、△BID∽△BPT・△CID∽△CQSとBT+PQ+CS=14の解説（①〜④）を詳細化" },
      { type: "fix", target: "円 / 等円並列", text: "左端・右端の円をP（垂線T）、Q（垂線S）としてAB・ACとの接点を厳密計算" },
      { type: "add", target: "円 / 等円並列", text: "問題パターン3（外側菱形の1辺）の数値バリエーション拡充と和の形（2r + 2√2 r）解答に対応" },
      { type: "fix", target: "円 / 等円並列", text: "問題パターン4の解説構成を公式の解説（①〜④）に統一" }
    ]
  },
  {
    version: "v1.6.0",
    date: "2026-12-31",
    summary: "「2つの円の内接・外接」を追加",
    entries: [
      { type: "add", target: "円 / 2つの円の内接・外接", text: "formulas/circle.js にカテゴリ：円・レベル：公立を追加し、外接・内接の条件式とSVG図解を実装" },
      { type: "add", target: "円 / 2つの円の内接・外接", text: "ランダム演習（3パターン：中心間距離・未知半径・共通外接線）を追加" }
    ]
  },
  {
    version: "v1.5.0",
    date: "2026-12-31",
    summary: "円単元に「軌跡」を追加（3パターン・1°単位回転対応）めっちゃ大変だった。みんな良いお年を。",
    entries: [
      {
        type: "add",
        target: "円 / 軌跡",
        text: "中点・直角・一定角の3パターンのランダム生成と解説図を追加"
      }
    ]
  },
  {
    version: "v1.4.0",
    date: "2026-12-31",
    summary: "「共円点」に新パターン追加と1°単位ランダム回転に対応",
    entries: [
      { type: "add", target: "円 / 共円点", text: "垂線BD・CEと中点Mの問題（パターン6）を追加" },
      { type: "fix", target: "円 / 共円点", text: "図形の1°単位回転とD∈AC・E∈ABの配置を修正" }
    ]
  }
];