import { useState } from "react";
import type { FilterState } from "../types";
import { ALL_ROUTES, ALL_CONTAINER_TYPES, PRICE_BOUNDS } from "../data/mockServices";
import styles from "./FilterPanel.module.css";

interface FilterPanelProps {
  filters: FilterState;
  onFilterChange: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void;
  onReset: () => void;
  isFiltered: boolean;
  resultCount: number;
  totalCount: number;
}

export function FilterPanel({
  filters,
  onFilterChange,
  onReset,
  isFiltered,
  resultCount,
  totalCount,
}: FilterPanelProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const filterContent = (
    <div className={styles.filterContent}>
      {/* Route filter */}
      <div className={styles.filterGroup}>
        <label className={styles.filterLabel} htmlFor="route-select">
          Route
        </label>
        <select
          id="route-select"
          className={styles.select}
          value={filters.route}
          onChange={(e) => onFilterChange("route", e.target.value)}
        >
          <option value="">All Routes</option>
          {ALL_ROUTES.map((route) => (
            <option key={route} value={route}>
              {route}
            </option>
          ))}
        </select>
      </div>

      {/* Container type filter */}
      <div className={styles.filterGroup}>
        <label className={styles.filterLabel} htmlFor="container-select">
          Container Type
        </label>
        <select
          id="container-select"
          className={styles.select}
          value={filters.containerType}
          onChange={(e) => onFilterChange("containerType", e.target.value)}
        >
          <option value="">All Types</option>
          {ALL_CONTAINER_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      {/* Price range */}
      <div className={styles.filterGroup}>
        <div className={styles.priceLabelRow}>
          <label className={styles.filterLabel}>Price Range</label>
          <span className={styles.priceDisplay}>
            ${filters.minPrice.toLocaleString()} – ${filters.maxPrice.toLocaleString()}
          </span>
        </div>
        <div className={styles.rangeGroup}>
          <label className={styles.rangeLabel} htmlFor="min-price">
            Min
          </label>
          <input
            id="min-price"
            type="range"
            className={styles.range}
            min={PRICE_BOUNDS.min}
            max={PRICE_BOUNDS.max}
            step={100}
            value={filters.minPrice}
            onChange={(e) => {
              const val = Number(e.target.value);
              if (val <= filters.maxPrice) onFilterChange("minPrice", val);
            }}
          />
          <label className={styles.rangeLabel} htmlFor="max-price">
            Max
          </label>
          <input
            id="max-price"
            type="range"
            className={styles.range}
            min={PRICE_BOUNDS.min}
            max={PRICE_BOUNDS.max}
            step={100}
            value={filters.maxPrice}
            onChange={(e) => {
              const val = Number(e.target.value);
              if (val >= filters.minPrice) onFilterChange("maxPrice", val);
            }}
          />
        </div>
      </div>

      {/* Reset */}
      {isFiltered && (
        <button className={styles.resetBtn} onClick={onReset}>
          Clear filters
        </button>
      )}
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className={styles.sidebar}>
        <div className={styles.sidebarHeader}>
          <h2 className={styles.panelTitle}>Filters</h2>
          <span className={styles.resultCount}>
            {resultCount}/{totalCount}
          </span>
        </div>
        {filterContent}
      </aside>

      {/* Mobile filter bar */}
      <div className={styles.mobileBar}>
        <div className={styles.mobileBarTop}>
          <span className={styles.resultCountMobile}>
            {resultCount} of {totalCount} services
          </span>
          <button
            className={`${styles.mobileToggle} ${mobileOpen ? styles.mobileToggleOpen : ""}`}
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-filters"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M2 4h12M4 8h8M6 12h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            Filters
            {isFiltered && <span className={styles.filterDot} />}
          </button>
        </div>

        {mobileOpen && (
          <div id="mobile-filters" className={styles.mobileDrawer}>
            {filterContent}
          </div>
        )}
      </div>
    </>
  );
}
