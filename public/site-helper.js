// 页面辅助脚本 - 提示卡片、关键词徽章与访问说明
(function() {
  'use strict';

  const CONFIG = {
    siteUrl: 'https://cnwebs-igamesports.com',
    keyword: '爱游戏体育',
    cardTitle: '温馨提示',
    badgePrefix: '热门标签',
    helperTitle: '访问指南'
  };

  const styles = `
    .helper-card {
      background: #f0f9ff;
      border-left: 4px solid #3b82f6;
      border-radius: 8px;
      padding: 16px 20px;
      margin: 20px 0;
      box-shadow: 0 2px 8px rgba(0,0,0,0.08);
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    }
    .helper-card__title {
      font-size: 1.1rem;
      font-weight: 600;
      color: #1e40af;
      margin: 0 0 8px 0;
    }
    .helper-card__text {
      font-size: 0.95rem;
      color: #334155;
      line-height: 1.5;
      margin: 0;
    }
    .helper-card__link {
      color: #2563eb;
      text-decoration: none;
      font-weight: 500;
    }
    .helper-card__link:hover {
      text-decoration: underline;
    }

    .badge-container {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin: 12px 0 0 0;
    }
    .badge {
      display: inline-block;
      background: #e0e7ff;
      color: #3730a3;
      font-size: 0.8rem;
      font-weight: 500;
      padding: 4px 12px;
      border-radius: 20px;
      border: 1px solid #c7d2fe;
      transition: background 0.2s;
    }
    .badge:hover {
      background: #c7d2fe;
    }

    .helper-access {
      margin-top: 16px;
      padding-top: 12px;
      border-top: 1px solid #d1d5db;
      font-size: 0.9rem;
      color: #475569;
    }
    .helper-access strong {
      color: #1e293b;
    }
    .helper-access code {
      background: #f1f5f9;
      padding: 2px 6px;
      border-radius: 4px;
      font-size: 0.85rem;
    }
  `;

  const styleElement = document.createElement('style');
  styleElement.textContent = styles;
  document.head.appendChild(styleElement);

  const keywords = [
    CONFIG.keyword,
    '体育平台',
    '电子竞技',
    '真人娱乐',
    '电竞投注'
  ];

  const tips = [
    '请认准官方唯一入口，谨防仿冒网站。',
    '建议收藏本页面，方便快速访问。',
    '如遇访问异常，请检查网络连接或稍后重试。',
    '平台定期更新，请关注最新动态。'
  ];

  function createCard() {
    const card = document.createElement('div');
    card.className = 'helper-card';

    const title = document.createElement('h3');
    title.className = 'helper-card__title';
    title.textContent = CONFIG.cardTitle;
    card.appendChild(title);

    const text = document.createElement('p');
    text.className = 'helper-card__text';
    text.innerHTML = `欢迎访问 <a href="${CONFIG.siteUrl}" class="helper-card__link" target="_blank" rel="noopener">${CONFIG.siteUrl}</a>，这里提供${CONFIG.keyword}相关服务。`;
    card.appendChild(text);

    const badgeContainer = document.createElement('div');
    badgeContainer.className = 'badge-container';

    keywords.forEach(kw => {
      const badge = document.createElement('span');
      badge.className = 'badge';
      badge.textContent = kw;
      badgeContainer.appendChild(badge);
    });

    card.appendChild(badgeContainer);

    const accessDiv = document.createElement('div');
    accessDiv.className = 'helper-access';
    accessDiv.innerHTML = `
      <strong>${CONFIG.helperTitle}</strong><br>
      确保使用现代浏览器（如 Chrome、Edge、Firefox）访问。<br>
      推荐使用 <code>https</code> 加密连接，保障数据安全。<br>
      如无法加载，请尝试刷新或清除浏览器缓存。
    `;
    card.appendChild(accessDiv);

    const tipDiv = document.createElement('div');
    tipDiv.className = 'helper-access';
    const randomTip = tips[Math.floor(Math.random() * tips.length)];
    tipDiv.innerHTML = `<strong>小贴士：</strong> ${randomTip}`;
    card.appendChild(tipDiv);

    return card;
  }

  function injectCard() {
    const targetSelectors = [
      'main',
      '#content',
      '.content',
      'article',
      '.post',
      '.entry-content',
      '#app'
    ];

    let target = null;

    for (const selector of targetSelectors) {
      const el = document.querySelector(selector);
      if (el) {
        target = el;
        break;
      }
    }

    if (!target) {
      target = document.body;
    }

    const card = createCard();
    target.insertBefore(card, target.firstChild);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectCard);
  } else {
    injectCard();
  }
})();