// 1. 定义解密游戏的关键词映射表（支持模糊匹配或全匹配）
// 键（Key）为玩家可能搜的词，值（Value）为平级新网页的相对路径
const searchEngine = {
    "徐予安": "../sites/xuyuanbaike.html",
    "微博": "../weibo/weibo_login.html",
    "夏兴文化": "../xiaxing/xiaxing.html",
    "报道": "../sites/news1.html",
    "车祸": "../sites/news2.html"
};

// 2. 处理搜索提交事件
function handleSearch(event) {
    // 阻止表单默认的刷新提交行为
    event.preventDefault(); 
    
    // 获取并修剪用户输入的文本，转为小写方便匹配
    const query = document.getElementById("searchInput").value.trim().toLowerCase();
    
    if (!query) return;

    let targetUrl = null;

    // 3. 关键词匹配逻辑（这里使用“包含”判定，允许玩家输入“某某公司”也能触发“公司”）
    for (let key in searchEngine) {
        if (query.includes(key)) {
            targetUrl = searchEngine[key];
            break; // 匹配到第一个就跳出
        }
    }

    // 4. 执行跳转
    if (targetUrl) {
        // 使用 '_blank' 在新标签页中打开平级网页，满足你的解密对比需求
        window.open(targetUrl, '_blank');
    } else {
        // 如果没搜到，可以弹窗，或者你可以单独写一个 404.html 告诉玩家“无搜索结果”
        alert("未找到相关网页。提示：请尝试搜索‘失踪’、‘车祸’或‘公司’等线索关键词。");
    }
}

// 5. 顺手做个“手气不错”按钮的彩蛋（点击直接随机去一个页面或者去官网）
document.getElementById("luckyBtn").addEventListener("click", () => {
    window.open("../../sites/company.html", '_blank');
});

// 获取 DOM 元素
const searchInput = document.getElementById("searchInput");
const suggestionBox = document.getElementById("suggestionBox");

// 实时动态显示联想词
function showSuggestions() {
    const query = searchInput.value.trim().toLowerCase();
    
    // 如果输入框空了，隐藏联想框并返回
    if (!query) {
        suggestionBox.style.display = "none";
        return;
    }

    // 清空上一次的联想内容
    suggestionBox.innerHTML = "";
    let hasMatch = false;

    // 遍历谜题关键词
    for (let key in searchEngine) {
        // 如果游戏关键词包含玩家输入的内容（比如输入"徐"或者"徐予"都能匹配到"徐予安"）
        if (key.toLowerCase().includes(query)) {
            hasMatch = true;
            
            // 创建一个联想词条目
            const li = document.createElement("li");
            li.className = "suggestion-item";
            li.textContent = key; // 显示线索词
            
            // 点击联想词条目的交互
            li.addEventListener("click", function() {
                searchInput.value = key;       // 将点击的词填入输入框
                suggestionBox.style.display = "none"; // 隐藏联想框
                handleSearch(new Event('submit'));  // 模拟提交表单直接跳转
            });
            
            suggestionBox.appendChild(li);
        }
    }

    // 根据是否有匹配到的关键词，决定显示或隐藏下拉框
    if (hasMatch) {
        suggestionBox.style.display = "block";
    } else {
        suggestionBox.style.display = "none";
    }
}

// 优化体验：点击网页其他空白地方时，自动隐藏联想框
document.addEventListener("click", function(e) {
    if (e.target !== searchInput && e.target !== suggestionBox) {
        suggestionBox.style.display = "none";
    }
});