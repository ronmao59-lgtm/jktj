/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Users, 
  Sparkles, 
  Flame, 
  UserCheck, 
  FolderHeart, 
  TrendingUp, 
  ShieldAlert,
  ChevronRight,
  CheckCircle2,
  HeartPulse
} from 'lucide-react';

interface HomePageProps {
  onStart: () => void;
}

export default function HomePage({ onStart }: HomePageProps) {
  const diagnosticDimensions = [
    { 
      title: "人群清晰度", 
      desc: "你是否精准知道你最该深度抓取哪一类高溢价客户群", 
      icon: Users,
      color: "text-emerald-600 bg-emerald-50"
    },
    { 
      title: "项目优势度", 
      desc: "你的项目是否具备独特爽点、鲜明差异与短视化表达力", 
      icon: Sparkles,
      color: "text-amber-600 bg-amber-50"
    },
    { 
      title: "成交紧迫度", 
      desc: "痛点对客户是否火烧眉毛、其心理是否有刻不容缓的动机", 
      icon: Flame,
      color: "text-rose-600 bg-rose-50"
    },
    { 
      title: "专家 IP 潜力", 
      desc: "机构专家老师是否适合走到镜头前，成为公信力转化中枢", 
      icon: UserCheck,
      color: "text-blue-600 bg-blue-50"
    },
    { 
      title: "内容素材丰富度", 
      desc: "过往真实的改变档案、动人细节、常见谬误是否足够充沛", 
      icon: FolderHeart,
      color: "text-purple-600 bg-purple-50"
    },
    { 
      title: "短剧转化潜力", 
      desc: "你的业务线是否适合通过连续情景短剧实现顺畅收网导流", 
      icon: TrendingUp,
      color: "text-teal-600 bg-teal-50"
    }
  ];

  const targetMarkets = [
    "产康重塑机构", "保健康复机构", "中医调理馆", "健康管理机构",
    "轻医美/抗衰院线", "体态管理中心", "营养减肥中心", "口腔/眼科/皮肤管理",
    "中式理疗馆", "私域健康服务团队"
  ];

  return (
    <div id="home_page" className="min-h-screen bg-gradient-to-b from-[#F2F9F5] via-[#FFFFFF] to-[#F4FAF6] text-gray-900 pb-12">
      {/* Upper Tech-Consultant Decorative Rail */}
      <div className="bg-[#166534] text-emerald-100 text-[10px] md:text-xs py-2 px-4 flex justify-between items-center tracking-wider font-mono">
        <span className="flex items-center gap-1">
          <HeartPulse className="w-3 w-3 animate-pulse" /> 大健康短剧获客增长系统 ｜ 机构端
        </span>
        <span>VERSION 3.5 ｜ PRO ADVISOR EDITION</span>
      </div>

      <div className="max-w-6xl mx-auto px-4 pt-8 md:pt-16">
        {/* Header / Brand Zone */}
        <div className="text-center mb-10 md:mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 mb-4 border border-emerald-200">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            真正懂大健康的短剧增长定位工具
          </span>
          
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 max-w-4xl mx-auto leading-tight">
            大健康机构<span className="text-emerald-600 relative inline-block px-1">短剧获客定位诊断<span className="absolute bottom-1.5 left-0 w-full h-2 bg-emerald-100 -z-10 rounded"></span></span>系统
          </h1>
          
          <p className="mt-6 text-base md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            3分钟诊断出：你的机构最适合打什么人群、推什么核心项目、走什么内容类型，以及专家老师到底适合如何进行 IP 化？
          </p>
        </div>

        {/* Intro Manifesto card */}
        <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-emerald-100/80 mb-12 max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row gap-6 items-center">
            <div className="flex-1">
              <h2 className="text-lg md:text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-emerald-600" />
                大健康获客的痛心真相：
              </h2>
              <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                很多机构并不是缺乏精湛技术，也不是缺乏权威大夫，而是<b>“人群、项目优势、内容类型、IP人设、成交转化动作”</b>这五大齿轮完全没有连成一套自动流转的系统。短剧绝不是胡乱拍的热闹段子，而是深谙人性的最强信任中枢。
              </p>
            </div>
          </div>
        </div>

        {/* The 6 dimensions bento grid layout */}
        <div className="mb-14">
          <div className="text-center mb-8">
            <h3 className="text-xl md:text-2xl font-bold text-gray-900">核心评估的 6 大增长维度</h3>
            <p className="text-xs md:text-sm text-gray-500 mt-1">系统将基于这六项综合数据指标，为您深度生成个性化定制报告</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {diagnosticDimensions.map((dim, idx) => {
              const IconComp = dim.icon;
              return (
                <div 
                  key={idx} 
                  id={`dim_card_${idx}`}
                  className="bg-white hover:bg-emerald-50/20 p-5 rounded-2xl border border-gray-100 hover:border-emerald-200 shadow-sm transition-all duration-300 group flex flex-col justify-between"
                >
                  <div>
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${dim.color} mb-4 transition-transform group-hover:scale-110`}>
                      <IconComp className="w-5 h-5" />
                    </div>
                    <h4 className="text-base font-semibold text-gray-900 mb-2">{dim.title}</h4>
                    <p className="text-xs md:text-sm text-gray-500 leading-relaxed">{dim.desc}</p>
                  </div>
                  <div className="mt-4 flex items-center text-[11px] font-medium text-emerald-600 opacity-60 group-hover:opacity-100 transition-opacity">
                    诊断维度 0{idx + 1}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Target customer match zones */}
        <div className="bg-slate-900 text-slate-100 rounded-3xl p-6 md:p-10 mb-12 shadow-xl border border-slate-800">
          <h3 className="text-lg md:text-xl font-bold text-emerald-400 mb-6 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5" /> 本定位诊断广泛适用的垂类机构：
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {targetMarkets.map((market, mIdx) => (
              <div 
                key={mIdx} 
                id={`market_tag_${mIdx}`}
                className="bg-slate-800/80 px-4 py-3 rounded-xl border border-slate-700/60 transition-all duration-300 hover:border-emerald-500/50 hover:bg-slate-850 text-xs text-slate-300 flex items-center justify-center text-center font-medium"
              >
                {market}
              </div>
            ))}
          </div>
        </div>

        {/* CTA Zone */}
        <div className="text-center py-4 mb-6">
          <button
            onClick={onStart}
            id="btn_start_diagnostic"
            className="inline-flex items-center gap-3 bg-[#16A34A] hover:bg-[#166534] active:scale-95 text-white font-bold text-lg md:text-xl px-10 py-5 rounded-full shadow-lg hover:shadow-emerald-200/50 cursor-pointer transition-all duration-300"
          >
            开始获客定位诊断
            <ChevronRight className="w-5 h-5 animate-bounce-right" />
          </button>
        </div>

        {/* Legal Disclaimer / Compliance Info */}
        <div className="max-w-2xl mx-auto mt-14 pt-6 border-t border-gray-200 text-center">
          <p className="text-[11px] md:text-xs text-gray-400 leading-relaxed flex items-start gap-1 justify-center">
            <ShieldAlert className="w-4 h-4 text-gray-300 shrink-0 mt-0.5" />
            本诊断系统由资深医疗健康内容获客专家根据行业转化模型联合设计。本测评结果仅用于机构品牌定位、内容展现策略及短剧获客路径参考，绝不构成任何严肃的临床医学诊断、病患治疗建议或临床疗效承诺。
          </p>
        </div>
      </div>
    </div>
  );
}
