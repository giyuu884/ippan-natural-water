# イッパンの天然水 — ECサイト（人間工学Ⅳ 発表用デモ）

持ち運びペットボトル飲料水の購買意欲分析にもとづいて作った、架空の直販ECサイト（シングルページ・UIデモ）です。

🔗 **公開サイト**: https://ecsite-xi.vercel.app

## コンセプト
分析から導いた方針を体現しています。
- 高級感を出さず、**親しみ・安心・自然・清潔感**を最優先
- **国産・ナチュラルミネラルウォーター・軟水・1本100円**
- 認知拡大の施策「**友達に共有すると1本無料**」

## 技術スタック
- Vite + React + TypeScript
- Tailwind CSS / Framer Motion / lucide-react

## ローカルで動かす
```bash
npm install
npm run dev      # 開発サーバー（http://localhost:5173）
```
本番ビルド / プレビュー:
```bash
npm run build
npm run preview
```

## 構成
- `src/App.tsx` … 1ページ全体（ヘッダー／ヒーロー／選ばれる理由／商品／キャンペーン／FAQ／フッター／カート）
- `src/data.ts` … 商品・FAQデータ（**商品の差し替えはここ1か所**）
- `src/components/Bits.tsx` … 演出（スクロール表示・波・気泡）
- `public/products/` … 商品画像（WebP）

> ※ 授業発表用のデモです。決済は行われません。
