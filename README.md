# TechLog — PC・ガジェット・AIノート

Astro（静的サイトジェネレーター）で構築した、パソコン・ガジェット・AIをテーマにしたブログです。WordPressや有料サーバーは使わず、**Cloudflare Pagesの無料枠**での運用を想定しています。

- サイト名・URLは仮設定です：`src/config/site.ts` の `SITE` と環境変数 `PUBLIC_SITE_URL`（初期値 `https://example.com`）を、取得したドメインに変更してください。
- 記事は Markdown（`src/content/blog/`）で管理し、追加するだけで一覧・カテゴリ・タグ・検索・サイトマップへ自動反映されます（RSSは公開記事＝`draft: false` のみ）。

## ローカル開発手順

前提：Node.js 20 以上（推奨 20 LTS、本プロジェクトは Node 24 でもビルド確認済み）

```bash
npm install     # 初回のみ（依存関係のインストール）
npm run dev     # 開発サーバー http://localhost:4321
npm run build   # 本番ビルド（出力先 dist/）
npm run preview # ビルド結果のプレビュー
```

## 記事の追加方法

1. `src/content/blog/` に Markdown ファイルを新規作成します（ファイル名がURLのスラッグになります）。
2. 先頭に frontmatter を書きます。

```markdown
---
title: "記事タイトル"
description: "記事の概要（メタディスクリプションにも使われます）"
pubDate: 2026-12-01
updatedDate: 2026-12-05   # 任意
category: "Mac"
tags: ["MacBook", "設定"]
heroImage: "/images/xxx.jpg"  # 任意（画像は public/ に配置）
draft: false        # true の間は「下書き」バッジ付きで表示され、RSSには載りません
affiliate: false    # true にすると記事冒頭にPR表記が自動表示されます
---

## 見出し

本文…
```

3. `npm run build` でエラーがないことを確認してからコミットします。

※初期記事5本はすべて `draft: true` の下書きです。公開する記事は内容を確認のうえ `draft: false` に変更してください。

## GitHub連携手順

1. GitHubで空のリポジトリを作成します（公開操作はサイト運営者本人が行ってください）。
2. このフォルダで以下を実行します。

```bash
git remote add origin https://github.com/<ユーザー名>/<リポジトリ名>.git
git branch -M main
git push -u origin main
```

## Cloudflare Pagesへのデプロイ

1. Cloudflareダッシュボード → Workers & Pages → Create → Pages → Connect to Git で上記リポジトリを選択。
2. ビルド設定：
   - Framework preset：**Astro**
   - Build command：`npm run build`
   - Build output directory：`dist`
3. 環境変数（Settings → Environment variables）：
   - `NODE_VERSION` = `20`
   - `PUBLIC_SITE_URL` = `https://あなたのドメイン`（canonical・OGP・サイトマップのURLに使用）
   - `PUBLIC_GA_ID` = `G-XXXXXXXXXX`（任意。Google Analytics 4を使う場合のみ。未設定なら解析コードは一切出力されません）
4. Save and Deploy。以後は GitHub へ push するたびに自動デプロイされます。

### カスタムドメイン

Pagesプロジェクト → Custom domains → Set up a custom domain からドメインを追加し、案内に従ってDNSを設定します。設定後、`PUBLIC_SITE_URL` をそのドメインに合わせて再デプロイしてください。`public/robots.txt` 内の Sitemap URL も実ドメインに書き換えてください。

## 収益化設定の差し替え場所

すべてのID・リンクは **`src/config/affiliate.ts`** で一元管理しています。

| サービス | 設定項目 |
|---|---|
| Amazonアソシエイト | `AFFILIATE.amazon.associateId` |
| 楽天アフィリエイト | `AFFILIATE.rakuten.affiliateId` |
| A8.net | `AFFILIATE.a8.mediaId` |
| もしもアフィリエイト | `AFFILIATE.moshi.publisherId` |
| Google AdSense | `AFFILIATE.adsense.clientId` / スロットID |

- 記事内で使う商品リンク部品：`src/components/AffiliateLink.astro`
- PR表記：記事 frontmatter の `affiliate: true` で自動表示（`src/components/PRNotice.astro`）
- 方針ページ：`/affiliate-disclosure/`（広告・アフィリエイトについて）

※各プログラムへの参加登録・審査は運営者本人が行ってください。本プロジェクトにはIDの初期値として空文字（無効）が入っています。

## お問い合わせフォームについて

静的サイトのため、フォーム送信機能は同梱していません。`/contact/` は雛形です。GoogleフォームやFormspree等の無料サービスを作成し、リンクまたは form の action に設定してください。

## ディレクトリ構成

```
src/config/     サイト設定(site.ts)・収益化設定(affiliate.ts)
src/content/    記事Markdown(blog/)とスキーマ定義(config.ts)
src/layouts/    BaseLayout.astro（SEO/OGP/JSON-LD/GA）
src/components/ Header / Footer / PostCard / PRNotice / AffiliateLink
src/pages/      各ページ（記事詳細・カテゴリ・タグ・検索・RSS等）
public/         robots.txt / favicon.svg
```
