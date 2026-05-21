'use client';

import { Sparkles, ArrowLeft, ChevronRight, Loader2 } from 'lucide-react';
import styles from './CategoryAdvisor.module.css';

const CATEGORIES = [
  { id: 1, title: 'Geen AI', style: styles.cat1 },
  { id: 2, title: 'Plannen met AI', style: styles.cat2 },
  { id: 3, title: 'Verbeteren met AI', style: styles.cat3 },
  { id: 4, title: 'Samenwerken met AI', style: styles.cat4 },
  { id: 5, title: 'Innoveren met AI', style: styles.cat5 },
];

export default function CategoryAdvisor({ advice, onSelect, isLoading, onBack }) {
  if (!advice) return null;

  return (
    <div className="card">
      <h2>Stap 2: AI-advies & Categorie kiezen</h2>
      <p>Kies een categorie uit de AI-waaier om je opdracht naar om te vormen.</p>
      
      <div className={styles.adviceBox}>
        <div className={styles.adviceTitle}>
          <Sparkles size={20} color="var(--color-cat3)" />
          <span>Advies voor deze opdracht:</span>
        </div>
        <p style={{ margin: 0 }}>{advice.explanation}</p>
      </div>

      <div className={styles.categoriesGrid}>
        {CATEGORIES.map((cat) => {
          const isRecommended = advice.recommendedCategories.includes(cat.id);
          
          return (
            <div 
              key={cat.id} 
              className={`${styles.categoryCard} ${cat.style}`}
              data-recommended={isRecommended}
              onClick={() => !isLoading && onSelect(cat.id)}
            >
              {isRecommended && (
                <div className={styles.recommendedBadge}>Aanbevolen</div>
              )}
              <div className={styles.catNumber}>{cat.id}</div>
              <div className={styles.catTitle}>{cat.title}</div>
            </div>
          );
        })}
      </div>

      <div className={styles.actions}>
        <button 
          className="btn btn-outline" 
          onClick={onBack}
          disabled={isLoading}
        >
          <ArrowLeft size={18} style={{ marginRight: '0.5rem' }} />
          Terug naar invoer
        </button>
        {isLoading && (
          <div style={{ display: 'flex', alignItems: 'center', color: 'var(--text-secondary)' }}>
            <Loader2 size={18} className="animate-spin" style={{ marginRight: '0.5rem' }} />
            Opdracht omvormen...
          </div>
        )}
      </div>
    </div>
  );
}
