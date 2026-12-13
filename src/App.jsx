import React, { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, ShoppingBag, Menu as MenuIcon, X, Instagram, MoveUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import HeroBurger from "./HeroBurger";

gsap.registerPlugin(ScrollTrigger);

const photos = {
  burger: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1500&q=90",
  pizza: "https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=1300&q=90",
  fries: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=1200&q=90",
  pasta: "https://images.unsplash.com/photo- pasta-placeholder?auto=format&fit=crop&w=1200&q=90",
  ingredients: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1600&q=90",
  tomatoes: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?auto=format&fit=crop&w=900&q=85",
  basil: "https://images.unsplash.com/photo-1618375569909-3c8616cf7733?auto=format&fit=crop&w=900&q=85"
};

const dishes = [
  { n:"01", name:"The Signature Burger", type:"THE HOUSE ICON", desc:"Dry-aged beef, slow-melted cheddar, garden lettuce, our secret house sauce.", price:"₹ 349", image:photos.burger, cls:"dish-large" },
  { n:"02", name:"Napoli Truffle Pizza", type:"WOOD-FIRED", desc:"San Marzano tomato, fior di latte, shaved black truffle, fresh basil.", price:"₹ 429", image:photos.pizza, cls:"dish-tall" },
  { n:"03", name:"Golden Parmesan Fries", type:"THE PERFECT SIDE", desc:"Hand-cut potatoes, aged parmesan, rosemary salt, truffle aioli.", price:"₹ 189", image:photos.fries, cls:"dish-small" },
  { n:"04", name:"Creamy Alfredo Pasta", type:"MADE TO ORDER", desc:"Silky parmesan cream, cracked pepper, fresh herbs and a little indulgence.", price:"₹ 329", image:"https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=1200&q=90", cls:"dish-wide" }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const heroRef = useRef(null);
  const burgerRef = useRef(null);

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    let raf;
    const tick = (time) => { lenis.raf(time); raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.lagSmoothing(0);

    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });

    const ctx = gsap.context(() => {
      gsap.from(".hero-kicker, .hero-title .line, .hero-copy, .hero-actions", {
        y: 38, opacity: 0, duration: 1, stagger: 0.13, ease: "power3.out", delay: 0.15
      });
      gsap.to(".hero-food", {
        y: 150, rotate: 9, scale: 0.82, ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 }
      });
      gsap.to(".hero-orbit", {
        rotate: 45, ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 }
      });
      gsap.utils.toArray(".reveal").forEach((el) => {
        gsap.from(el, { y: 55, opacity: 0, duration: 1, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 86%", once: true } });
      });
      gsap.utils.toArray(".dish").forEach((el, i) => {
        gsap.from(el.querySelector(".dish-image"), {
          y: 70, opacity: 0, scale: 0.94, duration: 1.1, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 82%", once: true }, delay: i * 0.06
        });
      });
      gsap.to(".pizza-image", {
        rotate: 18, scale: 1.12, ease: "none",
        scrollTrigger: { trigger: ".pizza-scene", start: "top bottom", end: "bottom top", scrub: 1 }
      });
      gsap.to(".ingredient-photo", {
        yPercent: -14, ease: "none",
        scrollTrigger: { trigger: ".ingredients", start: "top bottom", end: "bottom top", scrub: 1 }
      });
    }, heroRef);

    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      window.removeEventListener("scroll", onScroll);
      ctx.revert();
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);
  return (
    <main ref={heroRef}>
      <header className={`nav ${scrolled ? "nav-scrolled" : ""}`}>
        <a className="brand" href="#home" onClick={closeMenu}>bite<span>bliss</span><i>®</i></a>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {[["Home","#home"],["Our story","#story"],["Menu","#menu"],["Experience","#experience"],["Contact","#contact"]].map(([t,h]) =>
            <a key={t} href={h} onClick={closeMenu}>{t}</a>
          )}
        </nav>
        <div className="nav-right">
          <a href="#menu" className="bag-link"><ShoppingBag size={16} strokeWidth={1.5}/><span>0</span></a>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <MenuIcon/>}</button>
        </div>
      </header>

      <section className="hero" id="home">
        <div className="hero-grain"></div>
        <div className="hero-topline"><span>INDEPENDENT FOOD CULTURE · EST. 2024</span><span>ALL GOOD THINGS, MADE FRESH</span></div>
        <div className="hero-copy-wrap">
          <div className="hero-kicker"><span className="tiny-dot"></span> A LITTLE MORE THAN A MEAL</div>
          <h1 className="hero-title"><span className="line">NOT JUST FOOD.</span><span className="line italic">AN <em>EXPERIENCE.</em></span></h1>
          <p className="hero-copy">Where extraordinary ingredients<br/>meet unforgettable flavors.</p>
          <div className="hero-actions">
            <a className="button button-dark" href="#experience">EXPLORE THE EXPERIENCE <ArrowUpRight size={16}/></a>
            <a className="text-link" href="#menu">DISCOVER OUR MENU <span>↘</span></a>
          </div>
        </div>
        <div className="hero-food-wrap" ref={burgerRef}>
          <div className="hero-orbit orbit-one"></div><div className="hero-orbit orbit-two"></div>
          <HeroBurger />
          <span className="food-stamp">100%<br/>BLISS</span>
          <div className="float-note note-one">01 / THE SIGNATURE<br/><b>HOUSE BURGER</b></div>
          <div className="float-note note-two">FRESHLY MADE<br/>NEVER RUSHED</div>
          <span className="seed seed-a">✳</span><span className="seed seed-b">✦</span><span className="seed seed-c">✳</span>
        </div>
        <div className="hero-bottom"><span>SCROLL TO FEEL THE FLAVOR <ArrowDown size={14}/></span><span>25° 18'  N — 82° 58' E</span><span>01 / 06</span></div>
      </section>

      <section className="manifesto dark-section" id="story">
        <div className="section-meta light-meta"><span>01 — OUR PHILOSOPHY</span><span>THE ART OF A GOOD BITE</span></div>
        <div className="manifesto-grid">
          <div className="manifesto-heading reveal"><p className="eyebrow">A NOTE FROM OUR KITCHEN</p><h2>WE BELIEVE<br/>GREAT FOOD<br/><i>IS AN ART.</i></h2></div>
          <div className="manifesto-visual reveal">
            <img src={photos.ingredients} alt="Fresh ingredients arranged for cooking"/>
            <span className="image-caption">THE BEAUTY IS IN THE DETAILS — FIG. 01</span>
          </div>
          <div className="manifesto-copy reveal"><span className="gold-rule"></span><p>Every ingredient has a story. Every flavor has a purpose. We bring them together to create something extraordinary.</p><a href="#experience" className="circle-link">OUR<br/>STORY <ArrowUpRight size={18}/></a></div>
        </div>
        <div className="marquee"><div>GOOD FOOD IS A FEELING <span>✳</span> GOOD FOOD IS A FEELING <span>✳</span> GOOD FOOD IS A FEELING <span>✳</span></div></div>
      </section>

      <section className="menu-section" id="menu">
        <div className="section-meta"><span>02 — THE MENU</span><span>THOUGHTFULLY SOURCED · BEAUTIFULLY MADE</span></div>
        <div className="menu-heading reveal"><p className="eyebrow">A FEW HOUSE FAVORITES</p><h2>CRAFTED<br/><i>TO CRAVE.</i></h2><p className="menu-intro">Not made to fit in. Made to stand out.<br/>Meet the flavors that started it all.</p></div>
        <div className="dish-grid">
          {dishes.map(d => <article className={`dish ${d.cls}`} key={d.n}>
            <div className="dish-image"><img src={d.image} alt={d.name}/><span className="dish-number">{d.n}</span><span className="dish-arrow"><ArrowUpRight/></span></div>
            <div className="dish-info"><div><p className="eyebrow">{d.type}</p><h3>{d.name}</h3><p className="dish-desc">{d.desc}</p></div><strong>{d.price}</strong></div>
          </article>)}
        </div>
        <div className="menu-bottom"><span>THE MENU CHANGES WITH THE SEASONS.</span><a href="#contact" className="under-link">VIEW THE FULL MENU <ArrowUpRight size={15}/></a></div>
      </section>

      <section className="pizza-scene dark-section" id="experience">
        <div className="section-meta light-meta"><span>03 — THE EXPERIENCE</span><span>MADE WITH INTENTION</span></div>
        <div className="pizza-copy reveal"><p className="eyebrow">SOME THINGS TAKE TIME</p><h2>MADE WITH PASSION.<br/><i>SERVED WITH PERFECTION.</i></h2></div>
        <div className="pizza-visual"><div className="pizza-halo"></div><img className="pizza-image" src={photos.pizza} alt="Freshly baked artisan pizza"/><span className="pizza-tag tag-left">WOOD-FIRED<br/>TO PERFECTION</span><span className="pizza-tag tag-right">A SLICE OF<br/>THE GOOD LIFE</span></div>
        <div className="pizza-foot"><span>FRESH DOUGH · 48 HOUR PROOF</span><span>MADE TO BE SHARED (OR NOT)</span></div>
      </section>

      <section className="ingredients">
        <div className="section-meta"><span>04 — THE GOOD STUFF</span><span>NOTHING TO HIDE</span></div>
        <div className="ingredients-layout">
          <div className="ingredients-title reveal"><p className="eyebrow">FROM THE EARTH, WITH LOVE</p><h2>REAL<br/>INGREDIENTS.<br/><i>UNREAL<br/>FLAVORS.</i></h2><p>We keep it honest. Seasonal produce, beautiful ingredients, and a whole lot of care in every single bite.</p><a className="under-link" href="#menu">OUR PROMISE <ArrowUpRight size={15}/></a></div>
          <div className="ingredient-photo"><img src={photos.tomatoes} alt="Fresh tomatoes and ingredients"/><span className="ingredient-label label-a">01 / SUN-RIPENED TOMATOES</span><span className="ingredient-label label-b">GROWN WITH PATIENCE.</span></div>
          <div className="ingredient-side"><img src={photos.basil} alt="Fresh green herbs"/><p>GOOD FOOD STARTS<br/>WITH GOOD SOURCING.</p><span>✳</span></div>
        </div>
        <div className="ingredient-list"><span>BASIL</span><i>✳</i><span>HEIRLOOM TOMATOES</span><i>✳</i><span>AGED CHEESE</span><i>✳</i><span>EXTRA VIRGIN OLIVE OIL</span></div>
      </section>

      <section className="offer">
        <div className="offer-grain"></div><div className="section-meta light-meta"><span>05 — A LITTLE SOMETHING</span><span>GOOD THINGS COME TO THOSE WHO ORDER</span></div>
        <div className="offer-content reveal"><p className="eyebrow">A WARM WELCOME FROM US</p><h2>GOOD TASTE.<br/><i>BETTER DEALS.</i></h2><p className="offer-text">Get 25% off your first order.<br/>Consider it a little nudge towards bliss.</p><a className="button button-ivory" href="#contact">CLAIM YOUR OFFER <ArrowUpRight size={16}/></a></div>
        <div className="offer-food"><img src={photos.fries} alt="Golden parmesan fries"/><span>25<span>%</span></span></div>
        <div className="offer-foot"><span>YOUR FIRST BITE IS ON US.</span><span>USE CODE: FIRSTBITE</span></div>
      </section>

      <section className="testimonials">
        <div className="section-meta"><span>06 — KIND WORDS</span><span>THE FEELING IS MUTUAL</span></div>
        <div className="testimonial-wrap reveal"><p className="eyebrow">DON'T JUST TAKE OUR WORD FOR IT</p><span className="quote-mark">“</span><blockquote>It's the kind of food that makes you pause mid-conversation just to appreciate that first bite.</blockquote><div className="reviewer"><div className="avatar">AM</div><div><b>ANANYA M.</b><span>REGULAR SINCE DAY ONE</span></div><div className="stars">★★★★★</div></div></div>
        <div className="testimonial-bottom"><span>MADE WITH LOVE. LOVED IN RETURN.</span><span>01 — 03</span></div>
      </section>

      <section className="final-cta dark-section" id="contact">
        <div className="section-meta light-meta"><span>07 — YOUR TABLE IS WAITING</span><span>COME HUNGRY. LEAVE HAPPY.</span></div>
        <div className="final-grid">
          <div className="final-copy reveal"><p className="eyebrow">THIS IS YOUR SIGN</p><h2>LET YOUR<br/>CRAVINGS<br/><i>TAKE OVER.</i></h2><a className="button button-ivory" href="mailto:hello@bitebliss.example">ORDER SOMETHING AMAZING <ArrowUpRight size={16}/></a></div>
          <div className="final-image"><img src={photos.burger} alt="BiteBliss signature burger"/><span className="final-seal">BITE<br/>INTO<br/>BLISS</span></div>
        </div>
        <footer className="footer">
          <div className="footer-top"><a className="footer-brand" href="#home">bite<span>bliss</span><i>®</i></a><p>GOOD FOOD. GOOD MOOD.<br/>NO COMPROMISES.</p><a className="newsletter" href="mailto:hello@bitebliss.example">GET THE GOOD STUFF IN YOUR INBOX <ArrowUpRight size={16}/></a></div>
          <div className="footer-bottom"><span>© 2026 BITEBLISS STUDIO</span><div><a href="#story">OUR STORY</a><a href="#menu">MENU</a><a href="#contact">CONTACT</a><a href="#contact"><Instagram size={15}/> INSTAGRAM</a></div><a href="#home">BACK TO TOP ↑</a></div>
        </footer>
      </section>
    </main>
  );
}

export default App;