# Lights-Wedding

一般向け結婚相談所サイト。画像・会員データの出典・コラムを含む全38ページです。

## Webサイトの公開
GitHubの Settings → Pages で Source を「Deploy from a branch」、Branch を「main」、フォルダーを「/docs」にして Save を押します。
公開先: https://daikun367-sudo.github.io/Lights-Wedding/

## 編集と更新
Node.js 22.12以上を使用します。

```sh
npm ci
npm run dev
npm run build
```

文章・ページ構成は `src/site.tsx`、デザインは `src/globals.css`、コラムは `src/columns.json`、画像は `public/images/` にあります。編集後は `npm run build` を実行し、生成された `docs/` もGitHubへ登録してください。GitHub Pagesは `docs/` を公開します。

指定された医療従事者向けバナーは原画像のまま掲載しています。会員データは各項目に記載の基準日・出典によるもので、自動更新ではありません。
お問い合わせはLINE・電話に接続します。
