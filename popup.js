// 弹出窗口脚本
document.addEventListener('DOMContentLoaded', async () => {
  const statusElement = document.getElementById('status');
  const statusText = document.getElementById('status-text');

  try {
    // 获取当前活动标签页
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    
    if (tab && tab.url) {
      // 检查是否是GitHub commit页面
      const isCommitPage = /^https:\/\/github\.com\/[^\/]+\/[^\/]+\/commit\/[a-f0-9]+/.test(tab.url);
      
      if (isCommitPage) {
        statusElement.className = 'status active';
        statusText.textContent = '✓ 当前页面支持patch下载';
      } else {
        statusElement.className = 'status inactive';
        statusText.textContent = '× 请访问GitHub commit页面';
      }
    } else {
      statusElement.className = 'status inactive';
      statusText.textContent = '× 无法获取页面信息';
    }
  } catch (error) {
    console.error('Popup script error:', error);
    statusElement.className = 'status inactive';
    statusText.textContent = '× 发生错误';
  }
});