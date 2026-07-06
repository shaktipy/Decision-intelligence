"use client";
import React, { useState } from "react";
import styles from "./page.module.css";
import FileUploadModal from "@/components/FileUploadModal";
import DashboardChart from "@/components/DashboardChart";

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  const handleUpload = (file: File) => {
    setIsUploading(true);
    // Simulate upload delay for UI effect
    setTimeout(() => {
      setIsUploading(false);
      // Here we would typically parse the file and update dashboard state
      alert(`Successfully processed ${file.name}. AI is generating insights...`);
    }, 1500);
  };

  return (
    <div className={`${styles.dashboard} animate-fade-in`}>
      <header className={styles.header}>
        <div>
          <h2 className={styles.title}>City Intelligence Hub</h2>
          <p className={styles.subtitle}>Real-time urban analytics and AI insights</p>
        </div>
        <button 
          className={styles.actionButton}
          onClick={() => setIsModalOpen(true)}
        >
          {isUploading ? 'Processing...' : 'Upload Dataset'}
        </button>
      </header>

      <section className={styles.statsGrid}>
        <div className={`${styles.statCard} glass-panel`}>
          <div className={styles.statHeader}>
            <span>Traffic Congestion</span>
            <span className={styles.statTrend}><span className={styles.trendDown}>↓ 12%</span></span>
          </div>
          <div className={styles.statValue}>Moderate</div>
        </div>
        <div className={`${styles.statCard} glass-panel`}>
          <div className={styles.statHeader}>
            <span>Air Quality Index (AQI)</span>
            <span className={styles.statTrend}><span className={styles.trendUp}>↑ 5%</span></span>
          </div>
          <div className={styles.statValue}>42 (Good)</div>
        </div>
        <div className={`${styles.statCard} glass-panel`}>
          <div className={styles.statHeader}>
            <span>Active Incidents</span>
            <span className={styles.statTrend}><span className={styles.trendUp}>↑ 2</span></span>
          </div>
          <div className={styles.statValue}>14</div>
        </div>
        <div className={`${styles.statCard} glass-panel`}>
          <div className={styles.statHeader}>
            <span>Energy Grid Load</span>
            <span className={styles.statTrend}><span className={styles.trendDown}>↓ 3%</span></span>
          </div>
          <div className={styles.statValue}>78%</div>
        </div>
      </section>

      <section className={styles.mainGrid}>
        <div className={`${styles.chartCard} glass-panel`}>
          <h3 className={styles.cardTitle}>
            <span>Urban Activity Trends</span>
          </h3>
          <DashboardChart />
        </div>
        
        <div className={`${styles.aiInsightsCard} glass-panel`}>
          <h3 className={styles.cardTitle}>
            <span className={styles.aiIcon}>✨</span> 
            AI-Generated Insights
          </h3>
          <div className={styles.insightList}>
            <div className={styles.insightItem}>
              <div className={styles.insightDot}></div>
              <div className={styles.insightText}>
                <strong>Optimization:</strong> Traffic flow on Northern Corridor can be improved by 15% by adjusting signal timing during 8 AM - 10 AM.
              </div>
            </div>
            <div className={`${styles.insightItem} ${styles.alert}`}>
              <div className={styles.insightDot}></div>
              <div className={styles.insightText}>
                <strong>Anomaly Detected:</strong> Unusual spike in energy consumption in Sector 4. Recommending grid load balancing.
              </div>
            </div>
            <div className={styles.insightItem}>
              <div className={styles.insightDot}></div>
              <div className={styles.insightText}>
                <strong>Forecast:</strong> Public transit utilization expected to increase by 22% this weekend due to the city festival.
              </div>
            </div>
          </div>
        </div>
      </section>

      <FileUploadModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onUpload={handleUpload} 
      />
    </div>
  );
}
