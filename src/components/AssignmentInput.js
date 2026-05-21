'use client';

import { useState } from 'react';
import { UploadCloud, FileText, Loader2 } from 'lucide-react';
import styles from './AssignmentInput.module.css';

export default function AssignmentInput({ onAnalyze, isLoading }) {
  const [text, setText] = useState('');

  const handleSubmit = () => {
    if (text.trim().length > 10) {
      onAnalyze(text);
    }
  };

  const handleFileUpload = (e) => {
    // Mock file upload parsing for now
    const file = e.target.files?.[0];
    if (file) {
      alert(`Bestand geüpload: ${file.name}. Het parsen van PDF/Word bouwen we in zodra de basis staat.`);
      setText("Dit is een voorbeeld van tekst die uit het geüploade bestand is gehaald:\n\nDoel: Schrijf een verslag over een maatschappelijk probleem...");
    }
  };

  return (
    <div className="card">
      <h2>Stap 1: Invoer bestaande opdracht</h2>
      <p>Plak de tekst van je huidige opdracht hieronder, of upload een document.</p>
      
      <div className={styles.inputWrapper}>
        <label className={styles.fileDropZone}>
          <input 
            type="file" 
            accept=".pdf,.doc,.docx" 
            style={{ display: 'none' }} 
            onChange={handleFileUpload} 
          />
          <UploadCloud className={styles.icon} />
          <span>Klik hier om een PDF of Word bestand te uploaden</span>
          <span style={{ fontSize: '0.85rem' }}>(Wordt omgezet naar tekst)</span>
        </label>

        <label className={styles.label}>
          <FileText size={18} style={{ verticalAlign: 'middle', marginRight: '0.5rem' }} />
          Opdrachttekst
        </label>
        <textarea
          className={styles.textarea}
          placeholder="Plak hier de beschrijving, het doel en de eisen van je opdracht..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </div>

      <div className={styles.actions}>
        <button 
          className="btn btn-primary" 
          onClick={handleSubmit}
          disabled={isLoading || text.trim().length < 10}
        >
          {isLoading ? (
            <>
              <Loader2 size={18} className="animate-spin" style={{ marginRight: '0.5rem' }} />
              Bezig met analyseren...
            </>
          ) : (
            'Analyseer Opdracht'
          )}
        </button>
      </div>
    </div>
  );
}
