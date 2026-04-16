import Link from 'next/link'
import styles from './page.module.css'

export default function Home() {
  return (
    <main className={styles.main}>
      <div className={styles.center}>
        <h1 className={styles.title}>
          Welcome to <span className={styles.highlight}>TestOpv2</span>
        </h1>
        <p className={styles.description}>
          A modern Next.js application built with TypeScript
        </p>
      </div>

      <div className={styles.grid}>
        <Link href="/transactions" className={styles.card}>
          <h2>Transactions →</h2>
          <p>View, search, and filter your income and expenses.</p>
        </Link>

        <div className={styles.card}>
          <h2>Documentation</h2>
          <p>Learn about Next.js features and API.</p>
        </div>

        <div className={styles.card}>
          <h2>Examples</h2>
          <p>Discover and deploy boilerplate example Next.js projects.</p>
        </div>

        <div className={styles.card}>
          <h2>Templates</h2>
          <p>Instantly deploy Next.js projects to your favorite platform.</p>
        </div>

        <div className={styles.card}>
          <h2>Deploy</h2>
          <p>Deploy your Next.js app with a single click.</p>
        </div>
      </div>
    </main>
  )
}