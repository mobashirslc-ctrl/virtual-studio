import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Camera, Sparkles, CheckCircle, Shirt, ShoppingBag, ArrowRight,
  TrendingUp, Zap, Shield, Star, BarChart3, Play, Check, Menu, X,
  ArrowUpRight, User, Phone, MapPin, Upload, Eye, Scissors,
  Home, Lock, Mail, Globe, ChevronRight,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────
type Lang = "en" | "bn";
interface AuthUser { name: string; email: string; phone: string; address: string; password: string; height: string; weight: string; chest: string; waist: string; hip: string; }
interface Product { id: number; price: number; original: number; discount: number; rating: number; reviews: number; name: { en: string; bn: string }; image: string; model: string; }

// ─── Palette ──────────────────────────────────────────────────────────────────
const O = "#FF5500";
const BG = "#0C0B10";
const CARD = "#16151C";

const PERSON_IMG = "https://images.unsplash.com/photo-1592595293637-8557fa6d3c64?w=300&h=520&fit=crop&auto=format";
const OUTFIT_IMG  = "https://images.unsplash.com/photo-1660506823887-bc881e7153ab?w=300&h=520&fit=crop&auto=format";

// ─── Product Catalog ─────────────────────────────────────────────────────────
const ALL_PRODUCTS: Record<string, Product[]> = {
  fashion: [
    { id: 1, name: { en: "Floral Summer Dress",   bn: "ফ্লোরাল সামার ড্রেস"    }, price: 89,  original: 130, discount: 31, rating: 4.9, reviews: 2847, image: "https://images.unsplash.com/photo-1523381294911-8d3cead13475?w=400&h=500&fit=crop", model: "https://images.unsplash.com/photo-1660506823887-bc881e7153ab?w=400&h=600&fit=crop" },
    { id: 2, name: { en: "Classic Denim Jacket",  bn: "ক্লাসিক ডেনিম জ্যাকেট" }, price: 120, original: 180, discount: 33, rating: 4.7, reviews: 1523, image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=500&fit=crop", model: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=600&fit=crop" },
    { id: 3, name: { en: "White Linen Shirt",     bn: "হোয়াইট লিনেন শার্ট"    }, price: 65,  original: 95,  discount: 32, rating: 4.6, reviews: 987,  image: "https://images.unsplash.com/photo-1603251578711-3290ca1a0187?w=400&h=500&fit=crop", model: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=600&fit=crop" },
  ],
  eyewear: [
    { id: 4, name: { en: "Aviator Sunglasses",       bn: "এভিয়েটর সানগ্লাস"       }, price: 45, original: 75, discount: 40, rating: 4.8, reviews: 987, image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=500&fit=crop", model: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=400&h=600&fit=crop" },
    { id: 5, name: { en: "Round Blue-Light Frames", bn: "রাউন্ড ব্লু-লাইট ফ্রেম" }, price: 38, original: 60, discount: 37, rating: 4.5, reviews: 654, image: "https://images.unsplash.com/photo-1556306535-38febf6cdbe9?w=400&h=500&fit=crop", model: "https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=400&h=600&fit=crop" },
  ],
  furniture: [
    { id: 6, name: { en: "Nordic Lounge Chair",       bn: "নর্ডিক লাউঞ্জ চেয়ার"    }, price: 299, original: 450, discount: 34, rating: 4.7, reviews: 342, image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=500&fit=crop", model: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=600&fit=crop" },
    { id: 7, name: { en: "Minimalist Coffee Table", bn: "মিনিমালিস্ট কফি টেবিল" }, price: 189, original: 280, discount: 32, rating: 4.4, reviews: 218, image: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?w=400&h=500&fit=crop", model: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=400&h=600&fit=crop" },
  ],
  parlour: [
    { id: 8, name: { en: "Smokey Eye Glam Look",   bn: "স্মোকি আই গ্ল্যাম লুক"  }, price: 35, original: 55, discount: 36, rating: 4.9, reviews: 1205, image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&h=500&fit=crop", model: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=600&fit=crop" },
    { id: 9, name: { en: "Natural Glow Makeover", bn: "ন্যাচারাল গ্লো মেকওভার" }, price: 28, original: 45, discount: 38, rating: 4.8, reviews: 876,  image: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=400&h=500&fit=crop", model: "https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?w=400&h=600&fit=crop" },
  ],
};

const CATEGORIES = [
  { id: "fashion",   icon: Shirt,    color: O,         label: { en: "Fashion & Clothing", bn: "ফ্যাশন ও পোশাক"  }, desc: { en: "Dresses, jackets & more",     bn: "ড্রেস, জ্যাকেট ও আরও"    } },
  { id: "eyewear",   icon: Eye,      color: "#6C63FF", label: { en: "Eyewear",             bn: "চশমা ও সানগ্লাস" }, desc: { en: "Sunglasses & frames",         bn: "সানগ্লাস ও ফ্রেম"         } },
  { id: "furniture", icon: Home,     color: "#00B894", label: { en: "Furniture",            bn: "আসবাবপত্র"       }, desc: { en: "Visualise in your space",     bn: "আপনার ঘরে কল্পনা করুন"   } },
  { id: "parlour",   icon: Scissors, color: "#E84393", label: { en: "Beauty & Parlour",     bn: "বিউটি ও পার্লার" }, desc: { en: "Makeup & beauty treatments",  bn: "মেকআপ ও বিউটি ট্রিটমেন্ট" } },
];

const PLANS = [
  { name: { en: "Starter",    bn: "স্টার্টার"    }, price: { en: "Free",   bn: "বিনামূল্যে" }, period: { en: "14-day trial", bn: "১৪ দিন" },   features: { en: ["1 store", "100 try-ons/month", "Basic analytics", "Email support"],                                              bn: ["১টি স্টোর", "১০০ ট্রায়াল/মাস", "বেসিক অ্যানালিটিক্স", "ইমেইল সাপোর্ট"]                                                         }, cta: { en: "Start Free",     bn: "বিনামূল্যে শুরু"       }, highlighted: false },
  { name: { en: "Growth",     bn: "গ্রোথ"        }, price: { en: "$29",    bn: "৳2,999"     }, period: { en: "/month",      bn: "/মাস"   },   features: { en: ["3 stores", "2,000 try-ons/month", "Full analytics", "Priority support", "Custom branding"],                           bn: ["৩টি স্টোর", "২,০০০ ট্রায়াল/মাস", "পূর্ণ অ্যানালিটিক্স", "অগ্রাধিকার সাপোর্ট", "কাস্টম ব্র্যান্ডিং"]                             }, cta: { en: "Get Started",    bn: "শুরু করুন"             }, highlighted: true  },
  { name: { en: "Enterprise", bn: "এন্টারপ্রাইজ" }, price: { en: "Custom", bn: "কাস্টম"     }, period: { en: "",            bn: ""       },   features: { en: ["Unlimited stores", "Unlimited try-ons", "Custom AI training", "Dedicated support", "SLA guarantee"],                  bn: ["সীমাহীন স্টোর", "সীমাহীন ট্রায়াল", "কাস্টম AI ট্রেনিং", "ডেডিকেটেড সাপোর্ট", "SLA গ্যারান্টি"]                                   }, cta: { en: "Contact Sales",  bn: "সেলসে যোগাযোগ"        }, highlighted: false },
];

const BLOG_POSTS = [
  { title: { en: "How Virtual Try-On Reduced Returns by 62%",    bn: "ভার্চুয়াল ট্রায়াল কীভাবে রিটার্ন ৬২% কমাল"         }, tag: { en: "Case Study", bn: "কেস স্টাডি" }, date: { en: "Jun 12, 2025", bn: "১২ জুন, ২০২৫" }, img: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=250&fit=crop" },
  { title: { en: "The Psychology Behind Try-On Conversion",      bn: "ট্রায়াল রূপান্তরের মনোবিজ্ঞান"                        }, tag: { en: "Research",   bn: "গবেষণা"      }, date: { en: "May 28, 2025", bn: "২৮ মে, ২০২৫" }, img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop" },
  { title: { en: "Top 5 eCommerce Trends for 2025",             bn: "২০২৫ সালের শীর্ষ ৫ ই-কমার্স ট্রেন্ড"                 }, tag: { en: "Trends",     bn: "ট্রেন্ড"     }, date: { en: "May 15, 2025", bn: "১৫ মে, ২০২৫" }, img: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=250&fit=crop"   },
];

const DEMO_STEPS = [
  { label: { en: "Upload Photo",     bn: "ছবি আপলোড"     }, sub: { en: "Customer selects photo",  bn: "গ্রাহক ছবি নির্বাচন" }, icon: Camera },
  { label: { en: "AI Processing",    bn: "AI প্রসেসিং"   }, sub: { en: "Smart body analysis",    bn: "বডি অ্যানালাইসিস"    }, icon: Sparkles },
  { label: { en: "Real Photo",       bn: "আসল ছবি"       }, sub: { en: "Crystal-clear preview",  bn: "স্পষ্ট প্রিভিউ"      }, icon: CheckCircle },
  { label: { en: "Try This Product", bn: "পণ্য ট্রায়াল" }, sub: { en: "Virtual try-on",         bn: "ভার্চুয়াল ট্রায়াল"   }, icon: Shirt },
  { label: { en: "Before / After",   bn: "আগে / পরে"     }, sub: { en: "Side-by-side compare",   bn: "পাশাপাশি তুলনা"      }, icon: ArrowRight },
  { label: { en: "Buy Now",          bn: "এখনই কিনুন"    }, sub: { en: "One-tap purchase",       bn: "এক ক্লিকে কেনা"      }, icon: ShoppingBag },
];

const SAMPLE_REVIEWS = [
  { name: "Priya M.",  rating: 5, comment: { en: "Absolutely loved it! The dress fits perfectly in real life too.", bn: "অসাধারণ অভিজ্ঞতা! পোশাকটি বাস্তবেও নিখুঁত ফিট হয়েছে।" }, color: "#FF8533" },
  { name: "Rahim K.",  rating: 5, comment: { en: "Saved me from returning 3 items. Future of shopping!", bn: "৩টি পণ্য রিটার্ন থেকে বাঁচিয়েছে। কেনাকাটার ভবিষ্যৎ!" }, color: O },
  { name: "Sneha T.",  rating: 4, comment: { en: "Could see exactly how the jacket looks on me. So helpful!", bn: "জ্যাকেটটি আমার উপর কেমন দেখাবে তা দেখতে পেলাম। অনেক সহায়ক!" }, color: "#CC4400" },
];

const fade = { initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -10 }, transition: { duration: 0.3 } };

// ─── Helpers ─────────────────────────────────────────────────────────────────
function StarRow({ n, size = 9 }: { n: number; size?: number }) {
  return (
    <span className="flex gap-0.5">
      {[1,2,3,4,5].map(i => <Star key={i} size={size} className={i <= n ? "text-[#FF5500] fill-[#FF5500]" : "text-white/20"} />)}
    </span>
  );
}

const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

// ─── Phone Demo Screens ───────────────────────────────────────────────────────
function UploadScreen() {
  return (
    <motion.div {...fade} className="w-full h-full flex flex-col items-center justify-center px-5 gap-5" style={{ background: BG }}>
      <div className="w-20 h-20 rounded-full border-2 border-dashed border-[#FF5500]/40 flex items-center justify-center">
        <Camera size={32} className="text-[#FF5500]" />
      </div>
      <div className="text-center">
        <p className="text-white font-semibold text-sm">Select Your Photo</p>
        <p className="text-white/40 text-xs mt-1">Tap or drag to upload</p>
      </div>
      <div className="w-full border border-white/8 rounded-xl p-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[#FF5500]/15 flex items-center justify-center flex-shrink-0"><Camera size={13} style={{ color: O }} /></div>
          <div className="flex-1 min-w-0">
            <p className="text-white/50 text-xs">my_photo.jpg</p>
            <div className="w-full h-1 bg-white/10 rounded-full mt-1 overflow-hidden">
              <motion.div className="h-full rounded-full" style={{ background: O }} initial={{ width: "0%" }} animate={{ width: "100%" }} transition={{ duration: 2.4 }} />
            </div>
          </div>
        </div>
      </div>
      <button className="w-full py-2.5 rounded-xl text-white text-xs font-bold" style={{ background: O }}>Choose Photo</button>
    </motion.div>
  );
}

function DemoProcessingScreen() {
  const c = 2 * Math.PI * 30;
  return (
    <motion.div {...fade} className="w-full h-full flex flex-col items-center justify-center px-5 gap-6" style={{ background: BG }}>
      <div className="relative w-20 h-20">
        <svg className="w-20 h-20 -rotate-90" viewBox="0 0 68 68">
          <circle cx="34" cy="34" r="30" fill="none" stroke="rgba(255,85,0,0.12)" strokeWidth="3" />
          <motion.circle cx="34" cy="34" r="30" fill="none" stroke={O} strokeWidth="3" strokeLinecap="round" strokeDasharray={c} initial={{ strokeDashoffset: c }} animate={{ strokeDashoffset: 0 }} transition={{ duration: 2.4 }} />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center"><Sparkles size={22} style={{ color: O }} /></div>
      </div>
      <div className="text-center"><p className="text-white font-semibold text-sm">AI Analyzing...</p><p className="text-white/40 text-xs mt-1">Matching your body type</p></div>
      <div className="w-full space-y-2.5">
        {["Body mapping", "Size calibration", "Style matching"].map((item, i) => (
          <motion.div key={item} className="flex items-center gap-2.5" initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.55 }}>
            <motion.div className="w-4 h-4 rounded-full border border-[#FF5500]/40 flex items-center justify-center flex-shrink-0"
              animate={{ borderColor: ["rgba(255,85,0,0.4)", "rgba(255,85,0,1)"], backgroundColor: ["rgba(255,85,0,0)", "rgba(255,85,0,1)"] }}
              transition={{ delay: i * 0.55 + 0.3, duration: 0.25 }}>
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
    <motion.div {...fade} className="w-full h-full relative overflow-hidden" style={{ background: BG }}>
      <img src={PERSON_IMG} alt="" className="w-full h-full object-cover" />
      <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/90 to-transparent" />
      <motion.div className="absolute top-3 right-3" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.4, type: "spring" }}>
        <div className="flex items-center gap-1.5 bg-green-500 text-white text-[10px] font-bold px-2.5 py-1 rounded-full"><CheckCircle size={9} /> Photo Ready</div>
      </motion.div>
      <div className="absolute bottom-5 left-4 right-4"><p className="text-white font-bold text-sm">Looking great!</p><p className="text-white/50 text-xs mt-0.5">Now try on products →</p></div>
    </motion.div>
  );
}

function TryOnScreen() {
  return (
    <motion.div {...fade} className="w-full h-full relative overflow-hidden" style={{ background: BG }}>
      <img src={OUTFIT_IMG} alt="" className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/70" />
      <div className="absolute top-3 inset-x-3">
        <div className="flex items-center gap-2 bg-black/60 backdrop-blur-md rounded-2xl px-3 py-2 border border-white/10">
          <div className="w-7 h-7 rounded-lg overflow-hidden flex-shrink-0"><img src={ALL_PRODUCTS.fashion[0].image} alt="" className="w-full h-full object-cover" /></div>
          <div className="flex-1 min-w-0"><p className="text-white text-[10px] font-bold">Summer Dress</p><p className="text-[10px] font-semibold" style={{ color: O }}>$89</p></div>
          <StarRow n={5} />
        </div>
      </div>
      <div className="absolute bottom-4 inset-x-3">
        <motion.button className="w-full py-2.5 rounded-xl text-white text-xs font-bold flex items-center justify-center gap-2" style={{ background: O }} animate={{ scale: [1, 1.025, 1] }} transition={{ repeat: Infinity, duration: 1.8 }}>
          <Shirt size={12} /> Try It On — Free
        </motion.button>
      </div>
    </motion.div>
  );
}

function DemoBeforeAfterScreen() {
  const [pos, setPos] = useState(50);
  useEffect(() => {
    let dir = -1, p = 50;
    const id = setInterval(() => { p += dir * 1.2; if (p <= 22) dir = 1; if (p >= 78) dir = -1; setPos(p); }, 28);
    return () => clearInterval(id);
  }, []);
  return (
    <motion.div {...fade} className="w-full h-full relative overflow-hidden select-none" style={{ background: BG }}>
      <img src={OUTFIT_IMG} alt="" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <img src={PERSON_IMG} alt="" className="w-full h-full object-cover" />
      </div>
      <div className="absolute top-3 left-3"><span className="bg-black/70 text-white text-[10px] font-semibold px-2 py-0.5 rounded-full">Before</span></div>
      <div className="absolute top-3 right-3"><span className="text-white text-[10px] font-semibold px-2 py-0.5 rounded-full" style={{ background: O }}>After</span></div>
      <div className="absolute inset-y-0 flex items-center pointer-events-none" style={{ left: `${pos}%`, transform: "translateX(-50%)" }}>
        <div className="w-px h-full bg-white/70" />
        <div className="absolute w-6 h-6 bg-white rounded-full shadow-xl flex items-center justify-center gap-0.5">
          <div className="w-0 h-0 border-t-[4px] border-b-[4px] border-r-[5px] border-t-transparent border-b-transparent" style={{ borderRightColor: O }} />
          <div className="w-0 h-0 border-t-[4px] border-b-[4px] border-l-[5px] border-t-transparent border-b-transparent" style={{ borderLeftColor: O }} />
        </div>
      </div>
    </motion.div>
  );
}

function DemoBuyNowScreen() {
  return (
    <motion.div {...fade} className="w-full h-full flex flex-col" style={{ background: BG }}>
      <div className="h-[46%] relative overflow-hidden flex-shrink-0">
        <img src={OUTFIT_IMG} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0C0B10]" />
      </div>
      <div className="flex-1 px-4 pt-2 pb-4 flex flex-col justify-between">
        <div className="space-y-1.5">
          <p className="text-white font-bold text-sm">Floral Summer Dress</p>
          <div className="flex items-center gap-1.5"><StarRow n={5} /><span className="text-white/35 text-[10px]">4.9 · 2,847 tried</span></div>
          <div className="flex items-center gap-2"><span className="font-extrabold text-xl" style={{ color: O }}>$89</span><span className="text-white/25 line-through text-sm">$130</span><span className="text-[9px] font-bold px-1.5 py-0.5 rounded" style={{ background: `${O}25`, color: O }}>−31%</span></div>
        </div>
        <div className="space-y-2">
          <motion.button className="w-full py-2.5 rounded-xl text-white text-xs font-bold flex items-center justify-center gap-2" style={{ background: O }} initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}>
            <ShoppingBag size={12} /> Buy Now
          </motion.button>
          <button className="w-full py-2 rounded-xl border border-white/8 text-white/40 text-[10px]">Save for Later</button>
        </div>
      </div>
    </motion.div>
  );
}

function PhoneDemo({ step, lang }: { step: number; lang: Lang }) {
  return (
    <div className="relative flex-shrink-0 rounded-[2.4rem] overflow-hidden shadow-2xl shadow-black/60" style={{ width: 200, height: 420, background: BG, border: "1.5px solid rgba(255,255,255,0.1)" }}>
      <div className="absolute top-0 inset-x-0 flex justify-center z-20 pt-2"><div className="w-16 h-4 bg-[#0C0B10] rounded-b-xl" /></div>
      <div className="absolute inset-0 pt-6 overflow-hidden">
        <AnimatePresence mode="wait">
          {step === 0 && <UploadScreen key="u" />}
          {step === 1 && <DemoProcessingScreen key="p" />}
          {step === 2 && <PhotoReadyScreen key="ph" />}
          {step === 3 && <TryOnScreen key="t" />}
          {step === 4 && <DemoBeforeAfterScreen key="ba" />}
          {step === 5 && <DemoBuyNowScreen key="b" />}
        </AnimatePresence>
      </div>
      <div className="absolute bottom-2 inset-x-0 flex justify-center z-20"><div className="w-10 h-1 bg-white/20 rounded-full" /></div>
    </div>
  );
}

function StepFlow({ current, onSelect, lang }: { current: number; onSelect: (i: number) => void; lang: Lang }) {
  return (
    <div className="flex flex-col gap-0 flex-shrink-0">
      {DEMO_STEPS.map((s, i) => {
        const Icon = s.icon; const active = i === current; const done = i < current;
        return (
          <button key={i} onClick={() => onSelect(i)} className="flex items-start gap-2.5 text-left relative">
            {i < DEMO_STEPS.length - 1 && <div className="absolute left-[11px] top-6 w-px h-8 bg-white/8" />}
            <div className="flex-shrink-0 mt-0.5 w-5 h-5 rounded-full flex items-center justify-center transition-all duration-300"
              style={{ background: active ? O : done ? `${O}33` : "rgba(255,255,255,0.05)", border: active ? "none" : done ? `1px solid ${O}66` : "1px solid rgba(255,255,255,0.1)" }}>
              {done ? <Check size={9} style={{ color: O }} /> : <Icon size={8} className={active ? "text-white" : "text-white/20"} />}
            </div>
            <div className="pb-6">
              <p className="text-xs font-semibold transition-colors duration-300 leading-snug" style={{ color: active ? "#F0EDE8" : "rgba(240,237,232,0.28)" }}>{s.label[lang]}</p>
              <p className="text-[10px] transition-colors duration-300 leading-snug mt-0.5" style={{ color: active ? "rgba(240,237,232,0.5)" : "rgba(240,237,232,0.15)" }}>{s.sub[lang]}</p>
            </div>
          </button>
        );
      })}
    </div>
  );
}

// ─── Auth Modal ───────────────────────────────────────────────────────────────
function AuthModal({ open, mode, lang, onClose, onSuccess }: {
  open: boolean; mode: "login" | "register"; lang: Lang;
  onClose: () => void; onSuccess: (user: AuthUser) => void;
}) {
  const l = (e: string, b: string) => lang === "en" ? e : b;
  const [tab, setTab] = useState<"login" | "register">(mode);
  const [form, setForm] = useState({ name: "", email: "", phone: "", address: "", password: "", height: "", weight: "", chest: "", waist: "", hip: "" });
  const [error, setError] = useState("");
  const [showMeasurements, setShowMeasurements] = useState(false);
  const registeredRef = useRef<AuthUser[]>([]);

  useEffect(() => { setTab(mode); setError(""); }, [mode, open]);

  const set = (k: string, v: string) => setForm(p => ({ ...p, [k]: v }));

  const handleLogin = () => {
    const found = registeredRef.current.find(u => u.email === form.email);
    if (!found) { setError(l("Email not found. Please register first.", "ইমেইল পাওয়া যায়নি। আগে নিবন্ধন করুন।")); return; }
    if (found.password !== form.password) { setError(l("Incorrect password.", "ভুল পাসওয়ার্ড।")); return; }
    onSuccess(found);
  };

  const handleRegister = () => {
    if (!form.name || !form.email || !form.phone || !form.address || !form.password) { setError(l("Please fill in all required fields.", "সকল প্রয়োজনীয় তথ্য পূরণ করুন।")); return; }
    if (registeredRef.current.find(u => u.email === form.email)) { setError(l("Email already registered. Please sign in.", "ইমেইল ইতিমধ্যে নিবন্ধিত। সাইন ইন করুন।")); return; }
    const user: AuthUser = { ...form };
    registeredRef.current.push(user);
    onSuccess(user);
  };

  const inp = "w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm placeholder:text-white/25 focus:outline-none focus:border-[#FF5500]/60 transition-all";

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[200] flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.8)" }}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
          <motion.div className="w-full max-w-sm rounded-3xl overflow-hidden flex flex-col max-h-[90vh]"
            style={{ background: CARD, border: "1px solid rgba(255,255,255,0.08)" }}
            initial={{ scale: 0.95, y: 20, opacity: 0 }} animate={{ scale: 1, y: 0, opacity: 1 }} exit={{ scale: 0.95, y: 20, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}>
            {/* Header */}
            <div className="flex items-center justify-between px-6 pt-5 pb-4 flex-shrink-0">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: O }}><Shirt size={14} className="text-white" /></div>
                <span className="font-extrabold text-white text-sm" style={{ fontFamily: "Outfit, sans-serif" }}>TryOn<span style={{ color: O }}>AI</span></span>
              </div>
              <button onClick={onClose} className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/50 hover:text-white transition-colors"><X size={15} /></button>
            </div>
            {/* Tabs */}
            <div className="flex mx-6 mb-4 rounded-xl p-1 flex-shrink-0" style={{ background: "rgba(255,255,255,0.05)" }}>
              {(["login", "register"] as const).map(t => (
                <button key={t} onClick={() => { setTab(t); setError(""); }}
                  className="flex-1 py-2 rounded-lg text-sm font-bold transition-all duration-200"
                  style={{ background: tab === t ? O : "transparent", color: tab === t ? "white" : "rgba(255,255,255,0.4)" }}>
                  {t === "login" ? l("Sign In", "সাইন ইন") : l("Register", "নিবন্ধন")}
                </button>
              ))}
            </div>
            {/* Form */}
            <div className="flex-1 overflow-y-auto px-6 pb-6 space-y-3">
              {tab === "login" ? (
                <>
                  <div className="text-center mb-5">
                    <p className="text-white font-bold text-lg" style={{ fontFamily: "Outfit, sans-serif" }}>{l("Welcome back", "আবার স্বাগতম")}</p>
                    <p className="text-white/40 text-xs mt-1">{l("Enter your credentials to continue", "চালিয়ে যেতে তথ্য দিন")}</p>
                  </div>
                  <label className="block space-y-1.5">
                    <span className="text-white/50 text-xs flex items-center gap-1.5"><Mail size={11} /> {l("Email Address", "ইমেইল ঠিকানা")}</span>
                    <input className={inp} type="email" placeholder="you@example.com" value={form.email} onChange={e => set("email", e.target.value)} />
                  </label>
                  <label className="block space-y-1.5">
                    <span className="text-white/50 text-xs flex items-center gap-1.5"><Lock size={11} /> {l("Password", "পাসওয়ার্ড")}</span>
                    <input className={inp} type="password" placeholder="••••••••" value={form.password} onChange={e => set("password", e.target.value)} />
                  </label>
                  {error && <p className="text-red-400 text-xs px-1">{error}</p>}
                  <button onClick={handleLogin} className="w-full py-3 rounded-xl text-white font-bold text-sm mt-2" style={{ background: O, boxShadow: `0 4px 20px ${O}35` }}>
                    {l("Log In", "লগইন")}
                  </button>
                  <p className="text-center text-white/35 text-xs pt-1">
                    {l("Don't have an account?", "অ্যাকাউন্ট নেই?")}{" "}
                    <button onClick={() => { setTab("register"); setError(""); }} className="font-semibold" style={{ color: O }}>{l("Sign up free", "বিনামূল্যে নিবন্ধন করুন")}</button>
                  </p>
                </>
              ) : (
                <>
                  <div className="text-center mb-4">
                    <p className="text-white font-bold text-lg" style={{ fontFamily: "Outfit, sans-serif" }}>{l("Create Account", "অ্যাকাউন্ট তৈরি করুন")}</p>
                    <p className="text-white/40 text-xs mt-1">{l("Join 2,400+ merchants today — free", "আজই ২,৪০০+ মার্চেন্টের সাথে বিনামূল্যে যোগ দিন")}</p>
                  </div>
                  {[
                    { key: "name",    icon: User,  type: "text",     ph: l("Full Name",       "পুরো নাম"),          label: l("Full Name",       "পুরো নাম")          },
                    { key: "phone",   icon: Phone, type: "tel",      ph: l("+880 1XXX-XXXX",  "+880 1XXX-XXXX"),    label: l("Contact Number",  "যোগাযোগ নম্বর")     },
                    { key: "email",   icon: Mail,  type: "email",    ph: "you@example.com",                         label: l("Email Address",   "ইমেইল ঠিকানা")     },
                    { key: "password",icon: Lock,  type: "password", ph: "••••••••",                                 label: l("Password",        "পাসওয়ার্ড")         },
                  ].map(({ key, icon: Icon, type, ph, label }) => (
                    <label key={key} className="block space-y-1.5">
                      <span className="text-white/50 text-xs flex items-center gap-1.5"><Icon size={11} /> {label}</span>
                      <input className={inp} type={type} placeholder={ph} value={(form as Record<string,string>)[key]} onChange={e => set(key, e.target.value)} />
                    </label>
                  ))}
                  <label className="block space-y-1.5">
                    <span className="text-white/50 text-xs flex items-center gap-1.5"><MapPin size={11} /> {l("Delivery Address", "ডেলিভারি ঠিকানা")}</span>
                    <textarea className={`${inp} resize-none h-16`} placeholder={l("House, Road, Area, City...", "বাড়ি, রোড, এলাকা, শহর...")} value={form.address} onChange={e => set("address", e.target.value)} />
                  </label>
                  {/* Measurements toggle */}
                  <button onClick={() => setShowMeasurements(p => !p)} className="w-full flex items-center justify-between p-3 rounded-xl border border-white/8 hover:border-white/15 transition-colors text-white/50 hover:text-white/70 text-xs font-medium">
                    <span className="flex items-center gap-2">📏 {l("Body Measurements", "শরীরের মাপ")} <span className="text-white/25">{l("(optional)", "(ঐচ্ছিক)")}</span></span>
                    <motion.span animate={{ rotate: showMeasurements ? 90 : 0 }}><ChevronRight size={14} /></motion.span>
                  </button>
                  <AnimatePresence>
                    {showMeasurements && (
                      <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                        <div className="grid grid-cols-2 gap-2 p-3 rounded-xl border border-[#FF5500]/20 bg-[#FF5500]/5">
                          {[
                            { key: "height", label: l("Height (cm)", "উচ্চতা (সেমি)") },
                            { key: "weight", label: l("Weight (kg)", "ওজন (কেজি)") },
                            { key: "chest",  label: l("Chest (cm)",  "বুক (সেমি)")    },
                            { key: "waist",  label: l("Waist (cm)",  "কোমর (সেমি)")   },
                          ].map(({ key, label }) => (
                            <label key={key} className="block space-y-1">
                              <span className="text-white/35 text-[10px]">{label}</span>
                              <input className={inp} type="number" placeholder="--" value={(form as Record<string,string>)[key]} onChange={e => set(key, e.target.value)} />
                            </label>
                          ))}
                          <label className="col-span-2 block space-y-1">
                            <span className="text-white/35 text-[10px]">{l("Hip (cm)", "নিতম্ব (সেমি)")}</span>
                            <input className={`${inp} w-1/2`} type="number" placeholder="--" value={form.hip} onChange={e => set("hip", e.target.value)} />
                          </label>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  {error && <p className="text-red-400 text-xs px-1">{error}</p>}
                  <button onClick={handleRegister} className="w-full py-3 rounded-xl text-white font-bold text-sm" style={{ background: O, boxShadow: `0 4px 20px ${O}35` }}>
                    {l("Create Account", "অ্যাকাউন্ট তৈরি করুন")}
                  </button>
                  <p className="text-center text-white/35 text-xs">
                    {l("Already have an account?", "অ্যাকাউন্ট আছে?")}{" "}
                    <button onClick={() => { setTab("login"); setError(""); }} className="font-semibold" style={{ color: O }}>{l("Sign in", "সাইন ইন করুন")}</button>
                  </p>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ─── Trial Modal ──────────────────────────────────────────────────────────────
const TRIAL_STEP_LABELS = {
  en: ["Upload", "Processing", "Photo", "Try-On", "Compare", "Buy"],
  bn: ["আপলোড", "প্রসেসিং", "ছবি", "ট্রায়াল", "তুলনা", "কিনুন"],
};

function TrialStepBar({ step, lang }: { step: number; lang: Lang }) {
  const labels = TRIAL_STEP_LABELS[lang];
  return (
    <div className="px-5 py-3 border-b border-white/5 flex-shrink-0">
      <div className="flex items-start gap-1 mb-2">
        {labels.map((label, i) => (
          <div key={i} className="flex-1 flex flex-col items-center gap-1">
            <div className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold transition-all duration-300"
              style={{ background: i < step ? O : i === step ? O : "rgba(255,255,255,0.08)", color: i <= step ? "white" : "rgba(255,255,255,0.3)", boxShadow: i === step ? `0 0 10px ${O}70` : "none" }}>
              {i < step ? <Check size={10} /> : i + 1}
            </div>
            <span className="text-[9px] font-medium text-center leading-tight" style={{ color: i === step ? "#F0EDE8" : i < step ? `${O}aa` : "rgba(255,255,255,0.2)" }}>{label}</span>
          </div>
        ))}
      </div>
      <div className="w-full h-1 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.08)" }}>
        <motion.div className="h-full rounded-full" style={{ background: O }} animate={{ width: `${(step / (labels.length - 1)) * 100}%` }} transition={{ duration: 0.4 }} />
      </div>
    </div>
  );
}

function TrialModal({ open, user, lang, onClose }: { open: boolean; user: AuthUser; lang: Lang; onClose: () => void }) {
  const l = (e: string, b: string) => lang === "en" ? e : b;
  type Phase = "category" | "product" | "demo";
  const [phase, setPhase] = useState<Phase>("category");
  const [selCat, setSelCat]       = useState("");
  const [selProduct, setSelProduct] = useState<Product | null>(null);
  const [demoStep, setDemoStep]   = useState(0);
  const [photoUrl, setPhotoUrl]   = useState<string | null>(null);
  const [progress, setProgress]  = useState(0);
  const [aiDone, setAiDone]      = useState(false);
  const [rating, setRating]       = useState(0);
  const [hovered, setHovered]     = useState(0);
  const [comment, setComment]     = useState("");
  const [reviewed, setReviewed]   = useState(false);
  const [ordered, setOrdered]     = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const reset = () => {
    setPhase("category"); setSelCat(""); setSelProduct(null); setDemoStep(0);
    setPhotoUrl(null); setProgress(0); setAiDone(false); setRating(0);
    setComment(""); setReviewed(false); setOrdered(false);
  };

  const handleClose = () => { onClose(); setTimeout(reset, 400); };

  const handleFile = useCallback((file: File) => {
    if (!file.type.startsWith("image/")) return;
    setPhotoUrl(URL.createObjectURL(file));
  }, []);

  // AI processing auto-run when demoStep = 1
  useEffect(() => {
    if (phase !== "demo" || demoStep !== 1) return;
    setProgress(0); setAiDone(false);
    const start = Date.now(); const dur = 3800; let raf: number;
    const frame = () => {
      const p = Math.min(100, ((Date.now() - start) / dur) * 100);
      setProgress(p);
      if (p < 100) { raf = requestAnimationFrame(frame); }
      else { setAiDone(true); setTimeout(() => setDemoStep(2), 600); }
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [phase, demoStep]);

  const inp = "w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm placeholder:text-white/25 focus:outline-none focus:border-[#FF5500]/50 transition-all";

  // Before/After slider state
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const updateSlider = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setSliderPos(Math.max(5, Math.min(95, ((clientX - rect.left) / rect.width) * 100)));
  }, []);

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[100] flex items-center justify-center p-3"
          style={{ background: "rgba(0,0,0,0.78)" }}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={e => { if (e.target === e.currentTarget) handleClose(); }}>
          <motion.div className="w-full max-w-lg flex flex-col rounded-3xl overflow-hidden"
            style={{ background: CARD, border: "1px solid rgba(255,255,255,0.08)", maxHeight: "92vh" }}
            initial={{ scale: 0.95, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}>

            {/* Modal Header */}
            <div className="flex items-center justify-between px-5 pt-4 pb-3 flex-shrink-0">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: O }}><Shirt size={14} className="text-white" /></div>
                <span className="font-extrabold text-white text-sm" style={{ fontFamily: "Outfit, sans-serif" }}>TryOn<span style={{ color: O }}>AI</span> — {phase === "demo" ? l("Live Trial", "লাইভ ট্রায়াল") : l("Select Product", "পণ্য নির্বাচন")}</span>
              </div>
              <button onClick={handleClose} className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/50 hover:text-white transition-colors"><X size={15} /></button>
            </div>

            {phase === "demo" && <TrialStepBar step={demoStep} lang={lang} />}

            {/* Content */}
            <div className="flex-1 overflow-hidden flex flex-col min-h-0">
              <AnimatePresence mode="wait">

                {/* ── Phase: Category Selection ── */}
                {phase === "category" && (
                  <motion.div key="cat" {...fade} className="flex-1 overflow-y-auto px-5 py-5 space-y-4">
                    <div>
                      <p className="text-white font-bold text-lg" style={{ fontFamily: "Outfit, sans-serif" }}>{l("What would you like to try?", "আপনি কী ট্রায়াল করতে চান?")}</p>
                      <p className="text-white/40 text-xs mt-1">{l("Choose a product category to begin", "শুরু করতে একটি বিভাগ বেছে নিন")}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      {CATEGORIES.map(cat => {
                        const Icon = cat.icon;
                        return (
                          <button key={cat.id} onClick={() => { setSelCat(cat.id); setPhase("product"); }}
                            className="group flex flex-col items-center gap-3 p-5 rounded-2xl border transition-all duration-200 hover:scale-[1.02] active:scale-95 text-center"
                            style={{ background: `${cat.color}0d`, border: `1px solid ${cat.color}25` }}>
                            <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: `${cat.color}20` }}>
                              <Icon size={22} style={{ color: cat.color }} />
                            </div>
                            <div>
                              <p className="text-white font-bold text-sm">{cat.label[lang]}</p>
                              <p className="text-white/40 text-xs mt-0.5">{cat.desc[lang]}</p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                    <div className="p-3 rounded-xl border border-white/6 bg-white/2 text-center">
                      <p className="text-white/40 text-xs">{l("Logged in as", "লগইন করেছেন")} <span className="text-white/70 font-medium">{user.name}</span></p>
                    </div>
                  </motion.div>
                )}

                {/* ── Phase: Product Selection ── */}
                {phase === "product" && (
                  <motion.div key="prod" {...fade} className="flex-1 overflow-y-auto px-5 py-5 space-y-4">
                    <div className="flex items-center gap-3">
                      <button onClick={() => setPhase("category")} className="text-white/50 hover:text-white transition-colors text-sm">{l("← Back", "← পিছনে")}</button>
                      <div>
                        <p className="text-white font-bold text-lg leading-tight" style={{ fontFamily: "Outfit, sans-serif" }}>{l("Select a product", "একটি পণ্য নির্বাচন করুন")}</p>
                        <p className="text-white/40 text-xs">{CATEGORIES.find(c => c.id === selCat)?.label[lang]}</p>
                      </div>
                    </div>
                    <div className="space-y-3">
                      {(ALL_PRODUCTS[selCat] || []).map(prod => (
                        <button key={prod.id} onClick={() => setSelProduct(p => p?.id === prod.id ? null : prod)}
                          className="w-full flex items-center gap-3 p-3.5 rounded-2xl border transition-all duration-200 text-left"
                          style={{
                            background: selProduct?.id === prod.id ? `${O}12` : "rgba(255,255,255,0.03)",
                            border: `1px solid ${selProduct?.id === prod.id ? `${O}50` : "rgba(255,255,255,0.08)"}`,
                            boxShadow: selProduct?.id === prod.id ? `0 0 16px ${O}20` : "none",
                          }}>
                          <img src={prod.image} alt="" className="w-14 h-14 rounded-xl object-cover flex-shrink-0" />
                          <div className="flex-1 min-w-0">
                            <p className="text-white font-bold text-sm truncate">{prod.name[lang]}</p>
                            <div className="flex items-center gap-2 mt-0.5"><StarRow n={Math.round(prod.rating)} size={9} /><span className="text-white/30 text-xs">{prod.reviews.toLocaleString()}</span></div>
                            <div className="flex items-center gap-2 mt-1">
                              <span className="font-bold text-sm" style={{ color: O }}>${prod.price}</span>
                              <span className="text-white/25 line-through text-xs">${prod.original}</span>
                              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded" style={{ background: `${O}20`, color: O }}>-{prod.discount}%</span>
                            </div>
                          </div>
                          {selProduct?.id === prod.id && (
                            <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: O }}>
                              <Check size={12} className="text-white" />
                            </div>
                          )}
                        </button>
                      ))}
                    </div>
                    <div className="pb-2">
                      <button onClick={() => { if (selProduct) setPhase("demo"); }}
                        disabled={!selProduct}
                        className="w-full py-3 rounded-xl font-bold text-sm text-white flex items-center justify-center gap-2 transition-all duration-200"
                        style={{ background: selProduct ? O : "rgba(255,255,255,0.06)", color: selProduct ? "white" : "rgba(255,255,255,0.25)", boxShadow: selProduct ? `0 4px 20px ${O}35` : "none" }}>
                        {l("Start Trial with Selected Product", "নির্বাচিত পণ্য ট্রায়াল শুরু করুন")} <ArrowRight size={14} />
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* ── Demo Step 0: Upload ── */}
                {phase === "demo" && demoStep === 0 && (
                  <motion.div key="d0" {...fade} className="flex-1 flex flex-col min-h-0 overflow-hidden">
                    <div className="flex-1 overflow-y-auto px-5 py-5 space-y-4">
                      <div>
                        <p className="text-white font-bold text-lg" style={{ fontFamily: "Outfit, sans-serif" }}>{l("Upload Your Photo", "আপনার ছবি আপলোড করুন")}</p>
                        <p className="text-white/40 text-xs mt-1">{l("A clear front-facing photo gives the best result", "সেরা ফলাফলের জন্য সামনে থেকে স্পষ্ট ছবি")}</p>
                      </div>
                      <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={e => { const f = e.target.files?.[0]; if (f) handleFile(f); }} />
                      {!photoUrl ? (
                        <div className="border-2 border-dashed rounded-2xl p-8 flex flex-col items-center gap-4 cursor-pointer transition-all duration-200 border-white/12 hover:border-[#FF5500]/40"
                          onClick={() => fileRef.current?.click()}
                          onDragOver={e => e.preventDefault()}
                          onDrop={e => { e.preventDefault(); const f = e.dataTransfer.files[0]; if (f) handleFile(f); }}>
                          <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ background: `${O}18`, border: `1px solid ${O}30` }}>
                            <Upload size={26} style={{ color: O }} />
                          </div>
                          <div className="text-center">
                            <p className="text-white font-semibold text-sm">{l("Click or drag to upload", "ক্লিক বা টানুন")}</p>
                            <p className="text-white/35 text-xs mt-1">JPG, PNG, WEBP</p>
                          </div>
                          <button className="px-5 py-2 rounded-xl text-sm font-bold text-white" style={{ background: O }}>{l("Browse Files", "ফাইল ব্রাউজ করুন")}</button>
                        </div>
                      ) : (
                        <div className="relative rounded-2xl overflow-hidden" style={{ height: 260 }}>
                          <img src={photoUrl} alt="" className="w-full h-full object-cover object-top" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                          <div className="absolute top-3 right-3">
                            <div className="flex items-center gap-1.5 bg-green-500 text-white text-xs font-bold px-2.5 py-1 rounded-full"><CheckCircle size={11} /> {l("Photo Ready", "ছবি প্রস্তুত")}</div>
                          </div>
                          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                            <div><p className="text-white font-semibold text-sm">{l("Looking great!", "দারুণ দেখাচ্ছে!")}</p><p className="text-white/50 text-xs">{user.name}</p></div>
                            <button onClick={() => fileRef.current?.click()} className="text-xs text-white/60 bg-white/10 border border-white/15 px-3 py-1.5 rounded-lg">{l("Change", "পরিবর্তন")}</button>
                          </div>
                        </div>
                      )}
                      <div className="rounded-xl border border-white/8 p-4 space-y-2">
                        <p className="text-white/50 text-xs font-semibold">{l("Tips", "টিপস")}</p>
                        {[l("Stand straight, facing the camera", "সোজা হয়ে ক্যামেরার দিকে দাঁড়ান"), l("Good lighting, plain background", "ভালো আলো, সাদামাটা পটভূমি"), l("Wear form-fitting clothes", "ফিটিং পোশাক পরুন")].map(t => (
                          <div key={t} className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: O }} /><span className="text-white/35 text-xs">{t}</span></div>
                        ))}
                      </div>
                    </div>
                    <div className="px-5 pb-5 pt-3 border-t border-white/5 flex gap-3 flex-shrink-0">
                      <button onClick={() => { setPhase("product"); }} className="flex-shrink-0 px-4 py-3 rounded-xl border border-white/10 text-white/50 text-sm hover:border-white/20 transition-colors">{l("Back", "পিছনে")}</button>
                      <button onClick={() => setDemoStep(1)} disabled={!photoUrl}
                        className="flex-1 py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all"
                        style={{ background: photoUrl ? O : "rgba(255,255,255,0.06)", color: photoUrl ? "white" : "rgba(255,255,255,0.25)", boxShadow: photoUrl ? `0 4px 20px ${O}35` : "none" }}>
                        <Sparkles size={14} /> {l("Start AI Processing", "AI প্রসেসিং শুরু করুন")}
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* ── Demo Step 1: AI Processing ── */}
                {phase === "demo" && demoStep === 1 && (
                  <motion.div key="d1" {...fade} className="flex-1 flex flex-col items-center justify-center px-6 py-8 gap-7">
                    <div className="relative w-28 h-28">
                      <svg className="w-28 h-28 -rotate-90" viewBox="0 0 90 90">
                        <circle cx="45" cy="45" r="40" fill="none" stroke={`${O}1a`} strokeWidth="4" />
                        <motion.circle cx="45" cy="45" r="40" fill="none" stroke={O} strokeWidth="4" strokeLinecap="round"
                          strokeDasharray={2 * Math.PI * 40}
                          animate={{ strokeDashoffset: 2 * Math.PI * 40 * (1 - progress / 100) }}
                          transition={{ duration: 0.1 }} />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 2, ease: "linear" }}><Sparkles size={28} style={{ color: O }} /></motion.div>
                        <span className="text-white font-bold text-sm mt-1">{Math.round(progress)}%</span>
                      </div>
                    </div>
                    <div className="w-full text-center">
                      <p className="text-white font-bold text-lg" style={{ fontFamily: "Outfit, sans-serif" }}>{l("AI is working its magic", "AI কাজ করছে")}</p>
                      <p className="text-white/40 text-xs mt-1">{l("Analysing your photo for perfect fit", "নিখুঁত ফিটের জন্য ছবি বিশ্লেষণ করা হচ্ছে")}</p>
                    </div>
                    <div className="w-full space-y-2.5">
                      {[l("Face Detection","মুখ শনাক্তকরণ"), l("Body Mapping","শরীর ম্যাপিং"), l("Style Fitting","স্টাইল ফিটিং"), l("Rendering Result","রেন্ডারিং ফলাফল")].map((label, i) => {
                        const stepProgress = (progress / 100) * 4;
                        const done = i < Math.floor(stepProgress); const active = i === Math.floor(stepProgress) && !aiDone;
                        return (
                          <motion.div key={label} className="flex items-center gap-3 p-3 rounded-xl transition-all"
                            style={{ background: active ? `${O}0d` : "transparent", border: `1px solid ${active ? `${O}25` : "transparent"}` }}
                            initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}>
                            <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 transition-all"
                              style={{ background: done ? O : active ? `${O}25` : "rgba(255,255,255,0.06)" }}>
                              {done ? <Check size={11} className="text-white" /> : active ? (
                                <motion.div animate={{ scale: [0.8, 1.2, 0.8] }} transition={{ repeat: Infinity, duration: 0.8 }}>
                                  <div className="w-2 h-2 rounded-full" style={{ background: O }} />
                                </motion.div>
                              ) : <div className="w-1.5 h-1.5 rounded-full bg-white/20" />}
                            </div>
                            <span className="text-sm font-medium transition-colors" style={{ color: done ? "white" : active ? "#F0EDE8" : "rgba(255,255,255,0.3)" }}>{label}</span>
                            {done && <Check size={12} className="ml-auto" style={{ color: O }} />}
                          </motion.div>
                        );
                      })}
                    </div>
                  </motion.div>
                )}

                {/* ── Demo Step 2: Photo Ready ── */}
                {phase === "demo" && demoStep === 2 && (
                  <motion.div key="d2" {...fade} className="flex-1 flex flex-col min-h-0 overflow-hidden">
                    <div className="flex-1 relative overflow-hidden mx-4 mt-4 rounded-2xl" style={{ minHeight: 260 }}>
                      <img src={photoUrl || PERSON_IMG} alt="" className="w-full h-full object-cover object-top" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                      <motion.div className="absolute top-3 right-3" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.3, type: "spring" }}>
                        <div className="flex items-center gap-1.5 bg-green-500 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-lg"><CheckCircle size={11} /> {l("AI Verified ✓", "AI যাচাই ✓")}</div>
                      </motion.div>
                      <div className="absolute bottom-4 left-4 right-4">
                        <p className="text-white font-bold">{l("Your photo is ready!", "আপনার ছবি প্রস্তুত!")}</p>
                        <p className="text-white/60 text-sm mt-0.5">{l("Perfect! Now let's try on the product.", "চমৎকার! এখন পণ্যটি ট্রায়াল করুন।")}</p>
                        {selProduct && <p className="text-xs mt-1 font-medium" style={{ color: O }}>→ {selProduct.name[lang]}</p>}
                      </div>
                    </div>
                    <div className="px-4 pb-5 pt-3 flex gap-3 flex-shrink-0">
                      <button onClick={() => setDemoStep(0)} className="flex-shrink-0 px-4 py-3 rounded-xl border border-white/10 text-white/50 text-sm">{l("Back", "পিছনে")}</button>
                      <button onClick={() => setDemoStep(3)} className="flex-1 py-3 rounded-xl font-bold text-sm text-white flex items-center justify-center gap-2" style={{ background: O, boxShadow: `0 4px 20px ${O}35` }}>
                        <Shirt size={14} /> {l("Try On the Product", "পণ্যটি ট্রায়াল করুন")}
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* ── Demo Step 3: Try-On ── */}
                {phase === "demo" && demoStep === 3 && selProduct && (
                  <motion.div key="d3" {...fade} className="flex-1 flex flex-col min-h-0 overflow-hidden">
                    <div className="px-4 pt-3 pb-2 flex-shrink-0">
                      <div className="flex items-center gap-3 p-3 rounded-xl border border-white/8 bg-white/2">
                        <img src={selProduct.image} alt="" className="w-10 h-10 rounded-lg object-cover flex-shrink-0" />
                        <div className="flex-1">
                          <p className="text-white font-bold text-sm">{selProduct.name[lang]}</p>
                          <div className="flex items-center gap-2 mt-0.5"><StarRow n={Math.round(selProduct.rating)} size={9} /><span className="text-white/30 text-xs">{selProduct.reviews.toLocaleString()}</span></div>
                        </div>
                        <div className="text-right"><p className="font-extrabold" style={{ color: O }}>${selProduct.price}</p><p className="text-white/30 text-xs line-through">${selProduct.original}</p></div>
                      </div>
                    </div>
                    <div className="flex-1 relative overflow-hidden mx-4 rounded-2xl" style={{ minHeight: 220 }}>
                      {/* Person photo */}
                      <img src={photoUrl || PERSON_IMG} alt="" className="absolute inset-0 w-full h-full object-cover object-top" />
                      {/* Product overlay - multiply blend for white-bg product shots */}
                      <img src={selProduct.image} alt="" className="absolute inset-0 w-full h-full object-cover object-center opacity-75" style={{ mixBlendMode: "multiply" }} />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute top-3 right-3">
                        <div className="flex items-center gap-1.5 text-white text-xs font-bold px-2.5 py-1 rounded-full" style={{ background: O }}>
                          <Sparkles size={10} /> AI Try-On
                        </div>
                      </div>
                      <div className="absolute top-3 left-3">
                        <div className="w-10 h-10 rounded-full overflow-hidden border-2 shadow-lg" style={{ borderColor: O }}>
                          <img src={photoUrl || PERSON_IMG} alt="" className="w-full h-full object-cover object-top" />
                        </div>
                      </div>
                      <div className="absolute bottom-4 left-4 right-4">
                        <p className="text-white font-bold text-sm">{l("Virtual Try-On Result", "ভার্চুয়াল ট্রায়াল ফলাফল")}</p>
                        <p className="text-white/60 text-xs mt-0.5">{l("AI-powered personalised preview", "AI-চালিত ব্যক্তিগতকৃত প্রিভিউ")}</p>
                      </div>
                    </div>
                    <div className="px-4 pb-5 pt-3 flex gap-3 flex-shrink-0">
                      <button onClick={() => setDemoStep(2)} className="flex-shrink-0 px-4 py-3 rounded-xl border border-white/10 text-white/50 text-sm">{l("Back", "পিছনে")}</button>
                      <button onClick={() => setDemoStep(4)} className="flex-1 py-3 rounded-xl font-bold text-sm text-white flex items-center justify-center gap-2" style={{ background: O, boxShadow: `0 4px 20px ${O}35` }}>
                        {l("View Before / After", "আগে / পরে দেখুন")} <ArrowRight size={14} />
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* ── Demo Step 4: Before/After ── */}
                {phase === "demo" && demoStep === 4 && selProduct && (
                  <motion.div key="d4" {...fade} className="flex-1 flex flex-col min-h-0 overflow-hidden">
                    <div className="flex-1 relative overflow-hidden mx-4 mt-3 rounded-2xl cursor-col-resize select-none"
                      ref={containerRef}
                      onMouseDown={e => { dragging.current = true; updateSlider(e.clientX); }}
                      onMouseMove={e => { if (dragging.current) updateSlider(e.clientX); }}
                      onMouseUp={() => { dragging.current = false; }}
                      onMouseLeave={() => { dragging.current = false; }}
                      onTouchStart={e => { dragging.current = true; updateSlider(e.touches[0].clientX); }}
                      onTouchMove={e => { e.preventDefault(); if (dragging.current) updateSlider(e.touches[0].clientX); }}
                      onTouchEnd={() => { dragging.current = false; }}>
                      {/* After: product model */}
                      <img src={selProduct.model} alt="" className="absolute inset-0 w-full h-full object-cover object-top" />
                      {/* Before: user photo, clipped */}
                      <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}>
                        <img src={photoUrl || PERSON_IMG} alt="" className="w-full h-full object-cover object-top" />
                      </div>
                      {/* Labels */}
                      <div className="absolute top-3 left-3 pointer-events-none"><span className="bg-black/70 backdrop-blur-sm text-white text-xs font-semibold px-2.5 py-1 rounded-full">{l("You", "আপনি")}</span></div>
                      <div className="absolute top-3 right-3 pointer-events-none"><span className="text-white text-xs font-semibold px-2.5 py-1 rounded-full" style={{ background: O }}>{l("Try-On ✨", "ট্রায়াল ✨")}</span></div>
                      {/* Handle */}
                      <div className="absolute inset-y-0 flex items-center pointer-events-none" style={{ left: `${sliderPos}%`, transform: "translateX(-50%)" }}>
                        <div className="w-0.5 h-full bg-white/70" />
                        <div className="absolute w-9 h-9 bg-white rounded-full shadow-2xl flex items-center justify-center gap-0.5" style={{ boxShadow: `0 4px 20px rgba(0,0,0,0.5), 0 0 0 3px ${O}` }}>
                          <div className="w-0 h-0 border-t-[5px] border-b-[5px] border-r-[7px] border-t-transparent border-b-transparent" style={{ borderRightColor: O }} />
                          <div className="w-0 h-0 border-t-[5px] border-b-[5px] border-l-[7px] border-t-transparent border-b-transparent" style={{ borderLeftColor: O }} />
                        </div>
                      </div>
                      <motion.div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-black/60 backdrop-blur-sm text-white/70 text-[10px] px-2.5 py-1 rounded-full"
                        initial={{ opacity: 1 }} animate={{ opacity: 0 }} transition={{ delay: 2, duration: 1 }}>
                        {l("← Drag to compare →", "← টানুন তুলনা করতে →")}
                      </motion.div>
                    </div>
                    <div className="px-4 pb-5 pt-3 flex gap-3 flex-shrink-0">
                      <button onClick={() => setDemoStep(3)} className="flex-shrink-0 px-4 py-3 rounded-xl border border-white/10 text-white/50 text-sm">{l("Back", "পিছনে")}</button>
                      <button onClick={() => setDemoStep(5)} className="flex-1 py-3 rounded-xl font-bold text-sm text-white flex items-center justify-center gap-2" style={{ background: O, boxShadow: `0 4px 20px ${O}35` }}>
                        <ShoppingBag size={14} /> {l("Love it! Review & Buy", "পছন্দ হয়েছে! মতামত ও কেনাকাটা")}
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* ── Demo Step 5: Review & Buy ── */}
                {phase === "demo" && demoStep === 5 && selProduct && (
                  <motion.div key="d5" {...fade} className="flex-1 flex flex-col min-h-0 overflow-hidden">
                    {ordered ? (
                      <motion.div {...fade} className="flex-1 flex flex-col items-center justify-center px-6 py-8 gap-5 text-center">
                        <motion.div className="w-20 h-20 rounded-full flex items-center justify-center" style={{ background: `${O}20`, border: `2px solid ${O}` }}
                          initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 260 }}>
                          <Check size={36} style={{ color: O }} />
                        </motion.div>
                        <div>
                          <p className="text-white font-black text-2xl" style={{ fontFamily: "Outfit, sans-serif" }}>{l("Order Placed! 🎉", "অর্ডার সম্পন্ন! 🎉")}</p>
                          <p className="text-white/50 text-sm mt-2">{l("Your", "আপনার")} <span className="text-white font-semibold">{selProduct.name[lang]}</span> {l("is on the way to", "পাঠানো হচ্ছে")} <span className="text-white/70 font-medium">{user.name}</span></p>
                        </div>
                        <div className="w-full rounded-2xl border border-white/8 p-4 text-left space-y-2.5">
                          {[
                            [l("Order ID", "অর্ডার নং"), `#TRY-${Math.floor(Math.random() * 90000 + 10000)}`],
                            [l("Delivery to", "ডেলিভারি"), user.address.split(",")[0] || user.address],
                            [l("Contact", "যোগাযোগ"), user.phone],
                            [l("Amount", "পরিমাণ"), `$${selProduct.price}`],
                          ].map(([k, v]) => (
                            <div key={k} className="flex justify-between"><span className="text-white/35 text-xs">{k}</span><span className="text-white text-xs font-medium">{v}</span></div>
                          ))}
                        </div>
                        <button onClick={handleClose} className="w-full py-3 rounded-xl font-bold text-white text-sm" style={{ background: O }}>{l("Done ✓", "সম্পন্ন ✓")}</button>
                      </motion.div>
                    ) : (
                      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
                        {/* Product card */}
                        <div className="flex items-center gap-3 p-3 rounded-2xl border border-white/8 bg-white/2">
                          <img src={selProduct.image} alt="" className="w-14 h-14 rounded-xl object-cover flex-shrink-0" />
                          <div className="flex-1">
                            <p className="text-white font-bold text-sm">{selProduct.name[lang]}</p>
                            <div className="flex items-center gap-2 mt-1">
                              <span className="font-bold" style={{ color: O }}>${selProduct.price}</span>
                              <span className="text-white/25 line-through text-xs">${selProduct.original}</span>
                              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded" style={{ background: `${O}20`, color: O }}>-{selProduct.discount}%</span>
                            </div>
                          </div>
                        </div>

                        {/* Star rating */}
                        {!reviewed ? (
                          <div className="space-y-3">
                            <p className="text-white/70 text-sm font-semibold">{l("Rate your experience", "আপনার অভিজ্ঞতা রেট করুন")}</p>
                            <div className="flex gap-2">
                              {[1,2,3,4,5].map(s => (
                                <button key={s} onClick={() => setRating(s)} onMouseEnter={() => setHovered(s)} onMouseLeave={() => setHovered(0)} className="transition-transform active:scale-90">
                                  <Star size={32} style={{ color: s <= (hovered || rating) ? O : "rgba(255,255,255,0.15)", fill: s <= (hovered || rating) ? O : "transparent", filter: s <= (hovered || rating) ? `drop-shadow(0 0 6px ${O}80)` : "none", transition: "all 0.15s" }} />
                                </button>
                              ))}
                            </div>
                            {rating > 0 && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-xs" style={{ color: O }}>{["","😕 Poor","😐 Fair","😊 Good","😍 Great","🤩 Excellent!"][rating]}</motion.p>}
                            <textarea className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-3 text-white text-sm placeholder:text-white/25 focus:outline-none focus:border-[#FF5500]/50 resize-none h-20 transition-all"
                              placeholder={l("Write your experience... (optional)", "আপনার অভিজ্ঞতা লিখুন... (ঐচ্ছিক)")}
                              value={comment} onChange={e => setComment(e.target.value)} />
                            <button onClick={() => { if (rating > 0) setReviewed(true); }} disabled={rating === 0}
                              className="w-full py-2.5 rounded-xl text-sm font-bold transition-all"
                              style={{ background: rating > 0 ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.03)", color: rating > 0 ? "rgba(255,255,255,0.7)" : "rgba(255,255,255,0.2)", border: `1px solid ${rating > 0 ? "rgba(255,255,255,0.15)" : "rgba(255,255,255,0.05)"}` }}>
                              {l("Submit Review", "মতামত জমা দিন")}
                            </button>
                          </div>
                        ) : (
                          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-3">
                            <div className="flex items-center gap-2 p-3 rounded-xl bg-green-500/10 border border-green-500/20">
                              <CheckCircle size={15} className="text-green-400 flex-shrink-0" />
                              <span className="text-green-300 text-sm font-medium">{l("Review submitted! Thank you,", "মতামত জমা হয়েছে! ধন্যবাদ,")} {user.name.split(" ")[0]}!</span>
                            </div>
                            {comment && (
                              <div className="p-3.5 rounded-xl border border-white/8 bg-white/2">
                                <StarRow n={rating} size={11} />
                                <p className="text-white/60 text-xs mt-2 leading-relaxed">"{comment}"</p>
                                <p className="text-white/30 text-xs mt-1.5">— {user.name}</p>
                              </div>
                            )}
                          </motion.div>
                        )}

                        {/* Community reviews */}
                        <div className="space-y-2">
                          <p className="text-white/40 text-xs font-semibold uppercase tracking-wider">{l("What others say", "অন্যরা কী বলছেন")}</p>
                          {SAMPLE_REVIEWS.map((r, i) => (
                            <div key={i} className="p-3 rounded-xl border border-white/6 bg-white/2">
                              <div className="flex items-center gap-2 mb-1.5">
                                <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0" style={{ background: r.color }}>{r.name[0]}</div>
                                <div><p className="text-white text-xs font-semibold">{r.name}</p><StarRow n={r.rating} size={8} /></div>
                              </div>
                              <p className="text-white/45 text-xs leading-relaxed">"{r.comment[lang]}"</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    {!ordered && (
                      <div className="px-5 pb-5 pt-3 border-t border-white/5 flex-shrink-0">
                        <button onClick={() => setOrdered(true)} className="w-full py-3.5 rounded-xl font-bold text-white text-sm flex items-center justify-center gap-2"
                          style={{ background: `linear-gradient(135deg, ${O}, #FF8533)`, boxShadow: `0 6px 24px ${O}45` }}>
                          <ShoppingBag size={16} /> {l("Buy Now", "এখনই কিনুন")} — ${selProduct.price}
                        </button>
                        <p className="text-center text-white/20 text-xs mt-2">{l("Free delivery · Easy returns", "বিনামূল্যে ডেলিভারি · সহজ রিটার্ন")}</p>
                      </div>
                    )}
                  </motion.div>
                )}

              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ─── Nav ─────────────────────────────────────────────────────────────────────
function Nav({ lang, user, onLangToggle, onSignIn, onTrial, onLogout }: {
  lang: Lang; user: AuthUser | null;
  onLangToggle: () => void; onSignIn: () => void; onTrial: () => void; onLogout: () => void;
}) {
  const l = (e: string, b: string) => lang === "en" ? e : b;
  const [open, setOpen] = useState(false);
  const NAV_LINKS = [
    { label: l("Features", "ফিচার"), id: "features" },
    { label: l("Pricing", "মূল্য"), id: "pricing" },
    { label: l("Docs", "ডকস"), id: "how-it-works" },
    { label: l("Blog", "ব্লগ"), id: "blog" },
  ];
  return (
    <nav className="sticky top-0 z-50 border-b border-white/5 backdrop-blur-xl" style={{ background: `${BG}cc` }}>
      <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: O }}><Shirt size={14} className="text-white" /></div>
          <span className="font-extrabold text-white text-base tracking-tight" style={{ fontFamily: "Outfit, sans-serif" }}>TryOn<span style={{ color: O }}>AI</span></span>
        </div>
        <div className="hidden md:flex items-center gap-7 text-sm text-white/50 font-medium">
          {NAV_LINKS.map(({ label, id }) => (
            <button key={id} onClick={() => scrollTo(id)} className="hover:text-white transition-colors">{label}</button>
          ))}
        </div>
        <div className="hidden md:flex items-center gap-2">
          <button onClick={onLangToggle} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/10 text-white/50 hover:text-white hover:border-white/20 transition-colors text-xs font-bold" title="Toggle Language">
            <Globe size={13} /> {lang === "en" ? "বাং" : "EN"}
          </button>
          {user ? (
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-white/10 bg-white/3">
                <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white" style={{ background: O }}>{user.name[0]}</div>
                <span className="text-white/70 text-sm font-medium">{user.name.split(" ")[0]}</span>
              </div>
              <button onClick={onTrial} className="flex items-center gap-1.5 text-white text-sm font-bold px-4 py-2 rounded-xl transition-colors hover:opacity-90" style={{ background: O }}>
                {l("Try Now", "ট্রায়াল করুন")} <ArrowRight size={13} />
              </button>
              <button onClick={onLogout} className="text-white/30 hover:text-white/60 transition-colors text-xs px-2 py-2">✕</button>
            </div>
          ) : (
            <>
              <button onClick={onSignIn} className="text-sm text-white/50 hover:text-white transition-colors font-medium px-3 py-2">{l("Sign In", "সাইন ইন")}</button>
              <button onClick={onTrial} className="flex items-center gap-1.5 text-white text-sm font-bold px-4 py-2 rounded-xl" style={{ background: O }}>
                {l("Start Free", "শুরু করুন")} <ArrowRight size={13} />
              </button>
            </>
          )}
        </div>
        <div className="md:hidden flex items-center gap-2">
          <button onClick={onLangToggle} className="px-2 py-1 rounded border border-white/10 text-white/50 text-xs font-bold"><Globe size={12} /></button>
          <button className="text-white/60" onClick={() => setOpen(!open)}>{open ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
      </div>
      {open && (
        <div className="md:hidden border-t border-white/5 px-6 py-4 space-y-3" style={{ background: BG }}>
          {NAV_LINKS.map(({ label, id }) => (
            <button key={id} onClick={() => { scrollTo(id); setOpen(false); }} className="block w-full text-left text-sm text-white/60 hover:text-white py-1">{label}</button>
          ))}
          {user ? (
            <div className="space-y-2 pt-2">
              <p className="text-white/50 text-sm">👤 {user.name}</p>
              <button onClick={() => { setOpen(false); onTrial(); }} className="block w-full text-center text-white text-sm font-bold px-4 py-2.5 rounded-xl" style={{ background: O }}>{l("Start Trial", "ট্রায়াল শুরু করুন")}</button>
              <button onClick={() => { setOpen(false); onLogout(); }} className="block w-full text-center text-white/40 text-xs py-1">{l("Log Out", "লগআউট")}</button>
            </div>
          ) : (
            <>
              <button onClick={() => { setOpen(false); onSignIn(); }} className="block w-full text-left text-sm text-white/60 hover:text-white py-1">{l("Sign In", "সাইন ইন")}</button>
              <button onClick={() => { setOpen(false); onTrial(); }} className="block w-full text-center text-white text-sm font-bold px-4 py-2.5 rounded-xl mt-2" style={{ background: O }}>{l("Start Free Trial", "বিনামূল্যে ট্রায়াল")}</button>
            </>
          )}
        </div>
      )}
    </nav>
  );
}

// ─── Root App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [lang, setLang] = useState<Lang>("en");
  const [user, setUser] = useState<AuthUser | null>(null);
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "register">("login");
  const [trialOpen, setTrialOpen] = useState(false);
  const [pendingTrial, setPendingTrial] = useState(false);
  const [demoStep, setDemoStep] = useState(0);
  const [paused, setPaused] = useState(false);

  const l = (e: string, b: string) => lang === "en" ? e : b;

  useEffect(() => { document.documentElement.style.scrollBehavior = "smooth"; }, []);
  useEffect(() => {
    if (paused || trialOpen || authOpen) return;
    const t = setInterval(() => setDemoStep(p => (p + 1) % DEMO_STEPS.length), 2700);
    return () => clearInterval(t);
  }, [paused, trialOpen, authOpen]);

  const openAuth = (mode: "login" | "register", trial = false) => {
    setAuthMode(mode); setPendingTrial(trial); setAuthOpen(true);
  };
  const handleAuthSuccess = (u: AuthUser) => {
    setUser(u); setAuthOpen(false);
    if (pendingTrial) { setPendingTrial(false); setTimeout(() => setTrialOpen(true), 300); }
  };
  const handleStartTrial = () => {
    if (user) setTrialOpen(true);
    else openAuth("login", true);
  };

  const STATS_DATA = [
    { v: l("2,400+", "২,৪০০+"), label: l("Merchants", "মার্চেন্ট") },
    { v: l("38%", "৩৮%"),       label: l("Avg. conversion lift", "গড় রূপান্তর বৃদ্ধি") },
    { v: l("62%", "৬২%"),       label: l("Return rate drop", "রিটার্ন হ্রাস") },
    { v: l("4.9★", "৪.৯★"),    label: l("Merchant rating", "মার্চেন্ট রেটিং") },
  ];
  const FEATURES_DATA = [
    { icon: Zap,        title: l("One-Line Integration",   "এক লাইনে ইন্টিগ্রেশন"),  desc: l("Add a single script tag to your store. Works with Shopify, WooCommerce, and custom platforms.", "আপনার স্টোরে একটি স্ক্রিপ্ট ট্যাগ যোগ করুন। Shopify, WooCommerce-এ কাজ করে।") },
    { icon: BarChart3,  title: l("Conversion Analytics",  "রূপান্তর অ্যানালিটিক্স"), desc: l("See exactly which products get tried on and what converts — in real time.", "কোন পণ্য কতবার ট্রায়াল হচ্ছে এবং কী রূপান্তরিত হচ্ছে — রিয়েল টাইমে দেখুন।") },
    { icon: Shield,     title: l("Privacy First",         "গোপনীয়তা প্রথম"),          desc: l("Customer photos are processed on-device and never stored. Full GDPR compliance.", "গ্রাহকের ছবি ডিভাইসেই প্রসেস হয়, সংরক্ষিত হয় না। সম্পূর্ণ GDPR কমপ্লায়েন্ট।") },
    { icon: TrendingUp, title: l("Smart Recommendations", "স্মার্ট রেকমেন্ডেশন"),    desc: l("AI suggests complementary products based on style and try-on behaviour.", "AI স্টাইল ও ট্রায়াল আচরণের উপর ভিত্তি করে পরিপূরক পণ্য সাজেস্ট করে।") },
  ];
  const HOW_DATA = [
    { step: l("01","০১"), title: l("Embed the Widget",    "উইজেট এম্বেড করুন"),     desc: l("Copy one script tag into your product pages. Done in under 5 minutes.", "পণ্য পৃষ্ঠায় একটি স্ক্রিপ্ট ট্যাগ কপি করুন। ৫ মিনিটেরও কম সময়ে সম্পন্ন।") },
    { step: l("02","০২"), title: l("Upload Your Catalog", "ক্যাটালগ আপলোড করুন"),  desc: l("Connect your product images. Our AI segments every item automatically.", "আপনার পণ্যের ছবি সংযুক্ত করুন। AI স্বয়ংক্রিয়ভাবে প্রতিটি পণ্য বিশ্লেষণ করে।") },
    { step: l("03","০৩"), title: l("Watch Sales Grow",    "বিক্রি বাড়তে দেখুন"),    desc: l("Customers try before they buy — higher conversion, fewer returns.", "গ্রাহকরা কেনার আগে ট্রায়াল করেন — বেশি রূপান্তর, কম রিটার্ন।") },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground antialiased" style={{ fontFamily: "DM Sans, sans-serif" }}>
      <Nav lang={lang} user={user} onLangToggle={() => setLang(p => p === "en" ? "bn" : "en")} onSignIn={() => openAuth("login")} onTrial={handleStartTrial} onLogout={() => setUser(null)} />
      <AuthModal open={authOpen} mode={authMode} lang={lang} onClose={() => setAuthOpen(false)} onSuccess={handleAuthSuccess} />
      {user && <TrialModal open={trialOpen} user={user} lang={lang} onClose={() => setTrialOpen(false)} />}

      {/* Login required banner when trial opens without auth */}
      <AnimatePresence>
        {!user && trialOpen && (
          <motion.div className="fixed inset-0 z-[100] flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.8)" }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setTrialOpen(false)}>
            <motion.div className="w-full max-w-sm rounded-3xl p-8 text-center flex flex-col items-center gap-5" style={{ background: CARD, border: "1px solid rgba(255,255,255,0.08)" }}
              initial={{ scale: 0.95, y: 20, opacity: 0 }} animate={{ scale: 1, y: 0, opacity: 1 }} exit={{ scale: 0.95, y: 20, opacity: 0 }}
              onClick={e => e.stopPropagation()}>
              <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ background: `${O}20`, border: `1px solid ${O}40` }}>
                <Shirt size={28} style={{ color: O }} />
              </div>
              <div>
                <p className="text-white font-black text-xl" style={{ fontFamily: "Outfit, sans-serif" }}>{l("Login Required", "লগইন প্রয়োজন")}</p>
                <p className="text-white/50 text-sm mt-2">{l("Log in or register to start your free trial.", "বিনামূল্যে ট্রায়াল শুরু করতে লগইন বা নিবন্ধন করুন।")}</p>
              </div>
              <div className="flex flex-col gap-2 w-full">
                <button onClick={() => { setTrialOpen(false); openAuth("login", true); }} className="w-full py-3 rounded-xl font-bold text-white text-sm" style={{ background: O }}>{l("Log In to Try", "লগইন করে ট্রায়াল করুন")}</button>
                <button onClick={() => { setTrialOpen(false); openAuth("register", true); }} className="w-full py-3 rounded-xl font-bold text-sm border border-white/12 text-white/70 hover:text-white hover:border-white/20 transition-colors">{l("Create Free Account", "বিনামূল্যে অ্যাকাউন্ট তৈরি করুন")}</button>
                <button onClick={() => setTrialOpen(false)} className="text-white/30 text-xs hover:text-white/50 py-1">{l("Cancel", "বাতিল")}</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Hero ── */}
      <section className="max-w-6xl mx-auto px-6 pt-20 pb-24 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-7">
          <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide" style={{ background: `${O}1a`, border: `1px solid ${O}33`, color: O }}>
            <Sparkles size={12} /> {l("AI Virtual Try-On · For Merchants", "AI ভার্চুয়াল ট্রায়াল · মার্চেন্টদের জন্য")}
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-[3.25rem] font-black leading-[1.08] tracking-tight text-white" style={{ fontFamily: "Outfit, sans-serif" }}>
            {l("Your Customers Try.", "গ্রাহকরা ট্রায়াল করুক।")}<br />
            <span style={{ background: `linear-gradient(90deg, ${O} 0%, #FF8533 100%)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              {l("Your Sales Grow.", "বিক্রি বেড়ে যাক।")}
            </span>
          </h1>
          <p className="text-[#7A7589] text-base leading-relaxed max-w-md">
            {l("Give every shopper a fitting room — right inside your store. Virtual try-on powered by AI. No app download. No friction.", "প্রতিটি ক্রেতাকে একটি ফিটিং রুম দিন — আপনার দোকানেই। AI-চালিত ভার্চুয়াল ট্রায়াল। অ্যাপ লাগবে না।")}
          </p>
          <div className="flex flex-wrap gap-3">
            <button onClick={handleStartTrial} className="flex items-center gap-2 text-white font-bold px-6 py-3 rounded-xl text-sm shadow-xl transition-all hover:scale-105 active:scale-95" style={{ background: O, boxShadow: `0 8px 24px ${O}30` }}>
              {l("Start Free Trial", "বিনামূল্যে ট্রায়াল")} <ArrowRight size={15} />
            </button>
            <button onClick={() => scrollTo("how-it-works")} className="flex items-center gap-2 border border-white/10 hover:border-white/20 transition-colors text-white/60 hover:text-white font-semibold px-5 py-3 rounded-xl text-sm">
              <Play size={13} /> {l("Watch 2-min Demo", "২ মিনিটের ডেমো")}
            </button>
          </div>
          <div className="flex items-center gap-4 pt-1">
            <div className="flex -space-x-2">
              {["#FF8533","#FF5500","#CC4400","#FF9966","#E84D00"].map((c, i) => (
                <div key={i} className="w-8 h-8 rounded-full border-2 flex items-center justify-center text-[10px] font-bold text-white" style={{ background: c, borderColor: BG }}>{["R","M","S","A","K"][i]}</div>
              ))}
            </div>
            <div><StarRow n={5} size={11} /><p className="text-xs text-white/35 font-medium mt-0.5">{l("2,400+ merchants trust TryOnAI", "২,৪০০+ মার্চেন্ট TryOnAI বিশ্বাস করেন")}</p></div>
          </div>
        </div>

        {/* Phone Demo */}
        <div className="flex justify-center lg:justify-end items-center gap-6" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <div className="hidden sm:block"><StepFlow current={demoStep} onSelect={i => { setDemoStep(i); setPaused(true); }} lang={lang} /></div>
          <div className="relative">
            <div className="absolute inset-0 blur-3xl opacity-20 rounded-full" style={{ background: `radial-gradient(circle, ${O} 0%, transparent 70%)`, transform: "scale(1.4)" }} />
            <PhoneDemo step={demoStep} lang={lang} />
            <div className="flex justify-center gap-1.5 mt-4">
              {DEMO_STEPS.map((_, i) => (
                <button key={i} onClick={() => { setDemoStep(i); setPaused(true); }} className="rounded-full transition-all duration-300"
                  style={{ width: i === demoStep ? 20 : 6, height: 6, background: i === demoStep ? O : "rgba(255,255,255,0.15)" }} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="border-y border-white/5" style={{ background: "#0E0D14" }}>
        <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS_DATA.map(({ v, label }) => (
            <div key={label} className="text-center">
              <p className="text-3xl font-black text-white mb-1" style={{ fontFamily: "Outfit, sans-serif" }}>{v}</p>
              <p className="text-xs text-white/35 font-medium uppercase tracking-widest">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── How It Works ── */}
      <section id="how-it-works" className="max-w-6xl mx-auto px-6 py-24">
        <div className="text-center mb-14">
          <p className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color: O }}>{l("For Merchants", "মার্চেন্টদের জন্য")}</p>
          <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight" style={{ fontFamily: "Outfit, sans-serif" }}>
            {l("Setup in minutes.", "মিনিটেই সেটআপ।")} <span className="text-white/30">{l("Scale forever.", "সীমাহীনভাবে স্কেল।")}</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {HOW_DATA.map(({ step, title, desc }) => (
            <div key={step} className="relative rounded-2xl p-6 border border-white/6 hover:border-[#FF5500]/20 transition-all duration-300 group" style={{ background: CARD }}>
              <div className="text-[3rem] font-black leading-none mb-4" style={{ fontFamily: "Outfit, sans-serif", color: `${O}1f` }}>{step}</div>
              <h3 className="text-white font-bold text-base mb-2" style={{ fontFamily: "Outfit, sans-serif" }}>{title}</h3>
              <p className="text-white/40 text-sm leading-relaxed">{desc}</p>
              <ArrowUpRight size={16} className="absolute top-5 right-5 text-white/10 group-hover:text-[#FF5500]/50 transition-colors" />
            </div>
          ))}
        </div>
      </section>

      {/* ── Features ── */}
      <section id="features" className="max-w-6xl mx-auto px-6 pb-24">
        <div className="text-center mb-14">
          <p className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color: O }}>{l("Built for Scale", "স্কেলের জন্য তৈরি")}</p>
          <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight" style={{ fontFamily: "Outfit, sans-serif" }}>
            {l("Everything you need.", "সব কিছুই আছে।")} <span className="text-white/30">{l("Nothing you don't.", "অতিরিক্ত কিছু নেই।")}</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {FEATURES_DATA.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex gap-4 rounded-2xl p-6 border border-white/6 hover:border-[#FF5500]/15 transition-all duration-300 group" style={{ background: CARD }}>
              <div className="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center group-hover:bg-[#FF5500]/20 transition-colors" style={{ background: `${O}1a`, border: `1px solid ${O}25` }}>
                <Icon size={18} style={{ color: O }} />
              </div>
              <div><h3 className="text-white font-bold text-sm mb-1.5" style={{ fontFamily: "Outfit, sans-serif" }}>{title}</h3><p className="text-white/40 text-sm leading-relaxed">{desc}</p></div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Pricing ── */}
      <section id="pricing" className="max-w-6xl mx-auto px-6 pb-24">
        <div className="text-center mb-14">
          <p className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color: O }}>{l("Pricing", "মূল্য পরিকল্পনা")}</p>
          <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight" style={{ fontFamily: "Outfit, sans-serif" }}>{l("Simple, transparent pricing", "সহজ, স্বচ্ছ মূল্য")}</h2>
          <p className="text-white/40 text-sm mt-3">{l("Start free. Upgrade when you grow.", "বিনামূল্যে শুরু করুন। বড় হলে আপগ্রেড করুন।")}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PLANS.map((plan, i) => (
            <div key={i} className="relative rounded-2xl p-6 border flex flex-col transition-all duration-300"
              style={{ background: plan.highlighted ? `${O}0d` : CARD, border: `1px solid ${plan.highlighted ? `${O}40` : "rgba(255,255,255,0.06)"}`, boxShadow: plan.highlighted ? `0 0 40px ${O}15` : "none" }}>
              {plan.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="text-white text-xs font-bold px-3 py-1 rounded-full" style={{ background: O }}>{l("Most Popular", "সবচেয়ে জনপ্রিয়")}</span>
                </div>
              )}
              <div className="mb-4">
                <p className="text-white font-bold text-lg" style={{ fontFamily: "Outfit, sans-serif" }}>{plan.name[lang]}</p>
                <div className="flex items-end gap-1 mt-2">
                  <span className="text-3xl font-black text-white">{plan.price[lang]}</span>
                  {plan.period[lang] && <span className="text-white/40 text-sm pb-1">{plan.period[lang]}</span>}
                </div>
              </div>
              <div className="flex-1 space-y-2.5 mb-6">
                {plan.features[lang].map((f: string) => (
                  <div key={f} className="flex items-center gap-2.5">
                    <div className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: `${O}25` }}><Check size={9} style={{ color: O }} /></div>
                    <span className="text-white/60 text-sm">{f}</span>
                  </div>
                ))}
              </div>
              <button onClick={handleStartTrial} className="w-full py-3 rounded-xl font-bold text-sm transition-all hover:opacity-90 active:scale-95"
                style={{ background: plan.highlighted ? O : "rgba(255,255,255,0.06)", color: "white", border: plan.highlighted ? "none" : "1px solid rgba(255,255,255,0.12)" }}>
                {plan.cta[lang]}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* ── Blog ── */}
      <section id="blog" className="max-w-6xl mx-auto px-6 pb-24">
        <div className="text-center mb-14">
          <p className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color: O }}>{l("From the blog", "ব্লগ থেকে")}</p>
          <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight" style={{ fontFamily: "Outfit, sans-serif" }}>{l("Insights & Resources", "অন্তর্দৃষ্টি ও সম্পদ")}</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {BLOG_POSTS.map((post, i) => (
            <div key={i} className="rounded-2xl overflow-hidden border border-white/6 hover:border-[#FF5500]/15 transition-all duration-300 group cursor-pointer" style={{ background: CARD }}>
              <div className="h-40 overflow-hidden"><img src={post.img} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" /></div>
              <div className="p-5">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full" style={{ background: `${O}20`, color: O }}>{post.tag[lang]}</span>
                  <span className="text-white/25 text-[10px]">{post.date[lang]}</span>
                </div>
                <h3 className="text-white font-bold text-sm leading-snug mb-2 group-hover:text-[#FF8533] transition-colors" style={{ fontFamily: "Outfit, sans-serif" }}>{post.title[lang]}</h3>
                <p className="text-white/40 text-xs mt-1 flex items-center gap-1">{l("Read more →", "আরও পড়ুন →")}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <div className="relative rounded-3xl overflow-hidden px-8 py-14 text-center" style={{ background: "linear-gradient(135deg, #1a1018 0%, #1f100a 50%, #1a1018 100%)", border: `1px solid ${O}25` }}>
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 blur-3xl rounded-full" style={{ background: `${O}14` }} />
          <p className="text-xs font-bold tracking-widest uppercase mb-4 relative z-10" style={{ color: O }}>{l("Start Today — Free", "আজই শুরু করুন — বিনামূল্যে")}</p>
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4 relative z-10 tracking-tight" style={{ fontFamily: "Outfit, sans-serif" }}>
            {l("The demo you just saw?", "আপনি এইমাত্র যে ডেমোটি দেখলেন?")}<br />
            <span style={{ background: `linear-gradient(90deg, ${O} 0%, #FF8533 100%)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              {l("That's your store.", "এটাই আপনার দোকান।")}
            </span>
          </h2>
          <p className="text-white/40 text-sm mb-8 max-w-sm mx-auto leading-relaxed relative z-10">
            {l("Your customers will see exactly that flow. No explainers needed — the product sells itself.", "আপনার গ্রাহকরা ঠিক এই ফ্লো দেখবে। কোনো ব্যাখ্যা লাগবে না — পণ্যটি নিজেই বিক্রি হয়।")}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center relative z-10">
            <button onClick={handleStartTrial} className="inline-flex items-center justify-center gap-2 text-white font-bold px-8 py-3.5 rounded-xl text-sm transition-all hover:scale-105 active:scale-95" style={{ background: O, boxShadow: `0 6px 24px ${O}35` }}>
              {l("Start Free Trial", "বিনামূল্যে ট্রায়াল")} <ArrowRight size={15} />
            </button>
            <button className="inline-flex items-center justify-center gap-2 border border-white/10 hover:border-white/20 transition-colors text-white/60 hover:text-white font-semibold px-6 py-3.5 rounded-xl text-sm">
              {l("Talk to Sales", "সেলস টিমের সাথে কথা বলুন")}
            </button>
          </div>
          <p className="text-white/20 text-xs mt-5 relative z-10">{l("No credit card required · 14-day free trial", "কোনো ক্রেডিট কার্ড লাগবে না · ১৪ দিনের বিনামূল্যে ট্রায়াল")}</p>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-white/5 py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg flex items-center justify-center" style={{ background: O }}><Shirt size={11} className="text-white" /></div>
            <span className="font-extrabold text-white text-sm" style={{ fontFamily: "Outfit, sans-serif" }}>TryOn<span style={{ color: O }}>AI</span></span>
          </div>
          <p className="text-white/20 text-xs">© 2025 TryOnAI Inc. {l("All rights reserved.", "সর্বস্বত্ব সংরক্ষিত।")}</p>
          <div className="flex gap-5 text-xs text-white/25">
            {[l("Privacy","গোপনীয়তা"), l("Terms","শর্তাবলী"), l("Contact","যোগাযোগ")].map(t => (
              <a key={t} href="#" className="hover:text-white/60 transition-colors">{t}</a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
