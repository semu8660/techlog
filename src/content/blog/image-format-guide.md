---
title: "JPEG・PNG・WebP・HEICの違いは？写真と画像の形式の使い分け入門"
description: "JPEG・PNG・WebP・HEICなど画像形式の違いと使い分け入門。写真・スクリーンショット・Web掲載など、用途ごとのおすすめ形式を解説します。"
pubDate: 2026-12-12
category: "PC・スマホの使い方"
tags: ["画像形式", "JPEG", "PNG", "WebP"]
heroImage: "/images/eyecatch-image-format-guide.jpg"
draft: false
affiliate: false
---

写真を保存したら「.HEIC」という見慣れない形式だった、スクリーンショットを送ったらファイルが大きすぎた――画像の形式にはいくつか種類があり、得意・不得意がはっきり分かれています。形式の違いを知っておくと、画質を落とさずに容量を節約したり、相手に送れないトラブルを避けたりできます。

この記事では、代表的な4つの形式（JPEG・PNG・WebP・HEIC）の違いと、用途ごとの使い分けを解説します。

## 4つの形式の特徴

| 形式 | 得意なもの | 苦手なもの | 主な用途 |
| --- | --- | --- | --- |
| JPEG | 写真。ファイルが小さい | 文字や図形（にじむ）、透明背景 | 写真の保存・共有 |
| PNG | 文字・図形・スクリーンショット、透明背景 | 写真（ファイルが大きくなる） | 画面キャプチャ、ロゴ、図 |
| WebP | 写真も図形も。JPEGよりさらに小さい | 古いソフトで開けないことがある | Webサイトの画像 |
| HEIC | 写真。JPEGの約半分の容量 | Windowsや古い機器で開けないことがある | iPhoneの写真保存 |

<div class="callout">
<p><strong>「非可逆」と「可逆」の違い</strong></p>
<p>JPEGとWebP（の一部）は「非可逆圧縮」で、目に見えにくい部分の情報を捨ててファイル小さくします。一度捨てた情報は戻らないので、保存し直すたびに画質が少しずつ落ちます。PNGは「可逆圧縮」で、画質を一切落とさずに圧縮します。その分、写真ではファイルが大きくなります。何度も編集する画像はPNGや元の形式で持ち、共有するときにJPEGへ変換するのが安全です。</p>
</div>

## 用途ごとの使い分け

### 写真の保存と共有：JPEG（またはHEIC）

写真は色の変化が滑らかなので、JPEGの非可逆圧縮と相性が良く、ファイルが小さくなります。iPhoneのカメラは初期設定でHEIC形式で保存します。HEICはJPEGの約半分の容量で同じくらいの画質を保てますが、Windowsパソコンや古い機器ではそのまま開けないことがあります。

<div class="example-box">
<p><strong>具体例：iPhoneの写真をWindowsに送るとき</strong></p>
<p>iPhoneの設定「カメラ」→「フォーマット」で「互換性優先」を選ぶと、写真がJPEGで保存されるようになります。すでに撮ったHEIC写真は、共有するときに自動でJPEGへ変換される場合もありますが、ファイルとしてそのまま送ると相手が開けないことがあります。送る前に形式を確認するのが確実です。</p>
</div>

### スクリーンショットと図：PNG

文字や線の多い画像は、JPEGにすると文字の周りがにじんで読みにくくなります。スクリーンショット、図解、ロゴのような画像はPNGが向いています。背景を透明にしたい場合もPNG（またはWebP）を選びます。JPEGは透明を扱えません。

### Webサイトの画像：WebP

WebPはGoogleが開発した形式で、JPEGよりファイルが小さく、透明背景やアニメーションにも対応します。主要なブラウザは対応済みなので、Webサイトやブログの画像はWebPにすると表示が速くなります。ただし、古い画像編集ソフトでは開けないことがあるので、配布用ファイルとしてはJPEG/PNGの方が無難です。

<svg class="svg-figure" viewBox="0 0 640 300" role="img" aria-label="画像形式の使い分け">
  <rect x="20" y="30" width="140" height="120" rx="12" class="fig-obj"/>
  <text x="90" y="80" text-anchor="middle" class="fig-value">写真</text>
  <text x="90" y="110" text-anchor="middle" class="fig-note">JPEG / HEIC</text>
  <rect x="180" y="30" width="140" height="120" rx="12" class="fig-obj"/>
  <text x="250" y="80" text-anchor="middle" class="fig-value">文字・図</text>
  <text x="250" y="110" text-anchor="middle" class="fig-note">PNG</text>
  <rect x="340" y="30" width="140" height="120" rx="12" class="fig-obj"/>
  <text x="410" y="80" text-anchor="middle" class="fig-value">Web掲載</text>
  <text x="410" y="110" text-anchor="middle" class="fig-note">WebP</text>
  <rect x="500" y="30" width="120" height="120" rx="12" class="fig-obj-accent"/>
  <text x="560" y="80" text-anchor="middle" class="fig-value">透明背景</text>
  <text x="560" y="110" text-anchor="middle" class="fig-note">PNG / WebP</text>
  <text x="320" y="200" text-anchor="middle" class="fig-note">迷ったら「写真はJPEG、文字や図はPNG」が基本</text>
  <text x="320" y="230" text-anchor="middle" class="fig-note">相手に送るときは、相手が開ける形式かどうかを確認する</text>
</svg>

## 変換するときの注意点

- **JPEGを繰り返し保存しない**：編集して保存するたびに画質が落ちます。元のファイルは別に残しておきましょう
- **PNGからJPEGへの変換は容量が減るが、逆は増えるだけ**：JPEGをPNGに変換しても画質は戻りません
- **拡張子を書き換えても形式は変わらない**：「.jpg」を「.png」に名前変更しても中身はJPEGのままです。変換はソフトやオンライン変換ツールで行います

## まとめ

- 写真はJPEG（iPhone内ではHEIC）、文字・図・スクリーンショットはPNG
- Webサイトの画像はWebPが軽くて速い
- 透明背景が必要ならPNGかWebP（JPEGは不可）
- HEICは容量が小さい反面、開けない機器があるので共有時は注意
- 編集用の元ファイルは画質を落とさない形式で残す

形式の使い分けは、一度覚えればずっと使える知識です。まずは「写真はJPEG、文字や図はPNG」から意識してみましょう。
