// GitHub Commit Patch Downloader - 内容脚本
(function() {
  'use strict';

  console.log('[GitHub Patch Downloader] 插件内容脚本已加载');
  console.log('[GitHub Patch Downloader] 当前URL:', window.location.href);

  // 等待页面加载完成
  if (document.readyState === 'loading') {
    console.log('[GitHub Patch Downloader] 等待DOM加载完成...');
    document.addEventListener('DOMContentLoaded', initPatchDownloader);
  } else {
    console.log('[GitHub Patch Downloader] DOM已就绪，立即初始化');
    initPatchDownloader();
  }

  function initPatchDownloader() {
    console.log('[GitHub Patch Downloader] 开始初始化插件');
    
    // 检查是否是commit页面
    if (!isCommitPage()) {
      console.log('[GitHub Patch Downloader] 当前页面不是commit页面，跳过');
      return;
    }

    console.log('[GitHub Patch Downloader] 检测到commit页面，准备添加下载按钮');
    
    // 添加下载按钮（现在统一使用浮动面板）
    addDownloadButton();
    
    // 监听页面变化（GitHub是SPA）
    observePageChanges();
  }

  function isCommitPage() {
    const isMatch = /^https:\/\/github\.com\/[^\/]+\/[^\/]+\/commit\/[a-f0-9]+/.test(window.location.href);
    console.log('[GitHub Patch Downloader] 页面URL检查:', window.location.href);
    console.log('[GitHub Patch Downloader] 是否commit页面:', isMatch);
    return isMatch;
  }

  function analyzePageStructure() {
    console.log('[GitHub Patch Downloader] === 页面结构分析 ===');
    
    // 检查常见元素
    const elementsToCheck = [
      'main',
      '.Layout-main', 
      '.Box',
      '.Box-header',
      '.commit-full-details',
      '.commit-header',
      '.commit-tease',
      '.commit-meta',
      '[data-testid="commit-header"]',
      '[data-testid="commit-tease"]',
      '.js-commit-tease',
      '.d-flex',
      '.Container'
    ];
    
    elementsToCheck.forEach(selector => {
      const elements = document.querySelectorAll(selector);
      if (elements.length > 0) {
        console.log(`[GitHub Patch Downloader] 找到 ${elements.length} 个 ${selector} 元素:`, elements);
        // 只记录第一个元素的详细信息
        if (elements[0]) {
          console.log(`[GitHub Patch Downloader] ${selector} 的class:`, elements[0].className);
          console.log(`[GitHub Patch Downloader] ${selector} 的内部HTML:`, elements[0].innerHTML.substring(0, 200) + '...');
        }
      }
    });
    
    // 检查整个页面的主要结构
    const body = document.body;
    console.log('[GitHub Patch Downloader] Body classes:', body.className);
    
    const main = document.querySelector('main');
    if (main) {
      console.log('[GitHub Patch Downloader] Main element classes:', main.className);
      console.log('[GitHub Patch Downloader] Main children count:', main.children.length);
    }
    
    console.log('[GitHub Patch Downloader] === 结构分析结束 ===');
  }

  function createFloatingDownloadPanel() {
    console.log('[GitHub Patch Downloader] 创建浮动下载面板');
    
    // 创建浮动容器
    const container = document.createElement('div');
    container.id = 'github-patch-downloader-container';
    container.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      z-index: 10000;
      background: var(--color-canvas-default, #ffffff);
      border: 1px solid var(--color-border-default, #d1d9e0);
      border-radius: 8px;
      padding: 16px;
      box-shadow: 0 8px 24px rgba(0,0,0,0.15);
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;
      min-width: 280px;
      max-width: 350px;
    `;
    
    // 添加标题和关闭按钮
    const header = document.createElement('div');
    header.style.cssText = `
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 12px;
      padding-bottom: 8px;
      border-bottom: 1px solid var(--color-border-muted, #d1d9e0);
    `;
    
    const title = document.createElement('h3');
    title.textContent = 'GitHub Patch Downloader';
    title.style.cssText = `
      margin: 0;
      font-size: 14px;
      font-weight: 600;
      color: var(--color-fg-default, #24292f);
    `;
    
    const closeBtn = document.createElement('button');
    closeBtn.innerHTML = '×';
    closeBtn.style.cssText = `
      background: none;
      border: none;
      font-size: 18px;
      color: var(--color-fg-muted, #656d76);
      cursor: pointer;
      padding: 0;
      margin: 0;
      width: 20px;
      height: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
    `;
    closeBtn.addEventListener('click', () => {
      container.remove();
    });
    
    header.appendChild(title);
    header.appendChild(closeBtn);
    container.appendChild(header);
    
    // 添加commit信息
    const commitInfo = extractCommitInfo();
    if (commitInfo) {
      const info = document.createElement('div');
      info.style.cssText = `
        margin-bottom: 12px;
        font-size: 12px;
        color: var(--color-fg-muted, #656d76);
        line-height: 1.4;
      `;
      
      // 显示完整的commit标题，但限制显示长度
      const displayTitle = commitInfo.title.length > 80 
        ? commitInfo.title.substring(0, 80) + '...' 
        : commitInfo.title;
      
      info.innerHTML = `
        <div style="margin-bottom: 6px; font-weight: 500; color: var(--color-fg-default, #24292f);">"${displayTitle}"</div>
        <div style="margin-bottom: 4px;"><strong>Commit:</strong> ${commitInfo.sha.substring(0, 8)}</div>
        <div><strong>Repo:</strong> ${commitInfo.owner}/${commitInfo.repo}</div>
      `;
      container.appendChild(info);
    }
    
    // 添加下载按钮
    const downloadBtn = document.createElement('button');
    downloadBtn.id = 'patch-download-btn';
    downloadBtn.style.cssText = `
      width: 100%;
      background: #0969da;
      color: white;
      border: none;
      border-radius: 6px;
      padding: 8px 16px;
      font-size: 14px;
      font-weight: 500;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background-color 0.15s ease;
    `;
    downloadBtn.innerHTML = `
      <svg width="16" height="16" viewBox="0 0 16 16" style="margin-right: 6px;" fill="currentColor">
        <path d="M7.47 10.78a.75.75 0 0 0 1.06 0l3.75-3.75a.75.75 0 0 0-1.06-1.06L8.75 8.44V1.75a.75.75 0 0 0-1.5 0v6.69L4.78 5.97a.75.75 0 0 0-1.06 1.06l3.75 3.75ZM3.75 13a.75.75 0 0 0 0 1.5h8.5a.75.75 0 0 0 0-1.5h-8.5Z"></path>
      </svg>
      下载 Patch 文件
    `;
    
    downloadBtn.addEventListener('mouseenter', () => {
      downloadBtn.style.backgroundColor = '#0860ca';
    });
    downloadBtn.addEventListener('mouseleave', () => {
      downloadBtn.style.backgroundColor = '#0969da';
    });
    
    downloadBtn.addEventListener('click', handleDownloadClick);
    container.appendChild(downloadBtn);
    
    // 添加到页面
    document.body.appendChild(container);
    
    // 添加动画效果
    container.style.transform = 'translateY(-10px)';
    container.style.opacity = '0';
    setTimeout(() => {
      container.style.transition = 'all 0.3s ease';
      container.style.transform = 'translateY(0)';
      container.style.opacity = '1';
    }, 10);
    
    console.log('[GitHub Patch Downloader] 浮动面板创建完成');
  }

  function addDownloadButton() {
    console.log('[GitHub Patch Downloader] 开始添加下载按钮');
    
    // 检查是否已经添加了浮动窗口
    if (document.getElementById('github-patch-downloader-container')) {
      console.log('[GitHub Patch Downloader] 浮动窗口已存在，跳过');
      return;
    }
    
    // 直接创建浮动窗口，不再尝试插入到页面中
    createFloatingDownloadPanel();
    
    console.log('[GitHub Patch Downloader] 浮动下载面板已添加');
  }



  async function handleDownloadClick(event) {
    event.preventDefault();
    const button = event.target.closest('button');
    
    console.log('[GitHub Patch Downloader] 下载按钮被点击');
    
    try {
      // 禁用按钮并显示加载状态
      button.disabled = true;
      button.innerHTML = `
        <svg class="octicon octicon-sync mr-1 anim-rotate" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
          <path d="M1.705 8.005a.75.75 0 0 1 .834.656 5.5 5.5 0 0 0 9.592 2.97l-1.204-1.204a.25.25 0 0 1 .177-.427h3.646a.25.25 0 0 1 .25.25v3.646a.25.25 0 0 1-.427.177l-1.38-1.38A7.002 7.002 0 0 1 1.05 8.84a.75.75 0 0 1 .656-.834ZM8 2.5a5.487 5.487 0 0 0-4.131 1.869l1.204 1.204A.25.25 0 0 1 4.896 6H1.25A.25.25 0 0 1 1 5.75V2.104a.25.25 0 0 1 .427-.177l1.38 1.38A7.002 7.002 0 0 1 14.95 7.16a.75.75 0 0 1-1.49.178A5.5 5.5 0 0 0 8 2.5Z"></path>
        </svg>
        生成中...
      `;

      await downloadPatch();
      
      console.log('[GitHub Patch Downloader] 下载完成');
      
    } catch (error) {
      console.error('[GitHub Patch Downloader] 下载patch失败:', error);
      alert('下载失败: ' + error.message);
    } finally {
      // 恢复按钮状态
      button.disabled = false;
      button.innerHTML = `
        <svg class="octicon octicon-download mr-1" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
          <path d="M7.47 10.78a.75.75 0 0 0 1.06 0l3.75-3.75a.75.75 0 0 0-1.06-1.06L8.75 8.44V1.75a.75.75 0 0 0-1.5 0v6.69L4.78 5.97a.75.75 0 0 0-1.06 1.06l3.75 3.75ZM3.75 13a.75.75 0 0 0 0 1.5h8.5a.75.75 0 0 0 0-1.5h-8.5Z"></path>
        </svg>
        下载 Patch
      `;
    }
  }

  async function downloadPatch() {
    console.log('[GitHub Patch Downloader] 开始下载patch文件');
    
    // 获取commit信息
    const commitInfo = extractCommitInfo();
    if (!commitInfo) {
      throw new Error('无法获取commit信息');
    }
    
    console.log('[GitHub Patch Downloader] Commit信息:', commitInfo);

    // 获取patch内容
    const patchContent = await fetchPatchContent(commitInfo);
    
    // 生成文件名
    const filename = generateFilename(commitInfo);
    
    console.log('[GitHub Patch Downloader] 准备下载文件:', filename);
    console.log('[GitHub Patch Downloader] 文件名检查 - 包含.patch:', filename.includes('.patch'));
    console.log('[GitHub Patch Downloader] 文件名检查 - 以.patch结尾:', filename.endsWith('.patch'));
    
    // 通过background script下载文件
    return new Promise((resolve, reject) => {
      chrome.runtime.sendMessage({
        action: 'downloadPatch',
        commitUrl: window.location.href,
        filename: filename,
        patchContent: patchContent
      }, (response) => {
        // 检查是否有runtime错误
        if (chrome.runtime.lastError) {
          console.error('[GitHub Patch Downloader] Runtime错误:', chrome.runtime.lastError);
          reject(new Error('Runtime错误: ' + chrome.runtime.lastError.message));
          return;
        }
        
        if (response && response.success) {
          console.log('[GitHub Patch Downloader] 下载成功, ID:', response.downloadId);
          resolve(response);
        } else {
          const errorMsg = response ? response.error : '未知错误';
          console.error('[GitHub Patch Downloader] 下载失败:', errorMsg);
          reject(new Error(errorMsg));
        }
      });
    });
  }

  function extractCommitInfo() {
    console.log('[GitHub Patch Downloader] 提取commit信息');
    
    const url = window.location.href;
    const match = url.match(/github\.com\/([^\/]+)\/([^\/]+)\/commit\/([a-f0-9]+)/);
    
    if (!match) {
      console.error('[GitHub Patch Downloader] URL格式不匹配:', url);
      return null;
    }

    const [, owner, repo, sha] = match;
    console.log('[GitHub Patch Downloader] URL解析结果:', { owner, repo, sha });
    
    // 更精确的commit标题选择器，避免误取导航元素
    const titleSelectors = [
      // 最精确的commit标题选择器
      '.commit-title',
      '[data-testid="commit-title"]',
      '.js-commit-tease .commit-title',
      '.commit-full-details .commit-title',
      '.Box-body .commit-title',
      
      // commit区域内的标题
      '.js-commit-tease h3',
      '.commit-full-details h1',
      '.Box-body h1:first-child',
      '.commit-meta + * h1',
      
      // 备用选择器（但要过滤导航元素）
      'main h1:first-of-type',
      '.Layout-main h1:first-of-type'
    ];
    
    let title = '';
    for (const selector of titleSelectors) {
      const titleElement = document.querySelector(selector);
      if (titleElement) {
        const text = titleElement.textContent.trim();
        console.log('[GitHub Patch Downloader] 正在检查选择器 ' + selector + ':', text);
        
        // 过滤明显不是commit标题的内容
        if (text && 
            text.length > 3 && 
            text.length < 500 && 
            // 排除导航和页面元素
            !text.includes('Global navigation') &&
            !text.includes('Skip to') &&
            !text.includes('Search') &&
            !text.includes('Dashboard') &&
            !text.includes('Pull requests') &&
            !text.includes('Issues') &&
            !text.includes('Marketplace') &&
            !text.includes('Explore') &&
            !text.includes('Files changed') &&
            !text.includes('Commits') &&
            !text.includes('Pull request') &&
            !text.includes('Repository') &&
            !text.includes('Profile') &&
            // 排除其他非标题内容
            !text.match(/^\d+\s+(file|files)\s+changed/) &&
            !text.match(/^\+\d+/) &&
            !text.match(/^-\d+/)) {
          title = text;
          console.log('[GitHub Patch Downloader] 找到有效标题（使用选择器 ' + selector + '）:', title);
          break;
        } else {
          console.log('[GitHub Patch Downloader] 过滤掉无效标题:', text);
        }
      }
    }
    
    // 如果没找到有效标题，使用SHA作为标题
    if (!title) {
      title = `commit-${sha.substring(0, 8)}`;
      console.log('[GitHub Patch Downloader] 未找到有效标题，使用SHA作为标题:', title);
    }
    
    // 获取作者信息
    const authorSelectors = [
      '.commit-author',
      '[data-testid="commit-author"]',
      '.commit-meta .author'
    ];
    
    let author = '';
    for (const selector of authorSelectors) {
      const authorElement = document.querySelector(selector);
      if (authorElement) {
        author = authorElement.textContent.trim();
        console.log('[GitHub Patch Downloader] 找到作者:', author);
        break;
      }
    }

    const commitInfo = {
      owner,
      repo,
      sha,
      title,
      author,
      fullSha: sha
    };
    
    console.log('[GitHub Patch Downloader] 最终提取的commit信息:', commitInfo);
    return commitInfo;
  }

  async function fetchPatchContent(commitInfo) {
    console.log('[GitHub Patch Downloader] 获取patch内容');
    
    // GitHub提供patch格式的API
    const patchUrl = `https://github.com/${commitInfo.owner}/${commitInfo.repo}/commit/${commitInfo.sha}.patch`;
    console.log('[GitHub Patch Downloader] Patch URL:', patchUrl);
    
    try {
      const response = await fetch(patchUrl);
      
      console.log('[GitHub Patch Downloader] Fetch响应状态:', response.status);
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }
      
      const content = await response.text();
      console.log('[GitHub Patch Downloader] Patch内容长度:', content.length);
      
      if (!content || content.length === 0) {
        throw new Error('获取的patch内容为空');
      }
      
      return content;
    } catch (error) {
      console.error('[GitHub Patch Downloader] 获取patch内容失败:', error);
      
      if (error.name === 'TypeError' && error.message.includes('fetch')) {
        throw new Error('网络连接失败，请检查网络连接');
      }
      
      throw new Error('无法获取patch内容: ' + error.message);
    }
  }

  function generateFilename(commitInfo) {
    console.log('[GitHub Patch Downloader] 生成文件名');
    console.log('[GitHub Patch Downloader] Commit信息:', commitInfo);
    
    let filename;
    
    // 如果标题存在且不是导航元素，尝试使用标题
    if (commitInfo.title && 
        commitInfo.title.trim() !== '' && 
        !commitInfo.title.includes('Global navigation') &&
        !commitInfo.title.includes('Skip to') &&
        !commitInfo.title.includes('Search') &&
        commitInfo.title.length < 200) {
      
      // 清理文件名，移除不允许的字符
      filename = commitInfo.title
        .trim()
        .replace(/[<>:"/\\|?*]/g, '') // 移除Windows不允许的字符
        .replace(/[\x00-\x1f\x7f]/g, '') // 移除控制字符
        .replace(/\s+/g, ' ') // 将多个空格合并为一个
        .substring(0, 100); // 限制文件名长度
      
      console.log('[GitHub Patch Downloader] 使用清理后的标题:', filename);
      
      // 如果清理后文件名为空或无效，使用默认名称
      if (!filename || filename.trim() === '' || filename.startsWith('.')) {
        filename = `patch-${commitInfo.sha.substring(0, 8)}`;
        console.log('[GitHub Patch Downloader] 清理后文件名无效，使用默认名称:', filename);
      }
    } else {
      // 直接使用默认名称（更安全）
      filename = `patch-${commitInfo.sha.substring(0, 8)}`;
      console.log('[GitHub Patch Downloader] 标题无效或为导航元素，使用默认名称:', filename);
    }
    
    // 确保添加.patch后缀（强制）
    let finalFilename = filename;
    
    // 双重检查确保.patch后缀
    if (!finalFilename.toLowerCase().endsWith('.patch')) {
      finalFilename = finalFilename + '.patch';
    }
    
    // 再次检查和强制修复
    if (!finalFilename.includes('.patch')) {
      finalFilename = finalFilename.replace(/\.[^.]*$/, '') + '.patch'; // 替换任何其他后缀
    }
    
    console.log('[GitHub Patch Downloader] 最终文件名:', finalFilename);
    
    return finalFilename;
  }

  function observePageChanges() {
    console.log('[GitHub Patch Downloader] 开始监听GitHub页面变化');
    
    // 监听GitHub的页面变化（SPA路由）
    let lastUrl = window.location.href;
    
    const observer = new MutationObserver((mutations) => {
      // 检查URL是否变化
      if (window.location.href !== lastUrl) {
        console.log('[GitHub Patch Downloader] 检测到URL变化');
        console.log('[GitHub Patch Downloader] 旧URL:', lastUrl);
        console.log('[GitHub Patch Downloader] 新URL:', window.location.href);
        lastUrl = window.location.href;
        
        // 延迟执行，等待页面内容加载
        setTimeout(() => {
          if (isCommitPage()) {
            console.log('[GitHub Patch Downloader] 新页面是commit页面，添加按钮');
            addDownloadButton();
          } else {
            console.log('[GitHub Patch Downloader] 新页面不是commit页面');
          }
        }, 1500); // 增加等待时间以确保内容加载
      }
      
      // 检查是否有新的commit内容加载
      const hasCommitContent = mutations.some(mutation => {
        return Array.from(mutation.addedNodes).some(node => {
          if (node.nodeType === Node.ELEMENT_NODE) {
            return node.matches && (
              node.matches('.commit-tease') ||
              node.matches('[data-testid="commit-tease"]') ||
              node.matches('.commit-header') ||
              node.matches('[data-testid="commit-header"]') ||
              node.querySelector && (
                node.querySelector('.commit-tease') ||
                node.querySelector('[data-testid="commit-tease"]') ||
                node.querySelector('.commit-header') ||
                node.querySelector('[data-testid="commit-header"]')
              )
            );
          }
          return false;
        });
      });
      
      if (hasCommitContent && isCommitPage()) {
        console.log('[GitHub Patch Downloader] 棅测到commit内容加载，尝试添加按钮');
        setTimeout(addDownloadButton, 500);
      }
    });
    
    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
    
    // 也监听popstate事件（浏览器历史导航）
    window.addEventListener('popstate', () => {
      console.log('[GitHub Patch Downloader] popstate事件触发');
      setTimeout(() => {
        if (isCommitPage()) {
          addDownloadButton();
        }
      }, 1000);
    });
  }
})();