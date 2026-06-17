/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { QuizQuestion } from './types';

export const QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    text: "1. 你们机构目前主要服务哪类客户？",
    options: [
      {
        id: "A",
        text: "产后妈妈 / 宝妈人群",
        weights: { target_mother: 5, content_emotion: 3, content_story: 2, short_drama_fit: 3 }
      },
      {
        id: "B",
        text: "25-45 岁女性健康、抗衰、体态人群",
        weights: { target_women: 5, project_case: 3, content_story: 1, content_emotion: 2, conversion_urgency: 2 }
      },
      {
        id: "C",
        text: "35-55 岁职场亚健康人群",
        weights: { target_office: 5, content_emotion: 4, conversion_urgency: 2, short_drama_fit: 3 }
      },
      {
        id: "D",
        text: "45 岁以上调理、康复、慢病管理人群",
        weights: { target_middle_age: 5, project_trust: 4, content_professional: 3, project_science: 2 }
      }
    ]
  },
  {
    id: 2,
    text: "2. 你们目前最赚钱的项目是哪类？",
    options: [
      {
        id: "A",
        text: "高客单调理 / 康复 / 管理项目",
        weights: { project_high_ticket: 5, conversion_urgency: 3, project_trust: 3 }
      },
      {
        id: "B",
        text: "高频复购型项目",
        weights: { project_repurchase: 5, private_domain: 4, content_professional: 1 }
      },
      {
        id: "C",
        text: "专家咨询 / 检测 / 评估类项目",
        weights: { ip_expert: 3, ip_authority: 5, content_professional: 3, project_science: 4 }
      },
      {
        id: "D",
        text: "体验感强、变化明显的项目",
        weights: { project_experience: 5, project_case: 4, content_story: 3, material_richness: 2 }
      }
    ]
  },
  {
    id: 3,
    text: "3. 客户第一次来找你们，最常见的原因是什么？",
    options: [
      {
        id: "A",
        text: "身体已经极度不舒服，想立即解决问题",
        weights: { conversion_urgency: 5, project_trust: 3, content_professional: 2 }
      },
      {
        id: "B",
        text: "被身材、皮肤、衰老、体态等问题长期困扰",
        weights: { target_women: 4, project_case: 3, content_emotion: 3, conversion_urgency: 2 }
      },
      {
        id: "C",
        text: "由于产后恢复、带娃疲惫或面临巨大的家庭精力消耗",
        weights: { target_mother: 5, content_emotion: 4, content_story: 3, short_drama_fit: 2 }
      },
      {
        id: "D",
        text: "受医生建议、朋友或家人强力推荐，抱着试试看的心态",
        weights: { target_family: 5, project_trust: 4, private_domain: 3 }
      }
    ]
  },
  {
    id: 4,
    text: "4. 你们最有把握讲清楚的内容是什么？",
    options: [
      {
        id: "A",
        text: "专业原理、生理机制和底层健康知识",
        weights: { content_professional: 5, ip_authority: 3, project_science: 3 }
      },
      {
        id: "B",
        text: "真实用户的逆袭以及调理案例过程",
        weights: { content_story: 5, project_case: 4, material_richness: 4, short_drama_fit: 3 }
      },
      {
        id: "C",
        text: "老师 / 专家的经验洞察与一针见血的断言",
        weights: { ip_expert: 5, ip_expression: 3, ip_personality: 3 }
      },
      {
        id: "D",
        text: "用户日常生活中的真实焦虑、痛点和卡点场景",
        weights: { content_emotion: 5, target_office: 3, short_drama_fit: 4 }
      }
    ]
  },
  {
    id: 5,
    text: "5. 你们机构有没有可持续出镜的专家 / 老师？",
    options: [
      {
        id: "A",
        text: "有稳定的专家，其镜头表达能力极强也非常有活力",
        weights: { ip_expert: 5, ip_expression: 5, ip_personality: 4, ip_authority: 3 }
      },
      {
        id: "B",
        text: "有高资历专家，但不太会做短视频那一套趣味表达",
        weights: { ip_expert: 4, ip_expression: 2, ip_authority: 5 }
      },
      {
        id: "C",
        text: "有能说会道的顾问或老师，但医疗专家背书稍显薄弱",
        weights: { ip_expert: 3, ip_expression: 4, ip_personality: 3 }
      },
      {
        id: "D",
        text: "暂时没有稳定好配合的出镜人选",
        weights: { ip_expert: 0, ip_expression: 0, ip_authority: 0, ip_personality: 0 }
      }
    ]
  },
  {
    id: 6,
    text: "6. 你们的核心客户通常最容易被视频里的什么因素打动？",
    options: [
      {
        id: "A",
        text: "科学严谨的知识剖析和真相解释",
        weights: { content_professional: 5, project_trust: 3 }
      },
      {
        id: "B",
        text: "感同身受、触及灵魂的故事经历和心理变化",
        weights: { content_story: 5, project_case: 3, content_emotion: 3 }
      },
      {
        id: "C",
        text: "毫无遮掩的调理前与显而易见的调理后状态对比",
        weights: { project_case: 5, project_experience: 3, content_story: 2 }
      },
      {
        id: "D",
        text: "视频展现的亲切生活细节、共鸣和贴心关怀",
        weights: { content_emotion: 5, target_mother: 3, short_drama_fit: 3 }
      }
    ]
  },
  {
    id: 7,
    text: "7. 你们主推的核心项目的复购或消费周期情况如何？",
    options: [
      {
        id: "A",
        text: "复购频率非常高，客户需要持续性、终身性、周期性的健康管家陪伴",
        weights: { project_repurchase: 5, private_domain: 5, content_professional: 2 }
      },
      {
        id: "B",
        text: "属于中等频次项目，有一定的周期卡数，需不定期进店",
        weights: { project_repurchase: 3, private_domain: 3 }
      },
      {
        id: "C",
        text: "生命周期单次交易高客单，之后少有高频复购",
        weights: { project_high_ticket: 5, conversion_urgency: 2 }
      },
      {
        id: "D",
        text: "属于突发性需求的单次疗愈调理项目",
        weights: { conversion_urgency: 3, project_trust: 2 }
      }
    ]
  },
  {
    id: 8,
    text: "8. 你们对于过往成功客户的故事资产积累到了什么程度？",
    options: [
      {
        id: "A",
        text: "非常多且极其真实，包含完整的情绪历程、检验单与聊天反馈截图",
        weights: { content_story: 5, project_case: 5, material_richness: 5, short_drama_fit: 3 }
      },
      {
        id: "B",
        text: "多集中于数据上的前后对比，但缺少温情或富有人情味的故事叙述",
        weights: { project_case: 4, content_story: 2, material_richness: 3 }
      },
      {
        id: "C",
        text: "案例较少，且不常整理归档，主要靠顾问口口相传",
        weights: { content_story: 1, material_richness: 1 }
      },
      {
        id: "D",
        text: "受限于极其严厉的隐私规定，几乎完全不能在任何公开媒介上展示",
        weights: { content_story: 1, material_richness: 1, content_professional: 3 }
      }
    ]
  },
  {
    id: 9,
    text: "9. 客户在了解你们方案与成交前，最普遍的犹豫和顾虑在于：",
    options: [
      {
        id: "A",
        text: "对专业水平打问号，不确定你们是否真的能帮他解决核心痛苦",
        weights: { project_trust: 5, content_professional: 3, ip_authority: 2 }
      },
      {
        id: "B",
        text: "认可专业和效果，但在客单价上卡壳，感觉价格过于昂贵",
        weights: { project_high_ticket: 5, conversion_urgency: 3, project_trust: 2 }
      },
      {
        id: "C",
        text: "不理解这个高精尖项目对自身健康的切身价值，需要持续科普",
        weights: { project_science: 5, content_professional: 4, ip_expert: 2 }
      },
      {
        id: "D",
        text: "之前在别的类似平台踩过坑，十分抗拒生硬推销，防备心极重",
        weights: { private_domain: 4, project_experience: 5 }
      }
    ]
  },
  {
    id: 10,
    text: "10. 如果决定系统化制作快节奏短剧，你们最渴望拿到什么直接结果？",
    options: [
      {
        id: "A",
        text: "全盘建立高度科学权威的第一印象，重塑行业专业话语权",
        weights: { content_professional: 5, ip_authority: 4, project_trust: 3 }
      },
      {
        id: "B",
        text: "直接击穿受众心智，源源不断输送有明确需求的私域微信号线索",
        weights: { conversion_urgency: 5, short_drama_fit: 5, private_domain: 2 }
      },
      {
        id: "C",
        text: "彻底打爆专家 IP 的个人知名度，将其塑造成行业级红人",
        weights: { ip_expert: 5, ip_expression: 3, ip_personality: 5 }
      },
      {
        id: "D",
        text: "直接降低高单价、复杂健康项目的多轮沟通与转化壁垒",
        weights: { project_high_ticket: 5, project_case: 3, content_story: 3 }
      }
    ]
  },
  {
    id: 11,
    text: "11. 你们评估目前机构内部最拿得出手、最适合拍摄的资产是：",
    options: [
      {
        id: "A",
        text: "专家极其资深的专业论断、舌诊面诊或深度问诊分析过程",
        weights: { content_professional: 5, ip_expert: 4, ip_authority: 4 }
      },
      {
        id: "B",
        text: "客户调理历程的真实手记、心情日记和前后判若两人的生命状态",
        weights: { project_case: 5, content_story: 5, material_richness: 4 }
      },
      {
        id: "C",
        text: "优雅洁净的仪器体验过程、极其考究贴心且自带仪式感的门店标准流程",
        weights: { project_experience: 5, material_richness: 3 }
      },
      {
        id: "D",
        text: "能引发社会群体共鸣和思考的现实两性、亲子或职场健康辛酸日常",
        weights: { content_emotion: 5, short_drama_fit: 4 }
      }
    ]
  },
  {
    id: 12,
    text: "12. 在机构内部核心大单成交漏斗中，你们目前最公认的特长或护城河是：",
    options: [
      {
        id: "A",
        text: "有极其强悍的领头大专家坐镇，门诊资历与研究实力在当地鲜有对手",
        weights: { ip_expert: 5, ip_authority: 5 }
      },
      {
        id: "B",
        text: "项目起效和改变极其猛烈、安全可靠，靠极强效果碾压同行",
        weights: { project_case: 5, project_trust: 4 }
      },
      {
        id: "C",
        text: "服务环境、理疗手艺、贴身定制礼遇能让人一次爱上，有沉浸式愉悦感",
        weights: { project_experience: 5, content_story: 2 }
      },
      {
        id: "D",
        text: "私域社群运营温暖细致，与客群像家人闺蜜般相处，客户信任感深度连接",
        weights: { private_domain: 5, project_repurchase: 4 }
      }
    ]
  },
  {
    id: 13,
    text: "13. 目标客户处于接触与最终刷卡成交，一般需要在成交漏斗里消耗多久？",
    options: [
      {
        id: "A",
        text: "很快，遇到活动痛点明确，基本一两天内甚至一两小时就能完成刷卡",
        weights: { conversion_urgency: 5, short_drama_fit: 3 }
      },
      {
        id: "B",
        text: "通常一周左右，需要回家与配偶商议或看完了体验详情再给结果",
        weights: { conversion_urgency: 3, target_family: 2 }
      },
      {
        id: "C",
        text: "半个月以上甚至几个月，必须等大专家亲自会诊和反复比价打听后",
        weights: { project_trust: 5, content_professional: 3 }
      },
      {
        id: "D",
        text: "耗时极长，完全跟顾问的关系紧密程度和私域里的养熟节奏挂钩",
        weights: { private_domain: 5, project_repurchase: 3, project_trust: 2 }
      }
    ]
  },
  {
    id: 14,
    text: "14. 在短视频平台上，关于项目调理或形态的“前后对比”呈现，你们：",
    options: [
      {
        id: "A",
        text: "十分合适，顾客乐于配合展示素人改变甚至自愿记录心路",
        weights: { project_case: 5, content_story: 4, material_richness: 3, short_drama_fit: 3 }
      },
      {
        id: "B",
        text: "能做局部比如体质前后好转、气色改善，但因涉及平台卡审需加修饰表达",
        weights: { project_case: 4, content_story: 3, project_science: 2 }
      },
      {
        id: "C",
        text: "不太好呈现，基本无法通过直观的对比体现，过程比较纯概念化",
        weights: { project_case: 1, content_professional: 3 }
      },
      {
        id: "D",
        text: "极其抗拒展示、完全涉密，哪怕打码也有极其严重的违规、败坏信任风险",
        weights: { project_case: 0, content_professional: 4 }
      }
    ]
  },
  {
    id: 15,
    text: "15. 让你用最通俗且简短的一个定位描述，你们的本色更接近于：",
    options: [
      {
        id: "A",
        text: "严谨的中医、康复诊疗、顽疾调理或严肃医学科研转化机构",
        weights: { target_middle_age: 3, project_trust: 5, content_professional: 5 }
      },
      {
        id: "B",
        text: "解决女性下垂、干瘪、富贵包、产后衰老及体态、身心疗愈的高端会所",
        weights: { target_women: 5, target_mother: 3, project_case: 3, content_emotion: 3 }
      },
      {
        id: "C",
        text: "陪伴生活、亚健康膳食调养、长期跟踪运动与餐食的健康管理服务社群",
        weights: { project_repurchase: 5, private_domain: 5, content_story: 2 }
      },
      {
        id: "D",
        text: "为重压之下职场人群提供灵魂治愈、静息慢生活和轻中式茶疗养身体验馆",
        weights: { target_office: 4, content_emotion: 5, project_experience: 3 }
      }
    ]
  },
  {
    id: 16,
    text: "16. 你们的核心出镜人在拍摄口播或短剧场景时的状态，最中肯的评价是：",
    options: [
      {
        id: "A",
        text: "自带气场、能瞬间调动情绪、表达自然且眼神里充满着极强洞悉力",
        weights: { ip_expert: 5, ip_expression: 5, ip_personality: 4 }
      },
      {
        id: "B",
        text: "肚子里有货、讲课式一讲几小时，但这放在3秒抓人的短剧中有点老气、慢热",
        weights: { ip_expert: 4, ip_expression: 2, ip_authority: 5 }
      },
      {
        id: "C",
        text: "性格和善、声音温暖人缘好，但在解答高深度健康技术性问题上显得权威度稍微欠缺",
        weights: { ip_expert: 3, ip_expression: 4, ip_personality: 3 }
      },
      {
        id: "D",
        text: "无固定出镜者，或者大家在镜头前语塞，暂时抗拒出镜",
        weights: { ip_expert: 0, ip_expression: 0, ip_authority: 0 }
      }
    ]
  },
  {
    id: 17,
    text: "17. 如果从大健康线上流转与成交模型中，你们心中最渴望精准打击的精准买手是谁？",
    options: [
      {
        id: "A",
        text: "痛点无法忍受，愿意为立竿见影的尖端方案一掷千金的高客单买家",
        weights: { project_high_ticket: 5, conversion_urgency: 4 }
      },
      {
        id: "B",
        text: "能在一个方案里持续充值，产生多年相伴型良性高复购的核心买家",
        weights: { project_repurchase: 5, private_domain: 5 }
      },
      {
        id: "C",
        text: "极其容易拉着全村人、发朋友圈全方位自来水转介、特别热心的意见领袖",
        weights: { private_domain: 5, project_trust: 3, target_family: 3 }
      },
      {
        id: "D",
        text: "线上先下个百元小单、跑去现场体验服务后再逐步消费、需要钩子的互联网买家",
        weights: { short_drama_fit: 5, conversion_urgency: 4, project_experience: 3 }
      }
    ]
  },
  {
    id: 18,
    text: "18. 在你们自己看来，你们现在极力想要摆脱的“老套内容获客深水区”主要是：",
    options: [
      {
        id: "A",
        text: "内容讲得太厚重呆板，学术名词成堆，除了同行关注没几个用户听得懂",
        weights: { content_professional: 1, content_story: 2, conversion_urgency: 1 }
      },
      {
        id: "B",
        text: "满屏幕都是一折体验、抢消费券或粗糙的门面宣传片，看着特别没有信誉感",
        weights: { project_trust: 1, content_emotion: 2, ip_authority: 1 }
      },
      {
        id: "C",
        text: "拍了很多片子但全无辨识度，看完了根本记不住是谁主创，就像没有灵魂的百科",
        weights: { ip_personality: 1, ip_expert: 1 }
      },
      {
        id: "D",
        text: "平铺直叙，既没讲客户为什么疼，也没讲背后谁在默默关心，毫无波折",
        weights: { content_story: 1, content_emotion: 1 }
      }
    ]
  },
  {
    id: 19,
    text: "19. 假设今天就有优秀的摄制团队进驻，针对你们的模式，你直觉上最容易输出哪类短剧片段？",
    options: [
      {
        id: "A",
        text: "专家站在病痛黑板前，“啪”地叫停老百姓长期坚持的某几个健康恶习",
        weights: { content_professional: 5, ip_expert: 3, project_science: 3 }
      },
      {
        id: "B",
        text: "一位背负生存压力的患者，被绝望击垮时在我们这里找到新生并喜极而泣",
        weights: { content_story: 5, project_case: 3, short_drama_fit: 3 }
      },
      {
        id: "C",
        text: "产后宝妈或中年白领因腰痛起不来，向职场、家人吐槽、引发全网共鸣宣泄",
        weights: { content_emotion: 5, target_mother: 2, target_office: 2, short_drama_fit: 4 }
      },
      {
        id: "D",
        text: "优雅洗手、点香、倒茶，极度丝滑解压的高科技透皮理疗操作过程",
        weights: { project_experience: 5, material_richness: 3 }
      }
    ]
  },
  {
    id: 20,
    text: "20. 放眼未来三年的获客增长愿景，你们最高战略意向和闭环是哪样？",
    options: [
      {
        id: "A",
        text: "全盘押注打造一位大专家 IP，让其成为流量火山，实现诊所名利双收",
        weights: { ip_expert: 5, ip_authority: 5 }
      },
      {
        id: "B",
        text: "通过系列定位精准的大健康情景连续短剧，稳定撬动日均多条精准私域线索",
        weights: { short_drama_fit: 5, content_story: 3, content_emotion: 3 }
      },
      {
        id: "C",
        text: "提炼最吸金的头牌项目，实现从短视频单片科普到高价值大单的爆单成交",
        weights: { project_high_ticket: 5, conversion_urgency: 3, project_trust: 3 }
      },
      {
        id: "D",
        text: "搭建极其严密的复购裂变运营模型，把内容引流来的客群锁定终身消费",
        weights: { project_repurchase: 5, private_domain: 5 }
      }
    ]
  },
  {
    id: 21,
    text: "21. 评估你们机构目前真正的短视频 / 内容团队的发布节奏和常态：",
    options: [
      {
        id: "A",
        text: "有专职的人天天发，但大家都在拼数量，对获客转化率往往没有概念",
        weights: { material_richness: 4, short_drama_fit: 2 }
      },
      {
        id: "B",
        text: "断断续续，院长心血来潮就拍一个，没有系统，通常一周甚至两周发一条",
        weights: { material_richness: 2 }
      },
      {
        id: "C",
        text: "主要是过节或大促时，当成喇叭发优惠促销图、环境介绍图",
        weights: { material_richness: 1 }
      },
      {
        id: "D",
        text: "完全处在零启动阶段，尚未开设或运营任何视频账号",
        weights: { material_richness: 0 }
      }
    ]
  },
  {
    id: 22,
    text: "22. 当短剧有人留言或私信“怎么调理”时，你们是否有科学配套的私域承接动作？",
    options: [
      {
        id: "A",
        text: "有极为成型、快速响应的测评表单、专属企业微信号、福利手册以及跟进流程",
        weights: { private_domain: 5, conversion_urgency: 3 }
      },
      {
        id: "B",
        text: "能加上个人微信，但聊天比较随性，没有统一且高转化的话术剧本与承接动作",
        weights: { private_domain: 3 }
      },
      {
        id: "C",
        text: "仅扔给对方一个门店电话，或干等着他们自己主动再次留言问地址",
        weights: { private_domain: 1 }
      },
      {
        id: "D",
        text: "完全没人管后台或者没人懂得怎么引流私域，只能眼睁睁看着线索过期",
        weights: { private_domain: 0 }
      }
    ]
  },
  {
    id: 23,
    text: "23. 来电或到店咨询的客户中，被他们提问频率最高、最为迫切解决的声音是：",
    options: [
      {
        id: "A",
        text: "“我这个片子或这个化验单到底还有救吗？为什么会这么疼 / 这么累？”",
        weights: { conversion_urgency: 5, project_trust: 3, content_professional: 2 }
      },
      {
        id: "B",
        text: "“我这个下垂、肥肥肚真的不需要动手术就能靠调理缩回去、提上来？”",
        weights: { project_science: 4, content_professional: 2, project_case: 3, target_women: 2 }
      },
      {
        id: "C",
        text: "“我这身病可能要弄上好几个月吧？一般需要做几次疗程能明显好转？”",
        weights: { project_case: 5, project_repurchase: 2 }
      },
      {
        id: "D",
        text: "“看到网上都在说你们，到底是噱头还是真事？别人弄完以后是什么风评？”",
        weights: { project_trust: 5, content_story: 3 }
      }
    ]
  },
  {
    id: 24,
    text: "24. 假如预算只能先启动拍摄单独一个“引流大爆单系列视频”，你会怎么选择？",
    options: [
      {
        id: "A",
        text: "专攻“专家硬核纠错”，打破大众自以为是、自毁身体的养生常识性动作",
        weights: { content_professional: 5, ip_expert: 3, project_science: 4 }
      },
      {
        id: "B",
        text: "主打“一个濒临破碎的身体如何在我们的陪伴下成功找回状态”的纪实式短剧",
        weights: { content_story: 5, project_case: 4, short_drama_fit: 3 }
      },
      {
        id: "C",
        text: "拍摄一系列“当下的打工人/宝妈深夜哭喊‘太累了’”为共鸣的高痛短剧",
        weights: { content_emotion: 5, target_mother: 3, target_office: 3, short_drama_fit: 5 }
      },
      {
        id: "D",
        text: "一个王牌特色健康方案，从客户对它的怀疑、第一次体验，到最后爱上并推荐给一堆闺蜜",
        weights: { project_high_ticket: 4, project_experience: 5, private_domain: 3 }
      }
    ]
  }
];
