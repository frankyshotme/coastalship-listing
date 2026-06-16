import type { ShippingService } from "../types";
import { ShippingCard } from "./ShippingCard";
import styles from "./ListingGrid.module.css";

interface ListingGridProps {
  services: ShippingService[];
  loading: boolean;
  isFiltered: boolean;
  onReset: () => void;
}

export function ListingGrid({ services, loading, isFiltered, onReset }: ListingGridProps) {
  if (loading) {
    return (
      <div className={styles.grid}>
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className={styles.skeleton} aria-hidden="true">
            <div className={styles.skeletonLine} style={{ width: "60%" }} />
            <div className={styles.skeletonLine} style={{ width: "100%", height: "48px", marginTop: "0.5rem" }} />
            <div className={styles.skeletonLine} style={{ width: "80%" }} />
            <div className={styles.skeletonLine} style={{ width: "100%", height: "32px", marginTop: "auto" }} />
          </div>
        ))}
      </div>
    );
  }

  if (services.length === 0) {
    return (
      <div className={styles.empty}>
        <svg className={styles.emptyIcon} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="4" y="20" width="40" height="20" rx="2" stroke="currentColor" strokeWidth="2" />
          <path d="M4 28h40" stroke="currentColor" strokeWidth="2" />
          <path d="M12 20V16a8 8 0 0116 0v4" stroke="currentColor" strokeWidth="2" />
          <circle cx="16" cy="34" r="2" fill="currentColor" />
          <circle cx="32" cy="34" r="2" fill="currentColor" />
        </svg>
        <h3 className={styles.emptyTitle}>No services match your filters</h3>
        <p className={styles.emptyBody}>
          {isFiltered
            ? "Try adjusting your route, container type, or price range."
            : "No shipping services are available right now."}
        </p>
        {isFiltered && (
          <button className={styles.emptyReset} onClick={onReset}>
            Clear all filters
          </button>
        )}
      </div>
    );
  }

  return (
    <div className={styles.grid} role="list" aria-label="Shipping services">
      {services.map((service) => (
        <div key={service.id} role="listitem">
          <ShippingCard service={service} />
        </div>
      ))}
    </div>
  );
}
