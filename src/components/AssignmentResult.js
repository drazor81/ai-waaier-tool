'use client';

import { Check, Copy, Download, RotateCcw } from 'lucide-react';
import { useState } from 'react';
import styles from './AssignmentResult.module.css';

export default function AssignmentResult({ result, category, onRestart }) {
  const [copied, setCopied] = useState(false);

  const getCatClass = (cat) => {
    return styles[`cat${cat}`];
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const element = document.createElement("a");
    const file = new Blob([result], {type: 'text/markdown'});
    element.href = URL.createObjectURL(file);
    element.download = `opdracht-ai-waaier-cat${category}.md`;
    document.body.appendChild(element); // Required for this to work in FireFox
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="card">
      <h2>
        Stap 3: Jouw nieuwe opdracht
        <span className={`${styles.badge} ${getCatClass(category)}`}>
          Categorie {category}
        </span>
      </h2>
      <p>Hier is de omgevormde opdracht. Je kunt hem kopiëren of downloaden.</p>
      
      {/* 
        In een echte app zouden we hier een Markdown renderer gebruiken zoals 'react-markdown'.
        Voor deze mock tonen we de tekst simpelweg met behoud van witregels.
      */}
      <div className={styles.resultWrapper}>
        {result.split('\n').map((line, i) => (
          <span key={i}>
            {line}
            <br />
          </span>
        ))}
      </div>

      <div className={styles.actions}>
        <button className="btn btn-outline" onClick={onRestart}>
          <RotateCcw size={18} style={{ marginRight: '0.5rem' }} />
          Nieuwe opdracht
        </button>
        
        <div className={styles.rightActions}>
          <button className="btn btn-outline" onClick={handleDownload}>
            <Download size={18} style={{ marginRight: '0.5rem' }} />
            Download (.md)
          </button>
          
          <button className="btn btn-primary" onClick={handleCopy}>
            {copied ? (
              <><Check size={18} style={{ marginRight: '0.5rem' }} /> Gekopieerd!</>
            ) : (
              <><Copy size={18} style={{ marginRight: '0.5rem' }} /> Kopieer tekst</>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
