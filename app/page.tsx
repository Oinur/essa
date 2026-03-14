import Link from "next/link";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.homeContainer}>
      <h1 className={styles.h1}>Каждая деталь имеет значение<br></br>Выбирай лучшее</h1>
      <Link href={'/catalog'}>
        <button className={styles.storeBtn}>За покупками ➞</button>
      </Link>
    </div>
    
  );
}
