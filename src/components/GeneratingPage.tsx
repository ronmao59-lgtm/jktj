/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Sparkles, HeartPulse, ShieldAlert } from 'lucide-react';

interface GeneratingPageProps {
  onComplete: () => void;
}

const LOADING_STEPS = [
  "正在全方位分析机构的核心人群定位...",
  "正在精准辩证机构的优势项目卖点与表达...",
  "正在深度评估专家与老师的镜头出镜IP潜力...",
  "正在科学计算最佳短视频内容展现占比结构...",
  "正在研判机构当前的潜在增长短板与获客漏洞...",
  "正在为您装配首期5个大健康短剧爆发选题及脚本钩子..."
];

export default function GeneratingPage({ onComplete }: GeneratingPageProps) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [progressVal, setProgressVal] = useState(0);

  useEffect(() => {
    // Cycle text messages
    const textInterval = setInterval(() => {
      setCurrentStepIndex((prev) => {
        if (prev < LOADING_STEPS.length - 1) {
          return prev + 1;
        }
        return prev;
      });
    }, 280);

    // Smooth progress bar running to 100 over 1.8s
    const start = Date.now();
    const duration = 1800; // 1.8 seconds

    const progressInterval = setInterval(() => {
      const elapsed = Date.now() - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgressVal(pct);
      
      if (elapsed >= duration) {
        clearInterval(progressInterval);
        clearInterval(textInterval);
        onComplete();
      }
    }, 30);

    return () => {
      clearInterval(progressInterval);
      clearInterval(textInterval);
    };
  }, [onComplete]);

  return (
    <div id="generating_page" className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-6 relative overflow-hidden">
      
      {/* Abstract Glowing Background Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-900/10 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-teal-900/10 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-md w-full text-center space-y-8 z-10">
        
        {/* Animated Icon Ring */}
        <div className="relative inline-flex items-center justify-center">
          <div className="w-24 h-24 rounded-full border-2 border-emerald-500/20 border-t-emerald-400 border-r-emerald-400 animate-spin"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <HeartPulse className="w-10 h-10 text-emerald-400 animate-pulse" />
          </div>
        </div>

        {/* Header Title */}
        <div className="space-y-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-950 text-emerald-300 border border-emerald-900">
            <Sparkles className="w-3 h-3 text-emerald-400" />
            AI CONSULTANT ENGINE
          </span>
          <h2 className="text-xl md:text-2xl font-bold tracking-tight">大健康获客模型构建中</h2>
          <p className="text-xs text-slate-400 max-w-sm mx-auto leading-relaxed">
            系统正在根据 24 项辩证变量整合诊断矩阵，匹配您的核心病源契合度、推荐王牌高卡以及内容剧场脚本大纲。
          </p>
        </div>

        {/* Interactive progress and text status */}
        <div className="space-y-3 bg-slate-900/80 p-5 rounded-2xl border border-slate-800">
          <div className="flex justify-between items-center text-xs font-mono text-emerald-400">
            <span className="animate-pulse">● ANALYSIS RUNNING</span>
            <span>{progressVal}%</span>
          </div>

          {/* Progress outer track */}
          <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden">
            <div 
              className="bg-gradient-to-r from-emerald-500 to-teal-400 h-full transition-all duration-75"
              style={{ width: `${progressVal}%` }}
            ></div>
          </div>

          {/* Live Step description */}
          <p className="text-xs text-slate-300 font-medium tracking-wide min-h-[1.5rem] pt-1">
            {LOADING_STEPS[currentStepIndex]}
          </p>
        </div>

        <div className="text-[10px] text-slate-500 flex items-center justify-center gap-1.5">
          <ShieldAlert className="w-3.5 h-3.5" />
          正在执行大健康医疗广告违规词合规性初审过滤
        </div>

      </div>
    </div>
  );
}
