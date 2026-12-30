import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { useState } from "react";
import styles from "styles/Programme.module.css";
import { p_E23_v6 } from "components/p_EARINO2023.js";
import { hardcodedLessons } from "components/hardcoded.js";

const DAYS = [["Mon", "Δευτέρα"], ["Tue", "Τρίτη"], ["Wed", "Τετάρτη"], ["Thu", "Πέμπτη"], ["Fri", "Παρασκευή"]];
const HOURS = Array.from({ length: 12 }, (_, i) => i + 9);
const ROOM_COLORS: Record<string, string> = {
  "ΗΥ": styles.colorHY, "Ι11": styles.colorKazino, "Ι12": styles.colorKazino, "Π11": styles.colorPanagoyli,
  "Β12": styles.colorB12, "Β13": styles.colorB13, "Β02": styles.colorAmfi, "ΗΥ/Β02": styles.colorAmfi,
};
const LEGEND = [
  [styles.colorHY, "Εργαστήρια Υπολογιστών Γυμνασίου (A03, A04)"],
  [styles.colorKazino, "Εργαστήρια Βιομηχανικού Σχεδιασμού (Καζίνο)"],
  [styles.colorPanagoyli, "Αίθουσα «Παναγούλη» (Πνευματικό Κέντρο)"],
  [styles.colorB12, "B12 Αίθουσα Γυμνασίου"],
  [styles.colorB13, "B13 Αίθουσα Γυμνασίου"],
  [styles.colorAmfi, "B02 Αμφιθέατρο Γυμνασίου"],
];
const classes = p_E23_v6 as any[];

export default function Programme() {
  const router = useRouter();
  const [picked, setPicked] = useState<number[]>([]);
  const [hovered, setHovered] = useState<number | null>(null);

  let allCodes: number[] = [];
  try {
    allCodes = JSON.parse(String(router.query.codesProp ?? "[]"));
  } catch {
    // Ignore a broken link.
  }
  const available = allCodes.filter((code) => classes.some((c) => c.Code == code));

  const toggle = (code: number) => {
    setPicked((prev) => (prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]));
    setHovered(null);
  };

  const shown = classes.filter((c) => picked.includes(Number(c.Code)) || c.Code == hovered);

  const print = () => {
    const title = document.title;
    window.addEventListener("afterprint", () => (document.title = title), { once: true });
    document.title = "Earino2023";
    window.print();
  };

  return (
    <>
      <Head>
        <title>Πρόγραμμα εξαμήνου</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/LOGO.ico" />
      </Head>

      <main className={styles.page}>
        <div className={styles.toolbar}>
          <Link className={styles.button} href={{ pathname: "/", query: { codesProp: JSON.stringify(allCodes) } }}>
            Πίσω
          </Link>
          <button className={styles.button} onClick={print}>Αποθήκευση PDF</button>
          <span className={styles.version}>Πρόγραμμα v6 από 24/4/2023</span>
        </div>

        <div className={styles.scroller}>
          <div className={styles.grid}>
            <div />
            {DAYS.map(([key, label]) => (
              <div key={key} className={styles.head}>{label}</div>
            ))}
            {HOURS.flatMap((hour) => [
              <div key={hour} className={styles.time}>{`${String(hour).padStart(2, "0")}.00 - ${hour + 1}.00`}</div>,
              ...DAYS.map(([day]) => (
                <div key={day + hour} className={styles.cell}>
                  {shown
                    .filter((c) => c[day].includes(hour))
                    .map((c, i) => (
                      <div
                        key={i}
                        className={`${styles.item} ${picked.includes(Number(c.Code)) ? ROOM_COLORS[c.Room] ?? styles.color : styles.preview}`}
                      >
                        {c.Name}
                      </div>
                    ))}
                </div>
              )),
            ])}
          </div>
        </div>

        <aside className={styles.sideList}>
          <strong>Μαθήματα εξαμήνου</strong>
          {available.length === 0 && <p>Κανένα εαρινό μάθημα. Γύρνα πίσω και διάλεξε μαθήματα.</p>}
          {available.map((code) => (
            <button
              key={code}
              className={`${styles.course} ${picked.includes(code) ? styles.selected : ""}`}
              aria-pressed={picked.includes(code)}
              onClick={() => toggle(code)}
              onMouseEnter={() => setHovered(code)}
              onMouseLeave={() => setHovered(null)}
            >
              <span>{hardcodedLessons.find((l) => parseInt(l.code) == code)?.name}</span>
              <span aria-hidden>{picked.includes(code) ? "−" : "+"}</span>
            </button>
          ))}
        </aside>

        <div className={styles.legend}>
          {LEGEND.map(([color, label]) => (
            <span key={label} className={color}>{label}</span>
          ))}
        </div>
      </main>
    </>
  );
}
