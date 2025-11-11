// 报告页面逻辑
document.addEventListener('DOMContentLoaded', function() {
    // 检查 testQuestions 是否已加载
    if (typeof testQuestions === 'undefined') {
        console.error('testQuestions 未定义，请确保 test-data.js 已正确加载');
        alert('数据加载失败，请刷新页面重试！');
        return;
    }
    
    // 从localStorage获取测试结果
    const result = localStorage.getItem('mbtiResult');
    
    if (!result) {
        // 没有测试结果，跳转到测试页面
        alert('请先完成测试！');
        window.location.href = 'test.html';
        return;
    }
    
    // 检查支付状态 - 每次查看都需要支付
    const paymentStatus = localStorage.getItem('reportPaymentStatus');
    
    // 移除24小时有效期限制，每次查看都需要重新支付
    if (paymentStatus !== 'paid') {
        // 显示支付弹窗
        showPaymentModal();
    } else {
        // 已支付，直接显示报告
        try {
            const data = JSON.parse(result);
            console.log('测试结果数据:', data); // 调试信息
            generateReport(data);
            showReport();
        } catch (e) {
            console.error('解析测试结果失败:', e);
            alert('报告生成失败，请重新测试！错误：' + e.message);
            window.location.href = 'test.html';
        }
    }
    
    // 绑定支付相关按钮
    document.getElementById('confirmPaymentBtn').addEventListener('click', confirmPayment);
    document.getElementById('cancelPaymentBtn').addEventListener('click', cancelPayment);
    document.getElementById('showPaymentBtn').addEventListener('click', showPaymentModal);
    document.getElementById('confirmAgainBtn').addEventListener('click', confirmAgain);
    document.getElementById('finalCancelBtn').addEventListener('click', finalCancel);
    
    // 绑定下载和分享按钮
    document.getElementById('downloadBtn').addEventListener('click', downloadReport);
    document.getElementById('shareBtn').addEventListener('click', shareReport);
});

// 显示支付弹窗
function showPaymentModal() {
    const modal = document.getElementById('paymentModal');
    const reportContent = document.getElementById('reportContent');
    const paymentRequired = document.getElementById('paymentRequired');
    const confirmModal = document.getElementById('paymentConfirmModal');
    
    modal.style.display = 'flex';
    reportContent.style.display = 'none';
    paymentRequired.style.display = 'none';
    confirmModal.style.display = 'none'; // 确保二次确认弹窗隐藏
}

// 隐藏支付弹窗
function hidePaymentModal() {
    const modal = document.getElementById('paymentModal');
    modal.style.display = 'none';
}

// 确认支付
function confirmPayment() {
    // 记录支付状态（不记录时间戳，因为每次查看都需要支付）
    localStorage.setItem('reportPaymentStatus', 'paid');
    
    // 隐藏支付弹窗
    hidePaymentModal();
    
    // 显示报告
    const result = localStorage.getItem('mbtiResult');
    if (result) {
        try {
            const data = JSON.parse(result);
            generateReport(data);
            showReport();
        } catch (e) {
            console.error('解析测试结果失败:', e);
            alert('报告生成失败，请重新测试！');
        }
    }
}

// 当用户离开报告页面时，清除支付状态，下次查看需要重新支付
window.addEventListener('beforeunload', function() {
    // 清除支付状态，确保下次查看需要重新支付
    localStorage.removeItem('reportPaymentStatus');
});

// 监听页面卸载事件（更可靠的方式）
window.addEventListener('pagehide', function() {
    // 清除支付状态，确保下次查看需要重新支付
    localStorage.removeItem('reportPaymentStatus');
});

// 取消支付 - 第一次取消
function cancelPayment() {
    // 显示二次确认弹窗
    const confirmModal = document.getElementById('paymentConfirmModal');
    confirmModal.style.display = 'block';
}

// 确认支付（二次确认后）
function confirmAgain() {
    // 隐藏二次确认弹窗
    const confirmModal = document.getElementById('paymentConfirmModal');
    confirmModal.style.display = 'none';
    
    // 显示主支付弹窗
    showPaymentModal();
}

// 最终拒绝支付
function finalCancel() {
    if (confirm('确定要退出吗？退出后将无法查看报告。')) {
        window.location.href = 'index.html';
    }
}

// 显示报告
function showReport() {
    const reportContent = document.getElementById('reportContent');
    const paymentRequired = document.getElementById('paymentRequired');
    
    reportContent.style.display = 'block';
    paymentRequired.style.display = 'none';
    
    // 监听页面可见性变化，当用户切换标签页或最小化窗口时清除支付状态
    document.addEventListener('visibilitychange', function() {
        if (document.hidden) {
            // 页面隐藏时清除支付状态，下次查看需要重新支付
            localStorage.removeItem('reportPaymentStatus');
        }
    });
}

// 生成报告
function generateReport(data) {
    console.log('开始生成报告，类型:', data.type); // 调试信息
    
    // 检查数据完整性
    if (!data.type || !data.scores || !data.answers) {
        console.error('测试数据不完整:', data);
        alert('测试数据不完整，请重新测试！');
        window.location.href = 'test.html';
        return;
    }
    
    const template = getReportTemplate(data.type);
    
    if (!template) {
        console.error('报告模板不存在，类型:', data.type);
        alert('报告模板不存在，请重新测试！类型：' + data.type);
        window.location.href = 'test.html';
        return;
    }
    
    // 更新维度得分
    updateDimensionScores(template, data.scores);
    
    // 生成报告HTML
    try {
        const reportHTML = createReportHTML(template, data);
        
        // 显示报告
        const reportContent = document.getElementById('reportContent');
        if (!reportContent) {
            console.error('找不到报告内容容器');
            alert('页面元素缺失，请刷新页面重试！');
            return;
        }
        
        reportContent.innerHTML = reportHTML;
        console.log('报告生成成功');
    } catch (e) {
        console.error('生成报告HTML失败:', e);
        alert('报告生成失败：' + e.message);
    }
}

// 更新维度得分
function updateDimensionScores(template, scores) {
    console.log('更新维度得分，原始得分:', scores); // 调试信息
    
    // 确保 dimensions 对象存在
    if (!template.dimensions) {
        template.dimensions = {};
    }
    
    // 维度标签映射
    const dimLabels = {
        'E': { label: '外倾(E)', description: '你更倾向于从外部世界获取能量，喜欢与他人互动，思维和行动都较为外向，善于表达和交流。' },
        'I': { label: '内倾(I)', description: '你更倾向于从内心世界获取能量，喜欢独处思考，注重深度而非广度。' },
        'S': { label: '感觉(S)', description: '你关注现实和具体事实，注重细节和实际经验，喜欢按部就班地处理问题。' },
        'N': { label: '直觉(N)', description: '你关注可能性和潜在意义，注重整体和未来趋势，喜欢创新和探索新思路。' },
        'T': { label: '思考(T)', description: '你基于逻辑和客观分析做决策，注重公平和原则，可能显得较为理性和冷静。' },
        'F': { label: '情感(F)', description: '你基于价值观和人际关系做决策，注重和谐和他人感受，可能显得较为感性和温暖。' },
        'J': { label: '判断(J)', description: '你喜欢有计划、有组织的生活，倾向于快速做决策，注重效率和完成度。' },
        'P': { label: '知觉(P)', description: '你喜欢灵活、开放的生活，倾向于保持选择的开放性，注重适应性和探索性。' }
    };
    
    // 初始化所有维度（如果不存在）
    ['E', 'I', 'S', 'N', 'T', 'F', 'J', 'P'].forEach(key => {
        if (!template.dimensions[key]) {
            template.dimensions[key] = {
                score: 0,
                label: dimLabels[key]?.label || key,
                description: dimLabels[key]?.description || ''
            };
        }
    });
    
    // E-I维度
    const eiTotal = scores.E + scores.I;
    if (eiTotal > 0) {
        template.dimensions.E.score = (scores.E / eiTotal * 100);
        template.dimensions.I.score = (scores.I / eiTotal * 100);
    } else {
        template.dimensions.E.score = 50;
        template.dimensions.I.score = 50;
    }
    
    // S-N维度
    const snTotal = scores.S + scores.N;
    if (snTotal > 0) {
        template.dimensions.S.score = (scores.S / snTotal * 100);
        template.dimensions.N.score = (scores.N / snTotal * 100);
    } else {
        template.dimensions.S.score = 50;
        template.dimensions.N.score = 50;
    }
    
    // T-F维度
    const tfTotal = scores.T + scores.F;
    if (tfTotal > 0) {
        template.dimensions.T.score = (scores.T / tfTotal * 100);
        template.dimensions.F.score = (scores.F / tfTotal * 100);
    } else {
        template.dimensions.T.score = 50;
        template.dimensions.F.score = 50;
    }
    
    // J-P维度
    const jpTotal = scores.J + scores.P;
    if (jpTotal > 0) {
        template.dimensions.J.score = (scores.J / jpTotal * 100);
        template.dimensions.P.score = (scores.P / jpTotal * 100);
    } else {
        template.dimensions.J.score = 50;
        template.dimensions.P.score = 50;
    }
    
    console.log('更新后的维度得分:', template.dimensions); // 调试信息
}

// 创建报告HTML
function createReportHTML(template, data) {
    const type = data.type;
    
    let html = `
        <div class="report-section-item">
            <div class="type-badge">${type} - ${template.typeName}</div>
            <h2 class="report-section-title">性格类型概述</h2>
            <p class="report-text">${template.overview}</p>
        </div>
        
        <div class="report-section-item">
            <h2 class="report-section-title">各维度详细解析</h2>
    `;
    
    // 添加维度解析
    const dimensions = ['EI', 'SN', 'TF', 'JP'];
    const dimLabels = {
        'E': { label: '外倾(E)', description: '你更倾向于从外部世界获取能量，喜欢与他人互动，思维和行动都较为外向，善于表达和交流。' },
        'I': { label: '内倾(I)', description: '你更倾向于从内心世界获取能量，喜欢独处思考，注重深度而非广度。' },
        'S': { label: '感觉(S)', description: '你关注现实和具体事实，注重细节和实际经验，喜欢按部就班地处理问题。' },
        'N': { label: '直觉(N)', description: '你关注可能性和潜在意义，注重整体和未来趋势，喜欢创新和探索新思路。' },
        'T': { label: '思考(T)', description: '你基于逻辑和客观分析做决策，注重公平和原则，可能显得较为理性和冷静。' },
        'F': { label: '情感(F)', description: '你基于价值观和人际关系做决策，注重和谐和他人感受，可能显得较为感性和温暖。' },
        'J': { label: '判断(J)', description: '你喜欢有计划、有组织的生活，倾向于快速做决策，注重效率和完成度。' },
        'P': { label: '知觉(P)', description: '你喜欢灵活、开放的生活，倾向于保持选择的开放性，注重适应性和探索性。' }
    };
    
    dimensions.forEach(dim => {
        const dimKey = dim[0];
        const oppositeKey = dim[1];
        
        // 根据类型确定实际显示的维度
        const dimIndex = dimensions.indexOf(dim);
        const actualType = type[dimIndex];
        const displayKey = actualType;
        const displayOppositeKey = actualType === dimKey ? oppositeKey : dimKey;
        
        // 获取维度得分
        const score = template.dimensions[displayKey]?.score || (actualType === dimKey ? template.dimensions[dimKey]?.score : (100 - (template.dimensions[dimKey]?.score || 50)));
        const oppositeScore = 100 - score;
        
        // 获取维度标签和描述
        const dimension = {
            score: score,
            label: dimLabels[displayKey]?.label || displayKey,
            description: template.dimensions[displayKey]?.description || dimLabels[displayKey]?.description || ''
        };
        
        const oppositeDim = {
            score: oppositeScore,
            label: dimLabels[displayOppositeKey]?.label || displayOppositeKey,
            description: template.dimensions[displayOppositeKey]?.description || dimLabels[displayOppositeKey]?.description || ''
        };
        
        // 获取该维度相关的题目和用户选择
        const dimensionQuestions = getDimensionQuestions(dim, data.answers);
        const personalizedDescription = generatePersonalizedDescription(dim, dimensionQuestions, score);
        
        html += `
            <div class="dimension-score">
                <h4>${dimension.label} vs ${oppositeDim.label}</h4>
                <p>${dimension.description}</p>
                ${personalizedDescription}
                <div class="score-bar">
                    <div class="score-fill" style="width: ${score}%"></div>
                </div>
                <p style="margin-top: 0.5rem; color: var(--text-light);">
                    ${dimension.label}得分: ${score.toFixed(1)}% | ${oppositeDim.label}得分: ${oppositeScore.toFixed(1)}%
                </p>
            </div>
        `;
    });
    
    html += `</div>`;
    
    // 性格优势
    html += `
        <div class="report-section-item">
            <h2 class="report-section-title">性格优势</h2>
            <ul class="advantage-list">
    `;
    template.advantages.forEach(adv => {
        html += `<li>${adv}</li>`;
    });
    html += `</ul></div>`;
    
    // 潜在不足
    html += `
        <div class="report-section-item">
            <h2 class="report-section-title">潜在不足与发展建议</h2>
            <ul class="disadvantage-list">
    `;
    template.disadvantages.forEach(dis => {
        html += `<li>${dis}</li>`;
    });
    html += `</ul></div>`;
    
    // 适合的职业方向
    html += `
        <div class="report-section-item">
            <h2 class="report-section-title">适合的职业方向</h2>
            <div class="career-grid">
    `;
    template.careers.forEach(career => {
        html += `
            <div class="career-item">
                <h4>${career.field}</h4>
                <p><strong>推荐职业：</strong>${career.jobs.join('、')}</p>
                <p>${career.reason}</p>
            </div>
        `;
    });
    html += `</div></div>`;
    
    // 人际关系相处建议
    html += `
        <div class="report-section-item">
            <h2 class="report-section-title">人际关系相处建议</h2>
            <div class="dimension-score">
                <h4>职场同事</h4>
                <p class="report-text">${template.relationships.workplace}</p>
            </div>
            <div class="dimension-score">
                <h4>朋友关系</h4>
                <p class="report-text">${template.relationships.friends}</p>
            </div>
            <div class="dimension-score">
                <h4>家人关系</h4>
                <p class="report-text">${template.relationships.family}</p>
            </div>
            <div class="dimension-score">
                <h4>伴侣关系</h4>
                <p class="report-text">${template.relationships.partner}</p>
            </div>
        </div>
    `;
    
    // 个人发展建议
    html += `
        <div class="report-section-item">
            <h2 class="report-section-title">个人发展建议</h2>
            <p class="report-text">${template.development}</p>
        </div>
    `;
    
    return html;
}

// 下载报告（PDF）
function downloadReport() {
    alert('PDF下载功能需要服务器支持。当前版本建议使用浏览器的打印功能（Ctrl+P）保存为PDF。');
    // 实际实现可以使用jsPDF等库
}

// 分享报告
function shareReport() {
    const result = JSON.parse(localStorage.getItem('mbtiResult'));
    const type = result.type;
    const template = getReportTemplate(type);
    
    const shareText = `我的MBTI性格类型是${type} - ${template.typeName}！\n${template.overview}\n\n快来测试你的MBTI性格类型吧！`;
    
    if (navigator.share) {
        navigator.share({
            title: '我的MBTI性格测试报告',
            text: shareText,
            url: window.location.href
        }).catch(err => {
            console.error('分享失败:', err);
            copyToClipboard(shareText);
        });
    } else {
        copyToClipboard(shareText);
    }
}

// 复制到剪贴板
function copyToClipboard(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    try {
        document.execCommand('copy');
        alert('报告内容已复制到剪贴板！');
    } catch (err) {
        console.error('复制失败:', err);
        alert('复制失败，请手动复制。');
    }
    document.body.removeChild(textarea);
}

// 获取维度相关的题目
function getDimensionQuestions(dimension, answers) {
    // 检查 testQuestions 是否存在
    if (typeof testQuestions === 'undefined' || !Array.isArray(testQuestions)) {
        console.warn('testQuestions 未定义或不是数组');
        return [];
    }
    
    const dimMap = {
        'EI': 'EI',
        'SN': 'SN',
        'TF': 'TF',
        'JP': 'JP'
    };
    
    const questions = [];
    testQuestions.forEach(q => {
        if (q.dimension === dimMap[dimension] && answers && answers[q.id]) {
            questions.push({
                id: q.id,
                question: q.question,
                answer: answers[q.id],
                option: q.options[answers[q.id]]
            });
        }
    });
    
    return questions;
}

// 生成个性化描述
function generatePersonalizedDescription(dimension, questions, score) {
    if (questions.length === 0) {
        return '';
    }
    
    const dimMap = {
        'EI': { high: 'E', low: 'I', highLabel: '外倾', lowLabel: '内倾' },
        'SN': { high: 'S', low: 'N', highLabel: '感觉', lowLabel: '直觉' },
        'TF': { high: 'T', low: 'F', highLabel: '思考', lowLabel: '情感' },
        'JP': { high: 'J', low: 'P', highLabel: '判断', lowLabel: '知觉' }
    };
    
    const dimInfo = dimMap[dimension];
    const isHigh = score >= 50;
    const selectedType = isHigh ? dimInfo.high : dimInfo.low;
    const selectedLabel = isHigh ? dimInfo.highLabel : dimInfo.lowLabel;
    
    // 选择几个代表性的题目
    const sampleQuestions = questions.slice(0, Math.min(3, questions.length));
    const examples = sampleQuestions.map(q => {
        return `第${q.id}题选择"${q.option}"`;
    }).join('、');
    
    let description = `<p style="margin-top: 1rem; color: var(--text-dark); font-weight: 500;">`;
    
    if (score >= 60) {
        description += `你在${selectedLabel}维度得分较高，说明你是典型的${selectedLabel}型人格。从你的选择中可以看出（如${examples}等），你${getDimensionBehavior(dimension, selectedType)}。`;
    } else if (score <= 40) {
        const oppositeType = isHigh ? dimInfo.low : dimInfo.high;
        const oppositeLabel = isHigh ? dimInfo.lowLabel : dimInfo.highLabel;
        description += `你在${oppositeLabel}维度得分较高，说明你是典型的${oppositeLabel}型人格。从你的选择中可以看出（如${examples}等），你${getDimensionBehavior(dimension, oppositeType)}。`;
    } else {
        description += `你在${dimInfo.highLabel}和${dimInfo.lowLabel}维度得分相近，说明你在这个维度上具有灵活性和双重特质。你能够根据具体情况灵活运用两种倾向，这使你在不同场景中都能适应良好。`;
    }
    
    description += `</p>`;
    return description;
}

// 获取维度行为描述
function getDimensionBehavior(dimension, type) {
    const behaviors = {
        'EI': {
            'E': '习惯通过与他人互动获取精力，在社交场合中表现活跃，善于表达自己的想法和观点',
            'I': '习惯通过独处和思考获取精力，在社交场合中更倾向于倾听和观察，喜欢深度交流'
        },
        'SN': {
            'S': '关注现实和具体事实，注重细节和实际经验，喜欢按部就班地处理问题',
            'N': '关注可能性和潜在意义，注重整体和未来趋势，喜欢创新和探索新思路'
        },
        'TF': {
            'T': '基于逻辑和客观分析做决策，注重公平和原则，在沟通中可能显得较为理性和直接',
            'F': '基于价值观和人际关系做决策，注重和谐和他人感受，在沟通中可能显得较为感性和温暖'
        },
        'JP': {
            'J': '喜欢有计划、有组织的生活，倾向于快速做决策，注重效率和完成度',
            'P': '喜欢灵活、开放的生活，倾向于保持选择的开放性，注重适应性和探索性'
        }
    };
    
    return behaviors[dimension] && behaviors[dimension][type] ? behaviors[dimension][type] : '具有该维度的典型特征';
}

