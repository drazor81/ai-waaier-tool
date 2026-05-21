'use client';

import { useState } from 'react';
import styles from './page.module.css';
import AssignmentInput from '@/components/AssignmentInput';
import CategoryAdvisor from '@/components/CategoryAdvisor';
import AssignmentResult from '@/components/AssignmentResult';

export default function Home() {
  const [step, setStep] = useState(1);
  const [originalAssignment, setOriginalAssignment] = useState('');
  const [advice, setAdvice] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [transformedAssignment, setTransformedAssignment] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleAnalyze = async (text) => {
    setOriginalAssignment(text);
    setIsLoading(true);
    
    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ assignmentText: text })
      });
      const data = await response.json();
      
      setAdvice(data);
      setStep(2);
    } catch (error) {
      console.error('Error:', error);
      alert('Er ging iets mis bij het analyseren van de opdracht.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleTransform = async (category) => {
    setSelectedCategory(category);
    setIsLoading(true);
    
    try {
      const response = await fetch('/api/transform', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ assignmentText: originalAssignment, targetCategory: category })
      });
      const data = await response.json();
      
      setTransformedAssignment(data.transformedAssignment);
      setStep(3);
    } catch (error) {
      console.error('Error:', error);
      alert('Er ging iets mis bij het omvormen van de opdracht.');
    } finally {
      setIsLoading(false);
    }
  };

  const resetFlow = () => {
    setStep(1);
    setOriginalAssignment('');
    setAdvice(null);
    setSelectedCategory(null);
    setTransformedAssignment('');
  };

  return (
    <>
      <header className={styles.header}>
        <div className={styles.container}>
          <h1 className={styles.title}>AI-waaier Opdracht Omvormer</h1>
          <p className={styles.subtitle}>Vorm je bestaande opdrachten eenvoudig om voor gebruik met AI</p>
        </div>
      </header>

      <main className={styles.main}>
        <div className={styles.container}>
          {step === 1 && (
            <div className={styles.stepContainer}>
              <AssignmentInput onAnalyze={handleAnalyze} isLoading={isLoading} />
            </div>
          )}

          {step === 2 && (
            <div className={styles.stepContainer}>
              <CategoryAdvisor 
                advice={advice} 
                onSelect={handleTransform} 
                isLoading={isLoading} 
                onBack={() => setStep(1)} 
              />
            </div>
          )}

          {step === 3 && (
            <div className={styles.stepContainer}>
              <AssignmentResult 
                result={transformedAssignment} 
                category={selectedCategory} 
                onRestart={resetFlow} 
              />
            </div>
          )}
        </div>
      </main>

      <footer className={styles.footer}>
        <p>Gebaseerd op de AI-waaier docent. Npuls.</p>
      </footer>
    </>
  );
}
