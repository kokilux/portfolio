# KOKILUX ARCADE

**Live: https://kokilux.github.io/portfolio/**

太田光紀（kokilux）のゲーム・アプリ紹介ポートフォリオ。レトロアーケード風デザインで、GitHub Pages で公開しています。

- **STAGE 1 GAME** — ブラウザゲーム（ECHO//ABYSS、よるの水族館、星継、EPHÉMÈRE、ASTERIA、1日1本）
- **STAGE 2 BOARD GAME** — ボードゲーム（Pyrga、Azul AI）
- **STAGE 3 SITE** — Webサイト（PITWALL、CinCard）
- **STAGE 4 TOOL** — 施錠エリア。パスコード入力で解放（Game Tree Explorer、暮らしの棚、ラボいる？）
- **FINAL STAGE ABOUT** — プレイヤーデータ＆スキル

## 技術

- Three.js（3D背景: 星空ワープ / ワイヤーフレームキューブ / ピクセルスプライト）
- GSAP + ScrollTrigger（スクロールアニメーション）
- Web Audio API（8bit風効果音）
- Press Start 2P / DotGothic16（ピクセルフォント）
- ビルド不要の静的サイト（`vendor/` にライブラリを同梱）

## ローカル確認

```bash
python3 -m http.server 8000
# http://localhost:8000
```

## 作品データの編集

`js/projects.js` に作品情報をまとめています。タイトル・説明・技術タグ・リンク・サムネイル（`assets/`）を編集してください。
