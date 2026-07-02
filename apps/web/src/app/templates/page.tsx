import React from 'react';
import Link from 'next/link';
import styles from './templates.module.css';

export default function TemplatesPage() {
  const templates = [
    { id: '1', name: 'Cylinder Block A', version: 'v2.1', status: 'Active', steps: 4, lastModified: '2026-06-28' },
    { id: '2', name: 'Bearing Seal Inspection', version: 'v1.4', status: 'Active', steps: 3, lastModified: '2026-06-30' },
    { id: '3', name: 'Valve Cover QC', version: 'v3.0', status: 'Draft', steps: 6, lastModified: '2026-07-01' },
    { id: '4', name: 'Transmission Housing', version: 'v1.0', status: 'Archived', steps: 5, lastModified: '2026-05-15' },
  ];

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Inspection Templates</h1>
          <p className={styles.subtitle}>Define and manage your modular AI workflows</p>
        </div>
        <Link href="/templates/create" className={styles.primaryButton}>
          Create New Template
        </Link>
      </header>

      <div className={styles.filterBar}>
        <div className={styles.search}>
          <input type="text" placeholder="Search templates..." />
        </div>
        <div className={styles.filters}>
          <select><option>All Status</option></select>
          <select><option>Sort by Date</option></select>
        </div>
      </div>

      <div className={styles.grid}>
        {templates.map((tpl) => (
          <div key={tpl.id} className={styles.card}>
            <div className={styles.cardHeader}>
              <span className={styles.version}>{tpl.version}</span>
              <span className={`${styles.status} ${tpl.status === 'Active' ? styles.statusActive : ''}`}>
                {tpl.status}
              </span>
            </div>
            <h3 className={styles.cardTitle}>{tpl.name}</h3>
            <div className={styles.cardInfo}>
              <span>{tpl.steps} Workflow Steps</span>
              <span>Modified: {tpl.lastModified}</span>
            </div>
            <div className={styles.cardActions}>
              <button className={styles.secondaryButton}>Edit workflow</button>
              <button className={styles.iconButton}>···</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
