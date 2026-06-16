import { useMemo, useEffect, useState } from "react";
import { MOCK_SERVICES } from "./data/mockServices";
import { useFilters } from "./hooks/useFilters";
import { FilterPanel } from "./components/FilterPanel";
import { ListingGrid } from "./components/ListingGrid";
import styles from "./App.module.css";

function App() {
  const { filters, setFilter, resetFilters, isFiltered } = useFilters();
  const [loading, setLoading] = useState(true);

  // Simulate loading delay for realistic UX
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(t);
  }, []);

  const filteredServices = useMemo(() => {
    return MOCK_SERVICES.filter((s) => {
      if (filters.route && s.route !== filters.route) return false;
      if (filters.containerType && s.containerType !== filters.containerType) return false;
      if (s.priceUSD < filters.minPrice || s.priceUSD > filters.maxPrice) return false;
      return true;
    });
  }, [filters]);

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <div className={styles.logoRow}>
            <svg className={styles.logoMark} viewBox="0 0 32 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M2 15 L8 8 L24 8 L30 15 L2 15Z" stroke="currentColor" strokeWidth="1.5" fill="none" />
              <rect x="12" y="3" width="8" height="5" stroke="currentColor" strokeWidth="1.5" fill="none" />
              <path d="M2 18 Q16 13 30 18" stroke="currentColor" strokeWidth="1.5" fill="none" />
            </svg>
            <span className={styles.logoName}>CoastalShip</span>
            <span className={styles.logoBadge}>Marketplace</span>
          </div>
          <p className={styles.headerSub}>Freight services for SME importers across West Africa &amp; Europe</p>
        </div>
      </header>

      <main className={styles.main}>
        <div className={styles.layout}>
          <FilterPanel
            filters={filters}
            onFilterChange={setFilter}
            onReset={resetFilters}
            isFiltered={isFiltered}
            resultCount={filteredServices.length}
            totalCount={MOCK_SERVICES.length}
          />
          <section className={styles.listingSection} aria-label="Shipping services listing">
            <div className={styles.listingHeader}>
              <h1 className={styles.listingTitle}>
                {loading ? "Loading services…" : `${filteredServices.length} Services Available`}
              </h1>
              {isFiltered && !loading && (
                <span className={styles.filterActive}>Filtered</span>
              )}
            </div>
            <ListingGrid
              services={filteredServices}
              loading={loading}
              isFiltered={isFiltered}
              onReset={resetFilters}
            />
          </section>
        </div>
      </main>

      <footer className={styles.footer}>
        <span>CoastalShip Logistics &copy; 2025</span>
        <span>Lagos · Accra · Rotterdam</span>
      </footer>
    </div>
  );
}

export default App;
