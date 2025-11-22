"use client";
import React, { useState, useEffect } from "react";

export default function AresChocolateWebsite() {
  const [scrollY, setScrollY] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  // Track scrolling for navbar
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);

      // detect active section
      const sections = ["home", "products", "about", "quality", "contact"];
      for (const sec of sections) {
        const element = document.getElementById(sec);
        if (!element) continue;

        const rect = element.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.45 && rect.bottom >= 150) {
          setActiveSection(sec);
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: "smooth",
      });
    }
  };

  const products = [
    {
      id: 1,
      name: "ChefMate Compound",
      desc: "Premium chocolate compound untuk profesional",
      color: "from-amber-900 to-amber-700",
    },
    {
      id: 2,
      name: "Chocolate Paste",
      desc: "Pasta cokelat berkualitas tinggi",
      color: "from-orange-900 to-orange-700",
    },
    {
      id: 3,
      name: "Chocolate Sprinkles",
      desc: "Hiasan cokelat untuk dekorasi sempurna",
      color: "from-yellow-900 to-yellow-700",
    },
    {
      id: 4,
      name: "Chocolate Glaze",
      desc: "Glazur cokelat mengkilap premium",
      color: "from-red-900 to-red-700",
    },
    {
      id: 5,
      name: "Cocoa Powder",
      desc: "Bubuk kakao murni berkualitas",
      color: "from-stone-800 to-stone-600",
    },
    {
      id: 6,
      name: "Cracker Balls",
      desc: "Bola renyah berlapis cokelat",
      color: "from-amber-800 to-amber-600",
    },
  ];

  const certifications = ["FDA", "ISO 22000", "HALAL MUI", "BPOM"];

  return (
    <div className="min-h-screen bg-stone-950 text-white overflow-x-hidden">
      {/* ---------------------- NAVBAR ---------------------- */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500
          ${
            scrollY > 50
              ? "bg-stone-950/90 backdrop-blur-xl shadow-lg"
              : "bg-transparent"
          }
        `}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* LOGO */}
          <div
            className="flex items-center gap-3 cursor-pointer"
            onClick={() => scrollTo("home")}
          >
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center font-bold text-xl shadow-lg shadow-amber-500/30">
              A
            </div>
            <div>
              <span className="text-xl font-bold bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
                ARES
              </span>
              <span className="text-xs block text-stone-400 tracking-widest">
                CHOCOLATE
              </span>
            </div>
          </div>

          {/* DESKTOP MENU */}
          <div className="hidden md:flex items-center gap-8">
            {[
              { name: "Home", id: "home" },
              { name: "Products", id: "products" },
              { name: "About", id: "about" },
              // { name: "Quality", id: "quality" },
              { name: "Contact", id: "contact" },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`text-sm transition-colors relative group
                  ${
                    activeSection === item.id
                      ? "text-amber-400"
                      : "text-stone-300 hover:text-amber-400"
                  }
                `}
              >
                {item.name}
                <span
                  className={`absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-amber-400 to-orange-500 transition-all
                  ${
                    activeSection === item.id
                      ? "w-full"
                      : "w-0 group-hover:w-full"
                  }
                `}
                />
              </button>
            ))}
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden w-10 h-10 rounded-xl bg-stone-800 flex items-center justify-center"
          >
            <div className="space-y-1.5">
              <span
                className={`block w-6 h-0.5 bg-amber-400 transition-all ${
                  menuOpen ? "rotate-45 translate-y-2" : ""
                }`}
              />
              <span
                className={`block w-6 h-0.5 bg-amber-400 transition-all ${
                  menuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block w-6 h-0.5 bg-amber-400 transition-all ${
                  menuOpen ? "-rotate-45 -translate-y-2" : ""
                }`}
              />
            </div>
          </button>
        </div>

        {/* MOBILE MENU PANEL */}
        <div
          className={`md:hidden transition-all duration-500 overflow-hidden bg-stone-900/95 backdrop-blur-xl ${
            menuOpen ? "max-h-96" : "max-h-0"
          }`}
        >
          <div className="px-6 pt-4 pb-6 space-y-4">
            {[
              { name: "Home", id: "home" },
              { name: "Products", id: "products" },
              { name: "About", id: "about" },
              // { name: "Quality", id: "quality" },
              { name: "Contact", id: "contact" },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="block text-left w-full py-2 text-stone-300 text-lg font-semibold hover:text-amber-400"
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* ================= HERO SECTION ================= */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center overflow-hidden pt-28"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-stone-950 via-amber-950/20 to-stone-950" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/30 mb-6 shadow-md">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-xs sm:text-sm text-amber-400 uppercase tracking-[0.2em]">
              Premium Indonesian Chocolate Manufacturer
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6">
            <span className="block">Crafting</span>
            <span className="block bg-gradient-to-r from-amber-400 via-orange-500 to-amber-600 bg-clip-text text-transparent">
              Excellence
            </span>
            <span className="block">in Chocolate</span>
          </h1>

          <p className="max-w-2xl mx-auto text-stone-400 text-lg sm:text-xl mb-10">
            PT. Ares Kusuma Raya – manufaktur cokelat terkemuka Indonesia dengan
            standar internasional.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-600 rounded-2xl font-semibold hover:scale-105 transition-all">
              Explore Products
            </button>
            <button className="px-8 py-4 border border-stone-700 rounded-2xl hover:bg-amber-500/10 transition-all">
              Watch Video
            </button>
          </div>
        </div>
      </section>

      {/* ================= PRODUCTS ================= */}
      <section id="products" className="py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-stone-950 via-amber-950/5 to-stone-950" />
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-amber-400 text-sm font-semibold tracking-widest">
              OUR PRODUCTS
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6">
              Premium Chocolate{" "}
              <span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
                Collection
              </span>
            </h2>
            <p className="text-stone-400 max-w-2xl mx-auto">
              Dibuat dengan bahan baku berkualitas tinggi dan teknologi modern
              dari Eropa.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <div
                key={product.id}
                className="group relative p-8 rounded-3xl bg-gradient-to-br from-stone-900 to-stone-900/50 border border-stone-800 hover:border-amber-500/30 transition-all overflow-hidden cursor-pointer"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${product.color} opacity-0 group-hover:opacity-10 transition-opacity`}
                />

                <div className="relative z-10">
                  <div
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${product.color} flex items-center justify-center mb-6`}
                  >
                    <svg
                      className="w-8 h-8"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="white"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.5"
                        d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                      />
                    </svg>
                  </div>

                  <h3 className="text-xl font-bold mb-2 group-hover:text-amber-400 transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-stone-400 text-sm mb-4">{product.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= ABOUT / QUALITY ================= */}
      <section id="about" className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-amber-900/20 via-stone-950 to-orange-900/20" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-amber-400 text-sm font-semibold tracking-widest">
              WHY CHOOSE US
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-8">
              Quality You Can{" "}
              <span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
                Trust
              </span>
            </h2>

            <div className="space-y-6">
              {[
                {
                  icon: "🏭",
                  title: "German Technology",
                  desc: "Mesin produksi canggih dari Jerman & Swiss",
                },
                {
                  icon: "🔬",
                  title: "Quality Control",
                  desc: "QC profesional dengan standar ketat",
                },
                {
                  icon: "🌍",
                  title: "Global Standards",
                  desc: "Sertifikasi FDA, ISO 22000, HALAL MUI",
                },
                {
                  icon: "👨‍🍳",
                  title: "Expert Support",
                  desc: "Konsultan teknis siap membantu",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex gap-5 p-5 rounded-2xl bg-stone-900/50 border border-stone-800 hover:border-amber-500/30 transition-colors"
                >
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-amber-500/20 to-orange-500/20 flex items-center justify-center text-2xl">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">{item.title}</h4>
                    <p className="text-stone-400 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square rounded-3xl bg-gradient-to-br from-amber-900/30 to-orange-900/30 border border-amber-500/20 flex items-center justify-center">
              <div className="text-center">
                <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center mb-6 shadow-lg">
                  <span className="text-5xl font-bold">A</span>
                </div>
                <h3 className="text-2xl font-bold">PT. Ares Kusuma Raya</h3>
                <p className="text-stone-400 mt-2">Mahaghora Group</p>

                <div className="flex justify-center gap-3 mt-6 flex-wrap">
                  {certifications.map((c, i) => (
                    <span
                      key={i}
                      className="px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section id="contact" className="py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-900/30 via-stone-950 to-orange-900/30" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Ready to{" "}
            <span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
              Partner
            </span>{" "}
            With Us?
          </h2>
          <p className="text-xl text-stone-400 mb-10">
            Hubungi tim kami untuk konsultasi dan dapatkan katalog lengkap.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="px-10 py-5 bg-gradient-to-r from-amber-500 to-orange-600 rounded-2xl font-bold hover:scale-105 transition-all">
              Contact Us
            </button>
            <button className="px-10 py-5 rounded-2xl border border-amber-500/30 font-bold hover:bg-amber-500/10 transition-all">
              Download Catalog
            </button>
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="py-16 border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center font-bold">
                  A
                </div>
                <span className="font-bold text-lg">ARES CHOCOLATE</span>
              </div>
              <p className="text-stone-400 text-sm">
                Premium chocolate manufacturer based in Gresik, East Java,
                Indonesia.
              </p>
            </div>

            {[
              {
                title: "Products",
                links: ["ChefMate", "Chocolate Paste", "Sprinkles", "Glaze"],
              },
              {
                title: "Company",
                links: ["About Us", "Quality", "Careers", "News"],
              },
              {
                title: "Contact",
                links: [
                  "Gresik, East Java",
                  "info@areschocolate.com",
                  "+62 xxx xxxx",
                ],
              },
            ].map((col, i) => (
              <div key={i}>
                <h4 className="font-bold mb-4 text-amber-400">{col.title}</h4>
                <ul className="space-y-2">
                  {col.links.map((link, j) => (
                    <li key={j}>
                      <a
                        href="#"
                        className="text-stone-400 text-sm hover:text-white transition-colors"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="pt-8 border-t border-stone-800 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-stone-500 text-sm">
              © 2025 PT. Ares Kusuma Raya. All rights reserved.
            </p>
            <div className="flex gap-4">
              {["facebook", "instagram", "linkedin"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="w-10 h-10 rounded-xl bg-stone-800 hover:bg-amber-500/20 flex items-center justify-center transition-colors"
                >
                  <span className="text-xs uppercase text-stone-400">
                    {s[0]}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
