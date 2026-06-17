/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  BasicInfo, 
  DiagnosisResult, 
  ScoreWeights,
  RadarDataPoint,
  RecommendationItem,
  WeaknessItem,
  GrowthSuggestion,
  ShortDramaTopic
} from './types';
import { QUESTIONS } from './questions';

export function calculateResult(formData: BasicInfo, answers: Record<number, string>): DiagnosisResult {
  // Initialize accumulators
  const weights: Required<ScoreWeights> = {
    target_mother: 0,
    target_women: 0,
    target_office: 0,
    target_middle_age: 0,
    target_family: 0,
    project_trust: 0,
    project_repurchase: 0,
    project_high_ticket: 0,
    project_case: 0,
    project_experience: 0,
    project_science: 0,
    ip_expert: 0,
    ip_expression: 0,
    ip_authority: 0,
    ip_personality: 0,
    content_professional: 0,
    content_story: 0,
    content_emotion: 0,
    conversion_urgency: 0,
    material_richness: 0,
    private_domain: 0,
    short_drama_fit: 0
  };

  // Add weights from answered metrics
  QUESTIONS.forEach((q) => {
    const selectedId = answers[q.id];
    if (selectedId) {
      const option = q.options.find(o => o.id === selectedId);
      if (option && option.weights) {
        Object.keys(option.weights).forEach((k) => {
          const key = k as keyof ScoreWeights;
          const val = option.weights[key] || 0;
          weights[key] += val;
        });
      }
    }
  });

  // 1. Radar metric computations (normalized on 0-100 scale)
  
  // A. Target Clarity
  const targetScores = [
    { key: 'target_mother', label: '产后宝妈', val: weights.target_mother },
    { key: 'target_women', label: '女性抗衰', val: weights.target_women },
    { key: 'target_office', label: '职场亚健康', val: weights.target_office },
    { key: 'target_middle_age', label: '中老年调理', val: weights.target_middle_age },
    { key: 'target_family', label: '家庭决策者', val: weights.target_family }
  ].sort((a, b) => b.val - a.val);

  const highestTargetVal = targetScores[0].val;
  const secondTargetVal = targetScores[1].val;
  const targetDiff = highestTargetVal - secondTargetVal;
  // If diff is high, they are very focused. If diff is low, they are scattered.
  let targetClarityScore = 55 + (targetDiff * 7);
  if (highestTargetVal === 0) targetClarityScore = 40;
  targetClarityScore = Math.min(98, Math.max(45, Math.round(targetClarityScore)));

  // B. Project Advantage
  const maxProjectRaw = Math.max(
    weights.project_trust,
    weights.project_repurchase,
    weights.project_high_ticket,
    weights.project_case,
    weights.project_experience,
    weights.project_science
  );
  let projectAdvantageScore = 50 + (maxProjectRaw * 4);
  projectAdvantageScore = Math.min(97, Math.max(45, Math.round(projectAdvantageScore)));

  // C. Conversion Urgency
  let conversionUrgencyScore = 48 + (weights.conversion_urgency * 3.5);
  conversionUrgencyScore = Math.min(98, Math.max(40, Math.round(conversionUrgencyScore)));

  // D. Expert IP Potential
  const isCamerashy = answers[5] === 'D' || answers[16] === 'D';
  let expertIpValRaw = weights.ip_expert * 1.5 + weights.ip_expression * 1.5 + weights.ip_authority * 1.2 + weights.ip_personality * 1.2;
  let expertIpScore = 45 + (expertIpValRaw * 1.3);
  if (isCamerashy) {
    expertIpScore = expertIpScore * 0.6; // Heavy discount if camerashy
  }
  expertIpScore = Math.min(99, Math.max(35, Math.round(expertIpScore)));

  // E. Material Richness
  let materialRichnessScore = 45 + (weights.material_richness * 4.2 + weights.project_case * 1.5);
  materialRichnessScore = Math.min(98, Math.max(40, Math.round(materialRichnessScore)));

  // F. Short Drama Conversion Potential
  let dramaPotentialScore = 50 + (weights.short_drama_fit * 3.2 + weights.content_emotion * 1.2 + weights.content_story * 1.2 + weights.private_domain * 1.0);
  dramaPotentialScore = Math.min(98, Math.max(45, Math.round(dramaPotentialScore)));

  // 2. Weights for the overall Readiness Score
  // 人群清晰度 20%, 项目优势度 20%, 成交紧迫度 15%, 专家 IP 潜力 15%, 内容素材丰富度 15%, 短剧转化潜力 15%
  const totalScore = Math.round(
    targetClarityScore * 0.20 +
    projectAdvantageScore * 0.20 +
    conversionUrgencyScore * 0.15 +
    expertIpScore * 0.15 +
    materialRichnessScore * 0.15 +
    dramaPotentialScore * 0.15
  );

  let totalLevel = '';
  let totalComment = '';
  if (totalScore >= 90) {
    totalLevel = '增长基础优秀 (领跑级)';
    totalComment = '你的机构已经具备极其强大的段位。专家、核心人群和故事链均处于高潜状态，短剧将是扩大行业名气的最好杠杆。重点是把既有资源做专业性放大，设计无缝承接的私域引流策略。';
  } else if (totalScore >= 80) {
    totalLevel = '增长潜力强大 (蓄势级)';
    totalComment = '机构具有特定的硬核技术或成熟服务，但线上的表达未能将这些优势高能转化。只需优化定位聚焦及内容生产流程，快节奏大健康短剧即可成为低成本吸粉引流线索的主阵地！';
  } else if (totalScore >= 70) {
    totalLevel = '具备启动条件 (初具模型)';
    totalComment = '已备足了营销内容的部分要素，但面临大牌人群散、表达学术、专家出镜略紧绷的问题。现阶段不要拼发布量，而应当在定位、包装和承接路径上完成精确咬合。';
  } else if (totalScore >= 60) {
    totalLevel = '方向亟待重整 (优化模型)';
    totalComment = '机构手头虽有资深理疗技术或服务线，但在短视频内容与成交策略上缺乏合理贯通。建议暂不急于盲目扩充拍摄预算，应当首先明确高溢价爆品，并将其进行人设化转换。';
  } else {
    totalLevel = '暂不建议盲投 (奠基模型)';
    totalComment = '由于基本定位过于分散、缺乏确定出镜老师、或缺乏低摩擦成交闭环，盲目拍摄短视频容易导致极高流失率。当务之急是做实第一阶段的业务承接体系，打磨出一个优势体验项。';
  }

  // 3. Main Positioning Calculation
  let mainPositioning = '';
  let positioningExplanation = '';
  let consultantComment = '';
  let priorityAction = '';
  const currentStrengths: string[] = [];
  const currentRisks: string[] = [];

  // Determine relative strengths of content and project types
  const contentProRaw = weights.content_professional;
  const contentStoryRaw = weights.content_story;
  const contentEmoRaw = weights.content_emotion;
  const pHighTicket = weights.project_high_ticket;
  const pRepurchase = weights.project_repurchase;
  const pTrust = weights.project_trust;

  if (expertIpScore >= 80 && contentProRaw >= Math.max(contentStoryRaw, contentEmoRaw)) {
    mainPositioning = '专家 IP 强信任获客';
    positioningExplanation = '以专家卓越的权威履历和一针见血的穿透力为核心，把大健康机构的专业度直接转化成巨大的公信力。';
    consultantComment = '不要去迎合低俗搞笑剧本，也别去拍大段没有起伏的枯燥讲课。你们的短剧应该表现“患者因盲目养生踩进健康泥潭，大专家运用深厚知识将其破局拯救”的权威调理过程。这极大彰显了专家的绝对专业感。';
    priorityAction = '连更30期“专家一句话叫停健康常见盲区”，并在内容末尾提供大专家的专属问题调理咨询名额。';
    currentStrengths.push('专家底蕴深，能一语中的戳中底层痛点', '学术话语权高，客户转化信赖周期短');
    currentRisks.push('内容极易走向重度说教、死板，导致跳失率高', '完全依赖单一专家，复制性和稳定性承压');
  } else if (contentEmoRaw >= Math.max(contentProRaw, contentStoryRaw) && weights.target_office + weights.target_mother > weights.target_middle_age) {
    mainPositioning = '情绪共鸣型短剧获客';
    positioningExplanation = '牢牢贴紧现代人在忙碌、压力与各种家庭琐事下的情绪崩溃，通过生活小场景的深刻折射引出健康修复的迫切需求。';
    consultantComment = '大健康消费往往不是基于理性的科学汇报，而是基于被懂的大脑情绪释放。当女性或白领在深夜由于疲累、痛经、乳腺增生或带娃崩溃而自怜时，短视频前3秒展示这些饱含眼泪与无奈的家庭日常，比讲一千句医学原理更能直达人心。';
    priorityAction = '提炼20个目标人群在婚姻、带娃、职场硬撑时的健康受挫瞬间，通过影视化情景还原激发自查与调理欲望。';
    currentStrengths.push('视频前3秒停留率与完播极高，极具破圈潜质', '切中当代人健康焦虑的高敏感期，自然激发咨询动机');
    currentRisks.push('情绪渲染过头而专业解释没有落袋，导致“有人看热闹，无人肯买单”', '私域抓手如果太硬会瞬间败坏情感好感度');
  } else if (contentStoryRaw >= Math.max(contentProRaw, contentEmoRaw)) {
    mainPositioning = '故事转化型短剧获客';
    positioningExplanation = '记录最典型的客户如何在一次次调理、抗拒、纠结和信任中重新绽放健康光彩。';
    consultantComment = '案例即力量。一个满嘴疑虑、曾经上过不少当的大活人，在我们这里通过半疗程的特色养护彻底发生肉眼可见的气色转变，这样的故事具有无可匹敌的吸引力。短剧重点是拍“他当初的不信、家人的嘲讽、到中期的惊喜配合，再到最后神采奕奕”。';
    priorityAction = '全盘整理现有成功会员的生命状态，制作3个各5集的迷你连载故事链（怀疑-转机-认可）。';
    currentStrengths.push('故事内容有温度、有期待，容易使看客代入自身背景', '无缝通过素人视角击穿同质化门槛，巧妙合规');
    currentRisks.push('故事节奏如果拖泥带水，会损失快消费时代的注意力', '在平台展示敏感指标改观时极易触碰监管雷区');
  } else if (pHighTicket > Math.max(pRepurchase, 12)) {
    mainPositioning = '项目成交型短剧获客';
    positioningExplanation = '围绕核心高客单、长周期复原方案，精雕内容价值模型，在视频中讲清其不可替代的机制和痛点关联。';
    consultantComment = '高客单大健康项目绝对不是靠发一张“XX特惠”就能换来咨询。你面临的客户是一批高度敏感且极为在乎自己钱袋子和安全的人。在段剧视频中，需要把这个昂贵项目的服务工序、核心精细操作和背后的复杂机制用大白话彻底讲清。';
    priorityAction = '制作一系列关于该明星高客单项目“为什么它的流程值得这个价格”的核心答疑和视觉拆解片子。';
    currentStrengths.push('进店即是意向极强的大客户，客单价高，极速覆盖前期摄制成本', '自带尊贵服务体验感，客户裂变高客群速度快');
    currentRisks.push('前置获客漏斗成本高、转化路径长，极考验私域精细谈单能力', '非高频项目，急需补充长尾复购产品链路');
  } else if (pRepurchase > 12) {
    mainPositioning = '私域复购型短剧获客';
    positioningExplanation = '依靠长久管家式、温暖的关照和社群机制，把内容流量导入到极致体贴、不离不弃的长尾私域陪伴。';
    consultantComment = '对于慢性健康管理或亚健康调理，一次成交仅仅只是万步长征的开端。短剧的本质是向世界递交一张“我们不仅懂怎么理疗，更懂如何长久相伴”的温暖名片。在内容上不要过度推荐付费大项目，多展示会员陪伴、暖心生活自检以及日积月累的点滴细微好转。';
    priorityAction = '设计一个专门用于短视频尾部勾兑的“3天免费科学控糖/调理习惯打卡营（送专家报告）”，顺畅纳客进群。';
    currentStrengths.push('客户终身价值极高，一旦充值长期依赖，后期裂变爆发大', '极大摊薄了初期短视频投进的冷启动流量费用');
    currentRisks.push('对私域顾问队伍的健康专业度和主动跟进耐心有着极近苛刻的要求', '短视频内容如果太轻描淡写，起号积累粉丝速度慢');
  } else {
    // Fallback default
    mainPositioning = '专业信任型短剧获客';
    positioningExplanation = '用一语道破的常识盲区科普与循序渐进的健康方案，在短视频里实现对用户的专业扫盲和权威种草。';
    consultantComment = '大健康机构最宝贵的从来不是漂亮的装修，而是你在细分领域的绝对解惑能力。我们的内容不该走无厘头喜剧，而是把用户关心的十万个“为什么”翻译成短路逻辑，用循循善诱、深入浅出的表达建立深层次依恋。';
    priorityAction = '梳理出线下门店被最频繁咨询的30道经典痛点问答，制作一分钟快口播短剧知识阵列。';
    currentStrengths.push('定位清晰、安全稳妥，不挑出镜人的极端表现力，能稳定产出公信力', '内容常青，可以长期被当成百科式的种草阵列使用');
    currentRisks.push('内容极易流于雷同，需注重极具反差的短路开头和极具记忆点的人工辅助标签', '如果缺乏顺畅的留资测评等成交钩子，粉丝不易变现');
  }

  // 4. Content Mix (Percentages must sum to 100%)
  const totalContentRaw = contentProRaw + contentStoryRaw + contentEmoRaw || 1;
  const professionalPct = Math.round((contentProRaw / totalContentRaw) * 100);
  const storyPct = Math.round((contentStoryRaw / totalContentRaw) * 100);
  const emotionPct = 100 - professionalPct - storyPct; // ensure strict 100%

  // 5. Radar metric configuration array helper
  const radarData: RadarDataPoint[] = [
    {
      subject: '人群清晰度',
      score: targetClarityScore,
      fullMark: 100,
      description: '标识了机构服务对象是否精准纯粹，是否把有限内容打在了真正的大客户心坎上。',
      level: targetClarityScore >= 85 ? '优势明显' : targetClarityScore >= 70 ? '基础较好' : targetClarityScore >= 55 ? '有待加强' : '需要重建',
      comment: targetClarityScore >= 85 ? '人群目标明确，对大健康主力客户的心理和习惯了如指掌。' : targetClarityScore >= 70 ? '对主力客户有一定画像，但是内容依然在数个人群中轻微摇摆。' : '人群过于分散！一条内容打产后妈妈，下一条又去打慢性病康复。两头不讨好。',
      improvement: targetClarityScore >= 85 ? '针对当前人群进行细化阶梯付费（如尊享母婴与日常舒缓）。' : targetClarityScore >= 70 ? '锁定一个最匹配、最易成交的典型客户，让其承担连续短剧30期主角。' : '全盘停掉多条线打法，只选一个高溢价或强心智代表，如专注宝妈或只对职场久坐。'
    },
    {
      subject: '项目优势度',
      score: projectAdvantageScore,
      fullMark: 100,
      description: '展现核心主打疗法或体验项目是否具备强逻辑、卖点突出以及天然适合短视频。',
      level: projectAdvantageScore >= 85 ? '优势明显' : projectAdvantageScore >= 70 ? '基础较好' : projectAdvantageScore >= 55 ? '有待加强' : '需要重建',
      comment: projectAdvantageScore >= 85 ? '主力产品卖点深刻痛快，变化表现力强，容易建立差异性辨识。' : projectAdvantageScore >= 70 ? '项目效果好，但在短剧里被讲解得略显抽象，缺乏一瞥惊艳的产品视觉表达。' : '项目过多过杂！客户搞不清哪个是你们真正的看家绝活，感觉啥都治。',
      improvement: projectAdvantageScore >= 85 ? '通过“技术配方大白话”把产品打磨成高不可攀的代表。' : projectAdvantageScore >= 70 ? '精简在镜头前展现的复杂物理步骤，将复杂的项目翻译成三步走的高对比视觉。' : '把最能代表效果、能在半小时内显现感受的尖刀体验项目作为唯一内容爆款。'
    },
    {
      subject: '成交紧迫度',
      score: conversionUrgencyScore,
      fullMark: 100,
      description: '测算买家在看到内容后是否有极强痛点必须立刻开展咨询或进店自查。',
      level: conversionUrgencyScore >= 85 ? '优势明显' : conversionUrgencyScore >= 70 ? '基础较好' : conversionUrgencyScore >= 55 ? '有待加强' : '需要重建',
      comment: conversionUrgencyScore >= 85 ? '用户痛点极大，具有火烧眉毛的急迫感，是极易在几分钟内产生直接线索的业务。' : conversionUrgencyScore >= 70 ? '虽然用户面临困扰，但拖延抗拒心理严重，认为“这毛病可能不用看也能挺过去”。' : '切入的问题多是不痛不痒的普通保健，用户往往敷衍了事，极易看完就划过。',
      improvement: conversionUrgencyScore >= 85 ? '短剧尾部严格配置一键在线预约或调理专家私留号，极大减少交易损耗。' : conversionUrgencyScore >= 70 ? '在短剧前3秒直接切入“忽视这些身体警告，3年后不得不付出的生活痛楚代价”。' : '把养生类的虚无指标转变成“体态检测”、“严重度自我勾选”形式，主动刺激紧迫感。'
    },
    {
      subject: '专家 IP 潜力',
      score: expertIpScore,
      fullMark: 100,
      description: '反映了出镜者的镜头张力、话术专业底蕴、以及大健康权威信任入口凝聚力。',
      level: expertIpScore >= 85 ? '优势明显' : expertIpScore >= 70 ? '基础较好' : expertIpScore >= 55 ? '有待加强' : '需要重建',
      comment: expertIpScore >= 85 ? '出镜人底蕴丰富，面相讨喜或资深，是非常容易形成强粘性的优质大健康导师。' : expertIpScore >= 70 ? '出镜骨干肚里有硬货，但在聚光灯下表达略像授课、缺少让人欲罢不能的剧情连缀。' : '暂无得力的招牌专家出镜，或者讲解偏离业务，完全没能承担信任收口作用。',
      improvement: expertIpScore >= 85 ? '为专家定制更高级别的人设金句、和“先诊后调”的专属线上权威剧情角色。' : expertIpScore >= 70 ? '将死板的医学口播改写成“对话场景”或“解答常见谬误”，降低出镜配合度门槛。' : '无需一味强推某人，可设计“助教对话院长”或“以真实门店理疗过程为背景画外音”。'
    },
    {
      subject: '内容素材丰富度',
      score: materialRichnessScore,
      fullMark: 100,
      description: '评判机构日常故事、诊视纪实、纠偏案例、会员生活等素材是否充足可持续利用。',
      level: materialRichnessScore >= 85 ? '优势明显' : materialRichnessScore >= 70 ? '基础较好' : materialRichnessScore >= 55 ? '有待加强' : '需要重建',
      comment: materialRichnessScore >= 85 ? '手握大批真情实感、富含生命改变、有凭有据的客户素材包，可以说是短剧的金矿。' : materialRichnessScore >= 70 ? '有些个突出的个案，但多停留在极度保护的隐私纸张里，未被包装成可以传播的人性化情节。' : '几乎感觉没什么可拍可说，空有技术设备但找不到哪怕3个性格鲜活的调理故事。',
      improvement: materialRichnessScore >= 85 ? '把优秀的反馈汇编成“短剧第1集引子背景”，让真事直接撑起全片说服力。' : materialRichnessScore >= 70 ? '开始安排一线前台或跟单健康顾问，用标准文档记录每天最生动的顾客问话和惊奇变化。' : '先从“老板自己为什么干这一行”的初心和遇到的3个刻骨铭心的失败痛心案例讲起。'
    },
    {
      subject: '短剧转化潜力',
      score: dramaPotentialScore,
      fullMark: 100,
      description: '测评目前大健康产品线与短剧情景转化的结合能力，能否顺利让视频粉导入企微。',
      level: dramaPotentialScore >= 85 ? '优势明显' : dramaPotentialScore >= 70 ? '基础较好' : dramaPotentialScore >= 55 ? '有待加强' : '需要重建',
      comment: dramaPotentialScore >= 85 ? '项目的直观改变力或认知打破力极强，天然地高度贴嵌情节短篇形式。' : dramaPotentialScore >= 70 ? '可利用情景转承，但转化细节目前存在极大的漏气口，缺乏低摩擦力的跟进闭环。' : '由于没有明确的私域工具及诱饵设计，即使好不容易拍火了内容也是枉费钱财。',
      improvement: dramaPotentialScore >= 85 ? '打造首尾呼应的轻咨询“评估专享链接”，形成一气呵成的闭环。' : dramaPotentialScore >= 70 ? '别让用户直接加微信来聊复杂的治疗，改成“领取一份专家亲拟防疲劳日常方案书”。' : '坚决停掉医疗字词推介，转而以最简单的“私域领自测清单卡”方式进行浅层次破冰。'
    }
  ];

  // 6. Recommended Target Audience & Index
  const targetAudienceRecommendations: RecommendationItem[] = [];
  if (weights.target_mother >= 11 || (targetScores[0].key === 'target_mother' && highestTargetVal > 0)) {
    targetAudienceRecommendations.push({
      name: '产后妈妈 / 新晋宝妈群体',
      index: 92,
      portrait: '产后0-3年内的年轻女性。因孕产导致骨盆倾斜、腹直肌分离、身材发虚、极度缺觉，且面临巨大的婆媳育儿摩擦与重回职场焦虑。',
      painPoint: '身体多处酸痛、精力严重透支，觉得自己“生完孩子后，生命状态一落千丈”，但又被家人说成是“太矫情矫作”。',
      motivation: '不仅想调身体，更渴望夺回对自己身体的控制力与女性魅力，得到伴侣的由衷疼爱和认可。',
      angle: '用“产后宝妈在无数个夜深人静强撑，而丈夫无意吐槽身材，直到去机构做盆底评估彻底惊醒”的微短剧。',
      hook: '评论区或私信直接领取《产后3年体质状态自查清单》，享受一次1对1保密型健康状态顾问私询。'
    });
  }
  if (weights.target_women >= 11 || (targetScores[0].key === 'target_women' && highestTargetVal > 0)) {
    targetAudienceRecommendations.push({
      name: '25-45 岁精英女性抗衰 / 体态管理人群',
      index: 95,
      portrait: '注重高生活质感、身兼职场要职或拥有优渥理财能力的城市中产女性。对下垂、松弛、富贵包、乳腺健康、卵巢早衰具有强防备心。',
      painPoint: '不愿接受微老痕迹，在各种繁杂又昂贵的健康护养中害怕被骗踩深坑，缺乏能够全景解析其健康结构的顾问。',
      motivation: '希望全天保持挺拔的气质与精力，用极其自然的微生态健康手段保持长久不衰与舒心状态。',
      angle: '拍摄“两个同龄闺蜜，一个盲目在美容院做表面花招反吃苦头，一个听专家的健康底层调养由内而外充满活力”的对比剧。',
      hook: '私域赠送大健康《抗衰评估自测蓝皮书》，进群解锁一份1v1定制的体态修复跟进建议。'
    });
  }
  if (weights.target_office >= 11 || (targetScores[0].key === 'target_office' && highestTargetVal > 0)) {
    targetAudienceRecommendations.push({
      name: '35-55 岁重压职场中产 / 亚健康精英群体',
      index: 89,
      portrait: '长期高强度加班、高社交频次的商圈高管、外企金领或私营老板。面临长期慢性疲劳、腰酸颈椎硬、整夜失眠、体检红灯一片。',
      painPoint: '深知身体正在亮起红灯、随时有抛锚风险，但因为没有时间管理健康，拖延和凑合极其普遍。',
      motivation: '需要无痛苦、见效极快、不影响正常高压公务的精细化体能恢复和针对性亚健康方案。',
      angle: '拍摄“大厂高管白天风光无两、在高端谈判无往不利，回到车里却捂着后颈硬吃止痛药，直到去体检彻底惊出一身冷汗”的情节。',
      hook: '私信回复“职场自保”获取《中产亚健康风险筛查量表》并免费锁定高级顾问的20分钟特约调理答疑。'
    });
  }
  if (weights.target_middle_age >= 11 || (targetScores[0].key === 'target_middle_age' && highestTargetVal > 0) || targetAudienceRecommendations.length === 0) {
    targetAudienceRecommendations.push({
      name: '45-65 岁银发/中老年慢性病调理与身心康复人群',
      index: 86,
      portrait: '开始步入退休或已退休的城市中老年群体。饱受关节常年疼痛、顽固失眠、三高顽疾困扰，对各类养生秘诀信息获取欲极强。',
      painPoint: '抗拒长期背负各种吃药副作用，急于求证各种打折广告的真正公信力，极其害怕买到骗子产品给儿女添堵。',
      motivation: '渴望安全、天然、不打针不吃苦的中医调养，能重新在广场上舒展腿脚，保持长寿自理。',
      angle: '拍摄“中老年大伯因为听信来路不明的江湖神药花了冤枉钱疼痛更甚，被儿女劝说来找真正大专家得到科学辩误调理”的过程。',
      hook: '免费名额：让专家亲自针对您的疾病调理案例出具一份《居家膳食与非手术保驾护航指南（中老年版）》。'
    });
  }

  // Ensure we output at least 2 recommendations
  if (targetAudienceRecommendations.length < 2) {
    const backup = {
      name: '高端家庭主要健康决策女性',
      index: 88,
      portrait: '30-50岁，不仅关照自身，更承担着家中老人的慢性病关照、丈夫的抗疲劳健康补给以及孩子的体态视力管理。',
      painPoint: '家庭成员病痛不断自己跟着心力交瘁，面对琳琅满目互相矛盾的健康流派无从做选择。',
      motivation: '一次性找到一个靠谱大健康守护基地，能打包解决父母体衰、配偶焦虑和自己的心虚。',
      angle: '用短剧展现“操心妈妈一个人要打理丈夫和公公的脾气与身体红牌，直到自己去大健康一站式做完妥帖顾问式定制，省心无比”的圆满生活剧。',
      hook: '私域直接换取全家体质特快勾选自查包，享受上门全系统检测的大额折扣特权。'
    };
    targetAudienceRecommendations.push(backup);
  }

  // 7. Core Advantageous Offer Mapping
  let advantageProject = {
    type: '高信任定制型专家深度调理项目',
    reason: '由于用户当前顾虑、不信任极高，且你们的专家资源实力或专业机制储备是看家王牌。',
    dramaExpression: '短剧拍摄时，把专家的硬解剖、舌诊分析、误区辟谣打在前3秒。通过给顾客一针见血剖析“你为什么花了那么多冤枉钱却越揉越疼”，自然引出核心设备和技术理论。',
    notRecommended: '不建议把那些打折秒杀、一折十次、完全不需要建立信任的浅表层理疗体验当做内容主力，那样只会招惹低净值褥羊毛群体，砸低品牌定位。',
    firstPackageProposal: '推出名为“专家核心辨证调养首发套餐”。主打：1个专家高维度面对面面诊 + 1项高尖端指标定量精准评估 + 1次极致体贴的王牌疗法亲测体验。不主张卖低俗大折扣，而要卖专家极度不可替代的深度判断，用大卡首诊去促成首单高转化。'
  };

  const maxProjKey = [
    { key: 'project_trust', val: weights.project_trust },
    { key: 'project_repurchase', val: weights.project_repurchase },
    { key: 'project_high_ticket', val: weights.project_high_ticket },
    { key: 'project_case', val: weights.project_case },
    { key: 'project_experience', val: weights.project_experience },
    { key: 'project_science', val: weights.project_science }
  ].sort((a,b) => b.val - a.val)[0].key;

  switch (maxProjKey) {
    case 'project_repurchase':
      advantageProject = {
        type: '高粘性/低门槛/周期陪伴型消费项目',
        reason: '你们的后端粘性、情感维系、项目阶梯设计较为完好，客户认同后非常乐于产生高黏度跟随。',
        dramaExpression: '在短剧中主打“每天花半个包子钱的调养自立计划”，展现顾客每周定期来机构，跟治疗师欢声笑语、如同闺蜜的治愈画面。在日常中展示累积的微小好转神态。',
        notRecommended: '不要去在内容中大力销售动辄数十万且周期漫无边际的治疗，客户无法瞬间拍板，内容容易被当成昂贵奢侈推销。',
        firstPackageProposal: '包装一个“21天身体新生态陪伴唤醒季”。包含3次高科技中式体感进店体验 + 21天无微不至专家私域跟踪打卡辅导。定价中等偏低，旨在用几乎零防备的温柔动作，低摩擦锁定制胜的大批终身回访铁粉。'
      };
      break;
    case 'project_case':
      advantageProject = {
        type: '前后高光改变对比型尖尖案例项目',
        reason: '你们的健康疗效能够产生极端巨大的逆转和精神风貌改善，客户肉眼可见的体型变化、红润亮色即是最佳王牌。',
        dramaExpression: '短剧情节设计典型的怀疑派。前期满脸痛苦、自闭、体态佝偻，中期跟着主创治疗师试探，后期气沉丹田、挺拔自信、肌肤清透，用极强的剧烈视觉对比把客户心智击穿。',
        notRecommended: '极度不建议走长篇大论、捧着课本讲医学公式的教科书式呆板路线，客户对枯燥说教本能抗拒，白白浪费强效对比这一无敌资产。',
        firstPackageProposal: '开发“奇迹体态/健康高光逆变明星封盘卡”。承诺：一前一后两次深度数据实录对比 + 为其录制见证短片特等礼遇。不销售大篇幅疗程，只对齐最具体的视觉效果承兑，让效果自己开口向用户发声。'
      };
      break;
    case 'project_experience':
      advantageProject = {
        type: '沉浸式解压与高体感奢护舒适项目',
        reason: '你们优秀的线下装潢、丝滑解压理疗步骤、幽香氛围能够瞬间在生理层次让人彻底静心和宣泄。',
        dramaExpression: '短视频应该多上微距和高质音效（ASMR风格）。温热的敷包贴上皮肤的微汗、高科技仪器的波纹、香薰袅袅升起，配以主角“工作压力排空、彻底昏睡一小时”的情节，打中当下打工人痛点。',
        notRecommended: '绝对不推荐在视频里充斥满目狰狞的手工刮痧痛叫、血淋淋的微创过程等带有恐怖不安联想的压抑镜头，那会将怕痛的高品质客户越推越远。',
        firstPackageProposal: '发售“商圈灵魂重启「一小时失联解散」特调包”。主打：1个无重力沉浸式高档精油理疗疗程 + 1杯定制草本静气茶 + 院内独立安静舒缓疗养包间。直接把“缓解疼痛”升华成“重度自我救赎体验”。'
      };
      break;
  }

  // 8. Easy Deal Customer Persona Profile
  let easyDealCustomer = {
    name: '硬扛型职场核心中产 / 焦虑型职场妈妈',
    ageGroup: '30-45 岁',
    gender: '女性 75%, 男性 25%',
    lifeScenario: '每天面对回不完的群消息、算不完的开销、孩子的辅导和老人的体檢。长期加班后经常腰硬如铁、夜深却脑子清醒、经常莫名感到极度胸闷气郁，心凉焦虑。',
    painPoint: '身体各种零件已经在亮红灯（反复偏头痛、卵巢早衰、睡眠质量坍塌），知道越拖越惨却一直自欺欺人，认为是太累，休息休息就行。',
    shallowNeed: '单纯想找个舒坦地方把当下的腰痛治一治，能重新把觉睡安稳，气喘得均匀。',
    deepNeed: '核心是担心自己某天突然身体抛锚导致丧失工作主动权，从而瞬间丧失家庭支柱的失能恐慌。她需要极其温情、权威的系统诊断让她重新感到心安和安全。',
    motivation: '一次触及灵魂的生活情景短剧，让她惊觉不能再拿自己当钢筋铁骨来消耗；再加上你们内容里专家极其自然、极其接地气的诊断和保障，让她放胆尝试。',
    hurdle: '怀疑是那些路边推销一折卡的普通加盟美容院和毫无科学道理的普通按摩馆，极害怕办卡后无底洞推销和突然倒闭。',
    hook: '主打“不仅给你松松筋、更用专业手段帮你深度测体质”的顾问型深度体验首展卡。',
    privateDomainSuccess: '加上微信后，切忌马上打爆微信电话狂问。先主动递发其对应年龄层高频的《抗初老日常体自救二十条白皮书》，每天只发一条温馨天气提醒，等她松口咨询时，由治疗师直接发一段解答语言，用超越期待的专业度直接征服。'
  };

  // 9. Expert IP evaluation score and text
  let expertIpLevel = '';
  let expertIpComment = '';
  if (expertIpScore >= 85) {
    expertIpLevel = '强 IP 潜力 (权威导师人设)';
    expertIpComment = '出镜骨干极具表现天分与学者气度，在短视频里非常容易博得高烈度的信任粘度。应当重点树立其“行业终结纠正者”的犀利、仁心、妙手形象。';
  } else if (expertIpScore >= 70) {
    expertIpLevel = '可 IP 化 (温和亲切专家人设)';
    expertIpComment = '具备出色的解答根底，但稍显拘泥本本或者态度过于板正不够轻松。短视频内可以尝试搭配“活泼的主角/助理”，以日常门诊日常吐槽来带出严肃专业判断。';
  } else if (expertIpScore >= 55) {
    expertIpLevel = '适合半 IP 化 (高科理疗流程人设)';
    expertIpComment = '建议避免让严肃骨干强行挑战超快节奏个人戏剧。应当把门店理疗过程、案例档案作为大树，专家老师只需在结尾以“审核总关门人”身份出来做10秒一锤定音总结即可。';
  } else {
    expertIpLevel = '暂不建议强推个人 IP (机构综合品牌人设)';
    expertIpComment = '当前没有特意稳定的上镜核心代表，或大家极其排斥面对镜头。应当专注打造精细优雅的故事和体验标准，以素人改变为全景主角。';
  }

  // 10. Content Direction Configuration
  let contentDirection = {
    direction: '专业信任+知识纠偏型',
    reason: '由于用户消费极为在乎公信力、面临极大的疑惑情绪，且专家的解释有降维打击的作用。',
    badPracticeOnCamera: '不要一上来先枯燥解说骨盆底肌生理名词，不要用复杂的公式幻灯片，不要毫无表情地背诵百度百科，那会让用户极快离开。',
    goodPracticeOnCamera: '用反常识开头！“你以为生完孩子胸下垂多做推胸就能好？大错特错！今天大专家告诉你，很多宝妈都被这三个美容院骗足了钱……”，配合肢体道具展示，权威好懂。',
    firstDramaHook: '“很多大健康机构一直在忽悠你做周期项目。但听句实话：判断你的问题，只需要花2分钟看这三个标志……”'
  };

  if (storyPct > Math.max(professionalPct, emotionPct)) {
    contentDirection = {
      direction: '真实故事+转机变化型',
      reason: '由于机构在客户故事和调养档案前后效果上储备极大，这是直接化解外人防备、直达内心的王牌。',
      badPracticeOnCamera: '不要讲平庸拖沓的流水账和假惺惺的演戏。不要在演员抱着治疗师痛哭时拍得像硬核广告，粗制滥造的肥皂剧毫无可信度。',
      goodPracticeOnCamera: '用极强的怀疑立场起手！“这是我们机构遭遇过的脾气最倔的妈妈。她进店时双手交叉，横竖都觉得我们是江湖骗子。但只坐了十分钟，她便变了……”',
      firstDramaHook: '“我今天要把我们店里记录了整整3年的‘绝密档案’搬出来。看完这个人的身体逆袭过程，你就不敢说你是最难调的……”'
    };
  } else if (emotionPct > Math.max(professionalPct, storyPct)) {
    contentDirection = {
      direction: '情绪触动+生活切片型',
      reason: '你的主力客群多为在都市高压中默默扛下身体不适的白领女性或辛劳宝妈，能够激发情感自怜、共情大爆单。',
      badPracticeOnCamera: '千万不要教条式、居高临下地责骂用户不运动、不控制睡眠，那样只会产生厌恶，不要把健康说教做成家长的说教。',
      goodPracticeOnCamera: '贴身跟随生活切片。拍“年轻白领被领导当面甩件，她只是紧抿嘴唇点头，然而一字马起立时腰疼得浑身冒冷汗。直到回到家里关上门眼泪掉下来……”，极度触痛情绪。',
      firstDramaHook: '“大城市最催泪的，不是卡里没余额，而是你捂着腰痛起不来，却不敢漏接催工的夺命连环扣……”'
    };
  }

  // 11. Weakness Diagnosis (Choose lowest scores or random select 2 key pain points)
  const weaknessList: WeaknessItem[] = [
    {
      name: '人群跨度太散，获客效率极低',
      performance: '内容一会儿想给二十岁姑娘做马甲线塑形，一会想推荐六十岁大伯调腰酸，内容没有任何精准人群特征。',
      impact: '算法无法准确把你们的短剧视频定向推荐给哪类死忠拥趸，最终谁都不爱，线索寥寥无几。',
      actions: ['严厉砍掉副线，只挑选一个痛点最明确、具备强消费权势的人群进行系列内容打透。', '在所有视频最前3秒配发加粗醒目的字幕人设，如“三十五岁之后身体发虚必看”。']
    },
    {
      name: '项目表达太专业学术，客户听不懂价值',
      performance: '口播总是纠缠在极其晦涩的“血液流变学、神经受体刺激、透反透析电磁机制”，满是枯燥学术词。',
      impact: '客户在3秒内彻底听懵划走，在潜意识里本能地认为“这个项目跟我有什么关系、太厚重了”。',
      actions: ['强制定下口语化转化机制，把学术专有名词通盘转化为大白话，比如骨盆修复等于“锁住胯部，身材减一码”。', '多使用日常好弄的瓜果蔬菜或通俗比喻等工具在镜头面前进行视觉展示。']
    },
    {
      name: '专家镜头语言太硬，说教感劝退用户',
      performance: '专家拍摄时，像在严肃大讲堂上面对一群犯错的学生，表情冰冷冷板着，没有丁点亲和力。',
      impact: '用户认为不接地气，有一种被无情说教和审判的窒息感，对机构没有暖心好感。',
      actions: ['采用对话调侃式脚本，让一个外行小助手上镜头，作为捧哏，专家只负责插话科普解围，放松情绪。', '允许专家出错了在原素材里保留一定笑场或卡壳幽默片段，这更有血有肉、可信。']
    },
    {
      name: '内容全是纯广告介绍，缺少信任基础',
      performance: '每条视频都在急急忙忙展示自己门店多豪华、老板有什么牌坊、以及特价体验券赶紧抢。',
      impact: '缺乏任何专业见识输出，客户一眼看透套路，会主动拉满最高防线、绝不留微信。',
      actions: ['严格落实4321黄金原则：4分日常用户痛点、3分专家权威透析、2分客户生命高光案例，仅仅1分产品软广告宣传。', '把打折噱头隐退到微信加完好友之后再温和赠发。']
    },
    {
      name: '有很好的成交变化，但没有整理提炼成讲人情味的故事资产',
      performance: '手里藏着大把客户做透的前后恢复案例，但全是冰冷的档案表和模糊记录，根本无法传播。',
      impact: '缺乏了极高说服力与客户真实性代入，全店最大的自来水口碑金矿沦落为抽屉废纸。',
      actions: ['专门安排咨询师用白话整理过往客户的《奇变见证日记》，详记其曾经多次遭遇家人强烈嘲讽到喜出望外的剧烈情绪。', '由治疗师在镜头前捧一封满溢温情的答谢手写信直接开聊，建立极端真实感。']
    },
    {
      name: '没有闭环承接设计，流量空转带不来新微信',
      performance: '好不容易短剧有了爆款，但没设计任何引流咨询的自查问题清单或专业评估券，导致留言全在开无聊玩笑。',
      impact: '视频白火了一场，无法过滤出具有真正极度紧迫病痛的客群线索落到私域。',
      actions: ['规定每个视频结尾必须精准口述抛出同一个钩子：“评论区抠‘自查表’大专家亲自针对你出方案”。', '私域直接配置好对应痛点的《大健康调降自保精选清单》。']
    }
  ];

  // Pick 3 weaknesses that correlate to the bottom scoring items or most characteristic
  const weaknessDiagnosis: WeaknessItem[] = [];
  const metrics = [
    { key: 'target', score: targetClarityScore, index: 0 },
    { key: 'project', score: projectAdvantageScore, index: 1 },
    { key: 'expert', score: expertIpScore, index: 2 },
    { key: 'content', score: Math.round((contentProRaw + contentStoryRaw + contentEmoRaw) / 3), index: 3 },
    { key: 'material', score: materialRichnessScore, index: 4 },
    { key: 'conversion', score: conversionUrgencyScore, index: 5 }
  ].sort((a,b) => a.score - b.score);

  // Take the 3 lowest index matching weaknesses
  for (let i = 0; i < 3; i++) {
    const minM = metrics[i];
    weaknessDiagnosis.push(weaknessList[minM.index]);
  }

  // 12. Complete customized 3 Growth Suggestions
  const growthSuggestions: GrowthSuggestion[] = [
    {
      title: '建议 1：大刀阔斧作实“单兵定位”，砍掉大锅饭内容',
      target: `聚焦核心群体 —— ${easyDealCustomer.name}`,
      reason: `因为你们的雷达图测出“人群清晰度”分数为 ${targetClarityScore}。这说明多目标开火完全损耗了微短剧的爆点渗透，只有打痛一类人的灵魂，才能积攒高粘度。`,
      method: `立刻开始只拍一个垂直角色。每一集视频的前3秒必须用“@特定标签人群”来狠狠叫醒，如「别不当回事，凡是怀孕后发现自己肚子发沉、胯部明显变宽的年轻宝妈，今天我一句话说明白……」！连续深更30集决不动摇。`
    },
    {
      title: '建议 2：精简神话项目链条，把唯一最能打的王牌作为短剧主线',
      target: `主打优势项目 —— ${advantageProject.type}`,
      reason: `项目优势得分在 ${projectAdvantageScore}。你们拥有明显强劲的产品护城河，但问题是不需要同时把一整套繁复说明讲完，用户不愿去买一个“包治百病”却想不起来优势的糊涂服务。`,
      method: `把该服务从医学大本翻译成老百姓最害怕也最在乎的三个常识盲区（如揉胸不当导致增生加重、不当正骨适得其反等）。短视频只展示专家/治疗师用大白话来解释该情况“不被知道的痛心机制”，配合治疗时温馨幽雅、ASMR质感的操作实写。`
    },
    {
      title: '建议 3：强推轻摩擦“问题筛查法”，在裂口最低处收集精准微信',
      target: '采用“自查评估表+定制顾问解惑”为转化锚点',
      reason: `你们当前的“短剧转化准备度”得分在 ${dramaPotentialScore}。不合理的引流钩子会导致即使内容上了热门用户依然毫无交易意图，强制推卡极易劝退。`,
      method: `在短视频最后3秒让专家亲切地说：“如果你也有同样硬碰硬挺着的情况，不用急着进店，我专门拟好了一套包含5个具体动作的家庭身体自测考卷，留言获取。” 客户加上微信后，附赠5分钟特约问诊录音作为惊喜。这在私域养熟成交大单上具有神效！`
    }
  ];

  // 13. Curated 5 script topics tailored elegantly to positioning
  const shortDramaTopics: ShortDramaTopic[] = [
    {
      title: "《她只是硬挺着说没事，直到那张检测报告出来，她彻底忍不住哭红了眼睛……》",
      target: easyDealCustomer.name,
      type: "情绪共鸣+真实改变",
      hook: "“你现在不是在抗压，你是一点点把自己身体的健康存款硬生生提前取光！”",
      plot: "还原一位高强度、忙完家庭忙职场的女性，深夜一边照顾高热不退的孩子一边捂着极痛后颈、浑身冒虚汗的一幕。到了店里通过我们的深度检测拿到不乐观的身体状态红字，在大健康顾问和蔼的指导下，终于放声大哭将积攒已久的委屈和压力全然排空，重获健康身心。",
      cta: "留言“要体检表”或“抱一抱”，获取本商圈暖心职场抗疲自测体质指南卡一次。"
    },
    {
      title: "《为什么那些每天吃高档补品、疯狂做大牌保养的人，精气神看起来却一地鸡毛？》",
      target: "中产亚健康人群/爱美抗老女性",
      type: "专业透秘+反常识纠偏",
      hook: "“听我这个干了20年大健康诊断的老兵一句实话：你吃一万个海参，不如先解决你身上这个堵点！”",
      plot: "专家在聚光灯前拿着一个逼真人体经络或骨盆教具体模型，极速指引大众自以为是、甚至在很多没有信誉美容院里做的盲目敷泥灸、过度按压等严重自残盲区。直接科普大健康最底层的疏通、调合与辨证真相，让人直呼过瘾、深觉被说中。",
      cta: "点击小卡片或向大健康老师私下提交您的常态症状，特享20分钟1对1专属评估。"
    },
    {
      title: "《别把老婆的产后肚子松发虚、频繁起夜，说成是她的‘产后太作和矫情’！》",
      target: "夫妻俩/产后宝妈家庭主要决策人",
      type: "家庭冲突+关怀故事",
      hook: "“生完孩子，她连跑完步后多笑一下都不敢，你却只知道埋怨她大腿变粗、脾气变怪！”",
      plot: "短剧展现一位婆婆与丈夫埋怨年轻妈妈产后懒散拖沓、腰硬，但年轻妈妈其实强自忍耐着严重的由于盆肌重度分离导致的下坠剧烈折磨和难言困窘。当我们的专家在严肃的诊断室将详细的定量伤残检测结果直接摆在羞愧难当的丈夫面前时，全场瞬间安静了……随后安排无摩擦体验，家庭重获和谐温暖。",
      cta: "私信发送“感恩妈妈”获取母婴骨骼极速判定全流程及专属盆骨归位诊断折扣名额。"
    },
    {
      title: "《那个一直坚信‘我们全店都是托’的倔强大伯，只在椅子上坐了15分钟后便把全家体质表送了过来》",
      target: "康复调理需求/难缠顾虑重重中老年人",
      type: "怀疑排斥到完全信服故事剧",
      hook: "“做这一行20年，我最喜欢接待的客户有两类：一类是真心求治的，一类是对我们嗤之以鼻的。”",
      plot: "展现一个曾在外受骗、固执任性、看谁都像江湖骗子的大伯，气冲冲被儿女推着轮椅或拉拽进高大整洁的调护馆。原本不肯配合，直到治疗师一句轻飘飘的话精准命中他20年从未跟任何人吐露的隐秘深层疼点，在细致入微、体贴不推销的理疗中被彻底叹服，并开开心心拉着全老友订卡。",
      cta: "后台回复“专家辩误”，由专家亲自核阅您的老调档案，出具一份高可信居家预防膳食指南。"
    },
    {
      title: "《你真的懂你为什么每天累得像头牛，一到周末却躺在床上怎么翻身也无法入眠吗？》",
      target: "失调亚健康年轻白领/焦虑操劳派",
      type: "日常科普+深度破茧",
      hook: "“这不是太拼，这在大健康看来，是你的脏腑元气已经亮了空箱警报！”",
      plot: "通过快镜头对比：打工白领白日极速灌下冰咖啡提神、高密度处理海量工作回复、晚上翻来覆去瞪眼看着天花板。用轻松好笑又细思极恐的语言，指出越是累由于交感神经过度应激不当而越失眠的恶性循环底层病痛。专家现身指引轻微揉按、膳食调息首尾大循环解决之法。",
      cta: "发送“精力重启”获取最新一套《失眠不求人脏腑排毒自查问卷》，享受一次免排队面诊。"
    }
  ];

  // 14. First drama hooks directly available
  const firstHooks = {
    emotion: "“大城市最催泪的，不是卡里没余额，而是你疼得直不起腰，却不敢漏接催工的连环夺命扣……”",
    painPoint: "“大体检单上分明一片红字，你却还跟自己在打赌：只要挺一挺，这毛病自己能好？”",
    anticonven: "“奉劝一句大实话：那些天天去美容院大搞通淋巴的女性，你们正在花大价钱把自己推入增生黑洞！”"
  };

  return {
    totalScore,
    totalLevel,
    totalComment,
    mainPositioning,
    positioningExplanation,
    consultantComment,
    priorityAction,
    currentStrengths,
    currentRisks,
    radarData,
    targetAudienceRecommendations,
    advantageProject,
    easyDealCustomer,
    expertIp: {
      score: expertIpScore,
      level: expertIpLevel,
      comment: expertIpComment,
      appearance: answers[5] === 'A' || answers[16] === 'A' 
        ? "专家单人硬核口播 / 一人出镜一击必杀常识盲区"
        : isCamerashy 
          ? "专家做辅助盖章 / 流程实操展示 + 专家最后10秒出镜审核把关" 
          : "小助教采访对话专家 / 双人互动捧哏答疑",
      role: "“健康纠偏官兼心安把关者”。专家不代表无情学术书，而代表最了解客户踩坑痛心历程的摆渡人。",
      tips: isCamerashy
        ? "不善表达没关系。镜头多拍一双温暖理疗的双手、考究细致的精细量杯刻度，专家只需作为权威把关者出现。"
        : "切忌使用冗长医学名词。专家表达的唯一公式是：现状描述 + 常见三大美容院盲区叫停 + 一句话的底层解毒方案。",
      firstTopic: isCamerashy
        ? "《门店最高机密！大高科技理疗仪背后的24道极致微调精密步骤》"
        : "《那些每天拼命吃隔夜排毒药的精英，大专家啪啪打脸纠正的三个常识错误》"
    },
    contentMix: {
      professional: professionalPct,
      story: storyPct,
      emotion: emotionPct
    },
    contentDirection,
    weaknessDiagnosis,
    growthSuggestions,
    shortDramaTopics,
    firstHooks
  };
}
