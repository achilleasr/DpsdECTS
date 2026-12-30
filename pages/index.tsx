import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import styles from "styles/First.module.css";
import Lesson from "components/lesson.js";
import Semester from "components/semester.js";
import { hardcodedLessons } from "components/hardcoded.js";

const TOTAL = 300;
const MANDATORY = "Υποχρεωτικό (Υ)";
const DIRECTIONS = ["Interaction Design", "Computer-Aided Design", "Service Design"];
const STUDIOS = ["7313", "7323", "7333"]; // Studio 7α, 7β, 7γ

export default function Home() {
  const [lessons, setLessons] = useState(hardcodedLessons);
  const router = useRouter();
  // Lesson changes data.selected itself, so a new array is enough to re-render.
  const refresh = () => setLessons((prev) => [...prev]);

  // Restore the selection from the URL (for example after a page reload).
  useEffect(() => {
    if (!router.isReady) return;
    try {
      const codes: number[] = JSON.parse(String(router.query.codesProp ?? "[]"));
      lessons.forEach((l) => {
        if (codes.includes(parseInt(l.code))) l.selected = true;
      });
      refresh();
    } catch {
      // Ignore a broken link.
    }
  }, [router.isReady]);

  const selected = lessons.filter((l) => l.selected);
  const missing = lessons.filter((l) => !l.selected && l.type === MANDATORY);
  const ects = selected.reduce((sum, l) => sum + parseInt(l.ects), 0);
  const directions = DIRECTIONS.map((name, i) => {
    const type = `Υποχρεωτικό Επιλογής Κατεύθυνσης ${i + 1} (ΥΕΚ${i + 1})`;
    return {
      name,
      count: selected.filter((l) => l.type === type && !STUDIOS.includes(l.code)).length,
      studio: selected.some((l) => l.code === STUDIOS[i]),
    };
  });
  // The major is a direction that meets the whole rule, otherwise the closest one.
  const meetsRule = (m: number) =>
    directions[m].studio && directions.every((d, i) => d.count >= (i === m ? 4 : 2));
  const score = (m: number) =>
    Number(directions[m].studio) +
    directions.reduce((sum, d, i) => sum + Math.min(d.count, i === m ? 4 : 2), 0);
  const best = [0, 1, 2].reduce((a, b) => (score(b) > score(a) ? b : a));
  const major = [0, 1, 2].find(meetsRule) ?? best;
  const directionsMet = meetsRule(major);
  const done = ects >= TOTAL && missing.length === 0 && directionsMet;

  const inSemester = (n: number) => lessons.filter((l) => parseInt(l.semester) === n);
  // A semester is ticked only when every one of its courses is selected.
  const toggles = Array.from({ length: 10 }, (_, i) => inSemester(i + 1).every((l) => l.selected));

  const toggleSemester = (j: number) => {
    inSemester(j + 1).forEach((l) => (l.selected = !toggles[j]));
    refresh();
  };

  const semester = (k: number) => (
    <div>
      {inSemester(k).map((l) => (
          <Lesson key={l.code} data={l} onClick={refresh} />
        ))}
    </div>
  );

  return (
    <>
      <Head>
        <title>ECTS Calculator</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/LOGO.ico" />
      </Head>

      <main className={styles.layout}>
        <div>
          {Array.from({ length: 10 }, (_, i) => (
            <Semester key={i} i={i} semesterToggle={toggles} semester={semester} handleClick={toggleSemester} />
          ))}
        </div>

        <aside className={styles.containerRight}>
          <div className={styles.ects}>ECTS {ects} / {TOTAL}</div>
          <div className={styles.bar}>
            <div style={{ width: `${Math.min(100, (ects / TOTAL) * 100)}%` }} />
          </div>
          <div className={styles.ects2}>Υπολειπόμενα ECTS: {Math.max(0, TOTAL - ects)}</div>
          {done && <img className={styles.smiley} src="/smiley.svg" alt="Έτοιμος για πτυχίο" />}

          <div className={styles.directions}>
            <div>
              <strong>Κατεύθυνση {directionsMet ? "✓" : ""}</strong>
            </div>
            {directions.map((d, i) => (
              <div key={d.name}>
                {d.name}
                {score(best) > 0 && i === major ? " (κύρια)" : ""}: {d.count}/{i === major ? 4 : 2}
                {i === major && `, Στούντιο 7: ${d.studio ? "✓" : "✗"}`}
              </div>
            ))}
          </div>

          {missing.length > 0 && (
            <details>
              <summary>Υποχρεωτικά που λείπουν ({missing.length})</summary>
              {missing.map((l) => (
                <div key={l.code} className={styles.additionContainer}>
                  <span>{l.name}</span>
                  <span>{l.ects}</span>
                </div>
              ))}
            </details>
          )}

          <Link
            className={styles.nav}
            href={{ pathname: "/programme", query: { codesProp: JSON.stringify(selected.map((l) => parseInt(l.code))) } }}
          >
            Δες το πρόγραμμα
          </Link>
        </aside>
      </main>

      <footer className={styles.credits}>
        <a href="https://github.com/achilleasr/DpsdECTS" target="_blank" rel="noreferrer">
          <img src="/logoT.png" width="36" height="36" alt="GitHub" />
        </a>
      </footer>
    </>
  );
}
