// テレビ怨念：画像素材の設定
// ここに書いた画像が見つからない場合は、その部分だけコードで描いた仮の絵が使われます。
// 横画面のゲームです。座標はすべて「背景画像（2048×1152、16:9）の上のピクセル位置」です。
// 位置合わせは index.html?debug で開くと、目盛りと基準点が表示されます。
window.TV_ONNEN_ASSETS = {
  // 部屋：画面越しに見える和室（人物・テレビの枠は無し）。2048×1152。外周は画面の形に切れて見えない
  background: 'assets/room.jpg',

  // ブラウン管のガラス部分（手がつかむ下端 y1 と、画面のズーム量の基準）
  glass: { x0: 250, y0: 90, x1: 1798, y1: 1040 },

  // 這い出すときにズームして寄っていく点（霊媒師の胸あたり）
  focus: { x: 1040, y: 600 },

  // 霊媒師：背景が透明なPNG。全身でなくてもOK（下がテーブルで隠れる前提）
  exorcist: {
    poses: {
      idle: 'assets/exorcist_idle.png',   // 待機（お札を構える）
      panic: 'assets/exorcist_panic.png', // ゲージ後半（焦る・怯む）。無ければ idle のまま
      throw: 'assets/exorcist_throw.png', // お札を投げる瞬間
      spell: 'assets/exorcist_spell.png', // 術を使う（第5・6段階の予兆）。無ければ throw を使う
    },
    anchor: { x: 1045, y: 876 }, // 画像の「下辺の中央」を置く位置
    height: 450,                 // 背景上での画像の高さ（px）。幅は画像の縦横比から決まる
    clipY: 840,                  // これより下は描かない（テーブルの奥に隠れる）。foreground を使うなら 1152 でOK
    panicAt: 0.6,                // ゲージがこの割合を超えたら panic ポーズ
    ofudaFrom: { x: 918, y: 484 },    // お札が飛び出す位置（右手＝画面左の手）
    ofudaFrom2: { x: 1086, y: 716 },  // 両手投げ（第3段階）の2投目が飛び出す位置（左手）
    spellCenter: { x: 1046, y: 612 }, // 術の陣の中心（第5・6段階）
    spellRadius: 240,                 // 術の陣の半径。お札はこの円の上から飛び出す
  },

  // 手前に重ねる物（テーブルなど）：背景と同じ 2048×1152 で、手前の物以外は透明なPNG。無くてもOK
  foreground: 'assets/foreground.png',

  // 怨霊の手：背景が透明なPNG。右手の画像を用意すれば、左手は左右反転して使う
  // 怨霊の後ろ姿（背中から頭まで）：背景が透明なPNG、正方形
  ghost: {
    poses: {
      crawl: 'assets/ghost_crawl.png',   // 這う（右手が前）。これだけあれば動く
      crawl2: 'assets/ghost_crawl2.png', // 這う（左手が前）。無ければ crawl を左右反転
      stuck: 'assets/ghost_stuck.png',   // お札が頭に貼り付いて、もがく
    },
    size: 1.0,                 // 画面の高さに対する画像の高さ
    anchor: { x: 0.5, y: 0.4 }, // 画像の中で「両肩の真ん中」にあたる位置（0〜1）
  },

  // テレビ画面の横幅 ÷ 幽霊の肩幅（見た目）。start＝奥にいるとき、end＝這い出る直前
  tvRatio: { start: 0.6, end: 3.0 },

  // お札：背景が透明なPNG
  ofuda: 'assets/ofuda.png',
};
