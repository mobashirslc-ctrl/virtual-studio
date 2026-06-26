import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Camera, Sparkles, CheckCircle, Shirt, ShoppingBag,
  ArrowRight, TrendingUp, Zap, Shield, Star,
  BarChart3, Play, Check, Menu, X, ArrowUpRight,
} from "lucide-react";

// ─── Images ─────────────────────────────────────────────────────────────────
const PERSON_IMG =
  "https://images.unsplash.com/photo-1592595293637-8557fa6d3c64?w=300&h=520&fit=crop&auto=format";
const OUTFIT_IMG =
  "https://images.unsplash.com/photo-1660506823887-bc881e7153ab?w=300&h=520&fit=crop&auto=format";
const PRODUCT_IMG =
  "https://images.unsplash.com/photo-1523381294911-8d3cead13475?w=300&h=200&fit=crop&auto=format";

// ─── Demo Steps ──────────────────────────────────────────────────────────────
const STEPS = [
  { label: "Upload Photo", sub: "Customer selects their photo", icon: Camera },
  { label: "AI Processing", sub: "Smart body analysis", icon: Sparkles },
  { label: "Real Photo", sub: "Crystal-clear preview", icon: CheckCircle },
  { label: "Try This Product", sub: "Virtual try-on activated", icon: Shirt },
  { label: "Before / After", sub: "Side-by-side comparison", icon: ArrowRight },
  { label: "Buy Now", sub: "One-tap purchase", icon: ShoppingBag },
];

const fade = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
  transition: { duration: 0.32, ease: "easeInOut" },
};

// ─── Demo Screens ─────────────────────────────────────────────────────────────

function UploadScreen() {
  return (
    <motion.div
      {...fade}
      className="w-full h-full flex flex-col items-center justify-center bg-[#0E0D14] px-5 gap-5"
    >
      <div className="w-20 h-20 rounded-full border-2 border-dashed border-[#FF5500]/40 flex items-center justify-center">
        <Camera size={32} className="text-[#FF5500]" />
      </div>
      <div className="text-center">
        <p className="text-white font-semibold text-sm">Select Your Photo</p>
        <p className="text-white/40 text-xs mt-1">Tap or drag to upload</p>
      </div>
      <div className="w-full border border-white/8 rounded-xl p-3 bg-white/4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[#FF5500]/15 flex items-center justify-center flex-shrink-0">
            <Camera size={13} className="text-[#FF5500]" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white/50 text-xs">my_photo.jpg</p>
            <div className="w-full h-1 bg-white/10 rounded-full mt-1 overflow-hidden">
              <motion.div
                className="h-full bg-[#FF5500] rounded-full"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 2.4, ease: "easeOut" }}
              />
            </div>
          </div>
        </div>
      </div>
      <button className="w-full py-2.5 rounded-xl bg-[#FF5500] text-white text-xs font-bold tracking-wide">
        Choose Photo
      </button>
    </motion.div>
  );
}

function ProcessingScreen() {
  const circumference = 2 * Math.PI * 30;
  return (
    <motion.div
      {...fade}
      className="w-full h-full flex flex-col items-center justify-center bg-[#0E0D14] px-5 gap-6"
    >
      <div className="relative w-20 h-20">
        <svg className="w-20 h-20 -rotate-90" viewBox="0 0 68 68">
          <circle cx="34" cy="34" r="30" fill="none" stroke="rgba(255,85,0,0.12)" strokeWidth="3" />
          <motion.circle
            cx="34" cy="34" r="30"
            fill="none"
            stroke="#FF5500"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: 0 }}
            transition={{ duration: 2.4, ease: "easeInOut" }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <Sparkles size={22} className="text-[#FF5500]" />
        </div>
      </div>
      <div className="text-center">
        <p className="text-white font-semibold text-sm">AI Analyzing...</p>
        <p className="text-white/40 text-xs mt-1">Matching your body type</p>
      </div>
      <div className="w-full space-y-2.5">
        {["Body mapping", "Size calibration", "Style matching"].map((item, i) => (
          <motion.div
            key={item}
            className="flex items-center gap-2.5"
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.55, duration: 0.3 }}
          >
            <motion.div
              className="w-4 h-4 rounded-full border border-[#FF5500]/40 flex items-center justify-center flex-shrink-0"
              animate={{ borderColor: ["rgba(255,85,0,0.4)", "rgba(255,85,0,1)"], backgroundColor: ["rgba(255,85,0,0)", "rgba(255,85,0,1)"] }}
              transition={{ delay: i * 0.55 + 0.3, duration: 0.25 }}
            >
              <Check size={8} className="text-white" />
            </motion.div>
            <span className="text-white/50 text-xs">{item}</span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

function PhotoReadyScreen() {
  return (
    <motion.div {...fade} className="w-full h-full relative overflow-hidden bg-[#0E0D14]">
      <img src={PERSON_IMG} alt="Customer photo" className="w-full h-full object-cover" />
      <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/90 to-transparent" />
      <motion.div
        className="absolute top-3 right-3"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.4, type: "spring", stiffness: 260 }}
      >
        <div className="flex items-center gap-1.5 bg-green-500 text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-lg">
          <CheckCircle size={9} />
          Photo Ready
        </div>
      </motion.div>
      <div className="absolute bottom-5 left-4 right-4">
        <p className="text-white font-bold text-sm">Looking great!</p>
        <p className="text-white/50 text-xs mt-0.5">Now try on products →</p>
      </div>
    </motion.div>
  );
}

function TryOnScreen() {
  return (
    <motion.div {...fade} className="w-full h-full relative overflow-hidden bg-[#0E0D14]">
      <img src={OUTFIT_IMG} alt="Try-on preview" className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/70" />
      <div className="absolute top-3 inset-x-3">
        <div className="flex items-center gap-2 bg-black/60 backdrop-blur-md rounded-2xl px-3 py-2 border border-white/10">
          <div className="w-7 h-7 rounded-lg overflow-hidden flex-shrink-0">
            <img src={PRODUCT_IMG} alt="product" className="w-full h-full object-cover" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white text-[10px] font-bold leading-tight">Summer Dress</p>
            <p className="text-[#FF5500] text-[10px] font-semibold">$89.00</p>
          </div>
          <div className="flex gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={7} className="text-[#FF5500] fill-[#FF5500]" />
            ))}
          </div>
        </div>
      </div>
      <div className="absolute bottom-4 inset-x-3">
        <motion.button
          className="w-full py-2.5 rounded-xl bg-[#FF5500] text-white text-xs font-bold flex items-center justify-center gap-2 shadow-lg shadow-[#FF5500]/30"
          animate={{ scale: [1, 1.025, 1] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        >
          <Shirt size={12} />
          Try It On — Free
        </motion.button>
      </div>
    </motion.div>
  );
}

function BeforeAfterScreen() {
  const [pos, setPos] = useState(50);

  useEffect(() => {
    let dir = -1;
    let p = 50;
    const id = setInterval(() => {
      p += dir * 1.2;
      if (p <= 22) dir = 1;
      if (p >= 78) dir = -1;
      setPos(p);
    }, 28);
    return () => clearInterval(id);
  }, []);

  return (
    <motion.div {...fade} className="w-full h-full relative overflow-hidden bg-[#0E0D14] select-none">
      {/* "After" base */}
      <img src={OUTFIT_IMG} alt="After" className="absolute inset-0 w-full h-full object-cover" />
      {/* "Before" clipped */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      >
        <img src={PERSON_IMG} alt="Before" className="w-full h-full object-cover" />
      </div>
      {/* Labels */}
      <div className="absolute top-3 left-3">
        <span className="bg-black/70 backdrop-blur-sm text-white text-[10px] font-semibold px-2 py-0.5 rounded-full">Before</span>
      </div>
      <div className="absolute top-3 right-3">
        <span className="bg-[#FF5500] text-white text-[10px] font-semibold px-2 py-0.5 rounded-full">After</span>
      </div>
      {/* Handle */}
      <div
        className="absolute inset-y-0 flex flex-col items-center justify-center pointer-events-none"
        style={{ left: `${pos}%`, transform: "translateX(-50%)" }}
      >
        <div className="w-px h-full bg-white/70" />
        <div className="absolute w-6 h-6 bg-white rounded-full shadow-xl flex items-center justify-center gap-0.5">
          <div className="w-0 h-0 border-t-[4px] border-b-[4px] border-r-[5px] border-t-transparent border-b-transparent border-r-[#FF5500]" />
          <div className="w-0 h-0 border-t-[4px] border-b-[4px] border-l-[5px] border-t-transparent border-b-transparent border-l-[#FF5500]" />
        </div>
      </div>
    </motion.div>
  );
}

function BuyNowScreen() {
  return (
    <motion.div {...fade} className="w-full h-full flex flex-col bg-[#0E0D14]">
      <div className="h-[46%] relative overflow-hidden flex-shrink-0">
        <img src={OUTFIT_IMG} alt="Product" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0E0D14]" />
      </div>
      <div className="flex-1 px-4 pt-2 pb-4 flex flex-col justify-between">
        <div className="space-y-1.5">
          <p className="text-white font-bold text-sm leading-snug">Floral Summer Dress</p>
          <div className="flex items-center gap-1.5">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={9} className="text-[#FF5500] fill-[#FF5500]" />
              ))}
            </div>
            <span className="text-white/35 text-[10px]">4.9 · 2,847 tried</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[#FF5500] font-extrabold text-xl">$89</span>
            <span className="text-white/25 line-through text-sm">$130</span>
            <span className="bg-[#FF5500]/15 text-[#FF5500] text-[9px] font-bold px-1.5 py-0.5 rounded">−31%</span>
          </div>
        </div>
        <div className="space-y-2">
          <motion.button
            className="w-full py-2.5 rounded-xl bg-[#FF5500] text-white text-xs font-bold flex items-center justify-center gap-2 shadow-lg shadow-[#FF5500]/25"
            initial={{ y: 8, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <ShoppingBag size={12} />
            Buy Now
          </motion.button>
          <button className="w-full py-2 rounded-xl border border-white/8 text-white/40 text-[10px] font-medium">
            Save for Later
          </button>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Phone Mockup ─────────────────────────────────────────────────────────────

function PhoneDemo({ step }: { step: number }) {
  return (
    <div
      className="relative flex-shrink-0 rounded-[2.4rem] overflow-hidden shadow-2xl shadow-black/60"
      style={{
        width: 200,
        height: 420,
        background: "#0E0D14",
        border: "1.5px solid rgba(255,255,255,0.1)",
      }}
    >
      {/* Notch */}
      <div className="absolute top-0 inset-x-0 flex justify-center z-20 pt-2">
        <div className="w-16 h-4 bg-[#0C0B10] rounded-b-xl" />
      </div>
      {/* Screen content */}
      <div className="absolute inset-0 pt-6 overflow-hidden">
        <AnimatePresence mode="wait">
          {step === 0 && <UploadScreen key="upload" />}
          {step === 1 && <ProcessingScreen key="processing" />}
          {step === 2 && <PhotoReadyScreen key="photo" />}
          {step === 3 && <TryOnScreen key="tryon" />}
          {step === 4 && <BeforeAfterScreen key="beforeafter" />}
          {step === 5 && <BuyNowScreen key="buynow" />}
        </AnimatePresence>
      </div>
      {/* Home indicator */}
      <div className="absolute bottom-2 inset-x-0 flex justify-center z-20">
        <div className="w-10 h-1 bg-white/20 rounded-full" />
      </div>
    </div>
  );
}

// ─── Step Flow Sidebar ────────────────────────────────────────────────────────

function StepFlow({ current, onSelect }: { current: number; onSelect: (i: number) => void }) {
  return (
    <div className="flex flex-col gap-0 flex-shrink-0">
      {STEPS.map((step, i) => {
        const Icon = step.icon;
        const active = i === current;
        const done = i < current;
        return (
          <button
            key={i}
            onClick={() => onSelect(i)}
            className="flex items-start gap-2.5 text-left group relative"
          >
            {/* Connector line */}
            {i < STEPS.length - 1 && (
              <div className="absolute left-[11px] top-6 w-px h-8 bg-white/8" />
            )}
            {/* Dot */}
            <div
              className="flex-shrink-0 mt-0.5 w-5 h-5 rounded-full flex items-center justify-center transition-all duration-300"
              style={{
                background: active ? "#FF5500" : done ? "rgba(255,85,0,0.2)" : "rgba(255,255,255,0.05)",
                border: active ? "none" : done ? "1px solid rgba(255,85,0,0.4)" : "1px solid rgba(255,255,255,0.1)",
              }}
            >
              {done ? (
                <Check size={9} className="text-[#FF5500]" />
              ) : (
                <Icon size={8} className={active ? "text-white" : "text-white/20"} />
              )}
            </div>
            {/* Label */}
            <div className="pb-6">
              <p
                className="text-xs font-semibold transition-all duration-300 leading-snug"
                style={{ color: active ? "#F0EDE8" : "rgba(240,237,232,0.28)" }}
              >
                {step.label}
              </p>
              <p
                className="text-[10px] transition-all duration-300 leading-snug mt-0.5"
                style={{ color: active ? "rgba(240,237,232,0.5)" : "rgba(240,237,232,0.15)" }}
              >
                {step.sub}
              </p>
            </div>
          </button>
        );
      })}
    </div>
  );
}

// ─── Nav ──────────────────────────────────────────────────────────────────────

function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="sticky top-0 z-50 border-b border-white/5 bg-[#0C0B10]/80 backdrop-blur-xl">
      <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-[#FF5500] flex items-center justify-center">
            <Shirt size={14} className="text-white" />
          </div>
          <span className="font-extrabold text-white text-base tracking-tight" style={{ fontFamily: "Outfit, sans-serif" }}>
            TryOn<span className="text-[#FF5500]">AI</span>
          </span>
        </div>
        <div className="hidden md:flex items-center gap-7 text-sm text-white/50 font-medium">
          {["Features", "Pricing", "Docs", "Blog"].map((l) => (
            <a key={l} href="#" className="hover:text-white transition-colors duration-200">{l}</a>
          ))}
        </div>
        <div className="hidden md:flex items-center gap-3">
          <a href="#" className="text-sm text-white/50 hover:text-white transition-colors font-medium">Sign in</a>
          <a
            href="#"
            className="flex items-center gap-1.5 bg-[#FF5500] hover:bg-[#e84d00] transition-colors text-white text-sm font-bold px-4 py-2 rounded-xl"
          >
            Start Free <ArrowRight size={13} />
          </a>
        </div>
        <button className="md:hidden text-white/60" onClick={() => setOpen(!open)}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-white/5 px-6 py-4 space-y-3 bg-[#0C0B10]">
          {["Features", "Pricing", "Docs", "Blog"].map((l) => (
            <a key={l} href="#" className="block text-sm text-white/60 hover:text-white">{l}</a>
          ))}
          <a href="#" className="block w-full text-center bg-[#FF5500] text-white text-sm font-bold px-4 py-2.5 rounded-xl mt-2">
            Start Free Trial
          </a>
        </div>
      )}
    </nav>
  );
}

// ─── Stats Strip ─────────────────────────────────────────────────────────────

const STATS = [
  { value: "2,400+", label: "Merchants" },
  { value: "38%", label: "Avg. conversion lift" },
  { value: "62%", label: "Return rate drop" },
  { value: "4.9★", label: "Merchant rating" },
];

// ─── Features ────────────────────────────────────────────────────────────────

const FEATURES = [
  {
    icon: Zap,
    title: "One-Line Integration",
    desc: "Add a single script tag to your store. Works with Shopify, WooCommerce, and custom platforms.",
  },
  {
    icon: BarChart3,
    title: "Conversion Analytics",
    desc: "See exactly which products get tried on, how often, and what converts — in real time.",
  },
  {
    icon: Shield,
    title: "Privacy First",
    desc: "Customer photos are processed on-device and never stored. Full GDPR compliance out of the box.",
  },
  {
    icon: TrendingUp,
    title: "Smart Recommendations",
    desc: "AI suggests complementary products based on the customer's style and try-on behavior.",
  },
];

// ─── How It Works ─────────────────────────────────────────────────────────────

const HOW = [
  {
    step: "01",
    title: "Embed the Widget",
    desc: "Copy one script tag into your product pages. Done in under 5 minutes.",
  },
  {
    step: "02",
    title: "Upload Your Catalog",
    desc: "Connect your product images. Our AI segments and maps every item automatically.",
  },
  {
    step: "03",
    title: "Watch Sales Grow",
    desc: "Customers try before they buy. You see higher conversion and fewer returns.",
  },
];

// ─── Root Component ───────────────────────────────────────────────────────────

export default function App() {
  const [demoStep, setDemoStep] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setDemoStep((p) => (p + 1) % STEPS.length), 2700);
    return () => clearInterval(t);
  }, [paused]);

  return (
    <div
      className="min-h-screen bg-background text-foreground antialiased"
      style={{ fontFamily: "DM Sans, sans-serif" }}
    >
      <Nav />

      {/* ── Hero ── */}
      <section className="max-w-6xl mx-auto px-6 pt-20 pb-24 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left */}
        <div className="space-y-7">
          <div className="inline-flex items-center gap-2 bg-[#FF5500]/10 border border-[#FF5500]/20 rounded-full px-4 py-1.5 text-[#FF5500] text-xs font-semibold tracking-wide">
            <Sparkles size={12} />
            AI Virtual Try-On · For Merchants
          </div>

          <h1
            className="text-4xl md:text-5xl lg:text-[3.25rem] font-black leading-[1.08] tracking-tight text-white"
            style={{ fontFamily: "Outfit, sans-serif" }}
          >
            Your Customers Try.
            <br />
            <span
              style={{
                background: "linear-gradient(90deg, #FF5500 0%, #FF8533 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Your Sales Grow.
            </span>
          </h1>

          <p className="text-[#7A7589] text-base leading-relaxed max-w-md">
            Give every shopper a fitting room — right inside your store. Virtual try-on powered by AI. No app download. No friction. Just confidence and conversion.
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href="#"
              className="flex items-center gap-2 bg-[#FF5500] hover:bg-[#e84d00] transition-colors text-white font-bold px-6 py-3 rounded-xl text-sm shadow-xl shadow-[#FF5500]/20"
            >
              Start Free Trial
              <ArrowRight size={15} />
            </a>
            <a
              href="#"
              className="flex items-center gap-2 border border-white/10 hover:border-white/20 transition-colors text-white/60 hover:text-white font-semibold px-5 py-3 rounded-xl text-sm"
            >
              <Play size={13} />
              Watch 2-min Demo
            </a>
          </div>

          {/* Trust */}
          <div className="flex items-center gap-4 pt-1">
            <div className="flex -space-x-2">
              {["#FF8533", "#FF5500", "#CC4400", "#FF9966", "#E84D00"].map((c, i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full border-2 border-[#0C0B10] flex items-center justify-center text-[10px] font-bold text-white"
                  style={{ background: c }}
                >
                  {["R", "M", "S", "A", "K"][i]}
                </div>
              ))}
            </div>
            <div>
              <div className="flex gap-0.5 mb-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={11} className="text-[#FF5500] fill-[#FF5500]" />
                ))}
              </div>
              <p className="text-xs text-white/35 font-medium">2,400+ merchants trust TryOnAI</p>
            </div>
          </div>
        </div>

        {/* Right: Demo */}
        <div
          className="flex justify-center lg:justify-end items-center gap-6"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Step flow */}
          <div className="hidden sm:block">
            <StepFlow current={demoStep} onSelect={(i) => { setDemoStep(i); setPaused(true); }} />
          </div>

          {/* Phone */}
          <div className="relative">
            {/* Glow */}
            <div
              className="absolute inset-0 blur-3xl opacity-20 rounded-full"
              style={{ background: "radial-gradient(circle, #FF5500 0%, transparent 70%)", transform: "scale(1.4)" }}
            />
            <PhoneDemo step={demoStep} />
            {/* Progress dots */}
            <div className="flex justify-center gap-1.5 mt-4">
              {STEPS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setDemoStep(i); setPaused(true); }}
                  className="transition-all duration-300 rounded-full"
                  style={{
                    width: i === demoStep ? 20 : 6,
                    height: 6,
                    background: i === demoStep ? "#FF5500" : "rgba(255,255,255,0.15)",
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="border-y border-white/5 bg-[#0E0D14]">
        <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS.map(({ value, label }) => (
            <div key={label} className="text-center">
              <p
                className="text-3xl font-black text-white mb-1"
                style={{ fontFamily: "Outfit, sans-serif" }}
              >
                {value}
              </p>
              <p className="text-xs text-white/35 font-medium uppercase tracking-widest">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── How It Works ── */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <div className="text-center mb-14">
          <p className="text-[#FF5500] text-xs font-bold tracking-widest uppercase mb-3">For Merchants</p>
          <h2
            className="text-3xl md:text-4xl font-black text-white tracking-tight"
            style={{ fontFamily: "Outfit, sans-serif" }}
          >
            Setup in minutes. <span className="text-white/30">Scale forever.</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {HOW.map(({ step, title, desc }) => (
            <div
              key={step}
              className="relative rounded-2xl p-6 border border-white/6 bg-[#16151C] hover:border-[#FF5500]/20 transition-all duration-300 group"
            >
              <div
                className="text-[3rem] font-black leading-none mb-4 transition-colors duration-300"
                style={{
                  fontFamily: "Outfit, sans-serif",
                  color: "rgba(255,85,0,0.12)",
                }}
              >
                {step}
              </div>
              <h3 className="text-white font-bold text-base mb-2" style={{ fontFamily: "Outfit, sans-serif" }}>
                {title}
              </h3>
              <p className="text-white/40 text-sm leading-relaxed">{desc}</p>
              <ArrowUpRight
                size={16}
                className="absolute top-5 right-5 text-white/10 group-hover:text-[#FF5500]/50 transition-colors"
              />
            </div>
          ))}
        </div>
      </section>

      {/* ── Features ── */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <div className="text-center mb-14">
          <p className="text-[#FF5500] text-xs font-bold tracking-widest uppercase mb-3">Built for Scale</p>
          <h2
            className="text-3xl md:text-4xl font-black text-white tracking-tight"
            style={{ fontFamily: "Outfit, sans-serif" }}
          >
            Everything you need. <span className="text-white/30">Nothing you don&apos;t.</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {FEATURES.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="flex gap-4 rounded-2xl p-6 border border-white/6 bg-[#16151C] hover:border-[#FF5500]/15 transition-all duration-300 group"
            >
              <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-[#FF5500]/10 border border-[#FF5500]/15 flex items-center justify-center group-hover:bg-[#FF5500]/20 transition-colors">
                <Icon size={18} className="text-[#FF5500]" />
              </div>
              <div>
                <h3 className="text-white font-bold text-sm mb-1.5" style={{ fontFamily: "Outfit, sans-serif" }}>
                  {title}
                </h3>
                <p className="text-white/40 text-sm leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <div
          className="relative rounded-3xl overflow-hidden px-8 py-14 text-center"
          style={{
            background: "linear-gradient(135deg, #1a1018 0%, #1f100a 50%, #1a1018 100%)",
            border: "1px solid rgba(255,85,0,0.15)",
          }}
        >
          {/* Glow spots */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 bg-[#FF5500]/8 blur-3xl rounded-full" />
          <div className="absolute bottom-0 left-1/4 w-40 h-24 bg-[#FF5500]/5 blur-2xl rounded-full" />

          <p className="text-[#FF5500] text-xs font-bold tracking-widest uppercase mb-4 relative z-10">
            Start Today — Free
          </p>
          <h2
            className="text-3xl md:text-4xl font-black text-white mb-4 relative z-10 tracking-tight"
            style={{ fontFamily: "Outfit, sans-serif" }}
          >
            The demo you just saw?
            <br />
            <span
              style={{
                background: "linear-gradient(90deg, #FF5500 0%, #FF8533 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              That&apos;s your store.
            </span>
          </h2>
          <p className="text-white/40 text-sm mb-8 max-w-sm mx-auto leading-relaxed relative z-10">
            Your customers will see exactly that flow. No explainers needed — the product sells itself.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center relative z-10">
            <a
              href="#"
              className="inline-flex items-center justify-center gap-2 bg-[#FF5500] hover:bg-[#e84d00] transition-colors text-white font-bold px-8 py-3.5 rounded-xl text-sm shadow-xl shadow-[#FF5500]/25"
            >
              Start Free Trial
              <ArrowRight size={15} />
            </a>
            <a
              href="#"
              className="inline-flex items-center justify-center gap-2 border border-white/10 hover:border-white/20 transition-colors text-white/60 hover:text-white font-semibold px-6 py-3.5 rounded-xl text-sm"
            >
              Talk to Sales
            </a>
          </div>
          <p className="text-white/20 text-xs mt-5 relative z-10">No credit card required · 14-day free trial</p>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-white/5 py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-[#FF5500] flex items-center justify-center">
              <Shirt size={11} className="text-white" />
            </div>
            <span className="font-extrabold text-white text-sm" style={{ fontFamily: "Outfit, sans-serif" }}>
              TryOn<span className="text-[#FF5500]">AI</span>
            </span>
          </div>
          <p className="text-white/20 text-xs">© 2025 TryOnAI Inc. All rights reserved.</p>
          <div className="flex gap-5 text-xs text-white/25">
            {["Privacy", "Terms", "Contact"].map((l) => (
              <a key={l} href="#" className="hover:text-white/60 transition-colors">{l}</a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
