(function () {
  const SVG = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9.5 12 3l9 6.5V20a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V9.5z"/><path d="M9 21V12h6v9"/></svg>',
    target: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>',
    lightbulb: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/></svg>',
    zap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/></svg>',
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>',
    trending: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="m3 17 6-6 4 4 8-8"/><path d="M14 7h7v7"/></svg>',
    sparkles: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3z"/><path d="M19 13l.75 2.25L22 16l-2.25.75L19 19l-.75-2.25L16 16l2.25-.75L19 13z"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="m12 2 3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14l-5-4.87 6.91-1.01L12 2z"/></svg>',
    map: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18 2 22V6l7-4 7 4 7-4v16l-7 4-7-4z"/><path d="M9 2v16M16 6v16"/></svg>',
    layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="m12 2 8 4.5v7L12 18l-8-4.5v-7L12 2z"/><path d="m12 18 8-4.5M12 18V9"/></svg>',
    library: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15z"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
    link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>',
    chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="M7 16V9M12 16V5M17 16v-6"/></svg>',
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
    file: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/></svg>',
    chevron: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>',
    layout: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>',
    navArrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M17 7H9M17 7v8"/></svg>'
  };

  const CURRICULUM_LEVELS = [
    { level: 'Level 1', cefr: 'Pre-A1', age: '4–6 岁', duration: '8–10 分钟', goal: '英语启蒙，认识字母、颜色、数字等基础词汇' },
    { level: 'Level 2', cefr: 'A1', age: '5–7 岁', duration: '10–15 分钟', goal: '掌握日常高频词，能说简单句子' },
    { level: 'Level 3', cefr: 'A1+', age: '7–9 岁', duration: '15–20 分钟', goal: '能读简单绘本，用英语描述图片和故事' },
    { level: 'Level 4', cefr: 'A2', age: '9–10 岁', duration: '15–20 分钟', goal: '能进行日常对话，读写简短短文' },
    { level: 'Level 5', cefr: 'A2+', age: '11–12 岁', duration: '约 20 分钟', goal: '能独立表达观点，适配国际学校入学要求' },
    { level: 'Level 6', cefr: 'B1', age: '12–13 岁', duration: '约 20 分钟', goal: '能流利读写，适配雅思/托福初级备考需求' }
  ];

  function ic(name, cls) {
    return `<span class="ui-icon${cls ? ' ' + cls : ''}" aria-hidden="true">${SVG[name] || SVG.file}</span>`;
  }

  function stripLeadingEmojiPrefix(text) {
    return String(text || '')
      .replace(/^[\d#*]\uFE0F?\u20E3[\s]*/u, '')
      .replace(/^[\d\p{Extended_Pictographic}\uFE0F\u20E3\s#*]+/u, '')
      .replace(/^\u20E3+/u, '')
      .trim();
  }

  function profileBodyFromText(contentHtml, plainText) {
    const text = stripLeadingEmojiPrefix(plainText || '');
    const colon = text.indexOf('：');
    if (colon > 0 && colon <= 28) {
      const label = text.slice(0, colon);
      let valueHtml = contentHtml.trim().replace(/^[\d\p{Extended_Pictographic}\uFE0F\s]+/u, '');
      const colonPos = valueHtml.indexOf('：');
      if (colonPos > -1) valueHtml = valueHtml.slice(colonPos + 1);
      return `<strong class="profile-label">${label}</strong><span class="profile-text">${valueHtml}</span>`;
    }
    return contentHtml.trim().replace(/^[\d\p{Extended_Pictographic}\uFE0F\s]+/u, '');
  }

  function createProfilePointItem(contentHtml, index) {
    const li = document.createElement('li');
    const num = String(index + 1).padStart(2, '0');
    const temp = document.createElement('div');
    temp.innerHTML = contentHtml;
    const bodyHtml = profileBodyFromText(contentHtml, temp.textContent);
    li.innerHTML = `<span class="profile-index" aria-hidden="true">${num}</span><span class="profile-body">${bodyHtml}</span>`;
    return li;
  }

  function upgradeDashLinesInElement(el) {
    if (el.querySelector('.profile-points') || el.closest('.profile-points')) return;
    const html = el.innerHTML;
    if (!/(^|<br>\s*)-\s+/i.test(html)) return;

    const segments = html.split(/(?:<br>\s*)+-\s+/);
    let introHtml = '';
    let itemParts;

    if (/^\s*-\s+/.test(html)) {
      itemParts = segments.map((part, i) => (i === 0 ? part.replace(/^-\s+/, '') : part));
    } else {
      introHtml = segments[0];
      itemParts = segments.slice(1);
    }

    if (!itemParts.some(part => part.trim())) return;

    const ul = document.createElement('ul');
    ul.className = 'profile-points';
    if (el.closest('td, th')) ul.classList.add('profile-points--compact');

    let index = 0;
    itemParts.forEach(part => {
      if (!part.trim()) return;
      ul.appendChild(createProfilePointItem(part, index));
      index += 1;
    });

    el.innerHTML = '';
    if (introHtml.trim()) {
      const intro = document.createElement('div');
      intro.className = 'profile-intro';
      intro.innerHTML = introHtml;
      el.appendChild(intro);
    }
    el.appendChild(ul);
  }

  function upgradeListToProfilePoints(ul) {
    if (ul.classList.contains('profile-points')) return;
    const items = [...ul.children].filter(el => el.tagName === 'LI');
    if (!items.length) return;

    ul.className = 'profile-points';
    if (ul.closest('#features-2-1, #features-2-2')) {
      ul.classList.add('feature-module-list');
    }
    if (ul.closest('td, th, .mini-mod, .table-intro-item')) {
      ul.classList.add('profile-points--compact');
    }

    items.forEach((li, i) => {
      const num = String(i + 1).padStart(2, '0');
      const bodyHtml = profileBodyFromText(li.innerHTML, li.textContent);
      li.innerHTML = `<span class="profile-index" aria-hidden="true">${num}</span><span class="profile-body">${bodyHtml}</span>`;
    });
  }

  function upgradeProfilePoints(root) {
    root.querySelectorAll('td, th, .spec-list dd, .pain-card-a, .compare-card-us, .drawer-body > p, .info-callout-body').forEach(upgradeDashLinesInElement);
    root.querySelectorAll('.bullet-list, .mini-list, .num-list').forEach(upgradeListToProfilePoints);
    renumberProfilePoints(root);
  }

  function renumberProfilePoints(root) {
    root.querySelectorAll('.card-inner, .drawer-body, td, th, .mini-mod-content, .table-intro-item').forEach(container => {
      container.querySelectorAll('.profile-points > li').forEach((li, i) => {
        const badge = li.querySelector('.profile-index');
        if (badge) badge.textContent = String(i + 1).padStart(2, '0');
      });
    });
  }

  function buildExampleBlock(body, kind = 'case') {
    const label = kind === 'dialogue' ? '对话' : '例如';
    return `<aside class="doc-example doc-example--${kind}" aria-label="${label}"><span class="doc-example-label">${label}</span><span class="doc-example-body">${body}</span></aside>`;
  }

  function transformExamplePatterns(html) {
    let out = html
      .replace(/\*（(?:例如|例子)[：:]\s*([\s\S]*?)）\s*。?\s*\*/g, (_, body) => buildExampleBlock(body.trim(), 'case'))
      .replace(/\*(?:例如|例子)[：:]\s*([^*]+?)\*/g, (_, body) => buildExampleBlock(body.trim(), 'case'));

    out = out.replace(/\*([^*]+?)\*/g, (match, body) => {
      if (/(?:例如|例子)[：:]/.test(body)) return match;
      if (!/(?:说[：:]|&quot;|→|Try again)/i.test(body)) return match;
      return buildExampleBlock(body.trim(), 'dialogue');
    });

    return out;
  }

  function upgradeExamplesInElement(el) {
    if (el.closest('.doc-example') || el.classList.contains('doc-example')) return;
    const html = el.innerHTML;
    if (!/\*[^*]+?\*/.test(html)) return;
    const next = transformExamplePatterns(html);
    if (next === html) return;
    el.innerHTML = next;
    if (el.tagName === 'P' && el.querySelector('.doc-example:only-child')) {
      el.classList.add('doc-example-host');
    }
  }

  function upgradeExamples(root) {
    root.querySelectorAll([
      '.card-inner p',
      '.drawer-body p',
      '.profile-body',
      '.profile-text',
      '.profile-points li',
      'td',
      'dd',
      '.pain-card-a',
      '.compare-card-us',
      '.info-callout-body',
      '.module-conclusion p',
      '.mini-mod-content li'
    ].join(', ')).forEach(upgradeExamplesInElement);

    root.querySelectorAll('.profile-text .doc-example, .profile-body .doc-example').forEach(example => {
      const li = example.closest('.profile-points > li');
      if (li) li.appendChild(example);
    });
  }

  function sectionTitleMarkup(sec, extraClass = '') {
    if (!sec) return '';
    const iconName = sec.icon || 'file';
    return `<span class="section-title-lockup${extraClass ? ' ' + extraClass : ''}">${ic(iconName, 'section-title-icon')}<span class="section-title-text">${sec.title}</span></span>`;
  }

  function getL2Icon(blockId, sectionId) {
    return L2_META[blockId]?.icon || SECTIONS[sectionId]?.icon || 'file';
  }

  function buildPageTitleHeader(title, iconName = 'file') {
    return `
      <header class="page-title-header">
        <h1 class="page-title">
          <span class="page-title-lockup">
            ${ic(iconName, 'page-title-icon')}
            <span class="page-title-text">${title}</span>
          </span>
        </h1>
      </header>
    `;
  }

  const SECTIONS = {
    positioning: {
      eyebrow: 'Core',
      title: '产品核心定位',
      icon: 'target',
      lead: 'AI 定制 · 0 压开口 · 科学课程体系',
      featured: ['positioning-1-1', 'positioning-1-2', 'positioning-1-3']
    },
    features: {
      eyebrow: 'Features',
      title: '产品核心功能 & 亮点',
      icon: 'grid',
      lead: 'Class · Dino · Explore · Report · 游戏化激励',
      featured: ['features-2-1', 'features-2-3']
    },
    curriculum: {
      eyebrow: 'Curriculum',
      title: '课程体系详解',
      icon: 'book',
      lead: '6 级 864 节 · 三阶段能力培养 · 课型设置',
      featured: [
        'curriculum-3-1', 'curriculum-3-2', 'curriculum-3-3', 'curriculum-3-4',
        'curriculum-3-5', 'curriculum-3-6', 'curriculum-3-7', 'curriculum-3-8'
      ]
    },
    'ip-world': {
      eyebrow: 'IP & World',
      title: 'IP 与世界观',
      icon: 'heart',
      lead: '三位 AI 外教 · Dino 家族 · 陪伴成长',
      featured: ['ip-world-4-1', 'ip-world-4-2']
    }
  };

  const L2_TITLE_OVERRIDES = {
    'curriculum-3-2': '体验课设置',
    'ip-world-4-3': 'Mia、Tommy · Coming soon'
  };

  const L2_META = {
    'positioning-1-1': { icon: 'target', badge: '核心', desc: '产品名、定位、核心卖点与用户视角' },
    'positioning-1-2': { icon: 'lightbulb', badge: '痛点', desc: '家长担心什么？我们如何解决' },
    'positioning-1-3': { icon: 'zap', badge: '差异化', desc: '教研、技术、AI 师资与课程设计优势' },
    'features-2-1': { icon: 'grid', badge: '功能', desc: 'Class、Dino、Explore、Report 等核心模块' },
    'features-2-2': { icon: 'trending', badge: '保障', desc: '能力提升指标、效果追踪与服务保障' },
    'features-2-3': { icon: 'sparkles', badge: '亮点', desc: 'AI 老师、多模态互动、知识图谱与 IP 激励' },
    'curriculum-3-1': { icon: 'book', badge: '定位', desc: '对标 CEFR Pre A1–B1，覆盖 4–13 岁' },
    'curriculum-3-2': { icon: 'star', badge: '体验课', desc: '6 节定级体验课设置与转化路径' },
    'curriculum-3-3': { icon: 'map', badge: '体系', desc: '六大级别、144 节/级、Learning Cycle 结构' },
    'curriculum-3-4': { icon: 'layers', badge: '阶段', desc: '三阶段能力培养：打基础 → 建体系 → 达流利' },
    'curriculum-3-5': { icon: 'library', badge: '课型', desc: 'L1–L6 全级别课型设置与课型图' },
    'curriculum-3-6': { icon: 'globe', badge: '本地化', desc: '多语言交互与文化适配说明' },
    'curriculum-3-7': { icon: 'link', badge: 'Bundle', desc: '与 1v1 课程的伴学搭配关系' },
    'curriculum-3-8': { icon: 'chart', badge: '追踪', desc: '能力提升、可视化追踪与精准干预' },
    'ip-world-4-1': { icon: 'users', badge: 'AI 老师', desc: '三位定制北美外教：Kim、Max、Leo' },
    'ip-world-4-2': { icon: 'heart', badge: 'Dino 家族', desc: 'Ora 星球来的高智情感伴学 IP' },
    'ip-world-4-3': { icon: 'user', badge: 'Coming soon', desc: 'Mia、Tommy 人类伙伴角色设定' }
  };

  const LEVEL_COURSE_DATA = [
    { level: 'Level 1', position: '启蒙建基：从听懂、认词到读出短文本', types: ['词汇课', '句型课', '阅读课', '字母课+HFW', 'HFW+ phonics reader', '复习课'] },
    { level: 'Level 2', position: '基础扩展：词句、拼读、HFW、语法并行', types: ['词汇+句型课', '自然拼读', 'HFW', '语法课', '复习课'] },
    { level: 'Level 3', position: '表达升级：词句听说成为主轴', types: ['词句听说课', '阅读基础课（phonics+HFW)', '语法课', '复习课'] },
    { level: 'Level 4', position: '阅读过渡：听说、篇章阅读与写作协同', types: ['词句听说课', '阅读篇章课', '阅读基础课', '复习课', '写作课', '写作批改讲解+复习'] },
    { level: 'Level 5', position: '综合运用：长语篇、阅读策略与写作表达', types: ['词句听说课', '阅读课', '语言筑基课（语法+自然拼读）', '复习/评估课', '写作课', '写作批改讲解+复习'] },
    { level: 'Level 6', position: '高阶迁移：策略性学习、独立表达与写作', types: ['词句听说课', '阅读课', '语言筑基课（语法+自然拼读）', '复习/评估课', '写作课', '写作批改讲解+复习'] }
  ];

  const LEVEL_CHART_IMAGES = [
    '/levels/level-1-chart.png',
    '/levels/level-2-chart.png',
    '/levels/level-3-chart.png',
    '/levels/level-4-chart.png',
    '/levels/level-5-chart.png',
    '/levels/level-6-chart.png'
  ];

  const FEATURE_ICONS = {
    Class: 'grid', Dino: 'heart', Explore: 'map', Report: 'chart',
    游戏化: 'sparkles', 智能: 'target'
  };

  const EMOJI_TO_ICON = {
    '📖': 'book', '📚': 'book', '⚡': 'zap', '🎤': 'zap', '🗺️': 'map',
    '🤖': 'target', '🎯': 'target', '👶': 'users', '👦': 'user', '👩': 'user',
    '👨‍🏫': 'users', '🆚': 'target', '❓': 'info', '💡': 'lightbulb', '✨': 'sparkles',
    '📊': 'chart', '❤️': 'heart', '🌍': 'globe', '🔗': 'link'
  };

  function sectionHeadMarkup(iconName, title) {
    return `<div class="content-section-head">${ic(iconName, 'content-section-icon')}<h2 class="content-section-title">${title}</h2></div>`;
  }

  function upgradeEmojiIcon(el) {
    if (!el || el.classList.contains('ui-icon')) return;
    const emoji = el.textContent.trim();
    const iconName = EMOJI_TO_ICON[emoji] || 'file';
    el.className = 'content-card-icon ui-icon';
    el.innerHTML = SVG[iconName] || SVG.file;
    el.setAttribute('aria-hidden', 'true');
  }

  function wrapContentSection(node, iconName, title) {
    if (!node || node.closest('.content-section')) return node;
    const section = document.createElement('div');
    section.className = 'content-section';
    if (title) section.innerHTML = sectionHeadMarkup(iconName, title);
    node.parentNode.insertBefore(section, node);
    section.appendChild(node);
    return section;
  }

  function upgradeMiniMods(root) {
    root.querySelectorAll('.mini-mod').forEach(mod => {
      mod.classList.add('content-card');
      const iconEl = mod.querySelector('.mini-mod-icon');
      const titleEl = mod.querySelector('.mini-mod-title');
      const content = mod.querySelector('.mini-mod-content');
      if (!iconEl || !titleEl || mod.querySelector('.content-card-head')) return;
      upgradeEmojiIcon(iconEl);
      titleEl.classList.add('content-card-title');
      const head = document.createElement('div');
      head.className = 'content-card-head';
      head.append(iconEl, titleEl);
      (content || mod).insertBefore(head, (content || mod).firstChild);
    });

    root.querySelectorAll('.mini-grid, .prose-blocks').forEach(grid => {
      grid.classList.add('content-card-grid');
    });
  }

  const DRAWER_ICON_SEQUENCE = ['sparkles', 'zap', 'book', 'heart', 'chart', 'target', 'layers', 'grid'];

  function groupDrawerStacks(container) {
    const drawers = [...container.querySelectorAll(':scope > details.drawer')];
    if (!drawers.length) return;
    const stack = document.createElement('div');
    stack.className = 'drawer-card-stack';
    container.insertBefore(stack, drawers[0]);
    drawers.forEach(drawer => stack.appendChild(drawer));
  }

  function upgradeDrawers(root) {
    root.querySelectorAll('.card-inner, .l2-detail-body').forEach(container => {
      if (container.querySelector(':scope > details.drawer')) groupDrawerStacks(container);
    });

    root.querySelectorAll('details.drawer').forEach((drawer, i) => {
      drawer.classList.add('drawer-card');
      const summary = drawer.querySelector('summary');
      if (!summary || summary.dataset.drawerUpgraded) return;

      const cleanTitle = stripLeadingEmojiPrefix(summary.textContent.replace(/\s*@\S+/g, ''));

      const iconName = DRAWER_ICON_SEQUENCE[i % DRAWER_ICON_SEQUENCE.length];
      summary.innerHTML = `
        ${ic(iconName, 'drawer-card-icon')}
        <span class="drawer-card-title">${cleanTitle}</span>
        <span class="drawer-card-chevron ui-icon" aria-hidden="true">${SVG.chevron}</span>
      `;
      summary.classList.add('drawer-card-summary');
      summary.dataset.drawerUpgraded = '1';
      drawer.querySelector('.drawer-body')?.classList.add('drawer-card-body');
    });
  }

  function structureDetailLayout(root) {
    root.querySelectorAll('.card-inner').forEach(inner => inner.classList.add('content-flow'));

    root.querySelectorAll('.pain-cards').forEach(cards => {
      wrapContentSection(cards, 'lightbulb', '痛点与解法');
      cards.classList.add('content-card-grid');
      cards.querySelectorAll('.pain-card').forEach(card => card.classList.add('content-card'));
    });

    root.querySelectorAll('.compare-section').forEach(section => {
      section.classList.add('content-band');
      const titleEl = section.querySelector('.compare-section-title');
      if (titleEl && !section.querySelector('.content-section-head')) {
        const head = document.createElement('div');
        head.className = 'content-section-head';
        head.innerHTML = `${ic('target', 'content-section-icon')}<h2 class="content-section-title">${titleEl.textContent.trim()}</h2>`;
        titleEl.replaceWith(head);
      }
      const cards = section.querySelector('.compare-cards');
      if (cards) {
        cards.classList.add('content-card-grid');
        cards.querySelectorAll('.compare-card').forEach(card => card.classList.add('content-card'));
      }
    });

    root.querySelectorAll('.spec-list').forEach(spec => {
      spec.classList.add('content-card', 'content-card-spec');
    });

    root.querySelectorAll('.docs-table-wrap').forEach(wrap => {
      wrap.classList.add('content-card', 'content-card-table');
    });

    root.querySelectorAll('.benchmark-chart-wrap').forEach(wrap => {
      wrap.classList.add('content-band', 'content-band-chart');
    });

    root.querySelectorAll('.info-callout').forEach(callout => {
      callout.classList.add('content-band', 'content-band-tip');
    });

    root.querySelectorAll('.card-features .prose-list, .card-guarantee .prose-list').forEach(list => {
      wrapContentSection(list, 'sparkles', list.closest('.card-guarantee') ? '效果保障' : '核心亮点');
      list.classList.add('content-card-grid');
      list.querySelectorAll('.prose-item').forEach(item => item.classList.add('content-card'));
    });

    root.querySelectorAll('.prose-stages').forEach(stages => {
      wrapContentSection(stages, 'layers', '阶段规划');
      stages.classList.add('content-card-grid', 'content-card-grid-stages');
      stages.querySelectorAll('.stage-card').forEach(card => card.classList.add('content-card'));
    });

    root.querySelectorAll('.level-blocks').forEach(blocks => {
      wrapContentSection(blocks, 'library', '级别课型');
    });

    root.querySelectorAll('.lead-paragraph').forEach(lead => {
      lead.classList.add('content-lead');
    });
  }

  const SECTION_GRADIENTS = {
    positioning: 'linear-gradient(145deg, rgba(201,100,66,0.16) 0%, rgba(255,252,248,0.6) 100%)',
    features: 'linear-gradient(145deg, rgba(212,164,143,0.18) 0%, rgba(255,252,248,0.6) 100%)',
    curriculum: 'linear-gradient(145deg, rgba(180,150,120,0.14) 0%, rgba(255,252,248,0.6) 100%)',
    'ip-world': 'linear-gradient(145deg, rgba(201,100,66,0.10) 0%, rgba(255,252,248,0.6) 100%)'
  };

  const viewHome = document.getElementById('view-home');
  const viewDetail = document.getElementById('view-detail');
  const cardGrid = document.getElementById('cardGrid');
  const detailBody = document.getElementById('detailBody');
  const detailBack = document.getElementById('detailBack');
  const detailL1Nav = document.getElementById('detailL1Nav');
  const detailNav = document.getElementById('detailNav');

  let currentSection = null;
  let currentL2 = null;
  let detailMode = null;
  let searchIndex = [];

  const l2Blocks = new Map();

  function cleanTitle(text) {
    if (!text) return '';
    const d = document.createElement('div');
    d.innerHTML = text;
    return d.textContent
      .replace(/^[一二三四五六七八九十]+[、.．]\s*/u, '')
      .replace(/^\d+\.\d+\s*/u, '')
      .replace(/\s*🌟.*$/u, '')
      .replace(/\s*@\S+/g, '')
      .replace(/[，,]?\s*暂缓[，,]?\s*待与.*$/u, '')
      .replace(/待补充|待确认/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function normalizePendingContent(root) {
    if (!root) return;
    root.querySelectorAll('.pending-at').forEach(el => el.remove());
    root.querySelectorAll('.pending-block').forEach(block => {
      block.className = 'coming-soon-inline';
      block.innerHTML = '<span class="coming-soon">Coming soon</span>';
    });
    root.querySelectorAll('.pending-tag, .pending-tag-inline').forEach(tag => {
      tag.textContent = 'Coming soon';
      tag.className = 'coming-soon';
    });
    root.querySelectorAll('.pending-content').forEach(el => {
      if (!el.closest('.coming-soon-inline')) el.textContent = 'Coming soon';
    });
    root.querySelectorAll('.l2-title, details.drawer summary').forEach(el => {
      el.innerHTML = el.innerHTML
        .replace(/<strong>\s*暂缓，待与\s*<\/strong>\s*@\S+\s*<strong>确认<\/strong>/gi, '')
        .replace(/\+待补充[^<]*/g, 'Coming soon')
        .replace(/待补充|待确认/g, 'Coming soon');
    });
    root.querySelectorAll('*').forEach(el => {
      if (el.children.length) return;
      const t = el.textContent;
      if (/^\+?待补充/.test(t) || t === '待补充' || t === '待确认') {
        el.textContent = 'Coming soon';
      }
    });
  }

  function buildCurriculumBenchmarkChart() {
    const levels = [
      { n: 1, age: '4-6岁', cls: 'lv-1' },
      { n: 2, age: '6-9岁', cls: 'lv-2' },
      { n: 3, age: '7-10岁', cls: 'lv-3' },
      { n: 4, age: '8-11岁', cls: 'lv-4' },
      { n: 5, age: '9-12岁', cls: 'lv-5' },
      { n: 6, age: '10-12岁', cls: 'lv-6' }
    ];

    const levelHeads = levels.map(l =>
      `<th class="benchmark-lv ${l.cls}"><span class="benchmark-lv-num">${l.n}</span><span class="benchmark-lv-age">${l.age}</span></th>`
    ).join('');

    return `
      <figure class="benchmark-chart-wrap" aria-label="课程体系与对标一览">
        <div class="benchmark-chart">
          <table class="benchmark-table">
            <thead>
              <tr>
                <th class="benchmark-label-head" scope="col">课程级别</th>
                ${levelHeads}
              </tr>
            </thead>
            <tbody>
              <tr>
                <th class="benchmark-row-label" scope="row">课程数量</th>
                ${levels.map(l => `<td class="benchmark-cell ${l.cls}">144节</td>`).join('')}
              </tr>
              <tr>
                <th class="benchmark-row-label" scope="row">语言发展</th>
                <td class="benchmark-cell lv-1">兴趣启蒙</td>
                <td class="benchmark-cell lv-2 lv-merge-warm" colspan="2">基础夯实</td>
                <td class="benchmark-cell lv-4 lv-merge-cool" colspan="3">技能提升</td>
              </tr>
              <tr>
                <th class="benchmark-row-label" scope="row">素质培养</th>
                <td class="benchmark-cell lv-1">构建国际<br>文化意识</td>
                <td class="benchmark-cell lv-2 lv-merge-warm" colspan="2">提升交流<br>沟通能力</td>
                <td class="benchmark-cell lv-4 lv-merge-cool" colspan="3">激发内在<br>创新动力</td>
              </tr>
              <tr>
                <th class="benchmark-row-label" scope="row">欧标</th>
                <td class="benchmark-cell lv-1">Pre-A1</td>
                <td class="benchmark-cell lv-2">A1</td>
                <td class="benchmark-cell lv-3">A1+</td>
                <td class="benchmark-cell lv-4">A2</td>
                <td class="benchmark-cell lv-5">A2+</td>
                <td class="benchmark-cell lv-6">B1</td>
              </tr>
              <tr>
                <th class="benchmark-row-label" scope="row">美国共同核心<br>州立标准</th>
                <td class="benchmark-cell lv-1">Pre K</td>
                <td class="benchmark-cell lv-2 lv-merge-warm" colspan="2">Grade K</td>
                <td class="benchmark-cell lv-4">Grade 1</td>
                <td class="benchmark-cell lv-5">Grade 2</td>
                <td class="benchmark-cell lv-6">Grade 3</td>
              </tr>
              <tr>
                <th class="benchmark-row-label" scope="row">蓝思阅读指数</th>
                <td class="benchmark-cell lv-1">BR-40L</td>
                <td class="benchmark-cell lv-2">BR-270L</td>
                <td class="benchmark-cell lv-3">140-490L</td>
                <td class="benchmark-cell lv-4">390-620L</td>
                <td class="benchmark-cell lv-5">480-920L</td>
                <td class="benchmark-cell lv-6">550-970L</td>
              </tr>
              <tr>
                <th class="benchmark-row-label" scope="row">托福测评</th>
                <td class="benchmark-cell lv-1 benchmark-empty">—</td>
                <td class="benchmark-cell lv-2 benchmark-empty">—</td>
                <td class="benchmark-cell lv-3">TOEFL Primary<br>Step 1<br>(101-106分)</td>
                <td class="benchmark-cell lv-4">TOEFL Primary<br>Step 1/2<br>(107-112分)</td>
                <td class="benchmark-cell lv-5">TOEFL Junior<br>(600-640分)</td>
                <td class="benchmark-cell lv-6">TOEFL Junior<br>(645-730分)</td>
              </tr>
              <tr>
                <th class="benchmark-row-label" scope="row">剑桥测评</th>
                <td class="benchmark-cell lv-1">Starters</td>
                <td class="benchmark-cell lv-2 lv-merge-warm" colspan="2">Movers</td>
                <td class="benchmark-cell lv-4 lv-merge-cool-mid" colspan="2">Flyers / KET</td>
                <td class="benchmark-cell lv-6">PET</td>
              </tr>
              <tr>
                <th class="benchmark-row-label" scope="row">雅思测评</th>
                <td class="benchmark-cell lv-1 benchmark-empty">—</td>
                <td class="benchmark-cell lv-2 benchmark-empty">—</td>
                <td class="benchmark-cell lv-3 benchmark-empty">—</td>
                <td class="benchmark-cell lv-4 benchmark-empty">—</td>
                <td class="benchmark-cell lv-5 benchmark-empty">—</td>
                <td class="benchmark-cell lv-6">4-5</td>
              </tr>
              <tr>
                <th class="benchmark-row-label" scope="row">学习目标</th>
                <td class="benchmark-cell lv-1 benchmark-rich">基础词汇 200+;<br>主题故事及主题儿歌等 45+;<br>句型 60+</td>
                <td class="benchmark-cell lv-2 lv-merge-warm benchmark-rich" colspan="2">高频词、话题词、阅读词等 1000+;<br>句型 200+; 语法 15+</td>
                <td class="benchmark-cell lv-4 lv-merge-cool benchmark-rich" colspan="3">高频词、话题词、阅读词及学术词汇等 1400+;<br>阅读策略 40+; 阅读体裁 10+;<br>句型、语法等 200+</td>
              </tr>
              <tr>
                <th class="benchmark-row-label" scope="row">学习重点</th>
                <td class="benchmark-cell lv-1 benchmark-rich">听说基础;<br>字母发音矫练</td>
                <td class="benchmark-cell lv-2 lv-merge-warm benchmark-rich" colspan="2">词汇、句型使用;<br>阅读入门 (自然拼读、高频词);<br>初级语言应用 (主题项目展示);<br>学科知识入门</td>
                <td class="benchmark-cell lv-4 lv-merge-cool-mid benchmark-rich" colspan="2">学术词汇入门;<br>阅读技能提升;<br>文体体裁入门</td>
                <td class="benchmark-cell lv-6 benchmark-rich">学科知识进阶应用;<br>常用语法知识;<br>独立项目展示</td>
              </tr>
            </tbody>
          </table>
        </div>
      </figure>
    `;
  }

  function injectCurriculumBenchmarkChart(root) {
    if (!root || root.id !== 'curriculum-3-3' || root.dataset.benchmarkChart) return;
    const inner = root.querySelector('.card-inner');
    const lead = inner?.querySelector('p');
    if (!inner || !lead) return;

    root.dataset.benchmarkChart = '1';
    inner.querySelector('.img-wrap')?.remove();

    const chart = document.createElement('div');
    chart.innerHTML = buildCurriculumBenchmarkChart();
    lead.insertAdjacentElement('afterend', chart.firstElementChild);
  }

  function upgradeLevelCharts(root) {
    const charts = root.querySelector('.level-charts');
    if (!charts || charts.dataset.upgraded) return;
    charts.dataset.upgraded = '1';

    root.querySelector('.card-levels .table-scroll')?.remove();
    root.querySelector('.card-levels .docs-table-wrap')?.remove();

    charts.className = 'level-blocks staircase staircase-6';
    charts.innerHTML = LEVEL_COURSE_DATA.map((d, i) => `
      <div class="level-column" data-level="${i + 1}">
        <section class="level-block staircase-step" data-step="${i + 1}">
          <h3 class="level-block-title">${d.level}</h3>
          <p class="level-block-position">${d.position}</p>
          <ul class="level-block-types">
            ${d.types.map(t => `<li>${t}</li>`).join('')}
          </ul>
        </section>
        <button type="button" class="level-chart-thumb btn-spring" data-lightbox-src="${LEVEL_CHART_IMAGES[i]}" data-lightbox-alt="${d.level} 课型示意" aria-label="放大查看：${d.level} 课型示意">
          <img src="${LEVEL_CHART_IMAGES[i]}" alt="${d.level} 课型示意" loading="lazy">
        </button>
      </div>
    `).join('');
  }

  function getL2Title(block) {
    if (block?.id && L2_TITLE_OVERRIDES[block.id]) return L2_TITLE_OVERRIDES[block.id];
    const t = block.querySelector('.l2-title');
    return cleanTitle(t?.textContent || '')
      .replace(/^Coming soon\s*/i, '')
      .trim();
  }

  function prepareContentStore() {
    document.querySelectorAll('.l2-block').forEach(block => {
      if (!block.id) return;
      l2Blocks.set(block.id, block);
      const title = block.querySelector('.l2-title');
      const inner = block.querySelector('.card-inner');
      if (!title || !inner || block.querySelector('.l2-body-wrap')) return;

      const wrap = document.createElement('div');
      wrap.className = 'l2-body-wrap';
      inner.parentNode.insertBefore(wrap, inner);
      wrap.appendChild(inner);

      const heading = document.createElement('h3');
      heading.className = 'l2-title';
      heading.innerHTML = title.innerHTML;
      block.insertBefore(heading, wrap);
      title.remove();
    });
    normalizePendingContent(document.getElementById('content-store'));
  }

  function buildSearchIndex() {
    searchIndex = [];
    l2Blocks.forEach((block, id) => {
      const sectionId = block.closest('.doc-section')?.id;
      const sec = sectionId ? SECTIONS[sectionId] : null;
      const title = getL2Title(block);
      searchIndex.push({
        id,
        title,
        sectionTitle: sec?.title || '',
        text: block.textContent.replace(/\s+/g, ' ').slice(0, 8000)
      });
    });
  }

  function createStepItem(blockId, index) {
    const meta = L2_META[blockId] || {};
    const title = getL2Title(l2Blocks.get(blockId));
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'doc-step btn-spring';
    btn.dataset.l2 = blockId;
    btn.innerHTML = `
      <span class="doc-step-marker">${index}</span>
      <span class="doc-step-body">
        <span class="doc-step-title">${title}</span>
        ${meta.desc ? `<span class="doc-step-desc">${meta.desc}</span>` : ''}
      </span>
    `;
    btn.addEventListener('click', () => showL2Detail(blockId));
    return btn;
  }

  function buildStepList(sectionId) {
    const list = document.createElement('div');
    list.className = 'doc-steps';
    getSectionL2Ids(sectionId).forEach((id, i) => list.appendChild(createStepItem(id, i + 1)));
    return list;
  }

  function createL2OutlineCard(blockId) {
    const meta = L2_META[blockId] || {};
    const block = l2Blocks.get(blockId);
    const title = getL2Title(block);

    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'catalog-l2-card btn-spring';
    card.dataset.l2 = blockId;
    card.innerHTML = `
      ${ic(meta.icon || 'file', 'catalog-l2-icon')}
      <span class="catalog-l2-title">${title}</span>
      ${meta.desc ? `<span class="catalog-l2-desc">${meta.desc}</span>` : ''}
    `;
    card.addEventListener('click', () => showL2Detail(blockId));
    return card;
  }

  function buildCatalogSection(sectionId, index) {
    const sec = SECTIONS[sectionId];
    if (!sec) return null;

    const section = document.createElement('section');
    section.className = 'catalog-l1-block';
    section.dataset.section = sectionId;

    const head = document.createElement('header');
    head.className = 'catalog-l1-head';
    head.innerHTML = `
      <span class="catalog-l1-marker">${String(index).padStart(2, '0')}</span>
      <div class="catalog-l1-meta">
        <p class="catalog-l1-eyebrow">${sec.eyebrow}</p>
        <h3 class="catalog-l1-title">${sectionTitleMarkup(sec, 'catalog-l1-lockup')}</h3>
        <p class="catalog-l1-lead">${sec.lead}</p>
        <button type="button" class="catalog-l1-link btn-spring">查看${sec.title} →</button>
      </div>
    `;
    head.querySelector('.catalog-l1-link').addEventListener('click', () => showSectionIndex(sectionId));

    const grid = document.createElement('div');
    grid.className = 'catalog-l2-grid';
    getSectionL2Ids(sectionId).forEach(id => {
      if (l2Blocks.has(id)) grid.appendChild(createL2OutlineCard(id));
    });

    section.appendChild(head);
    section.appendChild(grid);
    return section;
  }

  function buildCardGrid(filterSection = null) {
    if (!cardGrid) return;
    cardGrid.innerHTML = '';
    cardGrid.className = filterSection ? 'catalog-map catalog-map-single' : 'catalog-map';

    const sectionIds = filterSection ? [filterSection] : Object.keys(SECTIONS);
    sectionIds.forEach((sid, i) => {
      const block = buildCatalogSection(sid, filterSection ? Object.keys(SECTIONS).indexOf(sid) + 1 : i + 1);
      if (block) cardGrid.appendChild(block);
    });
  }

  function buildHomeL1Nav(activeSection = null, isCoverOnly = false) {
    const nav = document.getElementById('homeL1Nav');
    if (!nav) return;
    nav.innerHTML = '';

    const allBtn = document.createElement('button');
    allBtn.type = 'button';
    allBtn.className = `home-l1-chip btn-spring${!isCoverOnly && !activeSection ? ' is-active' : ''}`;
    allBtn.dataset.section = 'all';
    allBtn.textContent = '全部模块';
    allBtn.addEventListener('click', () => selectHomeSection(null));
    nav.appendChild(allBtn);

    Object.entries(SECTIONS).forEach(([id, sec]) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `home-l1-chip btn-spring${!isCoverOnly && activeSection === id ? ' is-active' : ''}`;
      btn.dataset.section = id;
      btn.innerHTML = `${ic(sec.icon, 'home-l1-chip-icon')}<span class="home-l1-chip-text">${sec.title}</span>`;
      btn.addEventListener('click', () => selectHomeSection(id));
      nav.appendChild(btn);
    });
  }

  function setCatalogVisible(visible) {
    viewHome?.classList.toggle('has-catalog', visible);
    document.body.classList.toggle('has-catalog', visible);
  }

  function selectHomeSection(sectionId) {
    if (sectionId) {
      showSectionIndex(sectionId);
      return;
    }
    showCatalog(null);
  }

  function showCatalog(filterSection = null) {
    currentSection = filterSection;
    currentL2 = null;
    detailMode = null;
    setView('home');
    renderDetailL1Nav(null);
    renderDetailNav(null);
    setCatalogVisible(true);
    buildCardGrid(filterSection);
    buildHomeL1Nav(filterSection);
    const url = filterSection ? `#${filterSection}` : '#catalog';
    history.replaceState({ view: 'catalog', section: filterSection }, '', url);
    updateNavActive(filterSection || 'home');
    requestAnimationFrame(() => {
      document.getElementById('homeCatalog')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  function buildPrimaryNav() {
    const nav = document.getElementById('primaryNav');
    if (!nav) return;
    nav.innerHTML = '';

    Object.entries(SECTIONS).forEach(([id, sec]) => {
      const item = document.createElement('div');
      item.className = 'nav-item';
      item.dataset.section = id;

      const trigger = document.createElement('button');
      trigger.type = 'button';
      trigger.className = 'nav-item-trigger btn-spring';
      trigger.innerHTML = `
        <span class="nav-item-label">${sec.title}</span>
        <span class="nav-arrow ui-icon" aria-hidden="true">${SVG.navArrow}</span>
      `;
      trigger.addEventListener('click', () => showSectionIndex(id));

      const dropdown = document.createElement('div');
      dropdown.className = 'nav-dropdown';
      dropdown.setAttribute('role', 'menu');

      const overview = document.createElement('button');
      overview.type = 'button';
      overview.className = 'nav-dropdown-link nav-dropdown-overview btn-spring';
      overview.textContent = `查看${sec.title}`;
      overview.addEventListener('click', () => showSectionIndex(id));
      dropdown.appendChild(overview);

      getSectionL2Ids(id).forEach(l2Id => {
        const link = document.createElement('button');
        link.type = 'button';
        link.className = 'nav-dropdown-link btn-spring';
        link.dataset.l2 = l2Id;
        link.setAttribute('role', 'menuitem');
        link.textContent = getL2Title(l2Blocks.get(l2Id));
        link.addEventListener('click', () => showL2Detail(l2Id));
        dropdown.appendChild(link);
      });

      item.appendChild(trigger);
      item.appendChild(dropdown);
      nav.appendChild(item);
    });
  }

  function updateNavActive(id) {
    document.querySelectorAll('.nav-item.is-active').forEach(el => el.classList.remove('is-active'));
    document.querySelectorAll('.nav-dropdown-link.is-active').forEach(el => el.classList.remove('is-active'));
    if (!id || id === 'home') return;
    if (SECTIONS[id]) {
      document.querySelector(`.nav-item[data-section="${id}"]`)?.classList.add('is-active');
      return;
    }
    const block = l2Blocks.get(id);
    const sectionId = block?.closest('.doc-section')?.id;
    if (sectionId) {
      document.querySelector(`.nav-item[data-section="${sectionId}"]`)?.classList.add('is-active');
      document.querySelector(`.nav-dropdown-link[data-l2="${id}"]`)?.classList.add('is-active');
    }
  }

  function initSpringButtons() {
    document.addEventListener('pointerdown', e => {
      const btn = e.target.closest('.btn-spring');
      if (!btn || btn.disabled) return;
      btn.classList.remove('is-pressing');
      void btn.offsetWidth;
      btn.classList.add('is-pressing');
    }, true);
    document.addEventListener('animationend', e => {
      if (e.animationName === 'spring-bounce') e.target.classList.remove('is-pressing');
    });
  }

  function setView(mode) {
    viewHome?.classList.toggle('is-active', mode === 'home');
    viewDetail?.classList.toggle('is-active', mode !== 'home');
    document.body.classList.toggle('is-detail', mode !== 'home');
    document.body.classList.toggle('is-home', mode === 'home');
    if (mode !== 'home') setCatalogVisible(false);
  }

  function setCrumb() {}

  function getSectionL2Ids(sectionId) {
    const section = document.getElementById(sectionId);
    return section
      ? [...section.querySelectorAll('.l2-block')].map(b => b.id).filter(Boolean)
      : [];
  }

  function detailNavPillInner(iconName, label) {
    return `
      <span class="detail-nav-pill-inner">
        ${ic(iconName, 'detail-nav-icon')}
        <span class="detail-nav-pill-text">${label}</span>
      </span>
    `;
  }

  function renderDetailL1Nav(activeSectionId) {
    if (!detailL1Nav) return;
    if (!activeSectionId) {
      detailL1Nav.innerHTML = '';
      return;
    }

    detailL1Nav.innerHTML = `
      <span class="detail-sidebar-label">一级目录</span>
      <div class="detail-nav-track detail-l1-track" role="tablist" aria-label="一级目录">
        ${Object.entries(SECTIONS).map(([id, sec]) => `
          <button type="button"
            class="detail-nav-pill detail-l1-pill btn-spring${activeSectionId === id ? ' is-active' : ''}"
            data-l1="${id}"
            role="tab"
            aria-selected="${activeSectionId === id}">
            ${detailNavPillInner(sec.icon || 'file', sec.title)}
          </button>
        `).join('')}
      </div>
    `;

    detailL1Nav.querySelectorAll('[data-l1]').forEach(btn => {
      btn.addEventListener('click', () => showSectionIndex(btn.dataset.l1));
    });
  }

  function renderDetailNav(sectionId, activeId) {
    if (!detailNav) return;
    if (!sectionId) {
      detailNav.hidden = true;
      detailNav.innerHTML = '';
      return;
    }

    const sec = SECTIONS[sectionId];
    const l2Ids = getSectionL2Ids(sectionId);
    detailNav.hidden = false;

    detailNav.innerHTML = `
      <span class="detail-sidebar-label">二级目录</span>
      <div class="detail-nav-track detail-l2-track" role="tablist" aria-label="${sec.title} 二级目录">
        <button type="button" class="detail-nav-pill detail-l2-pill btn-spring${activeId == null ? ' is-active' : ''}" data-nav="overview" role="tab" aria-selected="${activeId == null}">${detailNavPillInner('layout', '概览')}</button>
        ${l2Ids.map(id => {
          const title = getL2Title(l2Blocks.get(id));
          const icon = getL2Icon(id, sectionId);
          return `<button type="button" class="detail-nav-pill detail-l2-pill btn-spring${activeId === id ? ' is-active' : ''}" data-nav="${id}" role="tab" aria-selected="${activeId === id}">${detailNavPillInner(icon, title)}</button>`;
        }).join('')}
      </div>
    `;

    detailNav.querySelector('[data-nav="overview"]')?.addEventListener('click', () => showSectionIndex(sectionId));
    detailNav.querySelectorAll('.detail-nav-pill[data-nav]:not([data-nav="overview"])').forEach(btn => {
      btn.addEventListener('click', () => showL2Detail(btn.dataset.nav));
    });
  }

  function createLessonRow(blockId, index) {
    return createStepItem(blockId, index);
  }

  function buildLessonList(sectionId) {
    return buildStepList(sectionId);
  }

  function buildCurriculumOverviewTable() {
    const rows = CURRICULUM_LEVELS.map(row => `
      <tr>
        <td class="docs-table-label">${row.level}</td>
        <td>${row.cefr}</td>
        <td>${row.age}</td>
        <td>${row.duration}</td>
        <td>${row.goal}</td>
      </tr>
    `).join('');
    return `
      <div class="docs-table-wrap">
        <table class="docs-table">
          <thead><tr>
            <th>级别</th><th>CEFR 对标</th><th>适合年龄</th><th>每课时长</th><th>核心目标</th>
          </tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
      <div class="info-callout docs-tip">
        <div class="info-callout-body">
          <p><strong>864 节体系化课程</strong> — 6 个级别，每级 144 节 / 12 单元，对标 CEFR Pre A1 – B1，覆盖 4–13 岁全龄段。</p>
          <p><strong>Learning Cycle</strong> — 每单元 12 课，包含 2 个学习循环；三阶段能力培养：打基础（L1–L2）→ 建体系（L3–L4）→ 达流利（L5–L6）。</p>
        </div>
      </div>
    `;
  }

  function buildCourseHero(sec) {
    return `
      ${buildPageTitleHeader(sec.title, sec.icon)}
      <p class="page-title-lead">${sec.lead}</p>
    `;
  }

  function styleDocsTable(table) {
    table.classList.add('docs-table');
    const wrap = table.closest('.table-scroll');
    if (wrap) {
      wrap.classList.remove('table-scroll');
      wrap.classList.add('docs-table-wrap');
    } else if (!table.closest('.docs-table-wrap')) {
      const outer = document.createElement('div');
      outer.className = 'docs-table-wrap';
      table.parentNode.insertBefore(outer, table);
      outer.appendChild(table);
    }
  }

  function transformTables(root) {
    root.querySelectorAll('.table-with-intro').forEach(wrapper => {
      const intro = wrapper.querySelector('.table-intro');
      if (intro) {
        const callout = document.createElement('div');
        callout.className = 'info-callout docs-tip';
        callout.innerHTML = `<div class="info-callout-body">${intro.innerHTML}</div>`;
        wrapper.insertBefore(callout, intro);
        intro.remove();
      }
      const table = wrapper.querySelector('table');
      if (table) styleDocsTable(table);
      wrapper.classList.remove('table-with-intro');
      if (!wrapper.classList.contains('docs-table-wrap')) wrapper.classList.add('docs-table-wrap');
    });

    root.querySelectorAll('.card-pain .table-scroll').forEach(wrapper => {
      const tbody = wrapper.querySelector('tbody');
      if (!tbody) return;
      const cards = document.createElement('div');
      cards.className = 'pain-cards';
      tbody.querySelectorAll('tr').forEach(row => {
        const cells = row.querySelectorAll('td');
        if (cells.length < 2) return;
        const card = document.createElement('div');
        card.className = 'pain-card';
        const q = cells[0].textContent.trim().replace(/^[\p{Extended_Pictographic}\uFE0F\s❓?]+/u, '');
        card.innerHTML = `<div class="pain-card-q">${q}</div><div class="pain-card-a">${cells[1].innerHTML}</div>`;
        cards.appendChild(card);
      });
      wrapper.replaceWith(cards);
    });

    root.querySelectorAll('table.kv').forEach(table => {
      if (table.closest('.card-pain') || table.classList.contains('table-compare')) return;
      if (table.classList.contains('kv-scenario')) {
        styleDocsTable(table);
        return;
      }

      const specList = document.createElement('dl');
      specList.className = 'spec-list';

      table.querySelectorAll('tr').forEach(row => {
        const cells = row.querySelectorAll('td');
        const th = row.querySelector('th');
        if (cells.length >= 2) {
          const dt = document.createElement('dt');
          dt.innerHTML = cells[0].innerHTML;
          const dd = document.createElement('dd');
          dd.innerHTML = cells[1].innerHTML;
          specList.append(dt, dd);
        } else if (th && row.children.length >= 2) {
          const dt = document.createElement('dt');
          dt.innerHTML = th.innerHTML;
          const dd = document.createElement('dd');
          dd.innerHTML = row.children[1].innerHTML;
          specList.append(dt, dd);
        }
      });

      const scroll = table.closest('.table-scroll');
      if (scroll) scroll.replaceWith(specList);
      else table.replaceWith(specList);
    });

    root.querySelectorAll('table.data').forEach(styleDocsTable);
  }

  function enhanceDetailContent(root) {
    normalizePendingContent(root);
    injectCurriculumBenchmarkChart(root);
    upgradeLevelCharts(root);
    transformTables(root);

    root.querySelectorAll('.mini-grid').forEach(grid => grid.classList.add('prose-blocks'));
    upgradeMiniMods(root);

    root.querySelectorAll('.stage-plan').forEach(plan => {
      plan.classList.add('prose-stages', 'staircase', 'staircase-3');
      plan.querySelectorAll('.stage-card').forEach((card, index) => {
        card.classList.add('staircase-step');
        card.dataset.step = String(index + 1);
        const badge = card.querySelector('.stage-badge');
        const goal = card.querySelector('.stage-goal');
        const head = card.querySelector('.stage-card-head');
        if (head) head.remove();
        if (badge && goal) {
          const h = document.createElement('h3');
          h.className = 'prose-stage-title content-card-title';
          h.textContent = `${badge.textContent} · ${goal.textContent.trim()}`;
          card.insertBefore(h, card.firstChild);
        }
        card.querySelector('.stage-badge')?.remove();
        card.querySelector('.stage-goal')?.remove();
      });
    });

    root.querySelectorAll('.compare-section').forEach(section => {
      const tbody = section.querySelector('table tbody');
      if (!tbody) return;
      const wrap = document.createElement('div');
      wrap.className = 'compare-cards';
      tbody.querySelectorAll('tr').forEach(row => {
        const cells = row.querySelectorAll('td');
        if (cells.length < 2) return;
        const card = document.createElement('div');
        card.className = 'compare-card';
        const vs = cells[0].textContent.trim().replace(/^[\p{Extended_Pictographic}\uFE0F\s🆚]+/u, '');
        card.innerHTML = `<div class="compare-card-vs">${vs}</div><div class="compare-card-us">${cells[1].innerHTML}</div>`;
        wrap.appendChild(card);
      });
      section.querySelector('.table-scroll')?.replaceWith(wrap);
    });

    root.querySelectorAll('details.drawer summary').forEach(summary => {
      if (!summary.dataset.drawerUpgraded) {
        summary.textContent = stripLeadingEmojiPrefix(summary.textContent);
      }
    });

    upgradeDrawers(root);
    upgradeTeacherTable(root);
    upgradeDinoFamilyTable(root);
    upgradeProfilePoints(root);
    upgradeExamples(root);

    root.querySelectorAll('.l2-detail-body > p:first-child, .card-inner > p:first-child').forEach(p => {
      if (p.textContent.length > 20 && !p.closest('.info-callout') && !p.classList.contains('doc-example-host') && !p.classList.contains('curriculum-lead')) {
        p.classList.add('lead-paragraph');
      }
    });

    structureDetailLayout(root);
  }

  function upgradeDinoFamilyTable(root) {
    root.querySelectorAll('.dino-family-table img.ip-thumb').forEach(img => {
      if (img.closest('.ip-thumb-btn')) return;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ip-thumb-btn btn-spring';
      btn.dataset.lightboxSrc = img.getAttribute('src') || '';
      btn.dataset.lightboxAlt = img.getAttribute('alt') || '';
      btn.setAttribute('aria-label', `放大查看：${img.getAttribute('alt') || 'IP形象'}`);
      img.parentNode.insertBefore(btn, img);
      btn.appendChild(img);
    });
  }

  function upgradeTeacherTable(root) {
    root.querySelectorAll('.teacher-table img.teacher-img').forEach(img => {
      if (img.closest('.teacher-img-btn')) return;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'teacher-img-btn btn-spring';
      btn.dataset.lightboxSrc = img.getAttribute('src') || '';
      btn.dataset.lightboxAlt = img.getAttribute('alt') || '';
      btn.setAttribute('aria-label', `放大查看：${img.getAttribute('alt') || '图片'}`);
      img.parentNode.insertBefore(btn, img);
      btn.appendChild(img);
    });
  }

  function initImageLightbox() {
    const lightbox = document.getElementById('imageLightbox');
    if (!lightbox) return;

    const imgEl = lightbox.querySelector('.image-lightbox-img');
    const captionEl = lightbox.querySelector('.image-lightbox-caption');
    const backdrop = lightbox.querySelector('.image-lightbox-backdrop');
    const closeBtn = lightbox.querySelector('.image-lightbox-close');

    function closeLightbox() {
      lightbox.classList.remove('is-open');
      lightbox.hidden = true;
      imgEl.removeAttribute('src');
      imgEl.alt = '';
      if (captionEl) captionEl.textContent = '';
      if (document.body.classList.contains('is-detail') || document.body.classList.contains('is-home')) {
        document.body.style.overflow = '';
      }
    }

    function openLightbox(src, alt) {
      if (!src) return;
      imgEl.src = src;
      imgEl.alt = alt || '';
      if (captionEl) captionEl.textContent = alt || '';
      lightbox.hidden = false;
      lightbox.classList.add('is-open');
      document.body.style.overflow = 'hidden';
      closeBtn?.focus();
    }

    document.addEventListener('click', e => {
      const btn = e.target.closest('.teacher-img-btn, .ip-thumb-btn, .level-chart-thumb');
      if (!btn) return;
      e.preventDefault();
      openLightbox(btn.dataset.lightboxSrc, btn.dataset.lightboxAlt);
    });

    closeBtn?.addEventListener('click', closeLightbox);
    backdrop?.addEventListener('click', closeLightbox);
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && lightbox.classList.contains('is-open')) closeLightbox();
    });
  }

  function mountL2Content(blockId) {
    const source = l2Blocks.get(blockId);
    if (!source || !detailBody) return;

    const sectionId = source.closest('.doc-section')?.id;
    const clone = source.cloneNode(true);
    clone.classList.add('l2-detail-article', 'is-open');
    const wrap = clone.querySelector('.l2-body-wrap');
    if (wrap) {
      wrap.style.display = 'block';
      wrap.classList.remove('l2-body-wrap');
      wrap.classList.add('l2-detail-body');
    }

    const heading = clone.querySelector('.l2-title');
    const title = getL2Title(source);
    if (heading) heading.remove();

    detailBody.innerHTML = buildPageTitleHeader(title, getL2Icon(blockId, sectionId));
    detailBody.appendChild(clone);
    enhanceDetailContent(clone);
    renderDetailL1Nav(sectionId);
    renderDetailNav(sectionId, blockId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function showHome() {
    currentSection = null;
    currentL2 = null;
    detailMode = null;
    setView('home');
    renderDetailL1Nav(null);
    renderDetailNav(null);
    setCatalogVisible(false);
    buildHomeL1Nav(null, true);
    history.replaceState({ view: 'home' }, '', location.pathname);
    updateNavActive('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function showSectionIndex(sectionId) {
    const sec = SECTIONS[sectionId];
    const section = document.getElementById(sectionId);
    if (!sec || !section) return;

    currentSection = sectionId;
    currentL2 = null;
    detailMode = 'section';
    setView('detail');
    renderDetailL1Nav(sectionId);
    renderDetailNav(sectionId, null);
    setCrumb();

    detailBody.innerHTML = `
      <div class="course-landing">
        ${buildCourseHero(sec)}
        ${sectionId === 'curriculum' ? `
          <section class="course-block">
            <h2 class="course-block-title">级别体系概览</h2>
            ${buildCurriculumOverviewTable()}
          </section>
        ` : ''}
        <section class="course-block">
          <h2 class="course-block-title">全部章节</h2>
          <p class="course-block-desc">${sectionId === 'curriculum' ? '共 8 个模块，涵盖定位、体验课、体系对标、阶段计划、课型设置、本地化、Bundle 与效果追踪。' : '按顺序阅读以下章节。'}</p>
        </section>
      </div>
    `;

    const landing = detailBody.querySelector('.course-landing');
    const block = landing.querySelector('.course-block:last-child');
    block.appendChild(buildLessonList(sectionId));

    history.replaceState({ view: 'section', section: sectionId }, '', `#${sectionId}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    updateNavActive(sectionId);
  }

  function showL2Detail(l2Id) {
    const block = l2Blocks.get(l2Id);
    if (!block) return;

    const sectionId = block.closest('.doc-section')?.id;
    const sec = sectionId ? SECTIONS[sectionId] : null;

    currentSection = sectionId;
    currentL2 = l2Id;
    detailMode = 'l2';
    setView('detail');

    const title = getL2Title(block);
    setCrumb();

    mountL2Content(l2Id);
    history.replaceState({ view: 'l2', l2: l2Id }, '', `#${l2Id}`);
    updateNavActive(l2Id);
  }

  function initSearch() {
    const searchWraps = document.querySelectorAll('.header-search-wrap');

    const render = (q, resultsEl) => {
      const query = q.trim().toLowerCase();
      if (!query) {
        resultsEl.hidden = true;
        resultsEl.innerHTML = '';
        return;
      }
      const hits = searchIndex.filter(item =>
        item.title.toLowerCase().includes(query) ||
        item.sectionTitle.toLowerCase().includes(query) ||
        item.text.toLowerCase().includes(query)
      ).slice(0, 8);

      if (!hits.length) {
        resultsEl.innerHTML = '<p class="search-empty">未找到相关内容</p>';
        resultsEl.hidden = false;
        return;
      }

      resultsEl.innerHTML = hits.map(hit => {
        return `<button type="button" class="search-hit" data-hit="${hit.id}">
          <span class="search-hit-body">
            <span class="search-hit-title">${hit.title}</span>
            <span class="search-hit-section">${hit.sectionTitle}</span>
          </span>
        </button>`;
      }).join('');
      resultsEl.hidden = false;

      resultsEl.querySelectorAll('.search-hit').forEach(btn => {
        btn.addEventListener('click', () => {
          showL2Detail(btn.dataset.hit);
          resultsEl.hidden = true;
          searchWraps.forEach(wrap => {
            const input = wrap.querySelector('.doc-search-input');
            if (input) input.value = '';
          });
        });
      });
    };

    searchWraps.forEach(wrap => {
      const searchInput = wrap.querySelector('.doc-search-input');
      const searchResults = wrap.querySelector('.search-results');
      if (!searchInput || !searchResults) return;

      let timer;
      searchInput.addEventListener('input', () => {
        clearTimeout(timer);
        timer = setTimeout(() => render(searchInput.value, searchResults), 180);
      });

      searchInput.addEventListener('focus', () => {
        if (searchInput.value.trim()) render(searchInput.value, searchResults);
      });

      searchInput.addEventListener('keydown', e => {
        if (e.key === 'Escape') {
          searchResults.hidden = true;
          searchInput.blur();
        }
      });
    });

    document.addEventListener('click', e => {
      if (!e.target.closest('.header-search-wrap')) {
        searchWraps.forEach(wrap => {
          const resultsEl = wrap.querySelector('.search-results');
          if (resultsEl) resultsEl.hidden = true;
        });
      }
    });
  }

  function handleInitialRoute() {
    const hash = location.hash.slice(1);
    if (!hash) { showHome(); return; }
    if (hash === 'catalog') { showCatalog(null); return; }
    if (l2Blocks.has(hash)) showL2Detail(hash);
    else if (SECTIONS[hash]) showSectionIndex(hash);
    else showHome();
  }

  prepareContentStore();
  buildSearchIndex();
  buildPrimaryNav();
  buildHomeL1Nav(null, true);
  initSearch();
  initSpringButtons();
  initImageLightbox();
  handleInitialRoute();

  window.addEventListener('popstate', handleInitialRoute);
  detailBack?.addEventListener('click', () => {
    showCatalog(null);
  });
  document.getElementById('brandHome')?.addEventListener('click', e => {
    e.preventDefault();
    showHome();
  });

  document.querySelectorAll('.decision-group').forEach(group => {
    group.querySelectorAll('.decision-check').forEach(box => {
      box.addEventListener('change', () => {
        if (box.checked) {
          group.querySelectorAll('.decision-check').forEach(o => { if (o !== box) o.checked = false; });
        }
      });
    });
  });

  const modal = document.getElementById('feedbackModal');
  const form = document.getElementById('feedbackForm');
  const fileInput = document.getElementById('feedbackImages');
  const preview = document.getElementById('uploadPreview');
  const msgEl = document.getElementById('feedbackMsg');
  let selectedFiles = [];

  function openModal(section) {
    const sel = document.getElementById('feedbackSection');
    if (section && sel) sel.value = section;
    else if (currentSection && SECTIONS[currentSection] && sel) sel.value = SECTIONS[currentSection].title;
    modal?.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal?.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-open-feedback]').forEach(el => {
    el.addEventListener('click', () => openModal(el.dataset.section || ''));
  });
  modal?.querySelector('.modal-close')?.addEventListener('click', closeModal);
  modal?.addEventListener('click', e => { if (e.target === modal) closeModal(); });

  function renderPreview() {
    if (!preview) return;
    preview.innerHTML = '';
    selectedFiles.forEach((f, i) => {
      const img = document.createElement('img');
      img.src = URL.createObjectURL(f);
      img.title = '点击移除';
      img.onclick = () => { selectedFiles.splice(i, 1); renderPreview(); };
      preview.appendChild(img);
    });
  }

  const zone = document.getElementById('uploadZone');
  zone?.addEventListener('click', () => fileInput?.click());
  zone?.addEventListener('dragover', e => { e.preventDefault(); zone.classList.add('dragover'); });
  zone?.addEventListener('dragleave', () => zone.classList.remove('dragover'));
  zone?.addEventListener('drop', e => {
    e.preventDefault();
    zone.classList.remove('dragover');
    selectedFiles = [...selectedFiles, ...Array.from(e.dataTransfer.files).filter(f => f.type.startsWith('image/'))].slice(0, 5);
    renderPreview();
  });
  fileInput?.addEventListener('change', () => {
    selectedFiles = [...selectedFiles, ...Array.from(fileInput.files)].slice(0, 5);
    fileInput.value = '';
    renderPreview();
  });

  const apiBase = (window.DINO_CONFIG && window.DINO_CONFIG.apiBase) || '';

  form?.addEventListener('submit', async e => {
    e.preventDefault();
    const btn = form.querySelector('.form-submit');
    const text = form.feedbackText.value.trim();
    if (!text) { msgEl.textContent = '请填写建议内容'; msgEl.className = 'form-msg err'; return; }

    btn.disabled = true;
    msgEl.textContent = '提交中…'; msgEl.className = 'form-msg';

    const fd = new FormData();
    fd.append('name', form.feedbackName.value);
    fd.append('section', form.feedbackSection.value);
    fd.append('text', text);
    selectedFiles.forEach(f => fd.append('images', f));

    try {
      const res = await fetch(`${apiBase}/api/feedback`, { method: 'POST', body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || '提交失败');
      msgEl.textContent = '感谢你的建议！我们已收到 ✓'; msgEl.className = 'form-msg ok';
      form.reset();
      selectedFiles = [];
      renderPreview();
      setTimeout(closeModal, 1800);
    } catch (err) {
      msgEl.textContent = err.message; msgEl.className = 'form-msg err';
    } finally {
      btn.disabled = false;
    }
  });
})();
