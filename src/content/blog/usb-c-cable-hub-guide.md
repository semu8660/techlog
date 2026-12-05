---
title: "見た目が同じなのに中身が違う！USB-Cケーブルとハブの選び方"
description: "USB-Cケーブルは見た目が同じでも、速度や充電能力が大きく違います。USBの規格と選び方、ハブを選ぶときのポイントを初心者向けに解説します。"
pubDate: 2026-12-04
category: "PC・周辺機器"
tags: ["USB-C", "ケーブル", "ハブ"]
heroImage: "/images/eyecatch-usb-c-cable-hub-guide.jpg"
draft: false
affiliate: true
---

USB-Cのケーブルを買おうとして、値段が数百円のものから数千円のものまであって、戸惑ったことはありませんか。どれも見た目は同じUSB-Cなのに、なぜこんなに値段が違うのか。その答えは、ケーブルの中身――対応している速度と充電能力――にあります。

この記事では、USB-Cの規格を整理して、ケーブルとハブの選び方を解説します。なお、本記事は一般的な仕組みの解説であり、特定の製品での実測レビューではありません。

## USB-Cの規格は「速度」と「充電」で分ける

USB-Cはコネクタの形の名前で、性能はケーブルごとに違います。性能は大きく「データ転送速度」と「充電（給電）能力」の2軸で決まります。

### データ転送速度の規格

| 規格 | 最大速度 | ざっくりした用途 |
| --- | --- | --- |
| USB 2.0 | 480Mbps | 充電専用、キーボード・マウスなど |
| USB 3.2 Gen 1（旧USB 3.0） | 5Gbps | 外付けHDD、一般的なデータ転送 |
| USB 3.2 Gen 2 | 10Gbps | 外付けSSD、高速なデータ転送 |
| USB 3.2 Gen 2×2 | 20Gbps | 高速SSD、動画編集の素材転送 |
| USB4／Thunderbolt 4 | 40Gbps | 4Kディスプレイ出力、ドッキングステーション |

注意したいのは、USB 2.0対応のUSB-Cケーブルが今でも多く売られていることです。見た目はUSB-Cでも、中身はUSB 2.0で、データ転送は480Mbpsまでしか出ません。充電だけなら問題ありませんが、外付けSSDをつないでも速度は出ません。パッケージに「USB 2.0」と書いてあるケーブルは、データ転送には向いていないと覚えておくとよいでしょう。

<div class="bar-chart" role="img" aria-label="USB規格ごとの最大データ転送速度の比較棒グラフ">
<div class="bar-row"><span class="bar-name">USB 2.0</span><span class="bar-track"><span class="bar-fill" style="width:1%"></span></span><span class="bar-val">480Mbps</span></div>
<div class="bar-row"><span class="bar-name">USB 3.2 Gen 1</span><span class="bar-track"><span class="bar-fill" style="width:13%"></span></span><span class="bar-val">5Gbps</span></div>
<div class="bar-row"><span class="bar-name">USB 3.2 Gen 2</span><span class="bar-track"><span class="bar-fill" style="width:25%"></span></span><span class="bar-val">10Gbps</span></div>
<div class="bar-row"><span class="bar-name">Gen 2×2</span><span class="bar-track"><span class="bar-fill" style="width:50%"></span></span><span class="bar-val">20Gbps</span></div>
<div class="bar-row"><span class="bar-name">USB4／TB4</span><span class="bar-track"><span class="bar-fill" style="width:100%"></span></span><span class="bar-val">40Gbps</span></div>
</div>
<p class="figure-note">※各規格の最大理論値（USB-IFなどの公開情報）。実際の速度は接続する機器やケーブルの品質によって変わります。</p>

### 充電（USB PD）の規格

USB-Cの充電は「USB PD（Power Delivery）」という規格で決まります。対応するワット数（W）が大きいほど、速く充電できます。

- **USB PD 3.0**：最大100Wまで対応
- **USB PD 3.1**：最大240Wまで対応

MacBook Airの充電には、30W程度の充電器で十分ですが、MacBook Pro 14インチでは96W、16インチでは140Wの充電器が付属します。つまり、ケーブルが60Wまでしか対応していないと、140Wの充電器を使っても充電速度は60Wで頭打ちになります。ノートパソコンを充電するケーブルを選ぶときは、「USB PD 240W対応」や「100W対応」といった表示を確認するとよいでしょう。

<div class="callout">
<p class="callout-title">ケーブルは「一番弱い部分」で決まります</p>
<p>充電や転送の速度は、充電器・ケーブル・機器の3つのうち、最も性能の低い部分で決まります。140W対応の充電器とMacBook Proをつないでも、ケーブルが60W対応なら60Wまでしか出ません。逆に、240W対応のケーブルを使っても、充電器が30Wなら30Wまでです。買い替えるときは、充電器とケーブルの両方の表示を確認するのがコツです。</p>
</div>

## ケーブルの選び方

ケーブルを選ぶときは、用途を先に決めると迷いません。

- **充電だけなら**：USB 2.0対応でも十分です。ただし、ノートパソコン用ならPD 100W以上対応のものを選ぶと安心です。
- **外付けSSDやスマホのデータ転送なら**：USB 3.2 Gen 2（10Gbps）以上対応のものを選びます。
- **4Kディスプレイやドッキングステーションなら**：USB4またはThunderbolt 4対応のケーブルが必要です。Thunderbolt 4のケーブルは、USB4の機器とも互換性があります。

長さにも注意が必要です。USB-Cケーブルは、長くなるほど高速規格への対応が難しくなります。40Gbps対応のケーブルは、たいてい1m以下です。2mのケーブルで40Gbpsを求めるのは難しいため、高速転送が必要なら短めのケーブルを選ぶのが基本です。

<div class="example-box">
<p class="example-box-title">具体例：MacBook Airの充電とデータ転送</p>
<p>MacBook Air（M4/M5）の場合、充電は30W程度で十分ですが、充電器とケーブルの組み合わせで速度が変わります。手持ちのケーブルが「充電専用」や「USB 2.0対応」のものだと、充電はできても、外付けSSDの速度は480Mbpsまでしか出ません。外付けSSDをよく使うなら、USB 3.2 Gen 2（10Gbps）対応のケーブルを1本持っておくと、充電とデータ転送の両方で困りません。</p>
</div>

## ハブの選び方

USB-Cハブは、ポートが少ないノートパソコンに、USB-AやHDMI、SDカードスロットなどを増やすための機器です。選ぶときのポイントは次の3つです。

### 1. パススルー充電（PD対応）を確認する

ハブに充電器をつないで、ハブ経由でパソコンを充電できる機能を「パススルー充電」と呼びます。対応しているハブなら、ハブに充電器を1本つなぐだけで、パソコンの充電と周辺機器の接続を同時にできます。対応ワット数も確認しておきましょう。MacBook Airなら60W対応で十分ですが、MacBook Proでは100W対応のハブが安心です。

### 2. 映像出力の仕様を確認する

HDMIポートがあるハブでも、対応する解像度とリフレッシュレートは製品によって違います。「4K 60Hz対応」と書いてあるものと、「4K 30Hzまで」のものでは、動画やゲームの滑らかさが変わります。4Kディスプレイを60Hzで使いたい場合は、仕様表に「4K@60Hz」と明記されているものを選びます。

### 3. ポートの種類と数を用途に合わせる

よくあるハブのポートは、USB-A、HDMI、SD／microSDスロット、有線LAN、USB-C（PD用）などです。必要なポートだけがついたシンプルなものを選ぶのが基本です。ポートが多すぎるハブは、大きくて重くなるだけでなく、価格も上がります。普段使うポートを書き出してから選ぶと、無駄がありません。

<div class="svg-figure">
<svg class="fig" viewBox="0 0 660 240" role="img" aria-label="USB-Cハブのイメージ図。ハブを中心にノートパソコン、ディスプレイ、SSD、充電器がつながる様子を示す">
<rect x="250" y="90" width="160" height="60" rx="10" class="fig-obj-accent"></rect>
<text x="330" y="125" text-anchor="middle" class="fig-value">USB-Cハブ</text>
<line x1="250" y1="110" x2="150" y2="110" class="fig-link"></line>
<line x1="410" y1="105" x2="510" y2="60" class="fig-link"></line>
<line x1="410" y1="120" x2="510" y2="140" class="fig-link"></line>
<line x1="410" y1="135" x2="510" y2="200" class="fig-link"></line>
<rect x="40" y="80" width="110" height="60" rx="8" class="fig-obj"></rect>
<text x="95" y="115" text-anchor="middle" class="fig-label">ノートPC</text>
<rect x="510" y="30" width="110" height="60" rx="8" class="fig-obj"></rect>
<text x="565" y="65" text-anchor="middle" class="fig-label">ディスプレイ</text>
<rect x="510" y="110" width="110" height="60" rx="8" class="fig-obj"></rect>
<text x="565" y="145" text-anchor="middle" class="fig-label">外付けSSD</text>
<rect x="510" y="180" width="110" height="60" rx="8" class="fig-obj"></rect>
<text x="565" y="215" text-anchor="middle" class="fig-label">充電器（PD）</text>
<text x="330" y="225" text-anchor="middle" class="fig-note">ハブ1つで、充電と周辺機器をまとめてつなげる</text>
</svg>
</div>

## おすすめのケーブルとハブ

用途別に、定番の製品を3つ紹介します。どれも価格の変動が大きい製品のため、購入時にリンク先でご確認ください。

<div class="product-card">
<a class="product-card-media" href="https://www.amazon.co.jp/dp/B08345GNX2?tag=semu8660-22" target="_blank" rel="nofollow sponsored noopener"><img src="https://m.media-amazon.com/images/I/61+yJSSB2FL._AC_SL1433_.jpg" alt="Anker PowerLine III USB-C & USB-C ケーブル（1.8m）" loading="lazy"></a>
<div class="product-card-body">
<p class="product-card-label">充電用の定番はこれ</p>
<p class="product-card-name">Anker PowerLine III USB-C & USB-C ケーブル（1.8m）</p>
<p class="product-card-desc">最大100WのUSB PD充電に対応する高耐久ケーブルの定番。1.8mの長さがあり、デスク周りでも取り回しに余裕があります。データ転送はUSB 2.0（最大480Mbps）のため、充電中心の用途向けです。</p>
<p class="product-card-links"><a class="product-btn product-btn-amazon" href="https://www.amazon.co.jp/dp/B08345GNX2?tag=semu8660-22" target="_blank" rel="nofollow sponsored noopener">Amazonで見る</a> <a class="product-btn product-btn-rakuten" href="https://hb.afl.rakuten.co.jp/hgc/5a20acf4.8311c74f.5a20acf5.10219d40/?pc=https%3A%2F%2Fsearch.rakuten.co.jp%2Fsearch%2Fmall%2FAnker%2520PowerLine%2520III%2520USB-C%2520%25E3%2582%25B1%25E3%2583%25BC%25E3%2583%2596%25E3%2583%25AB%2F" target="_blank" rel="nofollow sponsored noopener">楽天市場で見る</a></p>
</div>
</div>

<div class="product-card">
<a class="product-card-media" href="https://www.amazon.co.jp/dp/B0HPYSDJ3N?tag=semu8660-22" target="_blank" rel="nofollow sponsored noopener"><img src="https://prtimes.jp/img/43212/721/resize/d43212-721-d99aa87c3ddc5349f324-1.jpg" alt="CIO Flex Cable 40G CtoC 7cm" loading="lazy"></a>
<div class="product-card-body">
<p class="product-card-label">高速転送ならこれ</p>
<p class="product-card-name">CIO Flex Cable 40G CtoC 7cm</p>
<p class="product-card-desc">USB4対応で最大40Gbpsの転送と最大240Wの充電、最大8K/60Hzの映像出力に対応する短いケーブル（ケーブル部約7cm）。スマホとモバイルバッテリーや外付けSSDを重ねてつなぐときに、ケーブルが余らずすっきり使えます。メーカー希望小売価格は1,880円（税込）です。</p>
<p class="product-card-links"><a class="product-btn product-btn-amazon" href="https://www.amazon.co.jp/dp/B0HPYSDJ3N?tag=semu8660-22" target="_blank" rel="nofollow sponsored noopener">Amazonで見る</a> <a class="product-btn product-btn-rakuten" href="https://hb.afl.rakuten.co.jp/hgc/5a20acf4.8311c74f.5a20acf5.10219d40/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fmachinoomise%2Fcio-flc40g-cc007%2F" target="_blank" rel="nofollow sponsored noopener">楽天市場で見る</a></p>
</div>
</div>

<div class="product-card">
<a class="product-card-media" href="https://www.amazon.co.jp/dp/B0874J3Y9T?tag=semu8660-22" target="_blank" rel="nofollow sponsored noopener"><img src="https://m.media-amazon.com/images/I/61Nq2DWhmHL._AC_SL1500_.jpg" alt="Anker PowerExpand 8-in-1 USB-C PD メディアハブ" loading="lazy"></a>
<div class="product-card-body">
<p class="product-card-label">ハブの定番はこれ</p>
<p class="product-card-name">Anker PowerExpand 8-in-1 USB-C PD メディアハブ</p>
<p class="product-card-desc">HDMI×2、USB-A×2、SD／microSDスロット、有線LANに加え、最大85Wのパススルー給電に対応する定番ハブ。ポート不足の多くを1台でまかなえる構成です。</p>
<p class="product-card-links"><a class="product-btn product-btn-amazon" href="https://www.amazon.co.jp/dp/B0874J3Y9T?tag=semu8660-22" target="_blank" rel="nofollow sponsored noopener">Amazonで見る</a> <a class="product-btn product-btn-rakuten" href="https://hb.afl.rakuten.co.jp/hgc/5a20acf4.8311c74f.5a20acf5.10219d40/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fanker%2Fa8380%2F" target="_blank" rel="nofollow sponsored noopener">楽天市場で見る</a></p>
</div>
</div>

## 今日から始める手順

1. 手持ちのUSB-Cケーブルの表示を確認する（USB 2.0か、PDのワット数か）
2. 用途を決める（充電だけ／データ転送／映像出力）
3. 用途に合った規格のケーブルを1本買う（外付けSSD用なら10Gbps以上）
4. ハブが必要なら、パススルー充電とHDMIの仕様を確認して選ぶ
5. 買ったケーブルの規格をメモしておく（見た目が同じなので、後で区別がつかなくなる）

USB-Cは「見た目が同じなのに中身が違う」規格です。だからこそ、買う前にパッケージの表示を1回確認するだけで、失敗のほとんどは防げます。今日のひと手間が、明日の「遅い」「充電できない」をなくします。
