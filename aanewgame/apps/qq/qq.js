// 1. 预设的线索人物数据库（这里你可以自由更改触发的QQ号和具体信息）
const clueDatabase = {
    "users":{
        "39642815": {
            nickname: "Back to December",
            qqNum: "39642815",
            avatar: "../../images/touxiang_biaobaiqiang_qq.jpg", // 找一张干净的头像图
            gender: "♀ 女",
            age: "28岁",
            birthday: "天蝎座",
            company: "夏兴文化"
        }
    },

    "groups":{
        "4719264":{
            groupName: "许愿池的硬币",
            groupNum: "4719264",
            avatar: "../../images/touxiang_qqq.jpg",
            notice: "梦想是成为许愿池：嘘，这是我们的秘密",
            question: "徐予安最喜欢的歌是什么？",
            answer: "如果的事"
        }
    }
};

// 2. 获取DOM节点
const searchInput = document.getElementById('qq-search-input');
const searchBtn = document.getElementById('search-btn');
const rightPanel = document.getElementById('right-panel');

// 3. 搜索执行函数
function doSearch() {
    const query = searchInput.value.trim();
    
    if (!query) {
        alert("请输入QQ号或群号进行搜索");
        return;
    }

   // 判定情况 A: 匹配到个人QQ
    if (clueDatabase.users[query]) {
        renderUserCard(clueDatabase.users[query]);
    } 
    // 判定情况 B: 匹配到QQ群号
    else if (clueDatabase.groups[query]) {
        renderGroupCard(clueDatabase.groups[query]);
    } 
    // 判定情况 C: 未找到
    else {
        rightPanel.innerHTML = `
            <div class="empty-state">
                <p style="color: #ff4d4f;">⚠️ 未找到该用户或群聊</p>
                <p class="sub-text">请检查号码是否输入正确。</p>
            </div>
        `;
    }
}

// 4. 渲染个人名片
function renderUserCard(target) {
    rightPanel.innerHTML = `
        <div class="card-container">
            <div class="card-header"></div>
            <div class="card-body">
                <img src="${target.avatar}" class="profile-avatar">
                <div class="info-name">${target.nickname}</div>
                <div class="info-qq">QQ: ${target.qqNum}</div>
                <div class="info-tags">
                    <span>${target.gender}</span> | <span>${target.age}</span> | <span>${target.birthday}</span>
                </div>
                <div class="info-company">
                    <span>公司:</span> <strong>${target.company}</strong>
                </div>
            </div>
        </div>
    `;
}

// 5. 渲染群名片（带有“申请加入”按钮）
function renderGroupCard(group) {
    rightPanel.innerHTML = `
        <div class="card-container">
            <div class="card-header" style="background: linear-gradient(to bottom, #bc8f8f, #e6c2c2);"></div>
            <div class="card-body">
                <img src="${group.avatar}" class="profile-avatar" style="border-radius: 8px;">
                <div class="info-name">${group.groupName}</div>
                <div class="info-qq">群号: ${group.groupNum}</div>
                <div class="info-company" style="margin-bottom: 30px;">
                    <span>简介:</span> 这是一个神秘的讨论群。
                </div>
                <button class="join-group-btn" onclick="openJoinValidation('${group.groupNum}')">申请加入群聊</button>
            </div>
        </div>
    `;
}

// 6. 弹出加群验证框
function openJoinValidation(groupNum) {
    const group = clueDatabase.groups[groupNum];
    
    // 创建一个弹窗遮罩层
    const modal = document.createElement('div');
    modal.className = 'qq-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <h3>入群申请验证</h3>
            <p class="validation-question">${group.question}</p>
            <input type="text" id="validation-answer-input" placeholder="请输入答案">
            <div class="modal-buttons">
                <button class="modal-btn cancel" onclick="closeModal()">取消</button>
                <button class="modal-btn confirm" id="submit-answer-btn">提交申请</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);

    // 绑定提交事件
    document.getElementById('submit-answer-btn').onclick = function() {
        const userAnswer = document.getElementById('validation-answer-input').value.trim();
        if (userAnswer === group.answer) {
            closeModal();
            // 验证成功，进入群聊页面
            enterGroupChat(group);
        } else {
            alert("验证失败：答案不正确，无法加入群聊。");
        }
    };
}

// 关闭弹窗
function closeModal() {
    const modal = document.querySelector('.qq-modal');
    if (modal) modal.remove();
}

// 7. 进入群聊页面（高仿微信/QQ群聊界面）
function enterGroupChat(group) {
    rightPanel.innerHTML = `
        <div class="group-chat-container">
            <div class="group-chat-header">
                <div class="group-title">${group.groupName}(472)</div>
                <div class="group-notice">
                    <span class="notice-badge">公告</span>
                    <span class="notice-text">${group.notice}</span>
                </div>
            </div>
            
            <div class="group-chat-messages">
                <div class="system-time">下午 7:15</div>
                
                <div class="msg-row">
                    <img src="../../images/touxiang_yuan_xiaohao.jpg" class="msg-avatar">
                    <div class="msg-content-box">
                        <div class="msg-author">许愿池的希腊少女</div>
                        <div class="msg-bubble">大家今天过得如何呀？</div>
                    </div>
                </div>

                <div class="msg-row">
                    <img src="../../images/touxiang_lurenjia_qqq.png" class="msg-avatar">
                    <div class="msg-content-box">
                        <div class="msg-author">A</div>
                        <div class="msg-bubble">很好！！姐姐微博小号又更新啦~</div>
                    </div>
                </div>

               <div class="msg-row">
                    <img src="../../images/touxiang_qqq_lurenyi.jpg" class="msg-avatar">
                    <div class="msg-content-box">
                        <div class="msg-author">B</div>
                        <div class="msg-bubble">什么！姐姐还有微博小号吗！</div>
                    </div>
                </div>

                 <div class="msg-row">
                    <img src="../../images/touxiang_yuan_xiaohao.jpg" class="msg-avatar">
                    <div class="msg-content-box">
                        <div class="msg-author">许愿池的希腊少女</div>
                        <div class="msg-bubble">哈哈哈是啊，快来找我玩</div>
                    </div>
                </div>

                <div class="msg-row">
                    <img src="../../images/touxiang_lurenjia_qqq.png" class="msg-avatar">
                    <div class="msg-content-box">
                        <div class="msg-author">A</div>
                        <div class="msg-bubble">素的素的！就是姐姐的QQ昵称！</div>
                    </div>
                </div>

            </div>

            <div class="group-chat-footer">
                <input type="text" placeholder="发送消息..." disabled>
                <button disabled>发送</button>
            </div>
        </div>
    `;
}

// 8. 绑定基本的搜索框回车/点击事件
searchBtn.addEventListener('click', doSearch);
searchInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') doSearch();
});