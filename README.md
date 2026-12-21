# Video-Demon
## 操作
横画面で遊びます。這い出しは自動で進み、お札に捕まっている間だけ止まります。
スマホは画面のどこでも指を左右にスライドしてお札をよけ、捕まったらタップ連打で振り払います。
PCは ← → （A D）でよけ、捕まったらスペース連打。

## 画像素材の差し替え（AI画像を重ねる仕組み）
画像は `assets/` に置き、ファイル名・位置・大きさは `assets/config.js` で設定します。
見つからない画像は、その部分だけコードで描いた仮の絵が使われます（全部なくても遊べます）。

| 設定名 | ファイル（初期値） | 内容 |
|---|---|---|
| background | assets/room.jpg | 画面越しに見える和室。人物・テレビの枠は写っていないもの。外周は切れて見えない。2048×1152 |
| exorcist.poses.idle | assets/exorcist_idle.png | 霊媒師・待機（お札を構える）。背景透明 |
| exorcist.poses.panic | assets/exorcist_panic.png | 霊媒師・ゲージ後半（焦る）。無ければ idle のまま |
| exorcist.poses.throw | assets/exorcist_throw.png | 霊媒師・お札を投げる瞬間（妨害の実装で使う） |
| foreground | assets/foreground.png | テーブルなど霊媒師より手前の物だけ（他は透明）。2048×1152。無くてもOK |
| ghost.poses.crawl | assets/ghost_crawl.png | 怨霊の後ろ姿（背中〜頭）・這う。背景透明の正方形 |
| ghost.poses.crawl2 | assets/ghost_crawl2.png | 反対の手を前に出した這う姿。無ければ crawl を反転 |
| ghost.poses.stuck | assets/ghost_stuck.png | お札が頭に貼り付いて、もがく姿。無ければ crawl |
| ofuda | assets/ofuda.png | お札（妨害の実装で使う）。背景透明 |

### 位置合わせ
`index.html?debug` で開くと、背景の座標の目盛り（100px ごと）、ガラスの枠、霊媒師の基準点、
テーブルで隠れる線（clipY）、幽霊の基準点（肩・頭）、各画像の読み込み状況（OK／なし）が表示されます。
目盛りを見ながら `assets/config.js` の数値を合わせてください。

ローカルで確認するときは、ファイルを直接開くか、`npx serve .` などで簡易サーバーを立てて開きます。
