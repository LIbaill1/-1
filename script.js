// 主页逻辑
document.addEventListener('DOMContentLoaded', function() {
    // 知识库标签切换
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const targetTab = this.dataset.tab;
            
            // 移除所有活动状态
            tabButtons.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            
            // 添加活动状态
            this.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
        });
    });
    
    // 类型对比功能
    const type1Select = document.getElementById('type1');
    const type2Select = document.getElementById('type2');
    const compareBtn = document.getElementById('compareBtn');
    const compareResult = document.getElementById('compareResult');
    
    // 填充类型选择器
    const allTypes = getAllTypes();
    allTypes.forEach(type => {
        const template = getReportTemplate(type);
        const option1 = document.createElement('option');
        option1.value = type;
        option1.textContent = `${type} - ${template.typeName}`;
        type1Select.appendChild(option1);
        
        const option2 = document.createElement('option');
        option2.value = type;
        option2.textContent = `${type} - ${template.typeName}`;
        type2Select.appendChild(option2);
    });
    
    // 对比按钮事件
    compareBtn.addEventListener('click', function() {
        const type1 = type1Select.value;
        const type2 = type2Select.value;
        
        if (!type1 || !type2) {
            alert('请选择两种类型进行对比！');
            return;
        }
        
        if (type1 === type2) {
            alert('请选择两种不同的类型！');
            return;
        }
        
        compareTypes(type1, type2);
    });
    
    // 移动端菜单
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }
    
    // 平滑滚动
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                // 关闭移动端菜单
                if (navMenu) {
                    navMenu.classList.remove('active');
                }
            }
        });
    });
});

// 对比两种类型
function compareTypes(type1, type2) {
    const template1 = getReportTemplate(type1);
    const template2 = getReportTemplate(type2);
    
    if (!template1 || !template2) {
        alert('类型数据不存在！');
        return;
    }
    
    const resultDiv = document.getElementById('compareResult');
    
    let html = `
        <h3>${type1} vs ${type2}</h3>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-top: 2rem;">
            <div>
                <h4 style="color: var(--primary-color); margin-bottom: 1rem;">${type1} - ${template1.typeName}</h4>
                <p class="report-text">${template1.overview}</p>
                <h5 style="margin-top: 1.5rem; margin-bottom: 0.5rem;">核心优势：</h5>
                <ul class="advantage-list">
    `;
    template1.advantages.slice(0, 3).forEach(adv => {
        html += `<li>${adv}</li>`;
    });
    html += `</ul></div>`;
    
    html += `
            <div>
                <h4 style="color: var(--primary-color); margin-bottom: 1rem;">${type2} - ${template2.typeName}</h4>
                <p class="report-text">${template2.overview}</p>
                <h5 style="margin-top: 1.5rem; margin-bottom: 0.5rem;">核心优势：</h5>
                <ul class="advantage-list">
    `;
    template2.advantages.slice(0, 3).forEach(adv => {
        html += `<li>${adv}</li>`;
    });
    html += `</ul></div></div>`;
    
    // 对比分析
    html += `
        <div style="margin-top: 2rem; padding-top: 2rem; border-top: 2px solid var(--bg-light);">
            <h4 style="color: var(--text-dark); margin-bottom: 1rem;">主要差异：</h4>
            <p class="report-text">
                ${type1}和${type2}在性格特质上存在明显差异。
                ${template1.typeName}更注重${getTypeFocus(type1)}，
                而${template2.typeName}更注重${getTypeFocus(type2)}。
                在合作中，${template1.typeName}可以${getCollaborationTip(type1, type2)}，
                而${template2.typeName}可以${getCollaborationTip(type2, type1)}。
            </p>
        </div>
    `;
    
    resultDiv.innerHTML = html;
    resultDiv.classList.add('active');
    resultDiv.scrollIntoView({ behavior: 'smooth' });
}

// 获取类型关注点
function getTypeFocus(type) {
    const focusMap = {
        'ISTJ': '规则和秩序',
        'ISFJ': '他人需求和细节',
        'INFJ': '理想和深层意义',
        'INTJ': '战略和逻辑',
        'ISTP': '实践和自由',
        'ISFP': '美和当下',
        'INFP': '价值观和理想',
        'INTP': '理论和分析',
        'ESTP': '行动和效率',
        'ESFP': '乐趣和体验',
        'ENFP': '可能性和创新',
        'ENTP': '辩论和创新',
        'ESTJ': '组织和效率',
        'ESFJ': '和谐和服务',
        'ENFJ': '领导和激励',
        'ENTJ': '战略和领导'
    };
    return focusMap[type] || '平衡发展';
}

// 获取合作建议
function getCollaborationTip(type1, type2) {
    return '提供专业建议和支持';
}

