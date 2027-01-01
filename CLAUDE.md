# 残光 ZANKOU

- ゲーム本体は `index.html` 1つ。`main` に push すると https://tasutasu1029.github.io/zankou/ に反映される
- ゲームを変更したら、毎回 `index.html` の `APP_VER` を1つ上げて（5-5 → 5-6）から `main` に push し、公開の成功まで確かめる
- `VER` は保存データの形式番号なので、版を上げる時に変えない
- 画面に新しい漢字を出す時は、`GL` に手書き字形があるか確かめる
- 画面に新しい文を足す時は、英語の対訳（`EN` か `ENR`）も足す。英語で巡って `miss` が空になることを確かめる
- ホーム画面と通信なしの遊びのために `manifest.webmanifest`、`sw.js`、`icon-*.png` がある。`sw.js` は毎回新しい版を先に取りに行くので、版を上げても触らなくてよい
- 旧版は `versions/` に1ファイルずつ残す（大きな変更の前に必ず足す）。「戻して」と言われたら、一つ前の版 `versions/5-4.html`（序盤の妖を遅くする前）に戻す。番人が一騎打ちになる前は `versions/5-3.html`。歩きのカードが入る前は `versions/5-2.html`。歩く操作ごと戻す時は、`cp versions/5-0.html index.html` して `main` に push し、公開の成功を確かめる。5-4 の記録は 5-3 でも 5-2 でも 5-0 でも読める。4-2 まで戻す時も同じ手順（`versions/4-2.html`）
