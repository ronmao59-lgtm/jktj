/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { QuizQuestion } from '../types';
import { QUESTIONS } from '../questions';
import { ChevronRight, ChevronLeft, Sparkles, AlertCircle } from 'lucide-react';

interface QuizPageProps {
  answers: Record<number, string>;
  onAnswerSelected: (questionId: number, optionId: string) => void;
  onNext: () => void;
  onPrev: () => void;
  currentIndex: number;
}

export default function QuizPage({
  answers,
  onAnswerSelected,
  onNext,
  onPrev,
  currentIndex
}: QuizPageProps) {
  const currentQuestion: QuizQuestion = QUESTIONS[currentIndex];
  const progressPerc = Math.round(((currentIndex + 1) / QUESTIONS.length) * 100);
  const selectedOptionId = answers[currentQuestion.id];

  const handleOptionClick = (optionId: string) => {
    onAnswerSelected(currentQuestion.id, optionId);
    // Auto advance with a slight visual rest to let the user see the high-light state
    setTimeout(() => {
      onNext();
    }, 280);
  };

  const isLastQuestion = currentIndex === QUESTIONS.length - 1;

  return (
    <div id="quiz_page" className="min-h-screen bg-gradient-to-b from-[#F3FDF6] via-[#FFFFFF] to-[#F1FAF5] text-gray-950 py-8 px-4 flex items-center justify-center">
      <div className="max-w-3xl w-full bg-white rounded-3xl shadow-xl border border-emerald-100 overflow-hidden flex flex-col min-h-[580px] justify-between">
        
        {/* Header Progress zone */}
        <div>
          <div className="bg-[#166534] p-4 text-emerald-100 flex justify-between items-center text-xs md:text-sm font-mono tracking-wider font-semibold">
            <span>诊断诊断测评进行中</span>
            <span className="bg-emerald-800 text-emerald-250 px-2.5 py-1 rounded-md">
              进度: {currentIndex + 1} / {QUESTIONS.length}
            </span>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-emerald-100/50 h-2 relative">
            <div 
              className="bg-emerald-500 h-full transition-all duration-300"
              style={{ width: `${progressPerc}%` }}
            ></div>
          </div>
        </div>

        {/* Question Area */}
        <div className="p-6 md:p-10 flex-1 flex flex-col justify-center">
          <div className="mb-8">
            <span className="inline-block text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded uppercase tracking-wider mb-2">
              第 {currentQuestion.id} 题
            </span>
            <h3 className="text-base md:text-xl font-bold text-gray-900 leading-snug">
              {currentQuestion.text}
            </h3>
          </div>

          {/* Option Grid */}
          <div className="space-y-3">
            {currentQuestion.options.map((opt) => {
              const isActive = selectedOptionId === opt.id;
              return (
                <button
                  key={opt.id}
                  id={`opt_${currentQuestion.id}_${opt.id}`}
                  type="button"
                  onClick={() => handleOptionClick(opt.id)}
                  className={`w-full text-left p-4 rounded-2xl border text-sm transition-all duration-205 cursor-pointer relative group ${
                    isActive 
                      ? 'bg-emerald-50 border-emerald-500 font-medium ring-2 ring-emerald-500/30' 
                      : 'bg-white border-gray-150 hover:border-emerald-250 hover:bg-emerald-50/10'
                  }`}
                >
                  <div className="flex items-start md:items-center gap-3">
                    <span className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 transition-colors ${
                      isActive 
                        ? 'bg-emerald-500 text-white' 
                        : 'bg-gray-150 text-gray-500 group-hover:bg-emerald-100 group-hover:text-emerald-700'
                    }`}>
                      {opt.id}
                    </span>
                    <span className={`text-xs md:text-sm leading-relaxed ${
                      isActive ? 'text-emerald-950 font-bold' : 'text-gray-700'
                    }`}>
                      {opt.text}
                    </span>
                  </div>

                  {/* Tick marker for active choice */}
                  {isActive && (
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 bg-emerald-500 text-white rounded-full flex items-center justify-center text-[10px] shadow">
                      ✓
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Footer controls */}
        <div className="p-6 border-t border-gray-100 bg-gray-50/50 flex justify-between items-center">
          <button
            type="button"
            onClick={onPrev}
            disabled={currentIndex === 0}
            className={`inline-flex items-center gap-1 text-xs md:text-sm font-medium px-4 py-2.5 rounded-xl border transition-all ${
              currentIndex === 0 
                ? 'opacity-40 cursor-not-allowed bg-transparent text-gray-400 border-gray-200' 
                : 'bg-white text-gray-600 hover:text-gray-800 border-gray-200 hover:border-gray-300'
            }`}
          >
            <ChevronLeft className="w-4 h-4" /> 上一题
          </button>

          {isLastQuestion ? (
            <button
              type="button"
              onClick={onNext}
              disabled={!selectedOptionId}
              className={`inline-flex items-center gap-2 text-xs md:text-sm font-bold px-6 py-2.5 rounded-xl shadow-sm transition-all cursor-pointer ${
                selectedOptionId 
                  ? 'bg-[#16A34A] hover:bg-[#166534] text-white' 
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }`}
            >
              生成的短剧定位报告 <Sparkles className="w-4 h-4 text-amber-300" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onNext}
              disabled={!selectedOptionId}
              className={`inline-flex items-center gap-1.5 text-xs md:text-sm font-semibold px-5 py-2.5 rounded-xl transition-all cursor-pointer ${
                selectedOptionId
                  ? 'bg-[#111827] hover:bg-slate-800 text-white'
                  : 'bg-gray-100 text-gray-400 cursor-not-allowed'
              }`}
            >
              下一题 <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>

      </div>
    </div>
  );
}
