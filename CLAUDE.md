# 残光 ZANKOU

- ゲーム本体は `index.html` 1つ。`main` に push すると https://tasutasu1029.github.io/zankou/ に反映される
- ゲームを変更したら、毎回 `index.html` の `APP_VER` を1つ上げて（3-12 → 3-13）から `main` に push し、公開の成功まで確かめる
- `VER` は保存データの形式番号なので、版を上げる時に変えない
- 画面に新しい漢字を出す時は、`GL` に手書き字形があるか確かめる
- 旧版は `versions/` に1ファイルずつ残す（大きな変更の前に必ず足す）。「前の版に戻して」と言われたら、`cp versions/3-13.html index.html` して `main` に push し、公開の成功を確かめる。4-0 の記録は 3-13 でも読める（確認済み）
