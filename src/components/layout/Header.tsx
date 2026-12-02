/** Sticky yellow header: menu button, desktop nav, centered logo and Shopify cart button. */
import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, ShoppingBag } from "lucide-react";
import { useShopify } from "@/lib/shopify";
import { Logo } from "./Logo";
import { MainNav } from "./MainNav";
import { MobileMenu } from "./MobileMenu";

/** Hides on scroll down and returns on scroll up. */
export function Header() {
  const { count, available, openCart } = useShopify();
  const [menu, setMenu] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [bounce, setBounce] = useState(0);
  const prevCount = useRef(count);
  useEffect(() => {
    if (count > prevCount.current) setBounce((b) => b + 1);
    prevCount.current = count;
  }, [count]);
  useEffect(() => {
    let last = window.scrollY, raf = 0;
    const run = () => {
      raf = 0;
      const y = window.scrollY;
      setScrolled(y > 12);
      if (Math.abs(y - last) > 6) { setHidden(y > last && y > 160); last = y; }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(run); };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);
  return (
    <header className="site-header" data-hidden={hidden && !menu} data-scrolled={scrolled}>
      <div className="site-header__inner">
        <button type="button" className="icon-button btn-fx site-header__menu" onClick={() => setMenu(true)} aria-label="Open menu" aria-expanded={menu} aria-controls="mobile-menu">
          <Menu className="icon-md" />
        </button>
        <MainNav />
        <Link to="/" className="site-header__logo" aria-label="Solenne home"><Logo /></Link>
        <button type="button" className="icon-button btn-fx site-header__cart" onClick={openCart} disabled={!available} title={available ? "Open cart" : "Coming soon"} aria-label={`Open cart, ${count} items`}>
          <ShoppingBag key={bounce} className={bounce > 0 ? "icon-md cart-bounce" : "icon-md"} />
          {count > 0 && <span className="cart-count">{count}</span>}
        </button>
      </div>
      {menu && <MobileMenu onClose={() => setMenu(false)} />}
    </header>
  );
}
