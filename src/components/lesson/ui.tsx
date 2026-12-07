"use client";

import { Fragment, useContext, useState, type ReactNode } from "react";
import styles from "./lesson.module.css";
import { Lumi } from "./characters";
import { Calculette, CalculetteContext } from "./Calculette";
import type { Humeur, Rich as RichText } from "./types";

/* ------------------------------------------------------------------ */
/* Texte enrichi : **gras** et ==mot-clé surligné==                    */
/* ------------------------------------------------------------------ */

/** Espace insécable avant ! ? : ; » (typographie française : jamais de « ! » seul en début de ligne). */
export function nbsp(text: string) {
  return text.replace(/ ([!?:;»])/g, "\u00a0$1").replace(/« /g, "«\u00a0");
}

/** Exposants : 5^3, 10^{12}, a^n. */
function exposants(text: string) {
  return text.split(/\^(\{[^}]*\}|\d+|n)/g).map((p, i) => (i % 2 ? <sup key={i}>{p.replace(/[{}]/g, "")}</sup> : <Fragment key={i}>{p}</Fragment>));
}

export function Rich({ text: raw }: { text: RichText }) {
  const text = nbsp(raw);
  const parts = text.split(/(\*\*[^*]+\*\*|==[^=]+==)/g);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith("**") ? (
          <strong key={i}>{exposants(p.slice(2, -2))}</strong>
        ) : p.startsWith("==") ? (
          <mark key={i} className={styles.kw} style={{ color: "inherit" }}>
            {exposants(p.slice(2, -2))}
          </mark>
        ) : (
          <Fragment key={i}>{exposants(p)}</Fragment>
        ),
      )}
    </>
  );
}

/** Texte brut, sans marques (lecture vocale, comparaison). */
export function plain(text: string) {
  return text.replace(/\*\*|==/g, "").replace(/\^\{?(\d+|n)\}?/g, " puissance $1");
}

/* ------------------------------------------------------------------ */
/* Icônes                                                              */
/* ------------------------------------------------------------------ */

const ICON = { fill: "none", stroke: "currentColor", strokeWidth: 3, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

export const Icons = {
  back: (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
      <path d="M15 4 L7 12 L15 20" {...ICON} />
    </svg>
  ),
  close: (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
      <path d="M5 5 L19 19 M19 5 L5 19" {...ICON} />
    </svg>
  ),
  chevron: (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path d="M9 4 L17 12 L9 20" {...ICON} />
    </svg>
  ),
  book: (
    <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
      <path d="M3 5 C7 4 10 5 12 7 C14 5 17 4 21 5 L21 19 C17 18 14 19 12 20 C10 19 7 18 3 19 Z M12 7 L12 20" {...ICON} strokeWidth={2.4} />
    </svg>
  ),
  bulb: (
    <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
      <path d="M9 18 L15 18 M10 21 L14 21 M12 3 C8 3 6 6 6 9 C6 12 9 13 9 16 L15 16 C15 13 18 12 18 9 C18 6 16 3 12 3 Z" {...ICON} strokeWidth={2.4} />
    </svg>
  ),
  eye: (
    <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
      <path d="M2 12 C5 6 19 6 22 12 C19 18 5 18 2 12 Z" {...ICON} strokeWidth={2.4} />
      <circle cx="12" cy="12" r="3" fill="currentColor" />
    </svg>
  ),
  bolt: (
    <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
      <path d="M13 2 L5 14 L11 14 L10 22 L19 9 L13 9 Z" fill="currentColor" stroke="currentColor" strokeWidth={1.5} strokeLinejoin="round" />
    </svg>
  ),
  steps: (
    <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
      <path d="M3 20 L9 20 L9 14 L15 14 L15 8 L21 8 M17 4 L21 4 L21 8" {...ICON} strokeWidth={2.4} />
    </svg>
  ),
  candle: (
    <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
      <path d="M9 10 L15 10 L15 21 L9 21 Z M12 7 L12 10 M12 2 C14 4 14 6 12 7 C10 6 10 4 12 2 Z" {...ICON} strokeWidth={2} />
    </svg>
  ),
  star: (
    <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
      <path d="M12 3 L14.6 9 L21 9.5 L16 13.6 L17.6 20 L12 16.5 L6.4 20 L8 13.6 L3 9.5 L9.4 9 Z" {...ICON} strokeWidth={2} />
    </svg>
  ),
  speaker: (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path d="M4 9 L8 9 L13 5 L13 19 L8 15 L4 15 Z" fill="currentColor" />
      <path d="M16 9 C17.5 10.5 17.5 13.5 16 15 M18.5 6.5 C21.5 9.5 21.5 14.5 18.5 17.5" {...ICON} strokeWidth={2.2} />
    </svg>
  ),
  mic: (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
      <rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor" />
      <path d="M6 11 C6 15 9 17 12 17 C15 17 18 15 18 11 M12 17 L12 21" {...ICON} strokeWidth={2.2} />
    </svg>
  ),
  backspace: (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path d="M8 5 L21 5 L21 19 L8 19 L2 12 Z M11 9 L17 15 M17 9 L11 15" {...ICON} strokeWidth={2.2} />
    </svg>
  ),
  calculator: (
    <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
      <path d="M5 3 L19 3 L19 21 L5 21 Z M8 7 L16 7 M8.5 12 L8.5 12.1 M12 12 L12 12.1 M15.5 12 L15.5 12.1 M8.5 16.5 L8.5 16.6 M12 16.5 L12 16.6 M15.5 16.5 L15.5 16.6" {...ICON} strokeWidth={2.4} />
    </svg>
  ),
  check: (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" style={{ flex: "none", marginTop: 1 }}>
      <circle cx="12" cy="12" r="10" fill="#2c6b55" />
      <path d="M7 12.5 L10.5 16 L17 9" fill="none" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  warn: (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" style={{ flex: "none", marginTop: 1 }}>
      <circle cx="12" cy="12" r="10" fill="#e07a2c" />
      <path d="M12 6.5 L12 13.5" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
      <circle cx="12" cy="17.3" r="1.7" fill="#fff" />
    </svg>
  ),
};

/** Petite lanterne (compteur d'étapes, lueurs gagnées). */
export function LanternIcon({ glass = "#ffffff", size = 16, lit = true }: { glass?: string; size?: number; lit?: boolean }) {
  return (
    <svg viewBox="-10 -9 20 27" width={size * 0.75} height={size} aria-hidden="true" style={{ flex: "none" }}>
      <path d="M-8 0 L0 -7 L8 0 Z" fill="#14102a" />
      <path d="M-6 0 L6 0 L7.5 13 L-7.5 13 Z" fill={lit ? glass : "#565a70"} stroke="#14102a" strokeWidth="2.2" />
      <path d="M-8 13 L8 13 L6 16 L-6 16 Z" fill="#14102a" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Briques                                                             */
/* ------------------------------------------------------------------ */

type BtnVariant = "primary" | "ok" | "ko" | "light" | "lumi";

export function Button({
  children,
  onClick,
  disabled,
  variant = "primary",
  small,
  className,
  ariaLabel,
}: {
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  variant?: BtnVariant;
  small?: boolean;
  className?: string;
  ariaLabel?: string;
}) {
  const v = { primary: "", ok: styles.btnOk, ko: styles.btnKo, light: styles.btnLight, lumi: styles.btnLumi }[variant];
  return (
    <button type="button" className={`${styles.btn} ${v} ${small ? styles.btnSmall : ""} ${className ?? ""}`} onClick={onClick} disabled={disabled} aria-label={ariaLabel}>
      {children}
    </button>
  );
}

export type TagIcon = "book" | "bulb" | "eye" | "bolt" | "steps" | "candle" | "star";

export function Tag({ icon, children }: { icon: TagIcon; children: ReactNode }) {
  return (
    <span className={styles.tag}>
      {Icons[icon]}
      {children}
    </span>
  );
}

export function LumiSays({ children, humeur = "contente", size = 56 }: { children: ReactNode; humeur?: Humeur; size?: number }) {
  return (
    <div className={styles.bubbleRow}>
      <Lumi humeur={humeur} size={size} className={humeur === "calme" ? undefined : styles.bob} />
      <div className={styles.bubble}>{children}</div>
    </div>
  );
}

export function Footer({ children }: { children: ReactNode }) {
  const calcul = useContext(CalculetteContext);
  const [ouverte, setOuverte] = useState(false);
  if (!calcul) return <div className={styles.footer}>{children}</div>;

  function basculer() {
    // Ferme le clavier du téléphone s'il était ouvert sur un champ réponse.
    (document.activeElement as HTMLElement | null)?.blur();
    setOuverte(!ouverte);
  }

  return (
    <div className={styles.footer}>
      {ouverte && <Calculette />}
      <div className={styles.footerRow}>
        <div className={styles.footerMain}>{children}</div>
        <button type="button" className={`${styles.btn} ${styles.btnLight} ${styles.calcToggle}`} onClick={basculer} aria-label={ouverte ? "Fermer la calculette" : "Ouvrir la calculette"} aria-expanded={ouverte}>
          {ouverte ? Icons.close : Icons.calculator}
        </button>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* En-tête d'étape                                                     */
/* ------------------------------------------------------------------ */

export function LessonHeader({
  n,
  total,
  lantern = true,
  onBack,
  onClose,
  canBack = true,
}: {
  n: number;
  total: number;
  lantern?: boolean;
  onBack: () => void;
  onClose: () => void;
  canBack?: boolean;
}) {
  const pct = total ? Math.round((n / total) * 100) : 0;
  return (
    <div className={styles.header}>
      <button type="button" className={styles.iconBtn} onClick={onBack} aria-label="Étape précédente" disabled={!canBack}>
        {Icons.back}
      </button>
      <div className={styles.progress} role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={n} aria-label="Progression">
        <div className={styles.progressFill} style={{ width: `${pct}%` }} data-empty={pct === 0} />
      </div>
      <span className={styles.counter} aria-label={`${lantern ? "Étape" : "Réplique"} ${n} sur ${total}`}>
        {lantern && <LanternIcon />}
        {n}/{total}
      </span>
      <button type="button" className={styles.iconBtn} onClick={onClose} aria-label="Quitter la leçon">
        {Icons.close}
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Bandeau de réponse (façon Duolingo)                                 */
/* ------------------------------------------------------------------ */

export function AnswerBanner({
  ok,
  titre,
  texte,
  lueurs,
  sobre,
  action,
  onAction,
}: {
  ok: boolean;
  titre?: string;
  texte: ReactNode;
  lueurs?: number;
  sobre?: boolean;
  action?: string;
  onAction: () => void;
}) {
  if (sobre) {
    return (
      <div className={`${styles.banner} ${styles.bannerSobre}`} role="status">
        <div className={styles.bannerHead}>
          <span>{ok ? "C'est exact." : "Ce n'est pas cela."}</span>
        </div>
        <div className={styles.bannerText}>{typeof texte === "string" ? <Rich text={texte} /> : texte}</div>
        <Button onClick={onAction}>{action ?? (ok ? "Continuer" : "Réessayer")}</Button>
      </div>
    );
  }
  return (
    <div className={`${styles.banner} ${ok ? "" : styles.bannerKo}`} role="status">
      <div className={styles.bannerHead}>
        <Lumi humeur={ok ? "ravie" : "oups"} size={38} />
        <span>{nbsp(titre ?? (ok ? "Bien vu !" : "Pas tout à fait…"))}</span>
        {ok && !!lueurs && <span className={styles.lueurs}>+{lueurs} lueurs</span>}
      </div>
      <div className={styles.bannerText}>{typeof texte === "string" ? <Rich text={texte} /> : texte}</div>
      <Button variant={ok ? "ok" : "ko"} onClick={onAction}>
        {action ?? (ok ? "Continuer" : "Réessayer")}
      </Button>
    </div>
  );
}

/** Lecture à voix haute (synthèse vocale du navigateur), si disponible. */
export function speak(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return false;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(plain(text));
  u.lang = "fr-FR";
  u.rate = 1;
  window.speechSynthesis.speak(u);
  return true;
}
