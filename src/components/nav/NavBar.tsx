"use client";

import styles from "./NavBar.module.css";

export type NavTarget = "accueil" | "planete" | "parc" | "terrier" | "preferences";

type Item = { id: NavTarget; label: string; icon: React.ReactNode };

const ITEMS: Item[] = [
  {
    id: "accueil",
    label: "Accueil",
    icon: (
      <>
        <path d="M3.5 11.5L12 4l8.5 7.5" />
        <path d="M6 10v9.5h12V10" />
        <path d="M10 19.5v-5h4v5" />
      </>
    ),
  },
  {
    id: "planete",
    label: "Planètes",
    icon: (
      <>
        <circle cx="12" cy="12" r="6" />
        <path d="M6.3 10.2C3 11.6 1.4 13.2 2 14.4c.9 1.8 6.2 1.2 11.8-1.4s9.4-6 8.5-7.8c-.5-1.1-2.7-1.2-5.6-.5" />
      </>
    ),
  },
  {
    id: "parc",
    label: "Parc",
    icon: (
      <>
        <path d="M12 21v-7" />
        <path d="M12 14c-4.4 0-7-2.3-7-5.3S8 3 12 3s7 2.7 7 5.7-2.6 5.3-7 5.3z" />
        <path d="M12 14l-3-3M12 12.5l2.5-2.5" />
        <path d="M7 21h10" />
      </>
    ),
  },
  {
    id: "terrier",
    label: "Terrier",
    icon: (
      <>
        <path d="M2 19.5C3.5 11 7.3 6.5 12 6.5s8.5 4.5 10 13z" />
        <path d="M8.5 19.5c0-3.3 1.6-5.5 3.5-5.5s3.5 2.2 3.5 5.5" fill="currentColor" />
        <path d="M2 19.5h20" />
      </>
    ),
  },
  {
    id: "preferences",
    label: "Réglages",
    icon: (
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M5.5 18.5l1.7-1.7M16.8 7.2l1.7-1.7" />
        <circle cx="12" cy="12" r="6.2" />
      </>
    ),
  },
];

type Props = {
  active: NavTarget | null;
  onGo: (target: NavTarget) => void;
  /** Cibles indisponibles (le parc tant qu'aucun parc n'a été visité). */
  disabled?: NavTarget[];
  /** Cibles réservées aux élèves connectés : grisées, avec un cadenas. */
  locked?: NavTarget[];
};

// Barre de navigation toujours visible en haut de l'écran.
export function NavBar({ active, onGo, disabled = [], locked = [] }: Props) {
  return (
    <nav className={styles.bar} aria-label="Navigation principale">
      {ITEMS.map((item) => {
        const verrou = locked.includes(item.id);
        const off = verrou || disabled.includes(item.id);
        return (
          <button
            key={item.id}
            type="button"
            className={styles.item}
            data-active={active === item.id || undefined}
            disabled={off}
            aria-current={active === item.id ? "page" : undefined}
            title={verrou ? `${item.label} : connecte-toi dans les réglages` : off ? `${item.label} (aucun parc visité pour l'instant)` : item.label}
            onClick={() => onGo(item.id)}
          >
            <svg viewBox="0 0 24 24" className={styles.icon} aria-hidden="true">
              {item.icon}
            </svg>
            {verrou && (
              <svg viewBox="0 0 24 24" className={`${styles.icon} ${styles.verrou}`} aria-hidden="true">
                <rect x="5" y="11" width="14" height="10" rx="2" fill="currentColor" />
                <path d="M8 11V8a4 4 0 0 1 8 0v3" />
              </svg>
            )}
            <span className={styles.label}>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
