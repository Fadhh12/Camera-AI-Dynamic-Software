"use client";

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import styles from '../login/login.module.css'; // Reuse login styles

export default function RegisterPage() {
  const router = useRouter();

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    router.push('/login');
  };
  return (
    <div className={styles.container}>
      <div className={styles.blurBg} style={{ left: '-200px', top: 'auto', bottom: '-200px' }}></div>
      <div className={styles.authCard}>
        <div className={styles.cardHeader}>
          <div className={styles.logo}>A</div>
          <h1>Create your Account</h1>
          <p>Join the Astra Vision network</p>
        </div>

        <form className={styles.form} onSubmit={handleRegister}>
          <div className={styles.inputGroup}>
            <label>Full Name</label>
            <input type="text" placeholder="John Doe" required />
          </div>

          <div className={styles.inputGroup}>
            <label>Department</label>
            <select style={{ backgroundColor: 'var(--bg-primary)' }}>
              <option>Quality Assurance</option>
              <option>Production Engineering</option>
              <option>Factory Management</option>
              <option>Software Development</option>
            </select>
          </div>

          <div className={styles.inputGroup}>
            <label>Work Email</label>
            <input type="email" placeholder="name@astra-otoparts.com" required />
          </div>
          
          <div className={styles.inputGroup}>
            <label>Set Password</label>
            <input type="password" placeholder="••••••••" required />
          </div>

          <button type="submit" className={styles.submitBtn}>
            Request Access
          </button>
        </form>

        <div className={styles.footer}>
          <span>Already have an account?</span>
          <Link href="/login" className={styles.link}>Sign In</Link>
        </div>
      </div>
    </div>
  );
}
