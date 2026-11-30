import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { IconSearch, IconCart, IconMenu, IconX } from "../utils/icons";
import { products } from "../data/products";
import CONF from "../config";
import "./Header.css";

const NAV_LINKS = [
  { label: "Shop",        to: "/shop" },
  { label: "WADFOW",      to: "/brand/wadfow" },
  { label: "INCO",        to: "/brand/inco" },
  { label: "About",       to: "/about" },
  { label: "Contact",     to: "/contact" },
  { label: "Track Order", to: "/track-order" },
];

export default function Header() {
  const { count, setIsOpen } = useCart();
  const navigate = useNavigate();

  const [query,       setQuery]       = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [mobileOpen,  setMobileOpen]  = useState(false);
  const [searchOpen,  setSearchOpen]  = useState(false);
  const searchRef = useRef(null);

  useEffect(() => {
    if (!query.trim()) { setSuggestions([]); return; }
    const q = query.toLowerCase();
    setSuggestions(
      products.filter(p =>
        p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q)
      ).slice(0, 5)
    );
  }, [query]);

  useEffect(() => {
    function handler(e) {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setSuggestions([]);
      }
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  function handleSearch(e) {
    e.preventDefault();
    if (!query.trim()) return;
    navigate(`/search?q=${encodeURIComponent(query.trim())}`);
    setQuery(""); setSuggestions([]); setSearchOpen(false);
  }

  return (
    <header className="header">
      <div className="header-inner">
        {/* Logo */}
        <Link to="/" className="header-logo">
          <span className="header-logo-icon">🔧</span>
          <span className="header-logo-text">{CONF.storeName}</span>
        </Link>

        {/* Desktop nav */}
        <nav className="header-nav">
          {NAV_LINKS.map(l => (
            <Link key={l.to} to={l.to} className="header-nav-link">{l.label}</Link>
          ))}
        </nav>

        {/* Search bar (desktop) */}
        <div className="header-search" ref={searchRef}>
          <form onSubmit={handleSearch}>
            <div className="header-search-box">
              <IconSearch />
              <input
                type="search"
                placeholder="Search tools…"
                value={query}
                onChange={e => setQuery(e.target.value)}
                onFocus={() => query && setSuggestions(
                  products.filter(p => p.name.toLowerCase().includes(query.toLowerCase())).slice(0,5)
                )}
              />
            </div>
          </form>
          {suggestions.length > 0 && (
            <div className="header-suggestions">
              {suggestions.map(p => (
                <Link
                  key={p.id}
                  to={`/product/${p.id}`}
                  className="header-suggestion-item"
                  onClick={() => { setQuery(""); setSuggestions([]); }}
                >
                  <span className="suggestion-brand">{p.brand}</span>
                  <span>{p.name}</span>
                  <span className="suggestion-price">PKR {p.price.toLocaleString()}</span>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Right actions */}
        <div className="header-actions">
          <button
            className="header-icon-btn header-search-toggle"
            onClick={() => setSearchOpen(v => !v)}
            aria-label="Search"
          >
            <IconSearch />
          </button>
          <button
            className="header-icon-btn header-cart-btn"
            onClick={() => setIsOpen(true)}
            aria-label={`Cart (${count})`}
          >
            <IconCart />
            {count > 0 && <span className="header-cart-badge">{count}</span>}
          </button>
          <button
            className="header-icon-btn header-menu-btn"
            onClick={() => setMobileOpen(v => !v)}
            aria-label="Menu"
          >
            {mobileOpen ? <IconX /> : <IconMenu />}
          </button>
        </div>
      </div>

      {/* Mobile search */}
      {searchOpen && (
        <div className="header-mobile-search">
          <form onSubmit={handleSearch}>
            <div className="header-search-box">
              <IconSearch />
              <input
                type="search"
                placeholder="Search tools…"
                value={query}
                onChange={e => setQuery(e.target.value)}
                autoFocus
              />
            </div>
          </form>
        </div>
      )}

      {/* Mobile nav */}
      {mobileOpen && (
        <nav className="header-mobile-nav">
          {NAV_LINKS.map(l => (
            <Link
              key={l.to} to={l.to}
              className="header-mobile-link"
              onClick={() => setMobileOpen(false)}
            >
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
