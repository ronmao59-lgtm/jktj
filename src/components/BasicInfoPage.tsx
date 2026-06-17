/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { BasicInfo } from '../types';
import { ChevronRight, ArrowLeft, Building2, MapPin, CheckCircle } from 'lucide-react';

interface BasicInfoPageProps {
  onBack: () => void;
  onSubmit: (info: BasicInfo) => void;
}

const INSTITUTION_TYPES = [
  "产康机构",
  "康复调理中心",
  "中医调理馆",
  "健康管理机构",
  "轻医美 / 抗衰机构",
  "体态管理中心",
  "营养减重机构",
  "口腔 / 眼科 / 皮肤诊所",
  "养生馆 / 理疗馆",
  "其他大健康机构"
];

const PRIMARY_PROBLEMS = [
  { id: "没有稳定客源", title: "没有稳定客源", desc: "极度缺乏持续稳定的高客单进店线索" },
  { id: "内容发了没有咨询", title: "内容发了，但泛粉多、零咨询", desc: "虽然发了点视频但全是僵尸赞，几乎没有企微线索" },
  { id: "专家很强但不会打造 IP", title: "专家实力极为雄厚，但抗拒出镜不会表达", desc: "大夫不愿面对网红镜头或口播呆板严肃像念经" },
  { id: "项目不错但客户不理解", title: "健康方案起效好，但客户认为是在乱推销", desc: "难以向患者直观表述高客单精密方案的价值" },
  { id: "客户来了但成交率不高", title: "线下体验来了不少，但锁大卡充值极其吃力", desc: "客户到店体验后多跑路，极难推进百日连环大单 " },
  { id: "想用短剧做获客增长系统", title: "想要一劳永逸接入快节奏大健康短剧爆发器", desc: "想彻底将内容包装、选题和转化全链路系统化跑通" }
];

export default function BasicInfoPage({ onBack, onSubmit }: BasicInfoPageProps) {
  const [institutionName, setInstitutionName] = useState('');
  const [city, setCity] = useState('');
  const [institutionType, setInstitutionType] = useState('');
  const [primaryProblem, setPrimaryProblem] = useState('');
  const [validationError, setValidationError] = useState('');

  const submitForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!institutionName.trim()) {
      setValidationError('请输入机构名称，用于系统生成专属定制报告。');
      return;
    }
    if (!city.trim()) {
      setValidationError('请输入您机构所在的城市（例如：北京、成都）。');
      return;
    }
    if (!institutionType) {
      setValidationError('请选择一项最契合您的机构类型。');
      return;
    }
    if (!primaryProblem) {
      setValidationError('请点选您的机构当前面临的最大获客挑战。');
      return;
    }

    setValidationError('');
    onSubmit({
      institutionName: institutionName.trim(),
      city: city.trim(),
      institutionType,
      primaryProblem
    });
  };

  return (
    <div id="basic_info_page" className="min-h-screen bg-gradient-to-b from-[#F3FDF7] via-[#FFFFFF] to-[#F1F9F4] text-[#111827] py-12 px-4 flex items-center justify-center">
      <div className="max-w-3xl w-full bg-white rounded-3xl shadow-xl border border-emerald-100 overflow-hidden">
        
        {/* Banner with modern aesthetic */}
        <div className="bg-[#166534] p-6 text-white text-center relative">
          <button 
            type="button"
            onClick={onBack}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-100 hover:text-white transition-colors flex items-center gap-1 text-sm bg-emerald-800/40 px-3 py-1.5 rounded-lg border border-emerald-700/50"
          >
            <ArrowLeft className="w-4 h-4" /> 返回
          </button>
          
          <h2 className="text-xl md:text-2xl font-bold tracking-tight">建立诊断基础档案</h2>
          <p className="text-xs text-emerald-100/90 mt-1">诊断报告将基于您的定位、市场和核心问题进行多重加权演算</p>
        </div>

        <form onSubmit={submitForm} className="p-6 md:p-10 space-y-8">
          
          {validationError && (
            <div className="bg-rose-50 border border-rose-200 text-rose-800 text-xs md:text-sm p-3.5 rounded-xl flex items-start gap-2 animate-shake">
              <span className="font-bold">提示：</span> {validationError}
            </div>
          )}

          {/* Section 1: Name and Location */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs md:text-sm font-semibold text-gray-700 flex items-center gap-1.5 label_title">
                <Building2 className="w-4 h-4 text-emerald-600" />
                1. 机构名称
              </label>
              <input 
                type="text" 
                id="input_institution_name"
                value={institutionName}
                onChange={(e) => setInstitutionName(e.target.value)}
                placeholder="例如：御和堂中医理疗中心" 
                className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#16A34A] focus:border-transparent text-sm transition-all"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs md:text-sm font-semibold text-gray-700 flex items-center gap-1.5 label_title">
                <MapPin className="w-4 h-4 text-emerald-600" />
                2. 所在城市
              </label>
              <input 
                type="text" 
                id="input_city"
                value={city}
                onChange={(e) => setCity}
                placeholder="例如：北京" 
                className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#16A34A] focus:border-transparent text-sm transition-all"
                onInput={(e: React.FormEvent<HTMLInputElement>) => setCity(e.currentTarget.value)}
              />
            </div>
          </div>

          {/* Section 2: Institution type */}
          <div className="space-y-3">
            <label className="text-xs md:text-sm font-semibold text-gray-700 flex items-center gap-1.5 label_title">
              <span className="w-5 h-5 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center text-xs font-bold font-mono">3</span>
              请选择您的具体机构类型
            </label>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {INSTITUTION_TYPES.map((typeOption) => {
                const isSelected = institutionType === typeOption;
                return (
                  <button
                    key={typeOption}
                    type="button"
                    onClick={() => setInstitutionType(typeOption)}
                    className={`px-3 py-3 rounded-xl text-xs font-medium border text-center transition-all ${
                      isSelected 
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-500 ring-1 ring-emerald-500 shadow-sm' 
                        : 'bg-gray-50 border-gray-200 hover:border-gray-300 hover:bg-gray-100/50 text-gray-600'
                    }`}
                  >
                    {typeOption}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section 3: Primary challenges */}
          <div className="space-y-3">
            <label className="text-xs md:text-sm font-semibold text-gray-700 flex items-center gap-1.5 label_title">
              <span className="w-5 h-5 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center text-xs font-bold font-mono">4</span>
              您当前最迫切想要解决的核心黑点或增长瓶颈是？
            </label>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {PRIMARY_PROBLEMS.map((prob) => {
                const isSelected = primaryProblem === prob.id;
                return (
                  <button
                    key={prob.id}
                    type="button"
                    onClick={() => setPrimaryProblem(prob.id)}
                    className={`p-4 rounded-xl border text-left transition-all relative flex flex-col justify-between cursor-pointer ${
                      isSelected 
                        ? 'bg-emerald-50/60 border-emerald-500 ring-1 ring-emerald-500 shadow-sm' 
                        : 'bg-white border-gray-100 hover:border-gray-200 hover:bg-gray-50 text-gray-700'
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      <div className={`mt-0.5 w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                        isSelected ? 'border-emerald-600 bg-emerald-650' : 'border-gray-300 bg-white'
                      }`}>
                        {isSelected && <span className="w-1.5 h-1.5 bg-emerald-600 rounded-full"></span>}
                      </div>
                      <div>
                        <h4 className="text-xs md:text-sm font-bold text-gray-900">{prob.title}</h4>
                        <p className="text-[11px] md:text-xs text-gray-500 mt-1 leading-relaxed">{prob.desc}</p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Next CTA button */}
          <div className="pt-4 border-t border-gray-100 flex justify-end">
            <button
              type="submit"
              id="btn_submit_basic_info"
              className="w-full md:w-auto inline-flex items-center justify-center gap-2 bg-[#16A34A] hover:bg-[#166534] active:scale-95 text-white font-bold text-base px-8 py-4 rounded-xl shadow-md cursor-pointer transition-all duration-300"
            >
              进入定位测评 (共24题)
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
          
        </form>

        <div className="bg-gray-50 px-6 py-4 border-t border-gray-100 text-center">
          <p className="text-[10px] text-gray-400">我们将严格保护您的机构专属隐私数据，该资料仅在客户端用于合并生成诊断结果，不会被上传或移作他用。</p>
        </div>
      </div>
    </div>
  );
}
