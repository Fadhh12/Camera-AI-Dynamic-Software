import React from 'react';
import styles from './page.module.css';

export default function Home() {
  const stats = [
    { label: 'Overall Yield Rate', value: '98.5%', change: '+0.5%', color: 'var(--status-ok)' },
    { label: 'Total Defects (24h)', value: '42', change: '-12%', color: 'var(--status-ng)' },
    { label: 'System Uptime', value: '142h 12m', change: 'Stable', color: 'var(--status-info)' },
    { label: 'Avg Inference Latency', value: '84ms', change: '-2ms', color: 'var(--accent-blue)' },
  ];

  const connectivityStatus = [
    { name: 'Profinet Gateway', status: 'Online', type: 'Industrial' },
    { name: 'Modbus TCP Node', status: 'Online', type: 'Sensor' },
    { name: 'MQTT Broker', status: 'Warning', type: 'Cloud' },
  ];

  const recentInspections = [
    { id: 'INS-001', template: 'Cylinder Block A', status: 'OK', time: '2 mins ago', confidence: '99.2%' },
    { id: 'INS-002', template: 'Cylinder Block A', status: 'NG', time: '5 mins ago', confidence: '94.5%' },
    { id: 'INS-003', template: 'Bearing Seal', status: 'OK', time: '12 mins ago', confidence: '98.8%' },
    { id: 'INS-004', template: 'Cylinder Block A', status: 'OK', time: '15 mins ago', confidence: '99.5%' },
  ];

  return (
    <div className={styles.container}>
      <header className={styles.pageHeader}>
        <div>
          <h1 className={styles.title}>System Control Center</h1>
          <p className={styles.subtitle}>Astra Vision Platform • Live Factory Monitoring</p>
        </div>
        <div className={styles.headerActions}>
          <button className={styles.secondaryButton}>View Reports</button>
          <button className={styles.primaryButton}>New Inspection Run</button>
        </div>
      </header>

      {/* Stats Grid */}
      <div className={styles.statsGrid}>
        {stats.map((stat) => (
          <div key={stat.label} className={styles.statCard}>
            <span className={styles.statLabel}>{stat.label}</span>
            <div className={styles.statValueRow}>
              <span className={styles.statValue} style={{ color: stat.color }}>{stat.value}</span>
              <span className={styles.statChange}>{stat.change}</span>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.layoutGrid}>
        {/* Recent Activity */}
        <section className={styles.card}>
          <div className={styles.cardHeader}>
            <h3>Recent Inspections</h3>
            <button className={styles.textButton}>View All</button>
          </div>
          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Template</th>
                  <th>Status</th>
                  <th>Confidence</th>
                  <th>Time</th>
                </tr>
              </thead>
              <tbody>
                {recentInspections.map((row) => (
                  <tr key={row.id}>
                    <td>{row.id}</td>
                    <td>{row.template}</td>
                    <td>
                      <span className={`${styles.badge} ${row.status === 'OK' ? styles.badgeOk : styles.badgeNg}`}>
                        {row.status}
                      </span>
                    </td>
                    <td>{row.confidence}</td>
                    <td>{row.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* System Health / Connectivity */}
        <section className={styles.card}>
          <div className={styles.cardHeader}>
            <h3>Connectivity Hub</h3>
          </div>
          <div className={styles.connectivityList}>
            {connectivityStatus.map((conn) => (
              <div key={conn.name} className={styles.connItem}>
                <div className={styles.connInfo}>
                  <span className={styles.connName}>{conn.name}</span>
                  <span className={styles.connType}>{conn.type}</span>
                </div>
                <span className={`${styles.badge} ${conn.status === 'Online' ? styles.badgeOk : styles.badgeWarning}`}>
                  {conn.status}
                </span>
              </div>
            ))}
          </div>
          <div className={styles.cardFooter}>
            <button className={styles.textButton}>Manage Gateways</button>
          </div>
        </section>
      </div>
    </div>
  );
}
