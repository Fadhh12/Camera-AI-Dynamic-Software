"use client";

import React, { useState } from 'react';
import styles from './create.module.css';

export default function CreateTemplate() {
  const [steps, setSteps] = useState([
    { id: 1, type: 'capture', label: 'Image Capture', config: { resolution: '1080p', trigger: 'sensor' } },
    { id: 2, type: 'filter', label: 'Pre-processing', config: { grayscale: true, resize: '640x640' } },
    { id: 3, type: 'ai', label: 'AI Classification', config: { model: 'yolo-v8-industrial', threshold: 0.85 } }
  ]);

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.headerInfo}>
          <a href="/templates" className={styles.backLink}>← Back to Templates</a>
          <h1 className={styles.title}>New Inspection Template</h1>
        </div>
        <div className={styles.actions}>
          <button className={styles.secondaryButton}>Save Draft</button>
          <button className={styles.primaryButton}>Publish Workflow</button>
        </div>
      </header>

      <div className={styles.content}>
        {/* Left Side: Workflow Canvas */}
        <div className={styles.canvas}>
          <div className={styles.canvasHeader}>
            <h3>Modular Workflow</h3>
            <span className={styles.info}>Drag & Drop to reorder</span>
          </div>
          
          <div className={styles.stepsList}>
            {steps.map((step, index) => (
              <div key={step.id} className={styles.stepCard}>
                <div className={styles.stepIndex}>{index + 1}</div>
                <div className={styles.stepInfo}>
                  <div className={styles.stepType}>{step.type.toUpperCase()}</div>
                  <div className={styles.stepLabel}>{step.label}</div>
                </div>
                <div className={styles.stepHandle}>⠿</div>
              </div>
            ))}
            
            <button className={styles.addStepButton}>
              + Add Workflow Step
            </button>
          </div>
        </div>

        {/* Right Side: Step Configuration */}
        <div className={styles.configPane}>
          <div className={styles.paneHeader}>
            <h3>Step Property Editor</h3>
          </div>
          
          <div className={styles.formSection}>
            <label>Step Name</label>
            <input type="text" defaultValue="AI Classification" />
          </div>

          <div className={styles.formSection}>
            <label>AI Model Selection</label>
            <select>
              <option>yolo-v8-industrial</option>
              <option>efficientnet-v2-oem</option>
              <option>darknet-bearing-v4</option>
            </select>
          </div>

          <div className={styles.formSection}>
            <label>Confidence Threshold ({steps[2].config.threshold})</label>
            <input type="range" min="0" max="1" step="0.01" defaultValue="0.85" />
          </div>

          <div className={styles.formSection}>
            <label>Failure Action</label>
            <div className={styles.radioGroup}>
              <label><input type="radio" name="fail" defaultChecked /> Mark as NG</label>
              <label><input type="radio" name="fail" /> Halt Production</label>
              <label><input type="radio" name="fail" /> Retry Capture</label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
