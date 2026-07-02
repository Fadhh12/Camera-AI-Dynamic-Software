"use client";

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import styles from './login.module.css';

export default function LoginPage() {
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate login success
    router.push('/');
  };
  return (
    <div className={styles.container}>
      <div className={styles.blurBg}></div>
      <div className={styles.authCard}>
        <div className={styles.cardHeader}>
          <div className={styles.logo}>A</div>
          <h1>Sign in to Vision Systems</h1>
          <p>Access your factory control center</p>
        </div>

        <form className={styles.form} onSubmit={handleLogin}>
          <div className={styles.inputGroup}>
            <label>Work Email</label>
            <input type="email" placeholder="name@astra-otoparts.com" required />
          </div>
          
          <div className={styles.inputGroup}>
            <div className={styles.labelRow}>
              <label>Password</label>
              <Link href="#" className={styles.forgot}>Forgot password?</Link>
            </div>
            <input type="password" placeholder="••••••••" required />
          </div>

          <button type="submit" className={styles.submitBtn}>
            Sign In
          </button>
        </form>

        <div className={styles.footer}>
          <span>Don't have an account?</span>
          <Link href="/register" className={styles.link}>Request Access</Link>
        </div>
      </div>
    </div>
  );
}
