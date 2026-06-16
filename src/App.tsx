import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Droplets,
  Leaf,
  ShieldCheck,
  Wallet,
  Gift,
  Share2,
  Plus,
  Minus,
  ShoppingCart,
  X,
  ChevronDown,
  Copy,
  Check,
  MapPin,
  Sparkles,
  ArrowUp,
} from "lucide-react";
import { PRODUCTS, FAQ, type Product } from "./data";
import { Reveal, WaveDivider, BubbleField } from "./components/Bits";

type Cart = Record<string, number>;

export default function App() {
  const [cart, setCart] = useState<Cart>({});
  const [drawer, setDrawer] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      setShowTop(window.scrollY > 700);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const count = useMemo(
    () => Object.values(cart).reduce((a, b) => a + b, 0),
    [cart]
  );
  const total = useMemo(
    () =>
      Object.entries(cart).reduce((sum, [id, q]) => {
        const p = PRODUCTS.find((x) => x.id === id);
        return sum + (p ? p.price * q : 0);
      }, 0),
    [cart]
  );

  const pushToast = (m: string) => {
    setToast(m);
    window.clearTimeout((pushToast as any)._t);
    (pushToast as any)._t = window.setTimeout(() => setToast(null), 2200);
  };

  const add = (p: Product, qty = 1) => {
    setCart((c) => ({ ...c, [p.id]: (c[p.id] ?? 0) + qty }));
    pushToast(`「${p.name}」をカートに入れました`);
  };
  const setQty = (id: string, qty: number) => {
    setCart((c) => {
      const next = { ...c };
      if (qty <= 0) delete next[id];
      else next[id] = qty;
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-white">
      <Header
        scrolled={scrolled}
        count={count}
        onOpenCart={() => setDrawer(true)}
      />
      <main>
        <Hero onAdd={add} />
        <Reasons />
        <Products cart={cart} onAdd={add} onSetQty={setQty} />
        <Campaign onShareToast={pushToast} />
        <FaqSection />
      </main>
      <Footer />

      <CartDrawer
        open={drawer}
        onClose={() => setDrawer(false)}
        cart={cart}
        total={total}
        onSetQty={setQty}
        onCheckout={() => {
          pushToast("ご購入手続きへ（デモ）。ご利用ありがとうございます！");
        }}
      />

      {/* トースト */}
      <div className="pointer-events-none fixed inset-x-0 bottom-6 z-[60] flex justify-center px-4">
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              className="pointer-events-auto flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-bold text-white shadow-float"
            >
              <Check className="h-4 w-4 text-aqua" />
              {toast}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* トップへ */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="トップへ戻る"
            className="fixed bottom-6 right-6 z-50 grid h-12 w-12 place-items-center rounded-full bg-blue text-white shadow-float transition hover:bg-blue-deep"
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ============================= Header ============================= */
function Header({
  scrolled,
  count,
  onOpenCart,
}: {
  scrolled: boolean;
  count: number;
  onOpenCart: () => void;
}) {
  const nav = [
    { href: "#reasons", label: "選ばれる理由" },
    { href: "#products", label: "商品" },
    { href: "#campaign", label: "1本無料" },
    { href: "#faq", label: "よくある質問" },
  ];
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/80 shadow-soft backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:h-[72px] md:px-6">
        <a href="#top" className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-b from-aqua to-blue text-white shadow-soft">
            <Droplets className="h-5 w-5" />
          </span>
          <span className="font-round text-lg font-black text-blue-deep">
            イッパンの天然水
          </span>
        </a>
        <nav className="hidden items-center gap-7 md:flex">
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="text-sm font-bold text-ink/80 transition hover:text-blue"
            >
              {n.label}
            </a>
          ))}
        </nav>
        <button
          onClick={onOpenCart}
          className="relative flex items-center gap-2 rounded-full bg-blue px-4 py-2.5 text-sm font-bold text-white shadow-soft transition hover:bg-blue-deep"
        >
          <ShoppingCart className="h-4 w-4" />
          <span className="hidden sm:inline">カート</span>
          <AnimatePresence>
            {count > 0 && (
              <motion.span
                key={count}
                initial={{ scale: 0.4, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="absolute -right-1.5 -top-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-brandgreen px-1 font-num text-xs font-bold text-white ring-2 ring-white"
              >
                {count}
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>
    </header>
  );
}

/* ============================= Hero ============================= */
function Hero({ onAdd }: { onAdd: (p: Product) => void }) {
  const badges = ["国産", "ナチュラルミネラルウォーター", "軟水", "1本100円"];
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-blue-bg via-aqua/40 to-white" />
      {/* 装飾の円 */}
      <div className="absolute -left-24 top-24 -z-10 h-72 w-72 rounded-full bg-aqua/50 blur-3xl" />
      <div className="absolute -right-20 top-10 -z-10 h-64 w-64 rounded-full bg-blue/10 blur-3xl" />

      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-8 pt-28 md:grid-cols-2 md:px-6 md:pb-16 md:pt-36">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="eyebrow"
          >
            <Sparkles className="h-4 w-4" /> 知って、安心。
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.06 }}
            className="mt-4 font-round text-4xl font-black leading-[1.18] text-ink md:text-6xl"
          >
            毎日の一本を、
            <br />
            <span className="text-grad">自然から。</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.14 }}
            className="mt-5 max-w-md text-base leading-relaxed text-ink-sub md:text-lg"
          >
            国産・軟水・1本100円。気どらない、おいしい天然水。
            やわらかな飲み心地を、毎日の暮らしにそっと。
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22 }}
            className="mt-7 flex flex-wrap gap-3"
          >
            <a
              href="#products"
              className="rounded-full bg-blue px-7 py-3.5 font-bold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-blue-deep hover:shadow-card"
            >
              購入はこちら
            </a>
            <a
              href="#campaign"
              className="flex items-center gap-2 rounded-full bg-brandgreen px-7 py-3.5 font-bold text-white shadow-soft transition hover:-translate-y-0.5 hover:brightness-105 hover:shadow-card"
            >
              <Gift className="h-5 w-5" /> 友達に教えて1本無料
            </a>
          </motion.div>
          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.34 }}
            className="mt-8 flex flex-wrap gap-2"
          >
            {badges.map((b) => (
              <li
                key={b}
                className="rounded-full border border-blue/20 bg-white/70 px-3.5 py-1.5 text-xs font-bold text-blue-deep backdrop-blur"
              >
                {b}
              </li>
            ))}
          </motion.ul>
        </div>

        {/* ビジュアル：ボトル＋気泡 */}
        <div className="relative">
          <div className="relative mx-auto aspect-square w-full max-w-md overflow-hidden rounded-xl3 bg-gradient-to-b from-white/60 to-aqua/40 shadow-card ring-1 ring-white/60">
            <BubbleField />
            <motion.img
              src="/products/yagami.webp"
              alt="イッパンの天然水 代表商品"
              className="relative z-10 h-full w-full object-cover animate-floaty"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            />
          </div>
          <button
            onClick={() => onAdd(PRODUCTS[0])}
            className="absolute -bottom-3 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-5 py-3 text-sm font-bold text-blue-deep shadow-float ring-1 ring-blue/10 transition hover:-translate-x-1/2 hover:-translate-y-0.5"
          >
            ＋ まずは1本 ¥100
          </button>
        </div>
      </div>
      <WaveDivider color="#ffffff" />
    </section>
  );
}

/* ============================= Reasons ============================= */
function Reasons() {
  const items = [
    {
      icon: ShieldCheck,
      title: "厳選した採水地の、安心な天然水",
      body: "国内の水源から採水し、毎日きちんと品質を確認。安全・清潔は、いちばん大切にしていることです。",
      tint: "from-blue to-blue-deep",
    },
    {
      icon: Leaf,
      title: "やわらかくて飲みやすい軟水",
      body: "日本人に馴染み深い軟水。クセがなく、ごくごく飲める爽やかな喉ごし。自然な味わいをそのまま。",
      tint: "from-brandgreen to-[#2b8f47]",
    },
    {
      icon: Wallet,
      title: "気どらない、1本100円",
      body: "高級じゃなくていい。毎日続けられる安心価格で、あなたの毎日を潤します。",
      tint: "from-[#41a3d6] to-blue",
    },
  ];
  return (
    <section id="reasons" className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">
            <Droplets className="h-4 w-4" /> 選ばれる理由
          </span>
          <h2 className="mt-4 font-round text-3xl font-black text-ink md:text-4xl">
            「安心」だから、選ばれる。
          </h2>
          <p className="mt-4 text-ink-sub">
            背伸びしない。けれど、毎日の一本に大切なことは、ちゃんと。
          </p>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {items.map((it, i) => (
            <Reveal key={it.title} delay={i * 0.1}>
              <div className="group h-full rounded-xl3 border border-blue-bg bg-white p-7 shadow-soft transition hover:-translate-y-1.5 hover:shadow-card">
                <div
                  className={`grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br ${it.tint} text-white shadow-soft transition group-hover:scale-105`}
                >
                  <it.icon className="h-7 w-7" />
                </div>
                <h3 className="mt-5 font-round text-xl font-black text-ink">
                  {it.title}
                </h3>
                <p className="mt-3 leading-relaxed text-ink-sub">{it.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================= Products ============================= */
function Products({
  cart,
  onAdd,
  onSetQty,
}: {
  cart: Cart;
  onAdd: (p: Product) => void;
  onSetQty: (id: string, q: number) => void;
}) {
  return (
    <section id="products" className="relative bg-blue-bg py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">
            <ShoppingCart className="h-4 w-4" /> 商品ラインナップ
          </span>
          <h2 className="mt-4 font-round text-3xl font-black text-ink md:text-4xl">
            ぜんぶ、国産・軟水・100円。
          </h2>
          <p className="mt-4 text-ink-sub">
            馴染みのある名前の、やさしい天然水たち。お好きな一本をどうぞ。
          </p>
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCTS.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.08}>
              <ProductCard
                p={p}
                qty={cart[p.id] ?? 0}
                onAdd={() => onAdd(p)}
                onSetQty={(q) => onSetQty(p.id, q)}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductCard({
  p,
  qty,
  onAdd,
  onSetQty,
}: {
  p: Product;
  qty: number;
  onAdd: () => void;
  onSetQty: (q: number) => void;
}) {
  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-xl3 bg-white shadow-soft transition hover:-translate-y-1.5 hover:shadow-card">
      <div className="relative overflow-hidden bg-gradient-to-b from-blue-bg to-white">
        <img
          src={p.image}
          alt={p.name}
          loading="lazy"
          className="aspect-square w-full object-cover transition duration-500 group-hover:scale-[1.05]"
        />
        <span className="absolute left-3 top-3 rounded-full bg-brandgreen px-2.5 py-1 font-num text-xs font-bold text-white shadow-soft">
          ¥{p.price}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-round text-lg font-black leading-snug text-ink">
          {p.name}
        </h3>
        <p className="mt-1 text-sm font-bold text-blue">{p.catch}</p>
        <p className="mt-2 text-sm leading-relaxed text-ink-sub">{p.desc}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {p.tags.map((t) => (
            <span
              key={t}
              className="rounded-full bg-blue-bg px-2 py-0.5 text-[11px] font-bold text-blue-deep"
            >
              {t}
            </span>
          ))}
          <span className="rounded-full bg-blue-bg px-2 py-0.5 font-num text-[11px] font-bold text-blue-deep">
            {p.volume}
          </span>
        </div>

        <div className="mt-5 flex items-center gap-2">
          {qty > 0 ? (
            <div className="flex flex-1 items-center justify-between rounded-full bg-blue-bg p-1">
              <button
                onClick={() => onSetQty(qty - 1)}
                aria-label="数量を減らす"
                className="grid h-9 w-9 place-items-center rounded-full bg-white text-blue-deep shadow-soft transition hover:bg-blue hover:text-white"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="font-num text-lg font-bold text-ink">{qty}</span>
              <button
                onClick={() => onSetQty(qty + 1)}
                aria-label="数量を増やす"
                className="grid h-9 w-9 place-items-center rounded-full bg-white text-blue-deep shadow-soft transition hover:bg-blue hover:text-white"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={onAdd}
              className="flex flex-1 items-center justify-center gap-2 rounded-full bg-blue py-3 font-bold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-blue-deep"
            >
              <Plus className="h-4 w-4" /> カートに入れる
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/* ============================= Campaign ============================= */
function Campaign({ onShareToast }: { onShareToast: (m: string) => void }) {
  const link = "https://ippan-water.example/r/your-code";
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link);
    } catch {
      /* noop */
    }
    setCopied(true);
    onShareToast("紹介リンクをコピーしました");
    window.setTimeout(() => setCopied(false), 1800);
  };
  const steps = [
    { icon: Share2, t: "リンクを共有", d: "あなた専用の紹介リンクを友達へ。" },
    { icon: Droplets, t: "友達が初めて購入", d: "リンクから1本でもOK。" },
    { icon: Gift, t: "ふたりに1本無料", d: "あなたにも友達にも無料クーポン。" },
  ];
  return (
    <section id="campaign" className="relative overflow-hidden bg-white py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="relative overflow-hidden rounded-xl3 bg-gradient-to-br from-brandgreen to-[#2b8f47] px-6 py-12 text-white shadow-card md:px-14 md:py-16">
          <div className="absolute -right-16 -top-16 h-60 w-60 rounded-full bg-white/10 blur-2xl" />
          <div className="relative grid items-center gap-10 md:grid-cols-2">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-1.5 text-sm font-bold backdrop-blur">
                <Gift className="h-4 w-4" /> 紹介キャンペーン
              </span>
              <h2 className="mt-4 font-round text-3xl font-black leading-tight md:text-5xl">
                友達に共有すると、
                <br />
                1本無料。
              </h2>
              <p className="mt-4 max-w-md leading-relaxed text-white/90">
                知ってる人が増えるほど、安心が広がる。
                あなたのおすすめが、誰かの「はじめての一本」になります。
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <div className="flex flex-1 items-center justify-between rounded-full bg-white/15 px-4 py-2.5 backdrop-blur">
                  <span className="truncate font-num text-sm text-white/90">
                    {link}
                  </span>
                  <button
                    onClick={copy}
                    className="ml-3 flex shrink-0 items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-bold text-brandgreen transition hover:brightness-95"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4" /> コピー済み
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" /> コピー
                      </>
                    )}
                  </button>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {["LINEで送る", "Xでポスト"].map((s) => (
                  <button
                    key={s}
                    onClick={() => onShareToast(`${s}（デモ）`)}
                    className="rounded-full border border-white/40 px-4 py-2 text-sm font-bold text-white transition hover:bg-white/15"
                  >
                    {s}
                  </button>
                ))}
              </div>

              <p className="mt-6 flex items-center gap-2 text-sm text-white/80">
                <MapPin className="h-4 w-4" />
                駅やフェスなど、“水が欲しい場所”でも展開中。
              </p>
            </div>

            <div className="grid gap-4">
              {steps.map((s, i) => (
                <div
                  key={s.t}
                  className="flex items-center gap-4 rounded-2xl bg-white/12 p-4 backdrop-blur"
                >
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white text-brandgreen">
                    <s.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-num text-xs font-bold text-white/70">
                      STEP {i + 1}
                    </p>
                    <p className="font-round text-lg font-black">{s.t}</p>
                    <p className="text-sm text-white/85">{s.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================= FAQ ============================= */
function FaqSection() {
  return (
    <section id="faq" className="relative bg-blue-bg py-16 md:py-24">
      <WaveDivider color="#EBF8FF" className="absolute -top-[1px] left-0" />
      <div className="mx-auto max-w-3xl px-4 md:px-6">
        <Reveal className="text-center">
          <span className="eyebrow">
            <ShieldCheck className="h-4 w-4" /> よくある質問
          </span>
          <h2 className="mt-4 font-round text-3xl font-black text-ink md:text-4xl">
            安心して、選んでください。
          </h2>
        </Reveal>
        <div className="mt-10 space-y-3">
          {FAQ.map((f, i) => (
            <Reveal key={f.q} delay={i * 0.06}>
              <FaqItem q={f.q} a={f.a} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-soft">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
        aria-expanded={open}
      >
        <span className="font-round font-bold text-ink">{q}</span>
        <ChevronDown
          className={`h-5 w-5 shrink-0 text-blue transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <p className="px-6 pb-5 leading-relaxed text-ink-sub">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ============================= Footer ============================= */
function Footer() {
  return (
    <footer className="relative bg-blue-deep text-white">
      <WaveDivider color="#0F5E9C" className="absolute -top-[1px] left-0" />
      <div className="mx-auto max-w-6xl px-4 pb-10 pt-16 md:px-6">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/15">
                <Droplets className="h-5 w-5" />
              </span>
              <span className="font-round text-lg font-black">
                イッパンの天然水
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/70">
              毎日に、潤いを。国産・軟水・1本100円のナチュラルミネラルウォーター直販ストア。
            </p>
          </div>
          {[
            { h: "商品", items: ["商品一覧", "定期便", "まとめ買い"] },
            { h: "サポート", items: ["よくある質問", "お問い合わせ", "配送について"] },
          ].map((col) => (
            <div key={col.h}>
              <p className="font-round font-bold">{col.h}</p>
              <ul className="mt-3 space-y-2 text-sm text-white/70">
                {col.items.map((it) => (
                  <li key={it}>
                    <a href="#top" className="transition hover:text-white">
                      {it}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10 border-t border-white/15 pt-6 text-center text-xs text-white/60">
          © 2026 株式会社イッパン ｜ Ippan Natural Water（人間工学Ⅳ 発表用デモ）
        </div>
      </div>
    </footer>
  );
}

/* ============================= Cart Drawer ============================= */
function CartDrawer({
  open,
  onClose,
  cart,
  total,
  onSetQty,
  onCheckout,
}: {
  open: boolean;
  onClose: () => void;
  cart: Cart;
  total: number;
  onSetQty: (id: string, q: number) => void;
  onCheckout: () => void;
}) {
  const lines = Object.entries(cart)
    .map(([id, q]) => ({ p: PRODUCTS.find((x) => x.id === id)!, q }))
    .filter((l) => l.p);
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-[70] bg-ink/40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            className="fixed right-0 top-0 z-[80] flex h-full w-full max-w-md flex-col bg-white shadow-float"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-label="カート"
          >
            <div className="flex items-center justify-between border-b border-blue-bg px-5 py-4">
              <h3 className="flex items-center gap-2 font-round text-lg font-black text-ink">
                <ShoppingCart className="h-5 w-5 text-blue" /> カート
              </h3>
              <button
                onClick={onClose}
                aria-label="閉じる"
                className="grid h-9 w-9 place-items-center rounded-full text-ink-sub transition hover:bg-blue-bg"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4">
              {lines.length === 0 ? (
                <div className="grid h-full place-items-center text-center text-ink-sub">
                  <div>
                    <Droplets className="mx-auto h-10 w-10 text-blue/40" />
                    <p className="mt-3 font-bold">カートは空です</p>
                    <p className="mt-1 text-sm">気になる一本を入れてみてください。</p>
                  </div>
                </div>
              ) : (
                <ul className="space-y-4">
                  {lines.map(({ p, q }) => (
                    <li key={p.id} className="flex gap-3">
                      <img
                        src={p.image}
                        alt={p.name}
                        className="h-20 w-20 shrink-0 rounded-2xl object-cover"
                      />
                      <div className="flex flex-1 flex-col">
                        <p className="font-round text-sm font-black leading-snug text-ink">
                          {p.name}
                        </p>
                        <p className="font-num text-sm font-bold text-blue">
                          ¥{p.price} × {q}
                        </p>
                        <div className="mt-auto flex items-center gap-2">
                          <button
                            onClick={() => onSetQty(p.id, q - 1)}
                            aria-label="減らす"
                            className="grid h-7 w-7 place-items-center rounded-full bg-blue-bg text-blue-deep transition hover:bg-blue hover:text-white"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="font-num text-sm font-bold">{q}</span>
                          <button
                            onClick={() => onSetQty(p.id, q + 1)}
                            aria-label="増やす"
                            className="grid h-7 w-7 place-items-center rounded-full bg-blue-bg text-blue-deep transition hover:bg-blue hover:text-white"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="border-t border-blue-bg px-5 py-4">
              <div className="flex items-center justify-between">
                <span className="text-ink-sub">合計</span>
                <span className="font-num text-2xl font-bold text-ink">
                  ¥{total.toLocaleString()}
                </span>
              </div>
              <button
                disabled={lines.length === 0}
                onClick={onCheckout}
                className="mt-4 w-full rounded-full bg-blue py-3.5 font-bold text-white shadow-soft transition hover:bg-blue-deep disabled:cursor-not-allowed disabled:opacity-40"
              >
                購入手続きへ（デモ）
              </button>
              <p className="mt-2 text-center text-xs text-ink-sub">
                ※ これは発表用デモです。実際の決済は行われません。
              </p>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
