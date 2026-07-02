import React from 'react';
import styles from './outputs.module.css';

export default function ManufacturingOutputs() {
  const triggers = [
    { name: 'Pneumatic Reject Arm', target: 'Line 2A', type: 'PLC Output', logic: 'On NG Detection' },
    { name: 'Solenoid Sorter', target: 'Sorter Bin C', type: 'Digital I/O', logic: 'By Classification' },
    { name: 'Master Warning Beacon', target: 'Factory Floor', type: 'Modbus', logic: 'On High Defect Rate' },
  ];

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Actionable Outputs</h1>
          <p className={styles.subtitle}>Configure PLC commands and factory floor feedback triggers</p>
        </div>
      </header>

      <div className={styles.grid}>
        <section className={styles.card}>
          <div className={styles.cardHeader}>
            <h3>Manufacturing Integration</h3>
          </div>
          <div className={styles.list}>
            {triggers.map((trigger) => (
              <div key={trigger.name} className={styles.item}>
                <div className={styles.itemMain}>
                  <span className={styles.itemName}>{trigger.name}</span>
                  <span className={styles.itemType}>{trigger.type} — {trigger.target}</span>
                </div>
                <div className={styles.itemLogic}>
                  <code>{trigger.logic}</code>
                </div>
                <button className={styles.editBtn}>Edit Trigger</button>
              </div>
            ))}
          </div>
          <button className={styles.addBtn}>+ Add Logic Trigger</button>
        </section>

        <section className={styles.card}>
          <div className={styles.cardHeader}>
            <h3>Notification Settings</h3>
          </div>
          <div className={styles.form}>
            <div className={styles.formGroup}>
              <label>Critical Alert Channel</label>
              <select>
                <option>SMS Gateway (Astra Internal)</option>
                <option>Email Dispatch</option>
                <option>Teams Webhook</option>
              </select>
            </div>
            <div className={styles.formGroup}>
              <label>Recipients</label>
              <input type="text" placeholder="Shift Manager, Quality Lead" />
            </div>
            <div className={styles.formGroup}>
              <label>Trigger Condition</label>
              <select>
                <option>Yield &lt; 95% for 10 mins</option>
                <option>5 consecutive NG</option>
                <option>Hardware Failure</option>
              </select>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
