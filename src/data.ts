export type Product = {
  id: string;
  name: string;
  catch: string;
  desc: string;
  price: number;
  volume: string;
  image: string;
  tags: string[];
};

// 商品画像は public/products/ に配置（GPT生成版）。差し替えはここ1か所で完結。
export const PRODUCTS: Product[] = [
  {
    id: "yagami",
    name: "ミネラルウォーターやがみ",
    catch: "クセのない定番。",
    desc: "毎日ごくごく飲める、やさしい飲み心地のベーシックな一本。",
    price: 100,
    volume: "550mL",
    image: "/products/yagami.webp",
    tags: ["ナチュラルミネラルウォーター", "軟水", "国産"],
  },
  {
    id: "hiyoshi",
    name: "アルプス日吉天然水",
    catch: "山の恵み、やわらか軟水。",
    desc: "澄んだ水源から生まれた、まろやかでやわらかな軟水。",
    price: 100,
    volume: "550mL",
    image: "/products/hiyoshi.webp",
    tags: ["ナチュラルミネラルウォーター", "軟水", "国産"],
  },
  {
    id: "mita",
    name: "三田のおいしい水",
    catch: "毎日にやさしい一本。",
    desc: "飽きのこないすっきりした口当たり。日常にそっと寄り添う水。",
    price: 100,
    volume: "550mL",
    image: "/products/mita.webp",
    tags: ["ナチュラルミネラルウォーター", "軟水", "国産"],
  },
  {
    id: "rikou",
    name: "りこう天然水",
    catch: "クリアでまろやか。",
    desc: "雑味のないクリアな味わい。ひと口で安心できるおいしさ。",
    price: 100,
    volume: "550mL",
    image: "/products/rikou.webp",
    tags: ["ナチュラルミネラルウォーター", "軟水", "国産"],
  },
];

export const FAQ: { q: string; a: string }[] = [
  {
    q: "軟水ってどんな水ですか？",
    a: "ミネラルの量がひかえめで、口当たりがやわらかい水のことです。日本の水道水もほとんどが軟水なので、日本人にとって馴染み深く、毎日ごくごく飲みやすいのが特長です。",
  },
  {
    q: "本当に全部100円なんですか？",
    a: "はい。気どらず毎日続けてほしいから、すべて1本100円（税込）・550mLです。高級さではなく、安心して続けられる価格をいちばん大切にしています。",
  },
  {
    q: "産地はどこですか？国産ですか？",
    a: "すべて国内の水源から採水したナチュラルミネラルウォーターです。国産であることは、安心して選んでいただくための要素のひとつと考えています。",
  },
  {
    q: "「友達に共有すると1本無料」はどういう仕組みですか？",
    a: "あなた専用の紹介リンクを発行します。お友達がそのリンクから初めて購入すると、お友達とあなたの両方に1本無料クーポンをお届けします。",
  },
];
