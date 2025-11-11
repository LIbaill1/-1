// 测试页面逻辑
let currentBatch = 1;
let answers = {};
const questionsPerBatch = 10;
const totalQuestions = 50;
let totalBatches = Math.ceil(totalQuestions / questionsPerBatch);

// 初始化
document.addEventListener('DOMContentLoaded', function() {
    // 从localStorage加载保存的进度
    loadProgress();
    
    // 显示当前批次的题目
    displayBatch(currentBatch);
    
    // 绑定事件
    document.getElementById('nextBtn').addEventListener('click', nextBatch);
    document.getElementById('prevBtn').addEventListener('click', prevBatch);
    document.getElementById('submitBtn').addEventListener('click', submitTest);
    document.getElementById('pauseBtn').addEventListener('click', pauseTest);
    
    // 更新进度显示
    updateProgress();
});

// 显示指定批次的题目
function displayBatch(batchNumber) {
    const container = document.getElementById('testContainer');
    container.innerHTML = '';
    
    const startIndex = (batchNumber - 1) * questionsPerBatch;
    const endIndex = Math.min(startIndex + questionsPerBatch, totalQuestions);
    
    for (let i = startIndex; i < endIndex; i++) {
        const question = testQuestions[i];
        const questionDiv = createQuestionElement(question, i + 1);
        container.appendChild(questionDiv);
    }
    
    // 更新按钮显示
    updateButtons();
    updateProgress();
}

// 创建题目元素
function createQuestionElement(question, questionNumber) {
    const div = document.createElement('div');
    div.className = 'question-item';
    
    const savedAnswer = answers[question.id];
    
    div.innerHTML = `
        <div class="question-number">第 ${questionNumber} 题</div>
        <div class="question-text">${question.question}</div>
        <div class="options">
            <button class="option-btn ${savedAnswer === 'A' ? 'selected' : ''}" 
                    data-question-id="${question.id}" 
                    data-option="A">
                A. ${question.options.A}
            </button>
            <button class="option-btn ${savedAnswer === 'B' ? 'selected' : ''}" 
                    data-question-id="${question.id}" 
                    data-option="B">
                B. ${question.options.B}
            </button>
        </div>
    `;
    
    // 绑定选项点击事件
    const optionButtons = div.querySelectorAll('.option-btn');
    optionButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const questionId = parseInt(this.dataset.questionId);
            const option = this.dataset.option;
            
            // 更新答案
            answers[questionId] = option;
            
            // 更新UI
            optionButtons.forEach(b => b.classList.remove('selected'));
            this.classList.add('selected');
            
            // 保存进度
            saveProgress();
        });
    });
    
    return div;
}

// 下一批
function nextBatch() {
    if (currentBatch < totalBatches) {
        currentBatch++;
        displayBatch(currentBatch);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// 上一批
function prevBatch() {
    if (currentBatch > 1) {
        currentBatch--;
        displayBatch(currentBatch);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// 更新按钮显示
function updateButtons() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const submitBtn = document.getElementById('submitBtn');
    
    prevBtn.style.display = currentBatch > 1 ? 'inline-block' : 'none';
    
    if (currentBatch === totalBatches) {
        nextBtn.style.display = 'none';
        submitBtn.style.display = 'inline-block';
    } else {
        nextBtn.style.display = 'inline-block';
        submitBtn.style.display = 'none';
    }
}

// 更新进度
function updateProgress() {
    const answeredCount = Object.keys(answers).length;
    const progress = (answeredCount / totalQuestions) * 100;
    
    document.getElementById('progressFill').style.width = progress + '%';
    document.getElementById('currentQuestion').textContent = answeredCount;
    document.getElementById('totalQuestions').textContent = totalQuestions;
}

// 暂停测试
function pauseTest() {
    saveProgress();
    document.getElementById('pauseNotice').style.display = 'block';
    alert('测试已暂停，你的进度已保存。你可以随时返回继续完成测试。');
}

// 提交测试
function submitTest() {
    // 检查是否所有题目都已作答
    const answeredCount = Object.keys(answers).length;
    if (answeredCount < totalQuestions) {
        if (!confirm(`你还有 ${totalQuestions - answeredCount} 道题未作答，确定要提交吗？`)) {
            return;
        }
    }
    
    // 计算得分
    const scores = calculateScores();
    
    // 确定MBTI类型
    const mbtiType = determineMBTIType(scores);
    
    // 保存结果
    const result = {
        type: mbtiType,
        scores: scores,
        answers: answers,
        timestamp: new Date().toISOString()
    };
    
    localStorage.setItem('mbtiResult', JSON.stringify(result));
    
    // 跳转到报告页面
    window.location.href = 'report.html';
}

// 计算得分
function calculateScores() {
    const scores = {
        E: 0, I: 0,
        S: 0, N: 0,
        T: 0, F: 0,
        J: 0, P: 0
    };
    
    testQuestions.forEach(question => {
        const answer = answers[question.id];
        if (answer) {
            if (answer === 'A') {
                scores[question.A_score]++;
            } else {
                scores[question.B_score]++;
            }
        }
    });
    
    return scores;
}

// 确定MBTI类型
function determineMBTIType(scores) {
    let type = '';
    
    // E-I维度
    if (scores.E > scores.I) {
        type += 'E';
    } else if (scores.E < scores.I) {
        type += 'I';
    } else {
        // 相等时，根据题目倾向判断
        type += 'I'; // 默认内倾
    }
    
    // S-N维度
    if (scores.S > scores.N) {
        type += 'S';
    } else if (scores.S < scores.N) {
        type += 'N';
    } else {
        type += 'N'; // 默认直觉
    }
    
    // T-F维度
    if (scores.T > scores.F) {
        type += 'T';
    } else if (scores.T < scores.F) {
        type += 'F';
    } else {
        type += 'F'; // 默认情感
    }
    
    // J-P维度
    if (scores.J > scores.P) {
        type += 'J';
    } else if (scores.J < scores.P) {
        type += 'P';
    } else {
        type += 'P'; // 默认知觉
    }
    
    return type;
}

// 保存进度
function saveProgress() {
    const progress = {
        currentBatch: currentBatch,
        answers: answers,
        timestamp: new Date().toISOString()
    };
    localStorage.setItem('testProgress', JSON.stringify(progress));
}

// 加载进度
function loadProgress() {
    const saved = localStorage.getItem('testProgress');
    if (saved) {
        try {
            const progress = JSON.parse(saved);
            currentBatch = progress.currentBatch || 1;
            answers = progress.answers || {};
            
            // 询问是否继续
            if (Object.keys(answers).length > 0) {
                if (confirm('检测到未完成的测试，是否继续？')) {
                    // 继续测试
                } else {
                    // 重新开始
                    currentBatch = 1;
                    answers = {};
                    localStorage.removeItem('testProgress');
                }
            }
        } catch (e) {
            console.error('加载进度失败:', e);
        }
    }
}

