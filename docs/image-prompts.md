# テレビ怨念 画像生成プロンプト

横画面のゲームです。生成した画像は `assets/` に、下の表のファイル名で置いてください。位置や大きさの調整は `assets/config.js` で行います。

## 生成のコツ

- **生成の順番：** 背景 → 霊媒師・待機 → ほかの霊媒師ポーズ → 手 → お札。
- **霊媒師の2枚目以降：** 待機ポーズの画像を添付して「同じ人物・同じ服」で作ると別人になりにくいです。手の2枚目も同じです。
- **透明背景：** 霊媒師・手・お札は背景を透明にしたPNGで作ります。透明で出せないAIなら、緑一色（#00FF00）の背景で出せば切り抜けます。
- **光と色：** 霊媒師は背景画像も添付すると、光の当たり方と色味がそろいます。

| # | ファイル名 | 内容 | 比率 | 必須 |
|---|---|---|---|---|
| 1 | room.jpg | 背景（和室＋ブラウン管のフチ） | 16:9（2048×1152） | ◎ |
| 2 | exorcist_idle.png | 霊媒師・待機 | 縦長 | ◎ |
| 3 | exorcist_throw.png | 霊媒師・投げる | 縦長 | ○ |
| 4 | exorcist_panic.png | 霊媒師・焦る（ゲージ後半） | 縦長 | △ |
| 5 | exorcist_spell.png | 霊媒師・術（第5・6段の予兆） | 縦長 | △ |
| 6 | hand_grip.png | 怨霊の手・つかむ（右手） | 1:2 | ◎ |
| 7 | hand_reach.png | 怨霊の手・前に伸ばす（右手） | 1:2 | △ |
| 8 | ofuda.png | お札 | 細長い縦 | ○ |
| 9 | foreground.png | 手前のテーブルだけ | 16:9 | △ |

◎＝必須、○＝あると良い、△＝なくても動く（ほかの画像やコードで描いた絵で代わりに動きます）

---

## 1. 背景 → room.jpg

```
Photorealistic first-person view from inside an old CRT television, looking out into a cluttered Japanese tatami room at night. The thick gray-teal plastic CRT bezel and the slightly curved glass edge frame the whole image, with a wide landscape screen opening in the center. Through the screen: tatami floor, sliding fusuma doors on the back wall, a wooden ceiling with beams, a doorway to a small kitchen with warm fluorescent light on the right, a low wooden table in the center with magazines and a TV remote, scattered tissues and clothes on the floor. Leave open floor space behind the table where a person could stand. Dim, cold, desaturated teal-gray tones, subtle film grain. No people, no hands, no text. Horizontal 16:9.
```

## 2. 霊媒師・待機 → exorcist_idle.png

```
A middle-aged Japanese exorcist, an original character who does not resemble any real person. Stern, intense expression, tanned weathered skin, black hair tied in a small topknot. Wearing a worn, slightly dirty off-white kimono top, dark navy hakama trousers, a large wooden prayer-bead necklace, a thick straw rope over one shoulder, and bead bracelets on both wrists. Standing facing the camera in a ready stance: right hand raised high holding a paper ofuda talisman, left hand pointing forward. Show from head to knees. Eye-level camera, dim fluorescent room light, cool teal-gray tones, matching the attached background image. Photorealistic, cinematic. Isolated on a transparent background (or a plain solid #00FF00 green background), no background objects, no cast shadow on the background. No text.
```

## 3. 霊媒師・投げる → exorcist_throw.png（2番の画像を添付）

```
The same man as in the attached image, with the same face, hair, clothes, prayer beads and rope. He is in the middle of throwing a paper ofuda talisman toward the camera: right arm swung forward and extended toward the viewer, the talisman just leaving his fingers, body twisted with force, sleeves flapping, fierce shouting expression. Show from head to knees, same camera angle and lighting. Photorealistic, slight motion blur on the throwing hand. Isolated on a transparent background (or plain solid #00FF00 green). No text.
```

## 4. 霊媒師・焦る → exorcist_panic.png（2番の画像を添付）

```
The same man as in the attached image, with the same face, hair, clothes, prayer beads and rope. Now he is panicking: leaning back, eyes wide open in fear, sweat on his face, mouth open, holding the ofuda talisman out in front of his chest with both trembling hands, defensive posture. Show from head to knees, same camera angle, framing and lighting. Photorealistic. Isolated on a transparent background (or plain solid #00FF00 green). No text.
```

## 5. 霊媒師・術 → exorcist_spell.png（2番の画像を添付）

```
The same man as in the attached image, with the same face, hair, clothes, prayer beads and rope. He is performing a mystic ritual: both hands together in front of his chest forming a hand seal, several paper ofuda talismans floating in the air around him, eyes half-closed in intense concentration, a faint purple glow on his face and clothes. Show from head to knees, same camera angle and lighting. Photorealistic. Isolated on a transparent background (or plain solid #00FF00 green). No text.
```

## 6. 怨霊の手・つかむ → hand_grip.png

```
First-person view looking down at my own RIGHT hand and forearm: the hand of a female ghost, seen from above and behind so the back of the hand is visible. Fingers curled forward, gripping over an edge. Very pale gray-white skin with faint bluish veins, thin bony fingers, long slightly dirty nails, skin wet with water droplets, a few strands of long wet black hair draped over the wrist. The forearm extends straight down to the bottom edge of the image, with the torn sleeve of a dirty white dress at the bottom. The hand sits in the upper third of the image. Cool dim lighting from above. Photorealistic horror, cinematic. Isolated on a transparent background (or plain solid #00FF00 green). Vertical 1:2. No text.
```

## 7. 怨霊の手・伸ばす → hand_reach.png（6番の画像を添付）

```
The same pale wet ghost RIGHT hand and forearm as in the attached image, with the same skin, nails, wet hair strands and white sleeve. Now the hand is stretched forward and flat, palm down, fingers spread and reaching ahead as if crawling onto the floor. Same first-person view from above and behind, same lighting, hand in the upper third, forearm reaching to the bottom edge. Photorealistic. Isolated on a transparent background (or plain solid #00FF00 green). Vertical 1:2. No text.
```

## 8. お札 → ofuda.png

```
A single Japanese paper talisman (ofuda): a long narrow vertical strip of aged, slightly wrinkled washi paper. Bold black brush-stroke markings that look like calligraphy but are not real, readable words, and a red square seal stamp near the bottom. Slight creases and stains. Flat front view, the whole strip visible. Photorealistic. Isolated on a transparent background (or plain solid #00FF00 green). No other text.
```

## 9. 手前のテーブル → foreground.png（1番の画像を添付して編集）

```
Edit the attached image. Keep only the low wooden table and the magazines and remote control on it, exactly in the same position and size. Replace everything else with a plain solid #00FF00 green. Do not move or resize the table.
```

---

## 生成後のチェック

- **霊媒師の顔：** 実在の俳優などに似ていないか確認してください。似ていたら作り直した方が安全です。
- **お札：** 読める実在の寺社名や経文が出ていたら作り直してください。
- **手：** 右手になっているか確認してください。左手が出たら、`config.js` の `hands.imageSide` を `'left'` にすれば使えます。
- **位置合わせ：** 画像を置いたら `index.html?debug` で開き、目盛りを見ながら `config.js` の霊媒師の位置（`anchor`）と高さ（`height`）を合わせてください。テーブルで隠れる線（`clipY`）とお札が飛び出す位置（`ofudaFrom` など）もここで合わせます。
