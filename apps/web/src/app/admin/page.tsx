import React from 'react';
import styles from './admin.module.css';

export default function AdminPage() {
  const users = [
    { id: '1', name: 'John Doe', email: 'john.doe@astra.com', role: 'Admin', lastActive: 'Active now' },
    { id: '2', name: 'Sarah Connor', email: 'sarah.c@astra.com', role: 'Operator', lastActive: '2h ago' },
    { id: '3', name: 'Mike Ross', email: 'mike.r@astra.com', role: 'Engineer', lastActive: '1d ago' },
  ];

  const logs = [
    { time: '2026-07-01 22:45', user: 'John Doe', action: 'Modified Workflow: Cylinder Block A', type: 'info' },
    { time: '2026-07-01 22:30', user: 'System', action: 'AI Model v2.1 Deployed', type: 'success' },
    { time: '2026-07-01 21:15', user: 'Sarah Connor', action: 'Manual Override Triggered', type: 'warning' },
  ];

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Admin Control Center</h1>
        <p className={styles.subtitle}>System integrity, user access, and audit trails</p>
      </header>

      <div className={styles.grid}>
        <section className={styles.card}>
          <div className={styles.cardHeader}>
            <h3>User Management</h3>
            <button className={styles.primaryBtn}>Add User</button>
          </div>
          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>User</th>
                  <th>Role</th>
                  <th>Activity</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id}>
                    <td>
                      <div className={styles.userInfo}>
                        <span className={styles.userName}>{user.name}</span>
                        <span className={styles.userEmail}>{user.email}</span>
                      </div>
                    </td>
                    <td><span className={styles.badge}>{user.role}</span></td>
                    <td>{user.lastActive}</td>
                    <td><button className={styles.textBtn}>Edit</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className={styles.card}>
          <div className={styles.cardHeader}>
            <h3>System Audit Logs</h3>
            <button className={styles.secondaryBtn}>Export CSV</button>
          </div>
          <div className={styles.logList}>
            {logs.map((log, i) => (
              <div key={i} className={styles.logItem}>
                <div className={styles.logMeta}>
                  <span className={styles.logTime}>{log.time}</span>
                  <span className={styles.logUser}>{log.user}</span>
                </div>
                <div className={styles.logAction}>{log.action}</div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
