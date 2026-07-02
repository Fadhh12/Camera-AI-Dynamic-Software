"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import styles from './DashboardLayout.module.css';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const [isSidebarOpen, setSidebarOpen] = useState(true);

  const menuItems = [
    { name: 'Dashboard', icon: null, path: '/' },
    { name: 'Inspection Builder', icon: null, path: '/templates' },
    { name: 'Connectivity Hub', icon: null, path: '/connectivity' },
    { name: 'AI Factory', icon: null, path: '/ai-factory' },
    { name: 'Real-time Monitoring', icon: null, path: '/monitoring' },
    { name: 'Insights & Analytics', icon: null, path: '/analytics' },
    { name: 'Manufacturing Outputs', icon: null, path: '/outputs' },
    { name: 'Admin Control', icon: null, path: '/admin' },
  ];

  return (
    <div className={styles.container}>
      {/* Sidebar */}
      <aside className={`${styles.sidebar} ${!isSidebarOpen ? styles.collapsed : ''}`}>
        <div className={styles.sidebarHeader}>
          <div className={styles.logo}>
            <div className={styles.logoMark}>A</div>
            <div className={styles.logoText}>
              <span className={styles.brandMain}>ASTRA</span>
              <span className={styles.brandSub}>Vision Systems</span>
            </div>
          </div>
        </div>

        <nav className={styles.nav}>
          {menuItems.map((item) => (
            <Link key={item.name} href={item.path} className={styles.navItem}>
              <span className={styles.itemName}>{item.name}</span>
            </Link>
          ))}
        </nav>

        <div className={styles.sidebarFooter}>
          <div className={styles.statusIndicator}>
            <span className={styles.statusDot}></span>
            <span className={styles.statusText}>AI Hub Online</span>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className={styles.mainWrapper}>
        <header className={styles.header}>
          <button 
            className={styles.toggleButton}
            onClick={() => setSidebarOpen(!isSidebarOpen)}
          >
            ☰
          </button>
          
          <div className={styles.headerRight}>
            <div className={styles.searchBar}>
              <input type="text" placeholder="Search inspections..." />
            </div>
            <div className={styles.userProfile}>
              <div className={styles.avatar}>JD</div>
              <span className={styles.userName}>John Doe</span>
            </div>
          </div>
        </header>

        <main className={styles.content}>
          {children}
        </main>
      </div>
    </div>
  );
}
