import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { getAllProducts, categories } from "../data/products";
import ProductCard from "../components/ProductCard";
import "./Shop.css";

const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "price-asc",  label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "newest",     label: "Newest First" },
  { value: "name",       label: "Name A–Z" },
];

export default function Shop() {
  const [params, setParams] = useSearchParams();
  const [sort, setSort] = useState("featured");
  const [sideOpen, setSideOpen] = useState(false);

  const selectedBrand    = params.get("brand") || "";
  const selectedCategory = params.get("category") || "";
  const minPrice = Number(params.get("min") || 0);
  const maxPrice = Number(params.get("max") || 999999);

  const setParam = (key, val) => {
    const p = new URLSearchParams(params);
    if (val) p.set(key, val); else p.delete(key);
    setParams(p);
  };

  const all = useMemo(() => getAllProducts(), []);

  const filtered = useMemo(() => {
    let list = [...all];
    if (selectedBrand)    list = list.filter(p => p.brand.toLowerCase() === selectedBrand.toLowerCase());
    if (selectedCategory) list = list.filter(p => p.category === selectedCategory);
    if (minPrice > 0)     list = list.filter(p => p.price >= minPrice);
    if (maxPrice < 999999) list = list.filter(p => p.price <= maxPrice);
    switch (sort) {
      case "price-asc":  return list.sort((a,b) => a.price - b.price);
      case "price-desc": return list.sort((a,b) => b.price - a.price);
      case "newest":     return list.sort((a,b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
      case "name":       return list.sort((a,b) => a.name.localeCompare(b.name));
      default:           return list.sort((a,b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }
  }, [all, selectedBrand, selectedCategory, minPrice, maxPrice, sort]);

  const clearFilters = () => {
    setParams({});
    setSort("featured");
  };
  const hasFilters = selectedBrand || selectedCategory || minPrice > 0 || maxPrice < 999999;

  return (
    <div className="shop-page">
      <div className="shop-toolbar">
        <div className="shop-toolbar-left">
          <button className="btn btn-outline btn-sm shop-filter-btn" onClick={() => setSideOpen(o => !o)}>
            ☰ Filters
          </button>
          <span className="shop-count">{filtered.length} products</span>
          {hasFilters && (
            <button className="btn-link shop-clear" onClick={clearFilters}>✕ Clear filters</button>
          )}
        </div>
        <div className="shop-toolbar-right">
          <select className="shop-sort-sel" value={sort} onChange={e => setSort(e.target.value)}>
            {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>
      </div>

      <div className="shop-layout">
        {/* Sidebar */}
        <aside className={`shop-sidebar ${sideOpen ? "shop-sidebar--open" : ""}`}>
          <div className="shop-sidebar-header">
            <strong>Filters</strong>
            <button className="shop-sidebar-close" onClick={() => setSideOpen(false)}>✕</button>
          </div>

          <div className="filter-group">
            <p className="filter-label">Brand</p>
            {["WADFOW","INCO"].map(b => (
              <label key={b} className="filter-radio">
                <input
                  type="radio" name="brand"
                  checked={selectedBrand === b}
                  onChange={() => setParam("brand", selectedBrand === b ? "" : b)}
                />
                {b}
              </label>
            ))}
            {selectedBrand && (
              <button className="btn-link filter-clear" onClick={() => setParam("brand","")}>Clear</button>
            )}
          </div>

          <div className="filter-group">
            <p className="filter-label">Category</p>
            {categories.map(c => (
              <label key={c.slug} className="filter-radio">
                <input
                  type="radio" name="cat"
                  checked={selectedCategory === c.slug}
                  onChange={() => setParam("category", selectedCategory === c.slug ? "" : c.slug)}
                />
                {c.name}
              </label>
            ))}
            {selectedCategory && (
              <button className="btn-link filter-clear" onClick={() => setParam("category","")}>Clear</button>
            )}
          </div>

          <div className="filter-group">
            <p className="filter-label">In Stock Only</p>
            <label className="filter-radio">
              <input
                type="checkbox"
                checked={params.get("instock") === "1"}
                onChange={e => setParam("instock", e.target.checked ? "1" : "")}
              />
              Show in-stock items
            </label>
          </div>
        </aside>

        {/* Grid */}
        <main>
          {filtered.length === 0 ? (
            <div className="shop-empty">
              <p>No products found matching your filters.</p>
              <button className="btn btn-primary btn-sm" onClick={clearFilters}>Clear Filters</button>
            </div>
          ) : (
            <div className="shop-grid">
              {filtered.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </main>
      </div>

      {sideOpen && <div className="shop-overlay" onClick={() => setSideOpen(false)} />}
    </div>
  );
}
