"use client";

import React from 'react';
import styles from './AppLayout.module.css';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={styles.appContainer}>
      <nav className={`${styles.sidebar} glass-panel`}>
        <div className={styles.logoContainer}>
          <div className={styles.logoGlow}></div>
          <h1 className={styles.logoText}>NEXUS</h1>
        </div>
        
        <ul className={styles.navLinks}>
          <li className={`${styles.navItem} ${styles.active}`}>
            <span className={styles.navIcon}></span>
            Dashboard
          </li>
          <li className={styles.navItem}>
            <span className={styles.navIcon}></span>
            Data Sources
          </li>
          <li className={styles.navItem}>
            <span className={styles.navIcon}></span>
            AI Insights
          </li>
          <li className={styles.navItem}>
            <span className={styles.navIcon}></span>
            Settings
          </li>
        </ul>
      </nav>

      <main className={styles.mainArea}>
        <header className={styles.topbar}>
          <div className={styles.searchContainer}>
            <input 
              type="text" 
              placeholder="Ask AI or search insights..." 
              className={`${styles.searchInput} glass-panel`}
            />
          </div>
          <div className={styles.actions}>
            <button className={`${styles.actionBtn} glass-panel`}>🔔</button>
            <div className={styles.avatar}></div>
          </div>
        </header>

        <div className={styles.contentContainer}>
          {children}
        </div>
      </main>
    </div>
  );
}
