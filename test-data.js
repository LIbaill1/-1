// MBTI测试题数据 - 50道题，覆盖4个维度
const testQuestions = [
    // E-I维度 (1-13题)
    { id: 1, question: "周末你更倾向于", options: { A: "和朋友聚会或参加户外活动", B: "独自在家看书或做自己喜欢的事" }, dimension: "EI", A_score: "E", B_score: "I" },
    { id: 2, question: "在社交场合中，你通常是", options: { A: "主动开启话题、带动气氛的人", B: "倾听他人、偶尔参与讨论的人" }, dimension: "EI", A_score: "E", B_score: "I" },
    { id: 3, question: "当你感到疲惫时，你更愿意", options: { A: "找朋友聊天或参加活动来恢复精力", B: "一个人安静地休息来恢复精力" }, dimension: "EI", A_score: "E", B_score: "I" },
    { id: 4, question: "做决定时，你更倾向于", options: { A: "通过与他人讨论来理清思路", B: "独自思考来理清思路" }, dimension: "EI", A_score: "E", B_score: "I" },
    { id: 5, question: "在团队项目中，你更喜欢", options: { A: "频繁的团队会议和协作讨论", B: "独立工作，定期汇报进展" }, dimension: "EI", A_score: "E", B_score: "I" },
    { id: 6, question: "遇到问题时，你通常会", options: { A: "立即找他人讨论解决方案", B: "先自己思考，必要时再寻求建议" }, dimension: "EI", A_score: "E", B_score: "I" },
    { id: 7, question: "你更享受", options: { A: "热闹的聚会和集体活动", B: "深度的一对一交流" }, dimension: "EI", A_score: "E", B_score: "I" },
    { id: 8, question: "学习新知识时，你更倾向于", options: { A: "通过实践和与他人交流来学习", B: "通过阅读和独自思考来学习" }, dimension: "EI", A_score: "E", B_score: "I" },
    { id: 9, question: "在压力下，你更可能", options: { A: "寻求他人的支持和鼓励", B: "独自处理，避免被打扰" }, dimension: "EI", A_score: "E", B_score: "I" },
    { id: 10, question: "你更愿意", options: { A: "参加大型活动和聚会", B: "与少数几个亲密朋友相处" }, dimension: "EI", A_score: "E", B_score: "I" },
    { id: 11, question: "思考问题时，你更倾向于", options: { A: "说出来，通过表达来理清思路", B: "在脑海中思考，想清楚再表达" }, dimension: "EI", A_score: "E", B_score: "I" },
    { id: 12, question: "你更享受", options: { A: "多样化的社交活动和体验", B: "深入探索自己感兴趣的领域" }, dimension: "EI", A_score: "E", B_score: "I" },
    { id: 13, question: "在空闲时间，你更可能", options: { A: "安排各种活动和计划", B: "留出时间给自己思考和放松" }, dimension: "EI", A_score: "E", B_score: "I" },
    
    // S-N维度 (14-26题)
    { id: 14, question: "你更关注", options: { A: "当前的实际情况和具体事实", B: "未来的可能性和潜在意义" }, dimension: "SN", A_score: "S", B_score: "N" },
    { id: 15, question: "学习新东西时，你更倾向于", options: { A: "从具体例子和实际应用开始", B: "从整体概念和理论框架开始" }, dimension: "SN", A_score: "S", B_score: "N" },
    { id: 16, question: "你更相信", options: { A: "经验证明的事实", B: "直觉和灵感" }, dimension: "SN", A_score: "S", B_score: "N" },
    { id: 17, question: "描述事物时，你更倾向于", options: { A: "使用具体、详细的描述", B: "使用比喻和象征性的描述" }, dimension: "SN", A_score: "S", B_score: "N" },
    { id: 18, question: "你更感兴趣", options: { A: "实际可行的解决方案", B: "创新的想法和可能性" }, dimension: "SN", A_score: "S", B_score: "N" },
    { id: 19, question: "处理信息时，你更注重", options: { A: "细节和准确性", B: "整体和关联性" }, dimension: "SN", A_score: "S", B_score: "N" },
    { id: 20, question: "你更倾向于", options: { A: "按部就班地执行计划", B: "根据情况灵活调整计划" }, dimension: "SN", A_score: "S", B_score: "N" },
    { id: 21, question: "你更关注", options: { A: "现在正在发生的事情", B: "未来可能发生的事情" }, dimension: "SN", A_score: "S", B_score: "N" },
    { id: 22, question: "理解概念时，你更倾向于", options: { A: "通过具体例子和实践", B: "通过抽象思维和理论" }, dimension: "SN", A_score: "S", B_score: "N" },
    { id: 23, question: "你更相信", options: { A: "眼见为实", B: "相信直觉和预感" }, dimension: "SN", A_score: "S", B_score: "N" },
    { id: 24, question: "解决问题时，你更倾向于", options: { A: "使用已知有效的方法", B: "尝试新的、创新的方法" }, dimension: "SN", A_score: "S", B_score: "N" },
    { id: 25, question: "你更关注", options: { A: "实际的结果和效果", B: "潜在的意义和价值" }, dimension: "SN", A_score: "S", B_score: "N" },
    { id: 26, question: "描述经历时，你更倾向于", options: { A: "详细描述发生了什么", B: "描述感受和意义" }, dimension: "SN", A_score: "S", B_score: "N" },
    
    // T-F维度 (27-38题)
    { id: 27, question: "做决定时，你更注重", options: { A: "逻辑分析和客观标准", B: "价值观和他人感受" }, dimension: "TF", A_score: "T", B_score: "F" },
    { id: 28, question: "评价他人时，你更关注", options: { A: "能力和效率", B: "情感和人际关系" }, dimension: "TF", A_score: "T", B_score: "F" },
    { id: 29, question: "处理冲突时，你更倾向于", options: { A: "直接指出问题，寻求客观解决方案", B: "考虑各方感受，寻求和谐解决方案" }, dimension: "TF", A_score: "T", B_score: "F" },
    { id: 30, question: "你更重视", options: { A: "公平和正义", B: "同情和理解" }, dimension: "TF", A_score: "T", B_score: "F" },
    { id: 31, question: "批评他人时，你更倾向于", options: { A: "直接、客观地指出问题", B: "温和、考虑感受地提出建议" }, dimension: "TF", A_score: "T", B_score: "F" },
    { id: 32, question: "你更可能", options: { A: "基于事实和逻辑做决定", B: "基于价值观和情感做决定" }, dimension: "TF", A_score: "T", B_score: "F" },
    { id: 33, question: "在团队中，你更关注", options: { A: "任务完成和效率", B: "团队氛围和成员感受" }, dimension: "TF", A_score: "T", B_score: "F" },
    { id: 34, question: "你更倾向于", options: { A: "坚持原则，即使可能伤害感情", B: "维护和谐，即使需要妥协原则" }, dimension: "TF", A_score: "T", B_score: "F" },
    { id: 35, question: "评价方案时，你更注重", options: { A: "是否合理有效", B: "是否符合价值观" }, dimension: "TF", A_score: "T", B_score: "F" },
    { id: 36, question: "你更可能", options: { A: "客观分析优缺点", B: "考虑情感影响" }, dimension: "TF", A_score: "T", B_score: "F" },
    { id: 37, question: "处理问题时，你更关注", options: { A: "问题的本质和解决方案", B: "问题对人们的影响" }, dimension: "TF", A_score: "T", B_score: "F" },
    { id: 38, question: "你更重视", options: { A: "真理和准确性", B: "和谐和善意" }, dimension: "TF", A_score: "T", B_score: "F" },
    
    // J-P维度 (39-50题)
    { id: 39, question: "你更倾向于", options: { A: "提前制定详细的计划", B: "保持灵活性，随机应变" }, dimension: "JP", A_score: "J", B_score: "P" },
    { id: 40, question: "处理任务时，你更可能", options: { A: "按计划逐步完成", B: "根据情况调整和改变" }, dimension: "JP", A_score: "J", B_score: "P" },
    { id: 41, question: "你更享受", options: { A: "完成任务的满足感", B: "探索和发现的过程" }, dimension: "JP", A_score: "J", B_score: "P" },
    { id: 42, question: "面对截止日期，你更倾向于", options: { A: "提前完成，留出缓冲时间", B: "在截止日期前完成" }, dimension: "JP", A_score: "J", B_score: "P" },
    { id: 43, question: "你更愿意", options: { A: "做出决定并执行", B: "保持选择的开放性" }, dimension: "JP", A_score: "J", B_score: "P" },
    { id: 44, question: "组织活动时，你更倾向于", options: { A: "提前安排好所有细节", B: "大致规划，灵活调整" }, dimension: "JP", A_score: "J", B_score: "P" },
    { id: 45, question: "你更关注", options: { A: "完成任务和达成目标", B: "探索可能性和新体验" }, dimension: "JP", A_score: "J", B_score: "P" },
    { id: 46, question: "面对变化，你更可能", options: { A: "感到不安，希望保持稳定", B: "感到兴奋，享受变化" }, dimension: "JP", A_score: "J", B_score: "P" },
    { id: 47, question: "你更倾向于", options: { A: "有组织、有条理的生活方式", B: "灵活、开放的生活方式" }, dimension: "JP", A_score: "J", B_score: "P" },
    { id: 48, question: "做决定时，你更可能", options: { A: "快速做出决定", B: "收集更多信息后再决定" }, dimension: "JP", A_score: "J", B_score: "P" },
    { id: 49, question: "你更享受", options: { A: "完成项目后的成就感", B: "项目进行中的探索感" }, dimension: "JP", A_score: "J", B_score: "P" },
    { id: 50, question: "面对计划，你更倾向于", options: { A: "严格执行计划", B: "根据实际情况调整计划" }, dimension: "JP", A_score: "J", B_score: "P" }
];

// 获取所有测试题
function getAllQuestions() {
    return testQuestions;
}

// 根据ID获取题目
function getQuestionById(id) {
    return testQuestions.find(q => q.id === id);
}

// 获取指定批次的题目（每批10题）
function getQuestionsByBatch(batchNumber) {
    const startIndex = (batchNumber - 1) * 10;
    const endIndex = startIndex + 10;
    return testQuestions.slice(startIndex, endIndex);
}

// 获取总批次数
function getTotalBatches() {
    return Math.ceil(testQuestions.length / 10);
}

