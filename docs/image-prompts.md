# テレビ怨念 画像生成プロンプト

横画面のゲームです。テレビの中の暗い世界を、怨霊の後ろ姿が奥から這って進み、その先に光る画面（部屋が見える窓）へ近づいていきます。部屋では霊媒師がお札を投げてきます。

生成した画像は `assets/` に、下の表のファイル名で置いてください。位置や大きさの調整は `assets/config.js` で行います。
テレビの中の暗い世界（画面の外側）とお札の飛び方の演出はコードで描くので、画像は要りません。

## 必要な画像

| # | ファイル名 | 内容 | 比率 | 必要度 |
|---|---|---|---|---|
| 1 | room.jpg | 部屋（画面越しに見える和室） | 16:9（2048×1152） | ◎ |
| 2 | exorcist_idle.png | 霊媒師・待機 | 縦長 | ◎ |
| 3 | exorcist_throw.png | 霊媒師・投げる | 縦長 | ○ |
| 4 | exorcist_panic.png | 霊媒師・焦る（這い出し60%以降） | 縦長 | △ |
| 5 | exorcist_spell.png | 霊媒師・術（第五・六段の予兆） | 縦長 | △ |
| 6 | ghost_crawl.png | 怨霊の後ろ姿・這う（右手が前） | 1:1 | ◎ |
| 7 | ghost_crawl2.png | 怨霊の後ろ姿・這う（左手が前） | 1:1 | ○ |
| 8 | ghost_stuck.png | 怨霊の後ろ姿・もがく（捕まっている間） | 1:1 | ○ |
| 9 | ofuda.png | お札 | 細長い縦 | ○ |
| 10 | foreground.png | 手前のテーブルだけ（霊媒師の足元を隠す） | 16:9 | △ |

◎＝必須、○＝あると良い、△＝なくても動く。無い画像は、ほかの画像やコードで描いた仮の絵で代わりに動きます。
最低限そろえるなら 1・2・6 の3枚、ちゃんと仕上げるなら 1〜9 の9枚です。

## 生成のコツ

- **順番：** 部屋 → 霊媒師・待機 → ほかの霊媒師 → 怨霊・這う → ほかの怨霊 → お札。
- **2枚目以降：** 霊媒師は 2番、怨霊は 6番の画像を添付して「同じ人物・同じ服・同じ構図」で作ると、別人や別の大きさになりにくいです。
- **透明背景：** 1番と10番以外は、背景を透明にしたPNGで作ります。透明で出せないAIなら緑一色（#00FF00）の背景で出せば切り抜けます。
- **光と色：** 霊媒師は 1番の部屋の画像も添付すると、光の当たり方と色味がそろいます。
- **使わないもの：** 「貞子」「リング」など既存作品の名前は、プロンプトに入れないでください。

---

## 1. 部屋 → room.jpg

ゲームではブラウン管の画面の形に切り抜いて表示します。外周（左右それぞれ約12%、上下それぞれ約8%）は見えないので、テレビのフチや枠は要りません。大事な物は中央に寄せます。

```
Photorealistic view of a cluttered Japanese tatami room at night, seen from the position of a television sitting on a low TV stand: the camera is about 70 cm above the floor, looking straight ahead into the room. Tatami floor, sliding fusuma doors on the back wall, a wooden ceiling with beams, a doorway to a small kitchen with warm fluorescent light on the right, a low wooden table in the center foreground with magazines and a TV remote, scattered tissues and clothes on the floor. Leave open floor space behind the table, in the center of the image, where a standing person will be placed later. Keep all important objects inside the central area of the image, away from the edges. Dim, cold, desaturated teal-gray tones, faint blue-white light falling on the room from the camera's direction, subtle film grain. No people, no TV, no frame, no border, no text. Horizontal 16:9.
```

## 2. 霊媒師・待機 → exorcist_idle.png（1番の画像を添付）

```
A middle-aged Japanese exorcist, an original character who does not resemble any real person. Stern, intense expression, tanned weathered skin, black hair tied in a small topknot. Wearing a worn, slightly dirty off-white kimono top, dark navy hakama trousers, a large wooden prayer-bead necklace, a thick straw rope over one shoulder, and bead bracelets on both wrists. Standing facing the camera in a ready stance: right hand raised high holding a paper ofuda talisman, left hand pointing forward. Show from head to knees. The camera is low, at about the height of his waist, looking slightly up at him. Dim fluorescent room light with a cold blue-white glow on his front, cool teal-gray tones, matching the attached room image. Photorealistic, cinematic. Isolated on a transparent background (or a plain solid #00FF00 green background), no background objects, no cast shadow on the background. No text.
```

## 3. 霊媒師・投げる → exorcist_throw.png（2番の画像を添付）

```
The same man as in the attached image, with the same face, hair, clothes, prayer beads and rope. He is in the middle of throwing a paper ofuda talisman toward the camera: right arm swung forward and extended toward the viewer, the talisman just leaving his fingers, body twisted with force, sleeves flapping, fierce shouting expression. Show from head to knees, same camera angle, framing and lighting. Photorealistic, slight motion blur on the throwing hand. Isolated on a transparent background (or plain solid #00FF00 green). No text.
```

## 4. 霊媒師・焦る → exorcist_panic.png（2番の画像を添付）

```
The same man as in the attached image, with the same face, hair, clothes, prayer beads and rope. Now he is panicking: leaning back, eyes wide open in fear, sweat on his face, mouth open, holding the ofuda talisman out in front of his chest with both trembling hands, defensive posture. Show from head to knees, same camera angle, framing and lighting. Photorealistic. Isolated on a transparent background (or plain solid #00FF00 green). No text.
```

## 5. 霊媒師・術 → exorcist_spell.png（2番の画像を添付）

```
The same man as in the attached image, with the same face, hair, clothes, prayer beads and rope. He is performing a mystic ritual: both hands together in front of his chest forming a hand seal, eyes half-closed in intense concentration, a faint purple glow on his face and clothes. Show from head to knees, same camera angle, framing and lighting. Photorealistic. Isolated on a transparent background (or plain solid #00FF00 green). No talismans in the air, no text.
```

宙に浮くお札と術の陣はゲーム側で描くので、画像には入れません。

## 6. 怨霊・這う → ghost_crawl.png

```
View from directly behind and slightly above a female ghost crawling forward on all fours, toward a faint glowing rectangle of light far ahead. Show ONLY her upper body from behind: the back of her head, her shoulders and upper back, and both arms. Her very long, wet, straight black hair completely covers her head and spreads down over her back and shoulders; no face visible. She wears a dirty, torn, off-white long dress. Thin, very pale gray-white arms with bony fingers and long dark nails. Her RIGHT arm reaches forward with the hand flat on the floor, fingers spread and clawing; her LEFT hand is planted closer, beside her shoulder. Elbows bent outward. Cold blue-white light coming from ahead, rim-lighting her shoulders, arms and hair; the rest in deep shadow. Her shoulders are centered horizontally, at about 40% from the top of the image, and span about 40% of the image width. The bottom of her back is cut off by the bottom edge of the image. Photorealistic horror, cinematic, film grain. Isolated on a transparent background (or plain solid #00FF00 green). Square 1:1. No floor, no TV, no text.
```

## 7. 怨霊・這う（反対の手）→ ghost_crawl2.png（6番の画像を添付）

```
The same ghost as in the attached image, with the same hair, dress, arms and lighting, from the same camera angle and framing. Now her LEFT arm reaches forward with the hand flat on the floor, and her RIGHT hand is planted closer, beside her shoulder. Her shoulders stay in exactly the same position and size in the image. Photorealistic. Isolated on a transparent background (or plain solid #00FF00 green). Square 1:1. No text.
```

無い場合は、6番を左右反転して使います。

## 8. 怨霊・もがく → ghost_stuck.png（6番の画像を添付）

```
The same ghost as in the attached image, with the same hair, dress, arms and lighting, from the same camera angle and framing. She is frozen in place and writhing in pain: back arched, shoulders hunched up, head shaking, both hands clawing at the floor beside her shoulders, hair thrashing. Her shoulders stay in about the same position and size in the image. Photorealistic. Isolated on a transparent background (or plain solid #00FF00 green). Square 1:1. No talisman, no text.
```

頭に貼り付くお札はゲーム側で重ねて描くので、画像には入れません（何枚も重なるため）。

## 9. お札 → ofuda.png

```
A single Japanese paper talisman (ofuda): a long narrow vertical strip of aged, slightly wrinkled washi paper. Bold black brush-stroke markings that look like calligraphy but are not real, readable words, and a red square seal stamp near the bottom. Slight creases and stains. Flat front view, the whole strip visible, no perspective. Photorealistic. Isolated on a transparent background (or plain solid #00FF00 green). No other text.
```

## 10. 手前のテーブル → foreground.png（1番の画像を添付して編集）

```
Edit the attached image. Keep only the low wooden table and the magazines and remote control on it, exactly in the same position and size. Replace everything else with a plain solid #00FF00 green. Do not move or resize the table.
```

霊媒師がテーブルの後ろに立って見えるようにするための画像です。無くても、`config.js` の `clipY` で霊媒師の下の方を切れば代わりになります。

---

## 生成後のチェック

- **霊媒師の顔：** 実在の俳優などに似ていないか確認してください。似ていたら作り直した方が安全です。
- **お札：** 読める実在の寺社名や経文が出ていたら作り直してください。
- **怨霊：** 顔が見えていないか確認してください。肩が画像の上から4割くらいの高さで、横の真ん中にあるかも確認します。ずれていたら `config.js` の `ghost.anchor` で両肩の真ん中の位置を合わせます。7番で左右の手が6番と同じになっていたら作り直してください。
- **部屋：** 中央の床に、霊媒師が立てる空きがあるか確認してください。
- **位置合わせ：** 画像を置いたら `index.html?debug` で開きます。目盛りを見ながら、`config.js` の霊媒師の位置（`anchor`）と高さ（`height`）を合わせてください。テーブルで隠れる線（`clipY`）とお札が飛び出す位置（`ofudaFrom` など）もここで合わせます。
