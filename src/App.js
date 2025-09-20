import React, { useMemo, useState } from "react";
import { 
  FaLinkedin, FaGoogle, FaMicrosoft, FaRobot, FaBrain, 
  FaGraduationCap, FaPaintBrush, FaRupeeSign, FaPalette,
  FaBolt, FaLock, FaTools, FaMapMarkerAlt,
  FaWhatsapp, FaTelegram, FaInstagram, FaBitcoin, FaUniversity, FaPaypal, FaEnvelope,
  FaMoon, FaSun
} from "react-icons/fa";

const BRAND = "Careerboosttools";
const WHATSAPP = "+916392129749";
const WA_LINK = `https://wa.me/${WHATSAPP}`;
const WA_COMMUNITY = "https://chat.whatsapp.com/LvOoa1vKA0u0lsFRx2ZYVh?mode=ems_copy_t";
const EMAIL = "subscriptionspremiums@gmail.com";
const TELEGRAM = "https://t.me/linkedin_man";
const INSTAGRAM = "https://instagram.com/careerboost_tips";
const TAGLINE = "Unlock your potential. Affordable premiums.";

// Simple text-based logo
const LOGO_ICON = (
  <div className="h-10 w-10 rounded-md bg-emerald-600 text-white font-bold flex items-center justify-center shadow">
    CB
  </div>
);

const ALL_PRODUCTS = [
  { title: "LinkedIn Career Premium (3 Months)", subtitle: "Professional • Subscription", price: "1250", usd: "14", icon: "linkedin" },
  { title: "LinkedIn Business Premium (3 Months)", subtitle: "Professional • Subscription", price: "1350", usd: "15", icon: "linkedin" },
  { title: "LinkedIn Sales Navigator Premium (3 Months)", subtitle: "Professional • Subscription", price: "1800", usd: "20", icon: "linkedin" },
  { title: "LinkedIn Business Premium (12 Months)", subtitle: "Professional • Subscription", price: "6570", usd: "73", icon: "linkedin" },
  { title: "ChatGPT Plus (3 Months)", subtitle: "AI & Tools • Subscription", price: "1800", usd: "20", icon: "robot" },
  { title: "Perplexity (1 Year)", subtitle: "AI & Tools • Subscription", price: "1350", usd: "15", icon: "brain" },
  { title: "Coursera (1 Year)", subtitle: "Learning • Subscription", price: "1620", usd: "18", icon: "graduation" },
  { title: "Office 365 (1 Year)", subtitle: "Microsoft • Subscription", price: "1980", usd: "22", icon: "microsoft" },
  { title: "Adobe Creative Cloud (1 Year)", subtitle: "Adobe • Subscription", price: "3600", usd: "40", icon: "adobe" },
  { title: "Canva Pro (1 Year)", subtitle: "Design • Subscription", price: "1200", usd: "13.5", icon: "canva" },
  { title: "Canva Education (1 Year)", subtitle: "Design • Subscription", price: "600", usd: "6.5", icon: "canva" },
];

const renderIcon = (icon, size = "text-xl") => {
  if (icon === "linkedin") return <FaLinkedin className={`text-blue-700 ${size}`} />;
  if (icon === "robot") return <FaRobot className={`text-emerald-600 ${size}`} />;
  if (icon === "brain") return <FaBrain className={`text-purple-600 ${size}`} />;
  if (icon === "graduation") return <FaGraduationCap className={`text-indigo-600 ${size}`} />;
  if (icon === "microsoft") return <FaMicrosoft className={`text-red-500 ${size}`} />;
  if (icon === "adobe") return <FaPaintBrush className={`text-pink-600 ${size}`} />;
  if (icon === "canva") return <FaPalette className={`text-green-500 ${size}`} />;
  if (icon === "google") return <FaGoogle className={`text-emerald-600 ${size}`} />;
  return null;
};

export default function CareerboosttoolsClone() {
  const [query, setQuery] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  const filtered = useMemo(() => {
    return ALL_PRODUCTS.filter((x) =>
      !query ? true : x.title.toLowerCase().includes(query.toLowerCase())
    );
  }, [query]);

  const bgClass = darkMode ? "bg-slate-900 text-white" : "bg-[#f7f8fb] text-slate-900";
  const cardClass = darkMode ? "bg-slate-800 text-white" : "bg-white text-slate-900";
  const headerClass = darkMode ? "bg-slate-800 text-white" : "bg-white text-slate-900";
  const footerClass = darkMode ? "bg-slate-800 text-white border-t border-slate-700" : "bg-white border-t border-slate-200 text-slate-700";
  const inputClass = darkMode ? "bg-slate-700 text-white placeholder-gray-300" : "bg-white text-slate-900 placeholder-gray-500";

  return (
    <div className={`min-h-screen font-sans ${bgClass}`}>
      {/* Header */}
      <header className={`sticky top-0 z-30 ${headerClass} backdrop-blur shadow-sm`}>
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {LOGO_ICON}
            <div>
              <div className="font-extrabold text-lg">{BRAND}</div>
              <div className="text-sm opacity-80 font-medium">{TAGLINE}</div>
            </div>
          </div>
          <nav className="hidden md:flex gap-6 text-sm font-semibold items-center">
            <a href="#home">Home</a>
            <a href="#products">Products</a>
            <a href="#services">Services</a>
            <a href="#about">About</a>
            <a href="#contact" className="px-3 py-1 rounded-lg bg-emerald-600 text-white">Contact</a>
            <button onClick={() => setDarkMode(!darkMode)} className="ml-4 px-3 py-1 rounded-lg border flex items-center gap-2">
              {darkMode ? <FaSun /> : <FaMoon />} {darkMode ? "Light" : "Dark"}
            </button>
          </nav>
        </div>
      </header>

      {/* Notice */}
      <div className="bg-gradient-to-r from-yellow-200 via-yellow-300 to-yellow-400 text-yellow-900 text-center py-3 text-base font-extrabold shadow-md animate-pulse">
        🎉 Buy More • Save More! — Get EXTRA DISCOUNTS on Bulk Orders 🎉
      </div>

      {/* Products */}
      <section id="products" className="mx-auto max-w-6xl px-4 pt-10">
        <h2 className="text-3xl font-extrabold mb-4">Products</h2>
        <input
          placeholder="Search product name…"
          className={`w-full rounded-lg border border-slate-200 px-4 py-2 mb-6 font-medium ${inputClass}`}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item, idx) => (
            <div key={idx} className={`${cardClass} rounded-2xl p-5 shadow-lg hover:shadow-2xl transition transform hover:-translate-y-1`}>
              <div className="flex items-start gap-3">
                <div>{renderIcon(item.icon)}</div>
                <div>
                  <h3 className="font-bold leading-snug text-lg">{item.title}</h3>
                  <div className="text-sm opacity-80 font-medium">{item.subtitle}</div>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <div className="font-bold text-base"><FaRupeeSign className="inline"/> {item.price} / USD {item.usd}</div>
                <a href={WA_LINK} target="_blank" rel="noreferrer" className="bg-emerald-500 hover:bg-emerald-600 text-black text-sm px-3 py-2 rounded-lg font-bold shadow-md">Buy on WhatsApp</a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Info Section - 4 Cards */}
      <section id="info" className="mx-auto max-w-6xl px-4 pt-12 grid md:grid-cols-2 gap-6 lg:grid-cols-4">
        <div className={`${cardClass} rounded-2xl p-6 shadow`}>
          <h3 className="text-2xl font-extrabold mb-3">Our Services</h3>
          <ul className="list-disc pl-5 space-y-2 font-medium">
            <li>Website Design & Development</li>
            <li>SEO (on-page, technical, local)</li>
            <li>Troubleshooting (Remote & On-site*)</li>
          </ul>
        </div>

        <div className={`${cardClass} rounded-2xl p-6 shadow`}>
          <h3 className="text-2xl font-extrabold mb-3">About Us</h3>
          <p className="leading-relaxed font-medium">
            We’ve been serving thousands of happy customers — providing reliable software licenses,
            premium subscriptions, and expert IT services. Our mission is simple: great value, instant
            activation, and friendly support.
          </p>
        </div>

        <div className={`${cardClass} rounded-2xl p-6 shadow`}>
          <h3 className="text-2xl font-extrabold mb-3">Payment Options</h3>
          <ul className="space-y-3 font-medium">
            <li className="flex items-center gap-2"><FaBitcoin className="text-orange-500"/> Crypto (USDT, BTC, ETH, etc)</li>
            <li className="flex items-center gap-2"><FaUniversity className="text-blue-600"/> Bank Transfers</li>
            <li className="flex items-center gap-2"><FaPaypal className="text-sky-600"/> PayPal (fees may apply)</li>
            <li className="flex items-center gap-2"><FaRupeeSign className="text-green-600"/> UPI (GooglePay/PhonePe, etc)</li>
          </ul>
        </div>

        <div id="contact" className={`${cardClass} rounded-2xl p-6 shadow`}>
          <h3 className="text-2xl font-extrabold mb-3">Contact Us</h3>
          <div className="space-y-3 font-medium">
            <p className="font-bold">{BRAND}</p>
            <p>India</p>

            <a className="inline-flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-lg shadow hover:bg-green-600 font-bold" href={WA_LINK} target="_blank" rel="noreferrer">
              <FaWhatsapp/> {WHATSAPP}
            </a>

            <a className="inline-flex items-center gap-2 bg-emerald-600 text-white px-4 py-2 rounded-lg shadow hover:bg-emerald-700 font-bold" href={WA_COMMUNITY} target="_blank" rel="noreferrer">
              <FaWhatsapp/> Join WhatsApp Community
            </a>

            <a className="inline-flex items-center gap-2 bg-sky-500 text-white px-4 py-2 rounded-lg shadow hover:bg-sky-600 font-bold" href={TELEGRAM} target="_blank" rel="noreferrer">
              <FaTelegram/> Telegram
            </a>

            <a className="inline-flex items-center gap-2 bg-pink-500 text-white px-4 py-2 rounded-lg shadow hover:bg-pink-600 font-bold" href={INSTAGRAM} target="_blank" rel="noreferrer">
              <FaInstagram/> Instagram
            </a>

            <a className="inline-flex items-center gap-2 bg-indigo-500 text-white px-4 py-2 rounded-lg shadow hover:bg-indigo-600 font-bold" href={`mailto:${EMAIL}`} target="_blank" rel="noreferrer">
              <FaEnvelope/> Email Us
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={footerClass}>
        <div className="mx-auto max-w-6xl px-4 py-6 text-sm flex flex-col md:flex-row justify-between items-center font-medium">
          <div>© 2025 {BRAND}. All rights reserved.</div>
          <div className="opacity-80">{TAGLINE}</div>
        </div>
      </footer>

      {/* Floating WhatsApp */}
      <a href={WA_LINK} target="_blank" rel="noreferrer" className="fixed bottom-6 right-6 h-14 w-14 rounded-full bg-emerald-600 shadow-lg flex items-center justify-center text-white text-2xl hover:bg-emerald-700">✆</a>
    </div>
  );
}
