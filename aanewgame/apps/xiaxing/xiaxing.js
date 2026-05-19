// ================= 解谜游戏核心配置区 =================
const correctUsername = "39642815@qq.com"; 
const correctPassword = "19981118";

// 独立内网邮件线索数据
const emailsData = [
        {
        id: 1,
        title: "关于徐予安项目替代方案及后续艺人储备评估",
        sender: "艺人事业部二部-战略发展组",
        recieve:"艺人事业部-宣传管理组、星河学院项目组",
        date: "2021-01-05",
        body: "鉴于徐予安已与我司提前解约，相关项目需提前启动替代预案。<br><br>一、徐予安相关项目延续，星河学院须于一周内提交五位艺人名单，替代徐予安继续完成剩余项目；<br>二、新替代人选需要满足以下条件：<br>· 年龄16-24岁女性 <br>· 镜头表现与徐予安相似<br>· 家庭背景、社交关系简单<br>· 配合度高，适配公司长期规划 <br>宣传组近期需逐步降低徐予安与“演员自主表达”方向绑定，避免形成行业示范效应。后续适当增加“徐予安合作难度高”的舆论方向。",
    },
    {
        id: 2,
        title: "关于艺人个人账号统一管理规范的补充说明",
        sender: "内部风险管控部",
        recieve:"艺人事业一部、艺人事业二部、艺人事业部三部、星河学院项目组",
        date: "2021-01-03",
        body: "近期徐予安账号引发舆论反应，为避免内容表达偏差及舆情风险，即日统一旗下所有艺人账号运营规范：<br><br>一、艺人全平台社交账号收由对应事业部员工管理；<br>二、所有发布内容需经内容审核组确认后发送；<br>三、任何情绪化表达需严格规避；<br>四、涉及恋爱、私人交友、行业评价等内容禁止个人回复；<br>五、艺人互动需提前规划节奏，不建议随机发布。<br><br>补充说明：近期部分艺人对账号自主性提出需求，请各经纪人注意沟通方式。需强调：账号本质属于公众运营资产，而非私人社交工具。相关问题后续不再单独解释。",
    },
    {
        id: 3,
        title: "关于《南山下》项目的统筹安排",
        sender: "艺人事业二部-战略发展组",
        recieve:"艺人事业二部-宣传管理组，内容创作中心",
        date: "2020-11-15",
        body: "各位同事，<br>经前期沟通确认，导演邵淑已对《南山下》项目表达明确合作意向。<br>基于整体项目结构和长期合作战略，需要完成以下调整：<br>一、项目增加青年男性角色线；<br>二、新增角色需要具备与女主的情感互动，承担市场传播功能，具备独立故事线。<br>目前，根据星河学院综合评估考量，推荐周叙进入人选备选。<br>考虑到徐予安本人对创作自主性较敏感，后续剧本修改需二部相关负责人员与徐予安进行多轮沟通。宣传组注意避免“加塞”“带资进组”等舆论。",
    },
    {
        id: 4,
        title: "《梧桐道》项目修改建议",
        sender: "艺人事业二部-战略发展组",
        recieve:"内容创作中心，艺人事业部-宣传管理组",
        date: "2020-7-13",
        body: "各位同事，<br>经内部研究建议，为保证长期发展战略，对项目《梧桐道》提出以下修改建议：<br>一、后期增加感情线占比。增加角色顾隽的角色高光，强调角色孟川川对其的情感互动。<br>另，若导演方不愿修改，可以提报品牌中心帮助协调。<br>二、剧宣上增加角色顾隽话题度和讨论度，弱化孟川川话题性。",
    },
    {
        id: 5,
        title: "徐予安采访舆情引导及市场情绪管理",
        sender: "艺人事业二部-战略发展组",
        recieve:"艺人事业部-宣传管理组",
        date: "2018-11-27",
        body:"各位同事，<br>徐予安采访中关于“戛纳影后”相关表达已在各平台形成传播趋势。<br>结合现阶段艺人发展状况及项目长期发展战略，建议借此机会调整其舆论情况。<br>一、舆论方向<br>本轮舆情方向以“野心太强”“张扬”“不谦虚”的讨论角度切入<br>二、营销节奏<br>1.暂缓个人正向热搜 <br>2.推送公司前辈艺人采访切片，拉踩徐予安“太轻狂” <br>3.豆瓣、兔区、微博下营销号，发酵“表演过于用力”讨论 <br>徐予安为我司未来五年重点培养对象。本次舆情引导目的是提高艺人服从度，在引导舆情时需要保留部分支持声音，避免形成围剿观感。",
    },

    {
        id: 6,
        title: "艺人徐予安发展规划及风险管理建议",
        sender: "内部风险管控部",
        recieve:"艺人事业二部-战略发展组，艺人事业部-宣传管理组",
        date: "2018-9-12",
        body:"各位同事，<br>徐予安预计将于本周完成签约流程。其未来发展规划将由艺人事业二部负责对接。<br>结合目前内部评估结果，公司已确认将其列入未来五年重点发展序列。<br>一、优势评估 <br>徐予安镜头表现力强，商业转化预计高于平均水平，具备强市场潜力。<br>二、风险评估 <br>接触中发现，徐予安个人意识强，对表达权敏感度极高。长期看，如果缺乏统一规划，将影响后续项目发展。需尽早建立稳定管理机制，提高艺人服从性。<br>此外，徐予安早期曾于平台发布多条情景类视频，部分内容涉及同性情感等敏感话题。<br>考虑后续发展，已在签约过程中建议艺人将视频转为仅自己可见。<br>建议二部为其设定更全面的风险管理方案。",
        attachment: {
            name: "徐予安个人视频平台账号截图.jpg",
            src: "../../images/meipaijietu.jpg" // 替换为你项目中实际的图片路径
        }
    },

];
// ===================================================

// 1. 官网页面卡片导航切换
function switchPage(pageId) {
    document.querySelectorAll('.page-section').forEach(section => {
        section.classList.remove('active');
    });
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });

    const target = document.getElementById(`page-${pageId}`);
    if (target) target.classList.add('active');
    
    if (pageId === 'home') document.getElementById('nav-home').classList.add('active');
    if (pageId === 'about') document.getElementById('nav-about').classList.add('active');
}

// 2. 弹窗控制
function openLoginModal() {
    document.getElementById('login-modal').style.display = 'flex';
    document.getElementById('error-msg').innerText = ''; 
}
function closeLoginModal() {
    document.getElementById('login-modal').style.display = 'none';
}
function closeLoginModalOnOverlay(event) {
    if (event.target.id === 'login-modal') closeLoginModal();
}

// 3. 【核心修复】登录跳转新页面
function handleLogin() {
    const userInp = document.getElementById('username').value.trim();
    const passInp = document.getElementById('password').value.trim();
    const errorMsg = document.getElementById('error-msg');

    if (userInp === correctUsername && passInp === correctPassword) {
        // 将登录账号临时存入浏览器本地存储中，供新页面读取
        localStorage.setItem("loggedInUser", userInp);
        
        // 核心：跳转至新网页文件 intranet.html
        window.location.href = "intranet.html";
    } else {
        errorMsg.innerText = "安全认证防线拒绝：工号与授权密码不匹配。";
    }
}

// 4. 独立邮箱页面渲染逻辑
function renderEmailList() {
    const listContainer = document.getElementById('email-list');
    if (!listContainer) return; // 确保只在内网页面执行
    listContainer.innerHTML = '';

    emailsData.forEach(mail => {
        const item = document.createElement('div');
        item.className = `email-item ${mail.unread ? 'unread' : ''}`;
        item.addEventListener('click', function() {
            showEmailDetail(mail.id);
        });
        item.innerHTML = `
            <div class="mail-title">${mail.title}</div>
            <div class="mail-date">发件: ${mail.sender} | ${mail.date}</div>
        `;
        listContainer.appendChild(item);
    });
    updateUnreadCount();
}

// 渲染邮件正文（已深度整合收件人、发件人及图片附件触发功能）
function showEmailDetail(mailId) {
    const mail = emailsData.find(m => m.id === mailId);
    if (!mail) return;

    mail.unread = false;
    renderEmailList(); 

    const detailContainer = document.getElementById('email-detail');
    
    // 1. 构建基础信件头部与正文文本
    let detailHTML = `
        <div class="mail-header-view">
            <h3>${mail.title}</h3>
            <p style="font-size: 13px; color: #94a3b8; margin-top: 8px;">
                发件人: ${mail.sender} ;
            </p>
            <p style="font-size: 13px; color: #94a3b8; margin-top: 4px;">
                收件人: ${mail.recieve || '相关部门主管'} ;
            </p>
            <p style="font-size: 12px; color: #64748b; margin-top: 6px;">时间: ${mail.date}</p>
        </div>
        <div class="mail-body-view">
            ${mail.body}
        </div>
    `;

    // 2. 核心判定：如果该数据包含有效附件，则动态追加“点击查看附件”的按钮
    if (mail.attachment) {
        detailHTML += `
            <div class="mail-attachment-section">
                <div class="attachment-title-tag">加密附件 </div>
                <button class="attachment-btn" onclick="openAttachmentModal('${mail.attachment.src}', '${mail.attachment.name}')">
                    <span class="attachment-icon">📎</span>
                    <span class="attachment-name">${mail.attachment.name}</span>
                </button>
            </div>
        `;
    }
    
    detailContainer.innerHTML = detailHTML;
}

function updateUnreadCount() {
    const countEl = document.getElementById('unread-count');
    if (countEl) {
        countEl.innerText = emailsData.filter(m => m.unread).length;
    }
}

// 5. 新增：附件图片放大查看的弹窗控制逻辑
function openAttachmentModal(imgSrc, imgName) {
    document.getElementById('attachment-img').src = imgSrc;
    document.getElementById('attachment-title').innerText = `查看附件：${imgName}`;
    document.getElementById('attachment-modal').style.display = 'flex';
}

function closeAttachmentModal() {
    document.getElementById('attachment-modal').style.display = 'none';
}

function closeAttachmentModalOnOverlay(event) {
    if (event.target.id === 'attachment-modal') {
        closeAttachmentModal();
    }
}

// 6. 锁定板块的警报（备用线索拦截）
function triggerLockedSystem(sysName) {
    alert(`【最高安全防御警告】：您的安全凭证无权调用 [${sysName}] 的底层数据库。该越权追踪行为已发送至审计中心。`);
}

