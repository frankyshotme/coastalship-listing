import type { ShippingService } from "../types";
import styles from "./ShippingCard.module.css";

interface ShippingCardProps {
  service: ShippingService;
}

const CONTAINER_ICONS: Record<string, string> = {
  "20ft Standard": "📦",
  "40ft Standard": "📦",
  "40ft High Cube": "🏗️",
  "20ft Reefer": "❄️",
  "40ft Reefer": "❄️",
  "Flat Rack": "⚙️",
};

export function ShippingCard({ service }: ShippingCardProps) {
  const [origin, destination] = service.route.split(" → ");
  const slotsLow = service.availableSlots <= 5;

  return (
    <article className={styles.card}>
      {/* Header row */}
      <div className={styles.cardHeader}>
        <span className={styles.containerBadge}>
          <span className={styles.containerIcon}>{CONTAINER_ICONS[service.containerType]}</span>
          {service.containerType}
        </span>
        {service.tags.length > 0 && (
          <div className={styles.tags}>
            {service.tags.slice(0, 2).map((tag) => (
              <span key={tag} className={styles.tag}>
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Route visualizer */}
      <div className={styles.routeRow}>
        <div className={styles.port}>
          <span className={styles.portDot} />
          <span className={styles.portName}>{origin}</span>
        </div>
        <div className={styles.routeLine}>
          <svg className={styles.shipIcon} viewBox="0 0 24 12" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M2 9 L6 5 L18 5 L22 9 L2 9Z" stroke="currentColor" strokeWidth="1.2" fill="none" />
            <rect x="9" y="2" width="6" height="3" stroke="currentColor" strokeWidth="1.2" fill="none" />
          </svg>
          <div className={styles.dashes} />
        </div>
        <div className={styles.port}>
          <span className={styles.portDot} data-destination />
          <span className={styles.portName}>{destination}</span>
        </div>
      </div>

      {/* Stats grid */}
      <div className={styles.statsGrid}>
        <div className={styles.stat}>
          <span className={styles.statLabel}>Price</span>
          <span className={styles.statValue} data-price>
            ${service.priceUSD.toLocaleString()}
          </span>
        </div>
        <div className={styles.stat}>
          <span className={styles.statLabel}>Transit</span>
          <span className={styles.statValue}>{service.transitDays}d</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.statLabel}>Departure</span>
          <span className={styles.statValue}>{service.departureFrequency}</span>
        </div>
      </div>

      {/* Footer */}
      <div className={styles.cardFooter}>
        <span className={styles.carrier}>{service.carrier}</span>
        <span className={`${styles.slots} ${slotsLow ? styles.slotsLow : ""}`}>
          {slotsLow ? `⚠ ${service.availableSlots} slots left` : `${service.availableSlots} slots`}
        </span>
      </div>

      <button className={styles.ctaButton}>Request Quote</button>
    </article>
  );
}
