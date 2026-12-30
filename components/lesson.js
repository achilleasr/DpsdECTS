import styles from "styles/First.module.css";

const SHORT_TYPE = {
  "Υποχρεωτικό Επιλογής Κατεύθυνσης 1 (ΥΕΚ1)": "ΥΕΚ1 | ",
  "Υποχρεωτικό Επιλογής Κατεύθυνσης 2 (ΥΕΚ2)": "ΥΕΚ2 | ",
  "Υποχρεωτικό Επιλογής Κατεύθυνσης 3 (ΥΕΚ3)": "ΥΕΚ3 | ",
};

export default function Lesson({ data, onClick }) {
  const toggle = () => {
    data.selected = !data.selected;
    onClick();
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={data.selected}
      className={[
        data.selected ? styles.box2 : styles.box,
        data.code === "4356" ? styles.ylika : "",
      ].join(" ")}
    >
      <span>
        {data.type === "Υποχρεωτικό (Υ)" && <span className={styles.mandatory}>! </span>}
        {data.name}
      </span>
      <span>{(SHORT_TYPE[data.type] ?? "") + data.ects}</span>
    </button>
  );
}
