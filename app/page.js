"use client";

import { useEffect } from "react";
import dynamic from "next/dynamic";

const Scene = dynamic(() => import("@/components/Scene"), { ssr: false });

const IG = "https://www.instagram.com/succes.tienda7/";

/* Fotos reales de productos */
const IMGS = {
  hellstarUniform:
    "https://images.stockx.com/images/Hellstar-Uniform-Hoodie-Black.jpg?fit=fill&bg=FFFFFF&w=700&h=500&fm=webp&auto=compress&q=90&dpr=2&trim=color",
  hellstarFlame:
    "https://images.stockx.com/images/Hellstar-Sports-Future-Flame-Hoodie-Black.jpg?fit=fill&bg=FFFFFF&w=700&h=500&fm=webp&auto=compress&q=90&dpr=2&trim=color",
  hellstarSport:
    "https://images.stockx.com/images/Hellstar-Sport-Logo-Hoodie-Black.jpg?fit=fill&bg=FFFFFF&w=700&h=500&fm=webp&auto=compress&q=90&dpr=2&trim=color",
  godspeedDenier:
    "https://images.stockx.com/images/Godspeed-Le-Denier-Hoodie-Blue.jpg?fit=fill&bg=FFFFFF&w=700&h=500&fm=webp&auto=compress&q=90&dpr=2&trim=color",
  godspeedChrome:
    "https://www.godspeednewyork.com/cdn/shop/files/13_d27fcff2-0cbc-4671-bdc0-1c70a40ca3c6.jpg?v=1755253677&width=800",
  godspeedChrome2:
    "https://www.godspeednewyork.com/cdn/shop/files/15_c90439d8-abbb-4280-9df1-dfc53fdeeb9d.jpg?v=1755253677&width=800",
  lvBag:
    "https://images.unsplash.com/photo-1691480288782-142b953cf664?q=80&w=800&auto=format&fit=crop",
  lvBag2:
    "https://images.unsplash.com/photo-1529025530948-67e8a5c69b58?q=80&w=800&auto=format&fit=crop",
  sneaker:
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800&auto=format&fit=crop",
};

const flotantes = [
  { src: IMGS.hellstarUniform, alt: "Hoodie Hellstar", cls: "cutout", style: { top: "16%", left: "3%", width: "240px", "--rot": "-7deg", animationDuration: "7s" } },
  { src: IMGS.godspeedDenier, alt: "Hoodie Godspeed", cls: "cutout", style: { top: "12%", right: "4%", width: "250px", "--rot": "6deg", animationDuration: "8.5s", animationDelay: "0.8s" } },
  { src: IMGS.hellstarFlame, alt: "Hoodie Hellstar Flame", cls: "cutout hide-m", style: { bottom: "10%", left: "7%", width: "220px", "--rot": "5deg", animationDuration: "9s", animationDelay: "1.6s" } },
  { src: IMGS.lvBag, alt: "Bolso Louis Vuitton", cls: "card hide-m", style: { bottom: "14%", right: "6%", width: "190px", height: "230px", "--rot": "8deg", animationDuration: "7.5s", animationDelay: "0.4s" } },
];

const categorias = [
  {
    img: IMGS.hellstarSport,
    name: "Ropa",
    desc: "Camisetas, hoodies y prendas exclusivas de las marcas más buscadas del streetwear.",
    tag: "Nuevos drops",
  },
  {
    img: IMGS.godspeedDenier,
    name: "Jiles & Chaquetas",
    desc: "Jiles y chaquetas con estilo premium para destacar en cualquier lugar.",
    tag: "Edición limitada",
  },
  {
    img: IMGS.sneaker,
    name: "Zapatos",
    desc: "Sneakers originales: Nike, Adidas y los modelos que todos quieren tener.",
    tag: "Originales",
    cover: true,
  },
  {
    img: IMGS.lvBag2,
    name: "Accesorios",
    desc: "Bolsos, gorras, gafas y todo lo que completa tu outfit exclusivo.",
    tag: "Complementa tu estilo",
    cover: true,
  },
];

const drops = [
  {
    brand: "Hellstar",
    img: IMGS.hellstarFlame,
    name: "Hellstar Collection",
    desc: "Las piezas más pedidas de la marca del momento. Stock limitado.",
  },
  {
    brand: "God Speed",
    img: IMGS.godspeedChrome,
    name: "God Speed Drop",
    desc: "Estilo pesado, calidad premium. Para los que marcan la diferencia.",
    cover: true,
  },
  {
    brand: "Louis Vuitton",
    img: IMGS.lvBag,
    name: "Louis Vuitton Select",
    desc: "Piezas icónicas de lujo para elevar cualquier outfit.",
    cover: true,
  },
];

const perks = [
  {
    num: "01",
    title: "Exclusividad Real",
    desc: "Prendas que no encuentras en cualquier tienda. Drops limitados y piezas seleccionadas.",
  },
  {
    num: "02",
    title: "Calidad Garantizada",
    desc: "Trabajamos solo con productos originales y de la mejor calidad.",
  },
  {
    num: "03",
    title: "Atención Directa",
    desc: "Escríbenos por Instagram y te asesoramos para armar tu outfit completo.",
  },
];

export default function Home() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        }),
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <main>
      {/* NAV */}
      <nav className="nav">
        <a href="#" className="nav-logo">
          SUCCES <span>STORE</span>
        </a>
        <div className="nav-links">
          <a href="#categorias">Colección</a>
          <a href="#drops">Drops</a>
          <a href="#nosotros">Nosotros</a>
          <a href={IG} target="_blank" rel="noreferrer" className="nav-cta">
            Instagram
          </a>
        </div>
      </nav>

      {/* HERO */}
      <header className="hero">
        <Scene />
        <div className="garment-layer" aria-hidden="true">
          {flotantes.map((f) => (
            <div key={f.src} className={`garment ${f.cls}`} style={f.style}>
              <img src={f.src} alt={f.alt} loading="eager" />
            </div>
          ))}
        </div>
        <div className="hero-content">
          <span className="hero-eyebrow">Streetwear · Exclusividad · Estilo</span>
          <h1 className="hero-title">
            SUCCES
            <br />
            <span className="gold">STORE</span>
          </h1>
          <p className="hero-sub">La Tienda de Ropa Exclusiva</p>
          <div className="hero-cta-row">
            <a href="#categorias" className="btn btn-gold">
              Ver Colección
            </a>
            <a href={IG} target="_blank" rel="noreferrer" className="btn btn-ghost">
              @succes.tienda7
            </a>
          </div>
        </div>
        <div className="hero-scroll">Desliza ↓</div>
      </header>

      {/* BRAND MARQUEE */}
      <div className="marquee">
        <div className="marquee-track">
          {[0, 1].map((k) => (
            <span key={k}>
              {["HELLSTAR", "GOD SPEED", "LOUIS VUITTON", "NIKE", "ADIDAS", "SUCCES STORE"].map(
                (b) => (
                  <span key={b}>
                    {b} <span className="gold-dot">✦</span>
                  </span>
                )
              )}
            </span>
          ))}
        </div>
      </div>

      {/* CATEGORIES */}
      <section id="categorias" className="section">
        <p className="section-eyebrow reveal">Nuestra colección</p>
        <h2 className="section-title reveal">Todo para tu estilo</h2>
        <p className="section-desc reveal">
          Ropa, jiles, zapatos y accesorios seleccionados pieza por pieza para
          que siempre vistas diferente.
        </p>
        <div className="cat-grid">
          {categorias.map((c) => (
            <article key={c.name} className="cat-card reveal">
              <div className={`cat-img${c.cover ? " cover" : ""}`}>
                <img src={c.img} alt={c.name} loading="lazy" />
              </div>
              <h3>{c.name}</h3>
              <p>{c.desc}</p>
              <span className="cat-tag">{c.tag} →</span>
            </article>
          ))}
        </div>
      </section>

      {/* DROPS */}
      <section id="drops" className="section drops" style={{ maxWidth: "none" }}>
        <div className="section" style={{ padding: 0 }}>
          <p className="section-eyebrow reveal">Lo más buscado</p>
          <h2 className="section-title reveal">Drops Exclusivos</h2>
          <p className="section-desc reveal">
            Las marcas que definen el streetwear, disponibles en Succes Store.
          </p>
          <div className="drop-grid">
            {drops.map((d) => (
              <article key={d.name} className="drop-card reveal">
                <div className={`drop-visual${d.cover ? " cover" : ""}`}>
                  <img src={d.img} alt={d.name} loading="lazy" />
                </div>
                <div className="drop-info">
                  <span className="drop-brand">{d.brand}</span>
                  <h3>{d.name}</h3>
                  <p>{d.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section id="nosotros" className="section">
        <p className="section-eyebrow reveal">¿Por qué nosotros?</p>
        <h2 className="section-title reveal">Más que una tienda</h2>
        <p className="section-desc reveal">
          En Succes Store no vendemos solo ropa: vendemos la seguridad de vestir
          exclusivo.
        </p>
        <div className="perks">
          {perks.map((p) => (
            <div key={p.num} className="perk reveal">
              <span className="perk-num">{p.num}</span>
              <h4>{p.title}</h4>
              <p>{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="section final-cta" style={{ maxWidth: "none" }}>
        <p className="section-eyebrow reveal">¿Listo para destacar?</p>
        <h2 className="section-title reveal">
          Tu próximo outfit te está esperando
        </h2>
        <p
          className="section-desc reveal"
          style={{ margin: "0 auto 40px", textAlign: "center" }}
        >
          Escríbenos por Instagram y pregunta por disponibilidad, tallas y
          envíos.
        </p>
        <div className="hero-cta-row reveal" style={{ marginTop: 0 }}>
          <a href={IG} target="_blank" rel="noreferrer" className="btn btn-gold">
            Ir a Instagram
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <span>
          © {new Date().getFullYear()} Succes Store — La Tienda de Ropa
          Exclusiva
        </span>
        <span>
          Síguenos:{" "}
          <a href={IG} target="_blank" rel="noreferrer">
            @succes.tienda7
          </a>
        </span>
      </footer>
    </main>
  );
}
