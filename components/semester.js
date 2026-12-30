import styles from "styles/First.module.css";
import DoneIcon from "@mui/icons-material/Done";

export default function Semester({ i, semesterToggle, semester, handleClick }) {
  const checked = semesterToggle[i];

  return (
    <div className={styles.semesterContainer}>
      <div className={styles.semesterTitle}>
        Εξάμηνο {i + 1}
        <button
          type="button"
          className={checked ? styles.semesterSelected : styles.semesterCheck}
          onClick={() => handleClick(i)}
          aria-pressed={checked}
          aria-label={`Επιλογή όλων των μαθημάτων του εξαμήνου ${i + 1}`}
        >
          <DoneIcon fontSize="inherit" />
        </button>
      </div>
      <div>{semester(i + 1)}</div>
    </div>
  );
}
