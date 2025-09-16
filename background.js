// 后台服务脚本
chrome.runtime.onInstalled.addListener(() => {
  console.log('GitHub Patch Downloader 插件已安装');
});

// 监听来自内容脚本的消息
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  console.log('[Background] 收到消息:', request);
  
  if (request.action === 'downloadPatch') {
    const { commitUrl, filename, patchContent } = request;
    
    // 验证必要参数
    if (!filename || !patchContent) {
      console.error('[Background] 缺少必要参数:', { filename, patchContentLength: patchContent?.length });
      sendResponse({ success: false, error: '缺少必要的下载参数' });
      return true;
    }
    
    try {
      // 确保文件名以.patch结尾（强制保护）
      let finalFilename = filename;
      
      // 先移除可能存在的错误后缀
      if (finalFilename.toLowerCase().endsWith('.txt')) {
        finalFilename = finalFilename.slice(0, -4);
        console.log('[Background] 移除错误的.txt后缀:', finalFilename);
      }
      
      // 确保添加.patch后缀
      if (!finalFilename.toLowerCase().endsWith('.patch')) {
        finalFilename = finalFilename + '.patch';
        console.log('[Background] 添加.patch后缀:', finalFilename);
      }
      
      // 如果文件名仍然有问题，使用完全默认的命名
      if (!finalFilename || finalFilename === '.patch' || finalFilename.includes('Global navigation')) {
        const timestamp = Date.now();
        finalFilename = `patch-${timestamp}.patch`;
        console.log('[Background] 使用时间戳默认文件名:', finalFilename);
      }
      
      // 使用专门的patch MIME类型和base64编码
      const base64Content = btoa(unescape(encodeURIComponent(patchContent)));
      // 明确指定patch文件的MIME类型
      const dataUrl = `data:text/x-patch;charset=utf-8;base64,${base64Content}`;
      
      console.log('[Background] 开始下载文件:', finalFilename);
      console.log('[Background] Patch内容长度:', patchContent.length);
      console.log('[Background] Data URL MIME类型: text/x-patch');
      
      chrome.downloads.download({
        url: dataUrl,
        filename: finalFilename,
        saveAs: false,
        conflictAction: 'uniquify'
      }, (downloadId) => {
        if (chrome.runtime.lastError) {
          console.error('[Background] 下载错误:', chrome.runtime.lastError);
          sendResponse({ success: false, error: chrome.runtime.lastError.message });
        } else {
          console.log('[Background] Patch文件下载开始, ID:', downloadId);
          console.log('[Background] 确认文件名:', finalFilename);
          sendResponse({ success: true, downloadId });
        }
      });
      
    } catch (error) {
      console.error('[Background] 创建下载失败:', error);
      sendResponse({ success: false, error: '创建下载文件失败: ' + error.message });
    }
    
    return true; // 保持消息通道开放
  }
  
  // 未知消息类型
  console.warn('[Background] 未知消息类型:', request.action);
  sendResponse({ success: false, error: '未知的消息类型' });
  return true;
});