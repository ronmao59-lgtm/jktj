/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useState } from 'react';
import { BasicInfo, DiagnosisResult } from '../types';
import html2canvas from 'html2canvas';
import { 
  Award, 
  Calendar, 
  MapPin, 
  Activity, 
  CheckCircle, 
  AlertTriangle, 
  FileText, 
  TrendingUp, 
  Zap, 
  ArrowRight,
  RefreshCw, 
  Home,
  MessageSquare,
  Compass,
  Lock,
  UserCheck,
  Smartphone,
  Sparkles,
  Download,
  AlertCircle,
  Users
} from 'lucide-react';

interface ResultPageProps {
  formData: BasicInfo;
  result: DiagnosisResult;
  onRestart: () => void;
  onGoHome: () => void;
}

export default function ResultPage({
  formData,
  result,
  onRestart,
  onGoHome
}: ResultPageProps) {
  const reportRef = useRef<HTMLDivElement>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [showModal, setShowModal] = useState(false);
  
  // Modal Form State
  const [leadName, setLeadName] = useState('');
  const [leadWechat, setLeadWechat] = useState('');
  const [leadPhone, setLeadPhone] = useState('');
  const [leadMemo, setLeadMemo] = useState('');
  const [leadSubmitted, setLeadSubmitted] = useState(false);

  // Current Date Format
  const currentDate = new Date().toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  // Safe Image Save using html2canvas
  const saveAsImage = async () => {
    if (!reportRef.current) return;
    setIsSaving(true);
    try {
      // Small pause to let UI normalize
      await new Promise((resolve) => setTimeout(resolve, 350));
      const canvas = await html2canvas(reportRef.current, {
        useCORS: true,
        scale: 2, // improve resolution for sharing
        backgroundColor: '#F6FBF8',
        logging: false,
        windowWidth: 1024, // keep standard layout width for rendering
      });
      const url = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `【大健康短剧诊断】_${formData.institutionName || '大健康机构'}.png`;
      link.href = url;
      link.click();
      alert('诊断报告长图已成功生成并启动下载！您可以直接在手机相册中查看并分享给合伙人或团队。');
    } catch (error) {
      console.error('Failed to generate image', error);
      alert('图片合成失败。可能是浏览器拦截或内存限制，建议在电脑端使用 Chrome 浏览器下载，或直接使用手机自带的截长图功能。');
    } finally {
      setIsSaving(false);
    }
  };

  const handleModalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!leadName.trim() || !leadWechat.trim() || !leadPhone.trim()) {
      alert('请将必填信息（姓名、微信号、手机号）填写完整，以便顾问与您联系。');
      return;
    }
    setLeadSubmitted(true);
  };

  // --- HANDCRAFTED VECTOR SVG RADAR CHART ---
  // Coordinates for a standard 6-factor radar chart (radius=100, center=(160, 160))
  const radarRadius = 100;
  const radarCX = 160;
  const radarCY = 150;
  
  // Calculate vertices based on actual scores (0-100)
  const getRadarPoints = () => {
    return result.radarData.map((data, idx) => {
      const angle = (idx * Math.PI / 3) - Math.PI / 2;
      const valRatio = data.score / 100;
      const x = radarCX + radarRadius * valRatio * Math.cos(angle);
      const y = radarCY + radarRadius * valRatio * Math.sin(angle);
      return { x, y };
    });
  };

  const points = getRadarPoints();
  const polygonPointsStr = points.map(p => `${p.x},${p.y}`).join(' ');

  // Background Hexagon grid circles
  const hexGrids = [20, 40, 60, 80, 100];

  return (
    <div className="min-h-screen bg-[#F6FBF8] text-gray-900 pb-20">
      
      {/* Action Row at Top - Fixed */}
      <div className="bg-white/90 backdrop-blur-md sticky top-0 z-30 border-b border-gray-200 py-3.5 px-4 shadow-sm">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2.5 justify-between items-center">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-ping"></span>
            <p className="text-xs font-bold text-[#166534] font-mono tracking-tight uppercase">机构诊断完成 ｜ 报告已生成</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={saveAsImage}
              disabled={isSaving}
              className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white text-xs md:text-sm font-bold px-4 py-2 rounded-xl cursor-pointer shadow-sm disabled:opacity-50 transition-all"
            >
              <Download className="w-4 h-4" /> {isSaving ? '正在合成保存中...' : '保存报告长图 (去朋友圈)'}
            </button>
            <button
              onClick={onRestart}
              className="inline-flex items-center gap-1.5 bg-white hover:bg-gray-100 text-gray-700 text-xs md:text-sm font-semibold px-3 py-2 rounded-xl border border-gray-200 cursor-pointer transition-all"
            >
              <RefreshCw className="w-3.5 h-3.5" /> 重新诊断
            </button>
            <button
              onClick={onGoHome}
              className="inline-flex items-center gap-1.5 bg-white hover:bg-gray-100 text-gray-700 text-xs md:text-sm font-semibold px-3 py-2 rounded-xl border border-gray-200 cursor-pointer transition-all"
            >
              <Home className="w-3.5 h-3.5" /> 首页
            </button>
          </div>
        </div>
      </div>

      {/* Main Diagnosis Report wrapper designed for capture */}
      <div 
        ref={reportRef} 
        id="captured_report_doc" 
        className="max-w-4xl mx-auto bg-white shadow-xl hover:shadow-2xl border border-emerald-100/50 rounded-3xl mt-6 overflow-hidden transition-all duration-300"
      >
        
        {/* REPORT HEADER BRAND BLOCK */}
        <div className="bg-gradient-to-r from-[#113a20] to-[#166534] text-white p-7 md:p-10 relative">
          {/* Abstract background badge */}
          <div className="absolute right-6 top-6 opacity-10">
            <Award className="w-32 h-32" />
          </div>

          <div className="space-y-4 relative z-10">
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[10px] md:text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-mono uppercase tracking-widest">
              大健康定位增长咨询报告 ｜ ADVISORY REPORT
            </span>
            <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight leading-tight">
              《{formData.institutionName || '大健康机构'}》<br className="md:hidden" />短剧获客定位诊断报告
            </h1>
            
            {/* Meta tags grids */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-emerald-800/80 text-emerald-100 text-xs font-mono">
              <div className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-emerald-400 shrink-0" />
                <div>
                  <p className="text-[10px] text-emerald-100/50">诊断生成日期</p>
                  <p className="font-semibold">{currentDate}</p>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
                <div>
                  <p className="text-[10px] text-emerald-100/50">机构所在城市</p>
                  <p className="font-semibold text-white">{formData.city || '未填'}</p>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <Activity className="w-4 h-4 text-emerald-400 shrink-0" />
                <div>
                  <p className="text-[10px] text-emerald-100/50">申报机构类型</p>
                  <p className="font-semibold text-white">{formData.institutionType}</p>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <MessageSquare className="w-4 h-4 text-emerald-400 shrink-0" />
                <div>
                  <p className="text-[10px] text-emerald-100/50">申报核心痛点</p>
                  <p className="font-semibold text-amber-300 truncate max-w-[150px]">{formData.primaryProblem}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 md:p-10 space-y-12">
          
          {/* SECTION A: READINESS SCORE & Executive review SUMMARY */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            
            {/* Score Ring meter */}
            <div className="bg-gradient-to-b from-gray-50 to-white border border-gray-150 p-6 rounded-2xl flex flex-col items-center justify-center text-center shadow-inner">
              <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">短剧获客增长准备度</p>
              
              <div className="relative inline-flex items-center justify-center mb-3">
                {/* SVG Progress Circle */}
                <svg className="w-32 h-32 transform -rotate-90">
                  <circle 
                    cx="64" cy="64" r="54" 
                    className="stroke-gray-100 fill-none" 
                    strokeWidth="8"
                  />
                  <circle 
                    cx="64" cy="64" r="54" 
                    className="stroke-emerald-600 fill-none transition-all duration-1000" 
                    strokeWidth="8"
                    strokeDasharray={339}
                    strokeDashoffset={339 - (339 * result.totalScore) / 100}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute flex flex-col items-center">
                  <span className="text-3xl font-extrabold text-gray-900 font-mono tracking-tighter">{result.totalScore}</span>
                  <span className="text-[10px] font-bold text-[#166534] bg-emerald-50 px-1.5 py-0.5 rounded uppercase font-mono">{result.totalScore >= 80 ? 'HIGH POTENTIAL' : 'ACCUMULATING'}</span>
                </div>
              </div>

              <h4 className="text-sm font-extrabold text-[#166534]">{result.totalLevel}</h4>
            </div>

            {/* Verdict summary */}
            <div className="md:col-span-2 bg-[#F6FBF8] border border-emerald-100/60 p-6 rounded-2xl flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-extrabold text-white bg-emerald-600 px-2 py-0.5 rounded-md uppercase tracking-wider mb-2 inline-block">顾问鉴定词</span>
                <p className="text-sm md:text-base font-medium text-gray-800 leading-relaxed">
                  “{result.totalComment}”
                </p>
              </div>
              <div className="pt-4 border-t border-emerald-100 text-xs text-emerald-800 font-medium flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-emerald-600 rounded-full"></span>
                这说明您的机构资源需要精细整合，才能产生短视频内容的高转化率成果。
              </div>
            </div>

          </div>


          {/* SECTION B: PRIMARY STRATEGIC POSITIONING */}
          <div className="bg-slate-900 text-white rounded-3xl p-6 md:p-8 relative overflow-hidden shadow-lg border border-slate-800">
            {/* Glowing Accent */}
            <div className="absolute right-0 bottom-0 w-48 h-48 bg-emerald-500/10 rounded-full blur-2xl"></div>

            <div className="relative z-10 space-y-4">
              <span className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-300 bg-amber-500/10 px-2.5 py-1 rounded-md border border-amber-500/20 uppercase tracking-widest">
                核心主打定位结论 ｜ KEY POSITIONING
              </span>

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h3 className="text-xl md:text-2xl lg:text-3xl font-extrabold text-emerald-400 tracking-tight">
                    {result.mainPositioning}
                  </h3>
                  <p className="text-sm text-slate-300 mt-1">{result.positioningExplanation}</p>
                </div>
                <div className="shrink-0 bg-emerald-950/60 p-3.5 rounded-xl border border-emerald-800/40 text-[11px] font-medium text-emerald-300">
                  <p className="font-bold text-slate-300 uppercase">优先突破动作</p>
                  <p className="mt-0.5 font-sans font-bold">{result.priorityAction}</p>
                </div>
              </div>

              {/* Consultant explanation */}
              <div className="bg-slate-800/60 p-4 rounded-xl border border-slate-700/50 space-y-2 mt-4 text-xs md:text-sm">
                <p className="font-bold text-amber-300 flex items-center gap-1">
                  <Zap className="w-4 h-4" /> 增长顾问剖析评鉴：
                </p>
                <p className="text-slate-300 leading-relaxed font-normal">
                  {result.consultantComment}
                </p>
              </div>

              {/* Strengths & Risks */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div className="bg-[#111c16]/50 p-4 rounded-xl border border-emerald-950">
                  <h4 className="text-xs font-bold text-emerald-450 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <CheckCircle className="w-4 h-4 text-emerald-500" /> 当前机构特定优势（放大杠杆）
                  </h4>
                  <ul className="space-y-1 text-xs text-slate-350 list-disc list-inside">
                    {result.currentStrengths.map((str, sIdx) => <li key={sIdx}>{str}</li>)}
                  </ul>
                </div>

                <div className="bg-[#1e1414]/50 p-4 rounded-xl border border-rose-950">
                  <h4 className="text-xs font-bold text-rose-450 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 text-rose-500" /> 当前需要防备的黑洞风险
                  </h4>
                  <ul className="space-y-1 text-xs text-slate-350 list-disc list-inside">
                    {result.currentRisks.map((risk, rIdx) => <li key={rIdx}>{risk}</li>)}
                  </ul>
                </div>
              </div>

            </div>
          </div>


          {/* SECTION C: 6-DIMENSIONAL RADAR CHART & METRIC ANALYSIS */}
          <div className="space-y-6">
            <div className="border-b border-gray-150 pb-2">
              <h3 className="text-lg md:text-xl font-bold font-sans text-gray-900 tracking-tight flex items-center gap-2">
                <Compass className="w-5 h-5 text-emerald-600" />
                六大诊断维度雷达图及雷达因子解剖
              </h3>
              <p className="text-xs text-gray-500 mt-1">
                评分由您针对出镜能力、项目定价、客户转化决策周期以及日常故事积累数据深度转化生成。
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center text-xs">
              
              {/* Handcrafted Vector Radar Chart Container */}
              <div className="md:col-span-5 flex flex-col justify-center items-center bg-[#F6FBF8]/40 border border-emerald-500/10 p-4 rounded-2xl shadow-inner">
                <span className="text-[10px] text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded font-mono font-bold mb-3 tracking-wider">
                  VISUAL RADAR MATRIX
                </span>
                
                {/* SVG Radar */}
                <div className="w-full max-w-[280px]">
                  <svg viewBox="0 0 320 300" className="w-full h-auto overflow-visible">
                    {/* Draw hex grids */}
                    {hexGrids.map((gVal) => {
                      const ratio = gVal / 100;
                      const gridPoints = result.radarData.map((_, idx) => {
                        const angle = (idx * Math.PI / 3) - Math.PI / 2;
                        const x = radarCX + radarRadius * ratio * Math.cos(angle);
                        const y = radarCY + radarRadius * ratio * Math.sin(angle);
                        return `${x},${y}`;
                      }).join(' ');

                      return (
                        <polygon 
                          key={gVal}
                          points={gridPoints} 
                          className="fill-none stroke-emerald-100/60" 
                          strokeWidth="1.2"
                          strokeDasharray={gVal < 100 ? "3,3" : "none"}
                        />
                      );
                    })}

                    {/* Outer Spokes axises */}
                    {result.radarData.map((data, idx) => {
                      const angle = (idx * Math.PI / 3) - Math.PI / 2;
                      const xEnd = radarCX + radarRadius * Math.cos(angle);
                      const yEnd = radarCY + radarRadius * Math.sin(angle);
                      return (
                        <line 
                          key={idx}
                          x1={radarCX} y1={radarCY}
                          x2={xEnd} y2={yEnd} 
                          className="stroke-gray-150" 
                          strokeWidth="1"
                        />
                      );
                    })}

                    {/* Filled Radar Area */}
                    <polygon 
                      points={polygonPointsStr} 
                      className="fill-emerald-500/25 stroke-emerald-600" 
                      strokeWidth="2.5"
                    />

                    {/* Data nodes */}
                    {points.map((p, idx) => (
                      <circle 
                        key={idx} 
                        cx={p.x} cy={p.y} r="4" 
                        className="fill-white stroke-emerald-700" 
                        strokeWidth="2"
                      />
                    ))}

                    {/* Labels */}
                    {result.radarData.map((data, idx) => {
                      const angle = (idx * Math.PI / 3) - Math.PI / 2;
                      // Offset labels outward a bit for readability
                      const labelRadius = radarRadius + 22;
                      const x = radarCX + labelRadius * Math.cos(angle);
                      const y = radarCY + labelRadius * Math.sin(angle);
                      
                      // Text alignment adjustment
                      let textAnchor = "middle";
                      if (Math.cos(angle) > 0.2) textAnchor = "start";
                      if (Math.cos(angle) < -0.2) textAnchor = "end";

                      return (
                        <g key={idx}>
                          <text 
                            x={x} y={y - 3} 
                            className="fill-gray-900 font-sans font-bold text-[10px] md:text-[11px]" 
                            textAnchor={textAnchor}
                          >
                            {data.subject}
                          </text>
                          <text 
                            x={x} y={y + 8} 
                            className="fill-emerald-700 font-mono font-extrabold text-[9px]" 
                            textAnchor={textAnchor}
                          >
                            {data.score}分
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>

              {/* Detailed metrics explanation list */}
              <div className="md:col-span-7 space-y-4">
                {result.radarData.map((data, idx) => {
                  const levelColor = 
                    data.score >= 85 ? 'text-emerald-700 bg-emerald-50 border-emerald-200' :
                    data.score >= 70 ? 'text-amber-700 bg-amber-50 border-amber-200' :
                    data.score >= 55 ? 'text-purple-700 bg-purple-50 border-purple-200' : 
                    'text-rose-700 bg-rose-50 border-rose-200';
                  
                  return (
                    <div key={idx} className="bg-gray-50 rounded-xl p-4 border border-gray-150 space-y-1.5">
                      <div className="flex justify-between items-center flex-wrap gap-2">
                        <div className="flex items-center gap-1.5">
                          <span className="w-5 h-5 rounded bg-white text-gray-700 border border-gray-200 flex items-center justify-center font-bold font-mono text-[10px]">{idx + 1}</span>
                          <h4 className="font-bold text-gray-900 text-sm">{data.subject}</h4>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="font-mono font-black text-gray-900">{data.score}分</span>
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${levelColor}`}>
                            {data.level}
                          </span>
                        </div>
                      </div>
                      <p className="text-[11px] text-gray-500">{data.description}</p>
                      <p className="text-xs text-gray-700 font-medium">👉 <span className="text-gray-900 font-bold">点评：</span>{data.comment}</p>
                      <p className="text-xs text-emerald-800 font-semibold bg-emerald-50/50 p-2 rounded-lg border border-emerald-100/50">🛠️ <span className="font-bold">改进建议：</span>{data.improvement}</p>
                    </div>
                  );
                })}
              </div>

            </div>
          </div>


          {/* SECTION D: TWO-COLUMN ANALYSIS PLOTS */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch text-xs md:text-sm">
            
            {/* MATCHED PRIME AUDIENCES */}
            <div className="bg-[#FFFFFF] border border-gray-150 rounded-2xl p-5 md:p-6 flex flex-col justify-between">
              <div>
                <h4 className="text-base font-extrabold text-gray-900 pb-3 border-b border-gray-150 flex items-center gap-1.5">
                  <Users className="w-4 h-5 text-emerald-600" />
                  定制匹配：最容易突破的第一打法客群
                </h4>
                <p className="text-xs text-gray-500 mt-2 mb-4 leading-relaxed">
                  内容起步切忌大包大揽。建议从以下高契合主力客群中挑选最成熟的一个，连续拍30条打透主线。
                </p>

                <div className="space-y-5">
                  {result.targetAudienceRecommendations.map((rec, rIdx) => (
                    <div key={rIdx} className="bg-emerald-50/20 border border-emerald-100 rounded-xl p-4 space-y-3">
                      <div className="flex justify-between items-center border-b border-emerald-100/50 pb-2">
                        <h5 className="font-bold text-emerald-900 text-xs md:text-sm">{rec.name}</h5>
                        <span className="font-mono font-extrabold text-[#111827] bg-emerald-100 px-2 py-0.5 rounded text-[10px]">
                          推荐指数: {rec.index}
                        </span>
                      </div>
                      
                      <div className="space-y-1.5 text-xs text-gray-700 leading-relaxed font-normal">
                        <p><span className="font-bold text-gray-900">👥 人群画像：</span>{rec.portrait}</p>
                        <p><span className="font-bold text-[#b91c1c]">🚨 核心痛点：</span>{rec.painPoint}</p>
                        <p><span className="font-bold text-[#1e3a8a]">💰 付费动机：</span>{rec.motivation}</p>
                        <p><span className="font-bold text-gray-900">🎬 短剧切点：</span>{rec.angle}</p>
                        <p className="bg-[#DCFCE7] p-2 rounded border border-emerald-200 mb-1 text-[11px] text-emerald-950 font-semibold">
                          ⚓ 营销吸睛钩子：{rec.hook}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* PRODUCT BLUEPRINT */}
            <div className="bg-[#FFFFFF] border border-gray-150 rounded-2xl p-5 md:p-6 flex flex-col justify-between">
              <div>
                <h4 className="text-base font-extrabold text-gray-900 pb-3 border-b border-gray-150 flex items-center gap-1.5">
                  <Award className="w-5 h-5 text-emerald-600" />
                  首推爆品：最优先包装的核心王牌
                </h4>
                <p className="text-xs text-gray-500 mt-2 mb-4 leading-relaxed">
                  大健康不需要把所有项目全发到视频里。用短剧将唯一的“头牌主干”彻底说深、说透，建立深度理解。
                </p>

                <div className="space-y-4 text-xs md:text-sm text-gray-700 font-normal leading-relaxed">
                  <div className="bg-amber-50/50 border border-amber-200 p-4 rounded-xl space-y-2">
                    <span className="text-[10px] font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded uppercase">爆款主推类型</span>
                    <h5 className="font-extrabold text-gray-900 text-sm">{result.advantageProject.type}</h5>
                    <p className="text-gray-600">{result.advantageProject.reason}</p>
                  </div>

                  <div className="space-y-2">
                    <p><span className="font-bold text-gray-900 flex items-center gap-1">🎥 视频中怎么展现？</span> 
                    {result.advantageProject.dramaExpression}</p>
                    
                    <p className="bg-rose-50 text-rose-900 p-3 rounded-lg border border-rose-100 text-xs">
                      <span className="font-bold text-rose-800">⚠️ 避坑黑点（千万别推这个）：</span> 
                      {result.advantageProject.notRecommended}
                    </p>

                    <div className="bg-emerald-500/5 p-4 rounded-xl border border-emerald-500/20 space-y-1.5">
                      <p className="font-bold text-[#166534] text-xs">🎁 顾问特设：首单锁定大卡体验包装方案</p>
                      <p className="text-gray-800 leading-normal text-xs">{result.advantageProject.firstPackageProposal}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>


          {/* SECTION E: CLINICAL BUYER PERSONA TABULAR BENTO */}
          <div className="bg-[#FFFFFF] border border-gray-150 rounded-2xl p-6 md:p-8 space-y-5">
            <h4 className="text-base md:text-lg font-extrabold text-gray-900 pb-2 border-b border-gray-150 flex items-center gap-1.5">
              <Compass className="w-5 h-5 text-emerald-600" />
              成交穿透：大健康增长系统最佳成交「客户画像」
            </h4>
            <p className="text-xs text-slate-500 leading-normal font-normal mt-1">
              这位是你在互联网端能够引流来的最容易买单的决策客群。所有的文案设计、口播眼神深度以及视频剧场场景都推荐完全代入她。
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-gray-700">
              <div className="space-y-3 bg-gray-50 p-4 rounded-xl border border-gray-150">
                <p className="font-bold text-gray-900 text-sm border-b border-gray-200 pb-1 flex items-center gap-1.5">👨‍👩‍👧 核心基础属性</p>
                <p><span className="font-bold">决策者标签：</span>{result.easyDealCustomer.name}</p>
                <p><span className="font-bold">高危年龄段：</span>{result.easyDealCustomer.ageGroup}</p>
                <p><span className="font-bold">潜在性别比：</span>{result.easyDealCustomer.gender}</p>
                <p className="leading-normal"><span className="font-bold">生活痛心场景：</span>{result.easyDealCustomer.lifeScenario}</p>
              </div>

              <div className="space-y-3 bg-gray-50 p-4 rounded-xl border border-gray-150">
                <p className="font-bold text-gray-900 text-sm border-b border-gray-200 pb-1 flex items-center gap-1.5 block">📊 双重核心需求剖析</p>
                <p className="text-[#b91c1c]"><span className="font-bold">表层痛点：</span>{result.easyDealCustomer.painPoint}</p>
                <p><span className="font-bold">表层浅诉求：</span>{result.easyDealCustomer.shallowNeed}</p>
                <p className="bg-emerald-50 text-emerald-950 p-2 rounded-lg font-semibold"><span className="font-bold">底层隐藏安全感痛点：</span>{result.easyDealCustomer.deepNeed}</p>
              </div>

              <div className="space-y-3 bg-gray-50 p-4 rounded-xl border border-gray-150">
                <p className="font-bold text-gray-900 text-sm border-b border-gray-200 pb-1 flex items-center gap-1.5 block font-sans">🔑 成交突破开关</p>
                <p><span className="font-bold">激发动力：</span>{result.easyDealCustomer.motivation}</p>
                <p><span className="font-bold text-purple-800">核心决策犹豫点：</span>{result.easyDealCustomer.hurdle}</p>
                <p><span className="font-bold">首单引诱器：</span>{result.easyDealCustomer.hook}</p>
                <p className="bg-amber-100/40 p-2 rounded-lg border border-amber-300/40 leading-relaxed text-xs"><span className="font-bold text-amber-900">企微私域承接成功密码：</span>{result.easyDealCustomer.privateDomainSuccess}</p>
              </div>
            </div>
          </div>


          {/* SECTION F: EXPERT PERSONALITY & CAMERA GUIDE */}
          <div className="bg-[#F8FAF9] border border-gray-150 rounded-2xl p-6 md:p-8 space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-200 pb-3">
              <div>
                <h4 className="text-base md:text-lg font-extrabold text-gray-900 flex items-center gap-1.5">
                  <UserCheck className="w-5 h-5 text-emerald-600" />
                  专家老师 IP 化定位指数 
                </h4>
                <p className="text-xs text-gray-500 mt-1">评估大夫是否适合充当门前信任金字招牌，以及对应的包装战术建议。</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-gray-500">潜力评估得分:</span>
                <span className="text-2xl font-black font-mono text-emerald-700">{result.expertIp.score}分</span>
                <span className="bg-emerald-100 text-emerald-800 font-bold text-[10px] px-2 py-1 rounded">
                  {result.expertIp.level}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs md:text-sm">
              <div className="space-y-4">
                <div className="bg-white p-4 rounded-xl border border-gray-150 space-y-1.5 shadow-sm">
                  <p className="font-bold text-gray-900">🎬 最佳上镜出镜方式：</p>
                  <p className="text-gray-700 font-semibold">{result.expertIp.appearance}</p>
                </div>
                
                <div className="bg-white p-4 rounded-xl border border-gray-150 space-y-1.5 shadow-sm">
                  <p className="font-bold text-gray-900">🎭 出镜人设台词配角色定位：</p>
                  <p className="text-gray-700 leading-normal">{result.expertIp.role}</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-white p-4 rounded-xl border border-gray-150 space-y-1.5 shadow-sm">
                  <p className="font-bold text-gray-900">🎙️ 镜头前表达和表现力改进建议：</p>
                  <p className="text-gray-700 leading-normal">{result.expertIp.tips}</p>
                </div>

                <div className="bg-[#DCFCE7]/40 p-4 rounded-xl border border-emerald-250 space-y-1.5 shadow-sm text-xs font-medium text-emerald-950">
                  <p className="font-bold text-[#166534]">🎯 推荐拍摄的第一支硬核 IP 爆火主题：</p>
                  <p className="font-sans font-bold leading-normal">{result.expertIp.firstTopic}</p>
                </div>
              </div>
            </div>
          </div>


          {/* SECTION G: CONTENT RATIO & FORMAT SELECTION */}
          <div className="bg-white border border-gray-155 rounded-2xl p-6 md:p-8 space-y-6">
            <div className="border-b border-gray-150 pb-3">
              <h4 className="text-base md:text-lg font-extrabold text-gray-900 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-emerald-600" />
                推荐短视频发布内容类型最优占比占比 (100%模型)
              </h4>
              <p className="text-xs text-gray-500 mt-1">
                根据您的机构定位及客户犹豫点加权分析，您应当严格按照以下黄金比例生产并分配选题！
              </p>
            </div>

            {/* Custom Interactive Three-Color Percentage Bar Chart */}
            <div className="space-y-4">
              <div className="w-full bg-gray-100 h-6.5 rounded-xl overflow-hidden flex font-sans text-[10px] md:text-xs font-bold text-white text-center shadow-inner select-none">
                <div 
                  style={{ width: `${result.contentMix.professional}%` }} 
                  className="bg-emerald-600 flex items-center justify-center transition-all duration-300 hover:opacity-90 cursor-help"
                  title="专业型内容"
                >
                  专业知识型 {result.contentMix.professional}%
                </div>
                <div 
                  style={{ width: `${result.contentMix.story}%` }} 
                  className="bg-amber-500 flex items-center justify-center transition-all duration-300 hover:opacity-90 cursor-help"
                  title="故事转化型"
                >
                  故事变迁型 {result.contentMix.story}%
                </div>
                <div 
                  style={{ width: `${result.contentMix.emotion}%` }} 
                  className="bg-sky-500 flex items-center justify-center transition-all duration-300 hover:opacity-90 cursor-help"
                  title="情绪共鸣型"
                >
                  暖心共鸣型 {result.contentMix.emotion}%
                </div>
              </div>

              {/* Legendary table of three styles details */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-normal text-gray-650 leading-relaxed pt-2">
                <div className="p-3 rounded-lg border-l-4 border-emerald-600 bg-emerald-50/20">
                  <h5 className="font-bold text-emerald-900 text-xs">专业型内容 ({result.contentMix.professional}%)</h5>
                  <p className="text-[11px] text-gray-500 mt-1 font-sans">
                    专家讲解答疑、科普健康误区叫停、拆解机制。大显权威靠得住。
                  </p>
                </div>
                <div className="p-3 rounded-lg border-l-4 border-amber-500 bg-amber-50/20">
                  <h5 className="font-bold text-amber-900 text-xs">人类剧情故事型 ({result.contentMix.story}%)</h5>
                  <p className="text-[11px] text-gray-500 mt-1 font-sans">
                    真实案例、治疗的心路历程变迁、顾客反差反馈。用见证征服防线。
                  </p>
                </div>
                <div className="p-3 rounded-lg border-l-4 border-sky-500 bg-sky-50/20">
                  <h5 className="font-bold text-sky-900 text-xs">情绪生活共鸣型 ({result.contentMix.emotion}%)</h5>
                  <p className="text-[11px] text-gray-500 mt-1 font-sans">
                    打工人疲惫日常、带娃崩溃瞬间，切中生活的脆弱时段。促成咨询。
                  </p>
                </div>
              </div>
            </div>

            {/* Content directions layout - good vs bad */}
            <div className="p-5 rounded-2xl bg-slate-900 text-slate-100 text-xs md:text-sm space-y-4">
              <span className="text-[10px] text-amber-400 font-bold bg-[#332a15] px-2 py-0.5 rounded border border-amber-900 uppercase">
                短篇内容具体拍法实训 ｜ DRAMA SHOOTING GUIDE
              </span>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <p className="text-emerald-400 font-bold font-sans">🎬 推荐主内容基调：{result.contentDirection.direction}</p>
                  <p className="text-slate-300 leading-normal mt-1">{result.contentDirection.reason}</p>
                </div>
                <div className="bg-[#DCFCE7] text-emerald-950 p-3.5 rounded-xl border border-emerald-250 font-medium">
                  <p className="font-bold text-[#166534] text-xs flex items-center gap-1">👉 推荐口播脚本示例开场：</p>
                  <p className="italic mt-1 leading-normal">“{result.contentDirection.badPracticeOnCamera}”</p>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800 text-[11px] md:text-xs">
                <span className="font-bold text-rose-450">⚠️ 严禁做的动作（避坑警告）：</span> {result.contentDirection.goodPracticeOnCamera}
              </div>
            </div>
          </div>


          {/* SECTION H: CORE WEAKNESSES AND STRUCTURAL BOTTLENECKS */}
          <div className="border border-red-100 rounded-3xl p-6 md:p-8 space-y-6 bg-[#FEFCFC]">
            <div className="border-b border-rose-200 pb-2">
              <h4 className="text-base md:text-lg font-bold text-rose-950 flex items-center gap-1.5">
                <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
                问题解剖：机构当前短板诊断（获客漏气的三大黑洞）
              </h4>
              <p className="text-xs text-rose-800 mt-1 font-medium bg-rose-50 p-2 rounded-xl border border-rose-100">
                诊断警告：盲目买设备、搞低价团购或频繁在店里对人推销不是根本，应率先纠治以下底层运营和观念硬伤。
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5">
              {result.weaknessDiagnosis.map((item, idx) => (
                <div key={idx} className="bg-white hover:bg-rose-50/5 p-5 rounded-2xl border border-gray-150 hover:border-rose-200 transition-all shadow-sm">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-5 h-5 bg-rose-50 text-rose-700 border border-rose-250 rounded-full flex items-center justify-center font-bold text-[10px]">{idx + 1}</span>
                    <h5 className="font-extrabold text-amber-950 text-sm">{item.name}</h5>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-gray-700 leading-normal pl-7 pt-1 font-normal">
                    <p><span className="font-bold text-slate-800">● 表现症状：</span>{item.performance}</p>
                    <p><span className="font-bold text-rose-800">● 获客影响：</span>{item.impact}</p>
                  </div>

                  <div className="mt-3 bg-slate-50 p-3.5 rounded-xl border border-gray-200 pl-7 text-xs font-normal">
                    <p className="font-bold text-[#111827] text-xs">🛠️ 精准整改运营动作：</p>
                    <ul className="list-decimal list-inside text-gray-700 mt-1 space-y-0.5 font-medium leading-relaxed">
                      {item.actions.map((act, aIdx) => <li key={aIdx}>{act}</li>)}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>


          {/* SECTION I: 3 CLINICAL GROWTH SUGGESTIONS */}
          <div className="space-y-6">
            <div className="border-b border-gray-150 pb-2">
              <h4 className="text-base md:text-lg font-bold text-gray-900 flex items-center gap-2">
                <Compass className="w-5 h-5 text-emerald-600 animate-spin-slow" />
                增长破局：给您的 3 条顾问级短剧获客实操建议
              </h4>
              <p className="text-xs text-gray-500 mt-1">资深顾问建议：按照以下顺序和部署，逐次完成获客新基建的搭建。</p>
            </div>

            <div className="grid grid-cols-1 gap-6">
              {result.growthSuggestions.map((sug, idx) => (
                <div key={idx} className="bg-[#F3FDF5]/50 border border-emerald-100 rounded-2xl p-6 space-y-3 shadow-sm relative overflow-hidden">
                  <div className="absolute right-0 top-0 bg-emerald-100 text-[#166534] font-bold text-xs py-1 px-3.5 rounded-bl-xl font-mono">
                    SUGGESTION 0{idx + 1}
                  </div>
                  <h4 className="font-extrabold text-gray-900 text-sm md:text-base pr-20">{sug.title}</h4>
                  <p className="text-xs text-emerald-800 font-bold flex items-center gap-1 bg-emerald-100/50 p-2 rounded-lg border border-emerald-250 inline-block">🎯 实战目标：{sug.target}</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs md:text-sm text-gray-700 leading-relaxed font-normal pt-2 border-t border-emerald-100/40">
                    <div>
                      <p className="font-bold text-[#111827] mb-1">🔍 研判依据：</p>
                      <p>{sug.reason}</p>
                    </div>
                    <div>
                      <p className="font-bold text-[#111827] mb-1">🚀 推进路径实操：</p>
                      <p className="font-medium text-emerald-950 font-sans">{sug.method}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>


          {/* SECTION J: 5 CURATED READY-TO-SHOOT SCRIPTS */}
          <div className="space-y-6">
            <div className="border-b border-gray-150 pb-2">
              <h4 className="text-base md:text-lg font-bold text-gray-900 flex items-center gap-1.5 font-sans">
                <Smartphone className="w-5 h-5 text-emerald-600 animate-bounce" />
                开号必备：根据算法高度定制的 5 个短剧引流选题
              </h4>
              <p className="text-xs text-gray-500 mt-1">这5支短剧可作为起号和首月的主推题材，包含痛点切片与顺畅导流钩子。</p>
            </div>

            <div className="grid grid-cols-1 gap-6">
              {result.shortDramaTopics.map((topic, tIdx) => (
                <div key={tIdx} id={`topic_box_${tIdx}`} className="bg-white hover:bg-slate-50 border border-gray-200 rounded-2xl p-5 md:p-6 space-y-4 shadow-sm transition-all">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-200 pb-3">
                    <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded">选题 {tIdx + 1}</span>
                    <span className="text-[11px] font-semibold text-slate-500">主攻客群：<span className="font-bold text-slate-800 font-mono">{topic.target}</span></span>
                    <span className="text-[11px] font-bold text-amber-850 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                      方向：{topic.type}
                    </span>
                  </div>

                  <h5 className="font-extrabold text-gray-900 text-sm md:text-base leading-snug">
                    {topic.title}
                  </h5>

                  <div className="bg-rose-50/50 p-3 rounded-lg border border-rose-100 text-xs text-rose-950">
                    <p className="font-bold text-[#b91c1c]">🚨 3秒黄金吸睛钩子：</p>
                    <p className="font-semibold italic mt-0.5">{topic.hook}</p>
                  </div>

                  <div className="text-xs md:text-sm text-gray-700 space-y-1.5 font-normal leading-relaxed">
                    <p className="font-bold text-slate-900">🎬 镜头情节连贯推进（剧情简述）：</p>
                    <p className="text-gray-600 pl-4 border-l-2 border-gray-200 font-normal">{topic.plot}</p>
                  </div>

                  <div className="bg-emerald-50 p-3.5 rounded-xl border border-emerald-200/50 text-xs font-semibold text-emerald-950">
                    <p className="font-bold text-[#166534]">🎯 结尾首单收尾漏斗动作（成交钩子）：</p>
                    <p className="mt-1 leading-normal">{topic.cta}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>


          {/* SECTION K: FIRST DRAMA SCRIPT HOOKS */}
          <div className="bg-slate-900 text-white rounded-3xl p-6 md:p-8 space-y-5 border border-slate-800 shadow-md">
            <h4 className="text-base md:text-lg font-bold text-emerald-400 flex items-center gap-1.5">
              <Zap className="w-5 h-5 text-amber-400" />
              直录金句：3款直接可供录制的爆火「开头脚本钩子」
            </h4>
            <p className="text-xs text-slate-400 mt-1 font-normal leading-normal">
              拍摄视频口播或情景剧时，前3秒的声音必须拥有极硬的牙齿，让人脑瞬间停顿并放弃手指滑动。
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-xs">
              <div className="bg-slate-800 p-4.5 rounded-xl border border-slate-700 relative">
                <span className="absolute -top-2 left-4 bg-emerald-600 text-[9px] px-1.5 py-0.5 rounded font-black tracking-wide">情绪击碎钩子</span>
                <p className="font-medium text-slate-200 italic leading-relaxed pt-2">
                  “{result.firstHooks.emotion}”
                </p>
                <p className="text-[10px] text-slate-500 mt-3">适合：深夜、情绪生活场景切入，用于击穿心里防线。</p>
              </div>

              <div className="bg-slate-800 p-4.5 rounded-xl border border-slate-700 relative">
                <span className="absolute -top-2 left-4 bg-teal-600 text-[9px] px-1.5 py-0.5 rounded font-black tracking-wide">焦虑硬痛点钩子</span>
                <p className="font-medium text-slate-200 italic leading-relaxed pt-2">
                  “{result.firstHooks.painPoint}”
                </p>
                <p className="text-[10px] text-slate-500 mt-3">适合：亚健康慢病、身材下垂衰老等极高生存顾虑客群。</p>
              </div>

              <div className="bg-slate-800 p-4.5 rounded-xl border border-slate-700 relative">
                <span className="absolute -top-2 left-4 bg-amber-500 text-slate-900 text-[9px] px-1.5 py-0.5 rounded font-black tracking-wide">专业反常识纠正</span>
                <p className="font-medium text-slate-200 italic leading-relaxed pt-2">
                  “{result.firstHooks.anticonven}”
                </p>
                <p className="text-[10px] text-slate-500 mt-3">适合：权威专家单人面对黑板打点辟谣，建立高傲学术位。</p>
              </div>
            </div>
          </div>


          {/* COMPLIANCE FOOTER NOTE INSIDE CAPTURED CANVAS */}
          <div className="pt-6 border-t border-gray-200 text-center space-y-1">
            <p className="text-[10px] text-gray-400 leading-relaxed max-w-xl mx-auto font-normal flex items-start gap-1 justify-center">
              <AlertCircle className="w-4 h-4 text-gray-300 shrink-0 mt-0.5" />
              该诊断结论是由系统后台增长引擎评估模型，根据您主动申报填答的24项临床营销参数（如专家镜头出镜、核心主打、人群契合等）自动归纳演算得出的品牌咨询及内容整顿大纲。本分析报告并非临床医疗诊断依据、任何病种治愈承诺、非药物调配方案或治疗路径推荐。如果您遇到了严重的器官或躯体顽固病患，请务必及时前往正规医院开展诊疗。
            </p>
          </div>

        </div>
      </div>

      {/* FOOTER CTA SECTION */}
      <div className="max-w-4xl mx-auto mt-10 text-center px-4">
        <div className="bg-gradient-to-r from-emerald-100/50 via-emerald-105-30 mt-6 to-emerald-25-30 p-8 rounded-3xl border border-emerald-200/50 space-y-4">
          <h3 className="text-lg md:text-xl font-black text-gray-900 tracking-tight">想拿到落地版的《机构专属短剧获客与拍摄脚本方案》？</h3>
          <p className="text-xs md:text-sm text-gray-600 max-w-2xl mx-auto leading-relaxed font-normal">
            诊断大纲只是第一步。如果您需要深度包装优势大单、梳理出能通过审核的20期镜头短视频脚本、培训出能言善辩的权威专家IP、以及把微信号引流转化过程顺畅做实，可以预约资深顾问1对1面对面针对性诊断。
          </p>
          <div className="pt-3">
            <button
              onClick={() => setShowModal(true)}
              id="btn_open_lead_modal"
              className="inline-flex items-center gap-2 bg-[#16A34A] hover:bg-[#166534] active:scale-95 text-white font-bold text-base md:text-lg px-8 py-4.5 rounded-full shadow-lg hover:shadow-emerald-200/50 cursor-pointer transition-all duration-300"
            >
              预约一对一深度增长会诊
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* LEAD CAPTURE POPUP MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black/65 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-white rounded-3xl overflow-hidden shadow-2xl border border-emerald-100/80 animate-zoomIn relative">
            
            {/* Header banner */}
            <div className="bg-[#166534] p-5 text-white text-center">
              <h3 className="text-lg font-bold">预约 1对1 增长战略会诊</h3>
              <p className="text-xs text-emerald-100/90 mt-1">我们将根据您的定位，为您安排最匹配的技术操盘手</p>
            </div>

            {leadSubmitted ? (
              <div className="p-8 text-center space-y-4">
                <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center text-3xl mx-auto">
                  ✓
                </div>
                <h4 className="text-lg font-bold text-gray-900">信息确认已完成</h4>
                <p className="text-xs md:text-sm text-gray-500 leading-relaxed">
                  您的机构首期诊断参数已成功同步录入！健康行业增长顾问将在 2 个工作日内通过申报微信或手机号与您进行联络，为您提供进一步的辅导建议。
                </p>
                <div className="pt-4">
                  <button
                    onClick={() => {
                      setLeadSubmitted(false);
                      setShowModal(false);
                    }}
                    className="w-full bg-[#111827] text-white py-3 rounded-xl font-bold text-xs hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    返回报告阅读页
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleModalSubmit} className="p-6 space-y-4.5 text-xs md:text-sm text-gray-700">
                <div className="space-y-1.5">
                  <label className="font-semibold text-gray-750 block">申报人真实姓名 <span className="text-rose-500">*</span></label>
                  <input
                    type="text"
                    required
                    value={leadName}
                    onChange={(e) => setLeadName(e.target.value)}
                    placeholder="请输入姓名（比如：张院长、李操盘）"
                    className="w-full px-3.5 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none text-xs"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-semibold text-gray-750 block">申报微信号 <span className="text-rose-500">*</span></label>
                  <input
                    type="text"
                    required
                    value={leadWechat}
                    onChange={(e) => setLeadWechat(e.target.value)}
                    placeholder="请输入微信号（以便发送落地方案PPT）"
                    className="w-full px-3.5 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none text-xs"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-semibold text-gray-750 block">申报手机号 <span className="text-rose-500">*</span></label>
                  <input
                    type="tel"
                    required
                    value={leadPhone}
                    onChange={(e) => setLeadPhone(e.target.value)}
                    placeholder="请输入联系电话"
                    className="w-full px-3.5 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none text-xs"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-semibold text-slate-500 block">补充备注 / 特别期望解决什么</label>
                  <textarea
                    value={leadMemo}
                    onChange={(e) => setLeadMemo(e.target.value)}
                    rows={2}
                    placeholder="例如：希望老师帮看下现有的专家是否适合出镜..."
                    className="w-full px-3.5 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none text-xs resize-none"
                  ></textarea>
                </div>

                <div className="flex gap-2.5 pt-3">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="flex-1 bg-gray-50 border border-gray-200 hover:bg-gray-100 text-gray-600 py-3 rounded-xl font-bold cursor-pointer text-xs"
                  >
                    取消
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-[#16A34A] hover:bg-[#166534] text-white py-3 rounded-xl font-bold cursor-pointer text-xs shadow-md transition-colors"
                  >
                    提交预约申请
                  </button>
                </div>
              </form>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
