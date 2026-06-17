/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { BasicInfo, DiagnosisResult } from './types';
import { QUESTIONS } from './questions';
import { calculateResult } from './utils';

// Import our modular subcomponents
import HomePage from './components/HomePage';
import BasicInfoPage from './components/BasicInfoPage';
import QuizPage from './components/QuizPage';
import GeneratingPage from './components/GeneratingPage';
import ResultPage from './components/ResultPage';

type ScreenState = 'HOME' | 'BASIC' | 'QUIZ' | 'GENERATING' | 'RESULT';

export default function App() {
  // Screen and Flow state
  const [screen, setScreen] = useState<ScreenState>('HOME');
  
  // Basic user demographics
  const [formData, setFormData] = useState<BasicInfo>({
    institutionName: '',
    city: '',
    institutionType: '',
    primaryProblem: ''
  });

  // Quiz progression state
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  // Final processed diagnosis
  const [result, setResult] = useState<DiagnosisResult | null>(null);

  // --- HANDLERS ---
  const handleStart = () => {
    setScreen('BASIC');
  };

  const handleBasicBack = () => {
    setScreen('HOME');
  };

  const handleBasicSubmit = (info: BasicInfo) => {
    setFormData(info);
    setAnswers({}); // Reset previous answers when starting a new diagnostic session
    setCurrentQuestionIndex(0);
    setScreen('QUIZ');
  };

  const handleAnswerSelected = (questionId: number, optionId: string) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: optionId
    }));
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      // Trigger result calculation and enter generating loader
      const computed = calculateResult(formData, answers);
      setResult(computed);
      setScreen('GENERATING');
    }
  };

  const handlePrevQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const handleGeneratingComplete = () => {
    setScreen('RESULT');
  };

  const handleRestart = () => {
    setAnswers({});
    setCurrentQuestionIndex(0);
    setResult(null);
    setScreen('BASIC');
  };

  const handleGoHome = () => {
    setAnswers({});
    setCurrentQuestionIndex(0);
    setResult(null);
    setScreen('HOME');
  };

  // Screen Router
  return (
    <div className="min-h-screen bg-transparent select-none font-sans overflow-x-hidden antialiased">
      {screen === 'HOME' && (
        <HomePage onStart={handleStart} />
      )}

      {screen === 'BASIC' && (
        <BasicInfoPage 
          onBack={handleBasicBack} 
          onSubmit={handleBasicSubmit} 
        />
      )}

      {screen === 'QUIZ' && (
        <QuizPage 
          answers={answers}
          onAnswerSelected={handleAnswerSelected}
          onNext={handleNextQuestion}
          onPrev={handlePrevQuestion}
          currentIndex={currentQuestionIndex}
        />
      )}

      {screen === 'GENERATING' && (
        <GeneratingPage onComplete={handleGeneratingComplete} />
      )}

      {screen === 'RESULT' && result && (
        <ResultPage 
          formData={formData}
          result={result}
          onRestart={handleRestart}
          onGoHome={handleGoHome}
        />
      )}
    </div>
  );
}
