// テレビ怨念：画像素材の設定
// ここに書いた画像が見つからない場合は、その部分だけコードで描いた仮の絵が使われます。
// 座標はすべて「背景画像（1125×2048）の上のピクセル位置」です。
// 位置合わせは index.html?debug で開くと、目盛りと基準点が表示されます。
window.TV_ONNEN_ASSETS = {
  // 背景：和室＋ブラウン管のフチ（人物と手は写っていないもの）。1125×2048
  background: 'assets/room.jpg',

  // ブラウン管のガラス部分（手がつかむ下端 y1 と、画面のズーム量の基準）
  glass: { x0: 62, y0: 292, x1: 1066, y1: 1598 },

  // 這い出すときにズームして寄っていく点（霊媒師の胸あたり）
  focus: { x: 575, y: 900 },

  // 霊媒師：背景が透明なPNG。全身でなくてもOK（下がテーブルで隠れる前提）
  exorcist: {
    poses: {
      idle: 'assets/exorcist_idle.png',   // 待機（お札を構える）
      panic: 'assets/exorcist_panic.png', // ゲージ後半（焦る・怯む）。無ければ idle のまま
      throw: 'assets/exorcist_throw.png', // お札を投げる瞬間
      spell: 'assets/exorcist_spell.png', // 術を使う（第5・6段階の予兆）。無ければ throw を使う
    },
    anchor: { x: 590, y: 1190 }, // 画像の「下辺の中央」を置く位置
    height: 560,                 // 背景上での画像の高さ（px）。幅は画像の縦横比から決まる
    clipY: 1146,                 // これより下は描かない（テーブルの奥に隠れる）。foreground を使うなら 2048 でOK
    panicAt: 0.6,                // ゲージがこの割合を超えたら panic ポーズ
    ofudaFrom: { x: 430, y: 700 },   // お札が飛び出す位置（右手＝画面左の手）
    ofudaFrom2: { x: 640, y: 990 },  // 両手投げ（第3段階）の2投目が飛び出す位置（左手）
    spellCenter: { x: 590, y: 860 }, // 術の陣の中心（第5・6段階）
    spellRadius: 300,                // 術の陣の半径。お札はこの円の上から飛び出す
  },

  // 手前に重ねる物（テーブルなど）：背景と同じ 1125×2048 で、手前の物以外は透明なPNG。無くてもOK
  foreground: 'assets/foreground.png',

  // 怨霊の手：背景が透明なPNG。右手の画像を用意すれば、左手は左右反転して使う
  hands: {
    grip: 'assets/hand_grip.png',   // フチや床をつかんでいる手
    reach: 'assets/hand_reach.png', // 前に伸ばした手。無ければ grip だけ使う
    imageSide: 'right',             // 画像に写っているのが右手なら 'right'、左手なら 'left'
    width: 0.42,                    // 画面幅に対する手の画像の幅
    anchor: { x: 0.5, y: 0.3 },     // 画像の中で「手のひら」にあたる位置（0〜1）。ここがフチをつかむ位置に来る
  },

  // お札：背景が透明なPNG
  ofuda: 'assets/ofuda.png',
};
