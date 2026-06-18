// 确保等待酒馆加载完毕
jQuery(async () => {
  // 1. 创建一个悬浮按钮
  const undoButton = document.createElement("div");
  undoButton.innerHTML = "↺ 撤回";

  // 2. 设置按钮的样式（你可以自行调整颜色和位置）
  undoButton.style.cssText = `
        position: fixed;
        bottom: 120px; /* 位于屏幕右下角，防挡住发送按钮 */
        right: 20px;
        padding: 8px 12px;
        background-color: var(--SmartThemeBlurTintColor, rgba(0, 0, 0, 0.6));
        color: var(--SmartThemeBodyColor, white);
        border: 1px solid var(--SmartThemeBorderColor, gray);
        border-radius: 8px;
        box-shadow: 0 2px 10px rgba(0,0,0,0.3);
        font-size: 14px;
        font-weight: bold;
        cursor: pointer;
        z-index: 99999;
        user-select: none;
        display: flex;
        align-items: center;
        justify-content: center;
        backdrop-filter: blur(5px);
    `;

  // 3. 简单的屏幕宽度检测：只在手机端（屏幕窄于 800px）显示，电脑端隐藏
  function checkScreenSize() {
    if (window.innerWidth > 800) {
      undoButton.style.display = "none";
    } else {
      undoButton.style.display = "flex";
    }
  }
  // 监听窗口大小变化
  window.addEventListener("resize", checkScreenSize);
  checkScreenSize(); // 初始化检测

  // 4. 绑定点击事件：执行撤回操作
  undoButton.addEventListener("click", (e) => {
    // 阻止按钮点击抢夺焦点
    e.preventDefault();

    // 获取当前正在输入的框（比如世界书的输入框）
    const activeElement = document.activeElement;

    if (
      activeElement &&
      (activeElement.tagName === "TEXTAREA" ||
        activeElement.tagName === "INPUT")
    ) {
      // 如果焦点在某个输入框内，直接执行撤销
      document.execCommand("undo");
    } else {
      // 如果没有焦点，尝试对酒馆的主聊天输入框执行撤销
      const chatInput = document.getElementById("send_textarea");
      if (chatInput) {
        chatInput.focus();
        document.execCommand("undo");
      }
    }
  });

  // 防止点击按钮时让输入框失去焦点导致无法撤销
  undoButton.addEventListener("mousedown", (e) => {
    e.preventDefault();
  });
  undoButton.addEventListener("touchstart", (e) => {
    e.preventDefault();
  });

  // 5. 将按钮添加到网页中
  document.body.appendChild(undoButton);
});
