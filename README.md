# Video-Demon
## 操作
横画面で遊びます。スマホは左半分がバーチャルスティック（お札をよける）、右半分を長押しで這い出す、お札が貼り付いたら連打。
PCはスペース長押しで這い出す、矢印キー／WASDでよける、スペース連打で振り払う。

## 画像素材の差し替え（AI画像を重ねる仕組み）
画像は `assets/` に置き、ファイル名・位置・大きさは `assets/config.js` で設定します。
見つからない画像は、その部分だけコードで描いた仮の絵が使われます（全部なくても遊べます）。

| 設定名 | ファイル（初期値） | 内容 |
|---|---|---|
| background | assets/room.jpg | 和室＋ブラウン管のフチ。人物と手は写っていないもの。2048×1152 |
| exorcist.poses.idle | assets/exorcist_idle.png | 霊媒師・待機（お札を構える）。背景透明 |
| exorcist.poses.panic | assets/exorcist_panic.png | 霊媒師・ゲージ後半（焦る）。無ければ idle のまま |
| exorcist.poses.throw | assets/exorcist_throw.png | 霊媒師・お札を投げる瞬間（妨害の実装で使う） |
| foreground | assets/foreground.png | テーブルなど霊媒師より手前の物だけ（他は透明）。2048×1152。無くてもOK |
| hands.grip | assets/hand_grip.png | 怨霊の手・つかむ（右手。左手は反転して使う）。背景透明 |
| hands.reach | assets/hand_reach.png | 怨霊の手・前に伸ばす。無ければ grip だけ使う |
| ofuda | assets/ofuda.png | お札（妨害の実装で使う）。背景透明 |

### 位置合わせ
`index.html?debug` で開くと、背景の座標の目盛り（100px ごと）、ガラスの枠、霊媒師の基準点、
テーブルで隠れる線（clipY）、手の基準点、各画像の読み込み状況（OK／なし）が表示されます。
目盛りを見ながら `assets/config.js` の数値を合わせてください。

ローカルで確認するときは、ファイルを直接開くか、`npx serve .` などで簡易サーバーを立てて開きます。
