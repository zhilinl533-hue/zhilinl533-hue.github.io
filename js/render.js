// Pure rendering helpers for portfolio-site

export const I18N = {
  zh: {
    skipToContent: '跳到主要内容',
    nav: [
      { id: 'projects', label: '精选项目' },
      { id: 'archive', label: '归档' },
      { id: 'skills', label: '技能' },
      { id: 'education', label: '教育' },
      { id: 'contact', label: '联系' },
    ],
    exportPdf: '导出 PDF',
    langSwitch: 'EN',
    themeToLight: '切换到浅色模式',
    themeToDark: '切换到暗黑模式',
    statusPill: '天津理工大学 · 2027 届 · 持续构建中',
    viewProjects: '查看精选项目',
    githubProfile: 'GitHub 主页',
    copyEmail: '复制邮箱',
    emailCopied: '已复制邮箱：',
    projectsEyebrow: 'Selected Work',
    projectsTitle: '核心精选项目',
    projectsSubtitle: '仅展示经过代码审查、安全脱敏与实测验证的真实项目成果',
    archiveEyebrow: 'Archive & Labs',
    archiveTitle: '归档与课程实验',
    archiveSubtitle: '基础工程练习与算法课程记录',
    skillsEyebrow: 'Capabilities',
    skillsTitle: '技术栈与工具',
    skillsSubtitle: '依据已交付项目代码与验证环境提炼分组',
    eduEyebrow: 'Education',
    eduTitle: '教育背景',
    contactEyebrow: 'Contact',
    contactTitle: '联系与交流',
    contactDesc: '欢迎就后端开发、全栈工程、实习机会或开源项目协作联系我。',
    viewDetails: '查看详情',
    repoPrivateBadge: '仓库当前私有 · 按需开放',
    repoPublicBadge: '开源仓库 · Public',
    repoCourseBadge: '课程实验 · 不附代码',
    repoPrivateBtn: '访问仓库（私有）',
    repoPublicBtn: '查看源码',
    repoPrivateNote: '此仓库目前设为 Private；如需查阅源码，请通过邮箱联系按需开放。',
    modalBackground: '项目背景',
    modalHighlights: '核心架构与亮点',
    modalTech: '技术栈',
    modalVerify: '实测验证记录',
    modalGallery: '真实截图与架构图（点击放大）',
    modalArch: '三端隔离系统架构图',
    zoomHint: '点击预览',
    close: '关闭',
    footerLeft: '© 2026 李治霖 · Tommy',
    footerRight: '零构建纯静态站 · 数据驱动 (data/portfolio.json)',
    loadError: '加载 data/portfolio.json 失败，请通过本地 HTTP 服务或 GitHub Pages 访问。',
  },
  en: {
    skipToContent: 'Skip to main content',
    nav: [
      { id: 'projects', label: 'Projects' },
      { id: 'archive', label: 'Archive' },
      { id: 'skills', label: 'Skills' },
      { id: 'education', label: 'Education' },
      { id: 'contact', label: 'Contact' },
    ],
    exportPdf: 'Export PDF',
    langSwitch: '中',
    themeToLight: 'Switch to light theme',
    themeToDark: 'Switch to dark theme',
    statusPill: 'TUT · Class of 2027 · Open to connect',
    viewProjects: 'View Projects',
    githubProfile: 'GitHub',
    copyEmail: 'Copy Email',
    emailCopied: 'Email copied: ',
    projectsEyebrow: 'Selected Work',
    projectsTitle: 'Featured Projects',
    projectsSubtitle: 'Real engineering outcomes backed by sanitized code and verified tests',
    archiveEyebrow: 'Archive & Labs',
    archiveTitle: 'Archive & Coursework',
    archiveSubtitle: 'Foundational systems practice and algorithm lab records',
    skillsEyebrow: 'Capabilities',
    skillsTitle: 'Skills & Tooling',
    skillsSubtitle: 'Grouped directly from the stacks used across verified projects',
    eduEyebrow: 'Education',
    eduTitle: 'Education',
    contactEyebrow: 'Contact',
    contactTitle: 'Get in Touch',
    contactDesc: 'Feel free to reach out regarding backend roles, full-stack collaboration, or repository access.',
    viewDetails: 'Details',
    repoPrivateBadge: 'Private repo · On request',
    repoPublicBadge: 'Public Repository',
    repoCourseBadge: 'Coursework · No link',
    repoPrivateBtn: 'Open Repo (Private)',
    repoPublicBtn: 'View Source',
    repoPrivateNote: 'This repository is currently Private. Email me to request source access.',
    modalBackground: 'Background',
    modalHighlights: 'Architecture & Highlights',
    modalTech: 'Tech Stack',
    modalVerify: 'Verification Record',
    modalGallery: 'Real Screenshots & Diagrams (Click to zoom)',
    modalArch: 'Three-Portal System Architecture',
    zoomHint: 'Zoom',
    close: 'Close',
    footerLeft: '© 2026 Tommy (Zhilin Li)',
    footerRight: 'Zero-build static site · Powered by data/portfolio.json',
    loadError: 'Failed to load data/portfolio.json. Serve this directory over HTTP or GitHub Pages.',
  },
};

const ICONS = {
  lock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
  globe: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
  book: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
  github: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49 0-.24-.01-1.05-.01-1.9-2.78.62-3.37-1.2-3.37-1.2-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.35 1.12 2.92.85.09-.66.35-1.12.63-1.37-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.95-2.34 4.82-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.6.69.49A10.27 10.27 0 0 0 22 12.26C22 6.58 17.52 2 12 2z"/></svg>`,
  mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
  pin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
  cap: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`,
  arrowRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`,
  external: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
  sun: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
  moon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
};

export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function pick(val, lang) {
  if (val == null) return '';
  if (typeof val === 'string') return val;
  return val[lang] ?? val.zh ?? val.en ?? '';
}

export function getThemeIcon(theme) {
  return theme === 'light' ? ICONS.moon : ICONS.sun;
}

export function renderEstateArchSvg(lang) {
  const isZh = lang === 'zh';
  const labels = {
    title: isZh ? '三端隔离架构（真实代码结构）' : 'Three-Portal Architecture (Verified)',
    admin: isZh ? '管理后台' : 'Admin Portal',
    adminSub: '/admin/** · RBAC',
    owner: isZh ? '业主门户' : 'Owner Portal',
    ownerSub: '/owner/** · home_id',
    staff: isZh ? '物业员工端' : 'Staff Portal',
    staffSub: isZh ? '/staff/** · 工单流转' : '/staff/** · Work Orders',
    gate: isZh ? '会话隔离与鉴权层：LoginInterceptor + PermissionInterceptor (BCrypt)' : 'Auth & Isolation: LoginInterceptor + PermissionInterceptor (BCrypt)',
    core: isZh ? 'Spring Boot 核心业务' : 'Spring Boot Core',
    coreSub: isZh ? '房产 · 车位 · 收费 · 社区生态' : 'Estate · Parking · Billing · Forum',
    ai: isZh ? 'DeepSeek AI 助手' : 'DeepSeek AI',
    aiSub: '[[ACTION:...]]',
    pay: isZh ? '支付宝沙箱 + OCR' : 'Alipay + Plate OCR',
    paySub: isZh ? 'ZXing SVG · 计费' : 'ZXing SVG · Billing',
    db: isZh ? 'MySQL 8.0 (estatedb)  ·  MyBatis / tk.mybatis  ·  14 JUnit 测试类 (30/30 通过)' : 'MySQL 8.0 (estatedb)  ·  MyBatis / tk.mybatis  ·  14 JUnit Suites (30/30 Pass)',
  };

  return `
  <svg viewBox="0 0 560 320" role="img" aria-label="${escapeHtml(labels.title)}" xmlns="http://www.w3.org/2000/svg">
    <rect x="1" y="1" width="558" height="318" rx="12" fill="var(--arch-bg)" stroke="var(--arch-stroke)" stroke-width="1"/>
    <text x="20" y="28" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="11" letter-spacing="0.4">${escapeHtml(labels.title)}</text>

    <!-- Row 1: 3 isolated portals -->
    <g font-family="var(--font-sans)">
      <rect x="20" y="44" width="162" height="58" rx="8" fill="var(--arch-node)" stroke="var(--arch-stroke)" stroke-width="1.2"/>
      <text x="101" y="69" text-anchor="middle" fill="var(--text)" font-size="13" font-weight="600">${escapeHtml(labels.admin)}</text>
      <text x="101" y="89" text-anchor="middle" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="10">${escapeHtml(labels.adminSub)}</text>

      <rect x="199" y="44" width="162" height="58" rx="8" fill="var(--arch-node)" stroke="var(--arch-accent-stroke)" stroke-width="1.2"/>
      <text x="280" y="69" text-anchor="middle" fill="var(--text)" font-size="13" font-weight="600">${escapeHtml(labels.owner)}</text>
      <text x="280" y="89" text-anchor="middle" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="10">${escapeHtml(labels.ownerSub)}</text>

      <rect x="378" y="44" width="162" height="58" rx="8" fill="var(--arch-node)" stroke="var(--arch-stroke)" stroke-width="1.2"/>
      <text x="459" y="69" text-anchor="middle" fill="var(--text)" font-size="13" font-weight="600">${escapeHtml(labels.staff)}</text>
      <text x="459" y="89" text-anchor="middle" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="10">${escapeHtml(labels.staffSub)}</text>
    </g>

    <!-- Connectors row 1 -> 2 -->
    <g stroke="var(--arch-line)" stroke-width="1.3">
      <line x1="101" y1="102" x2="101" y2="122"/>
      <line x1="280" y1="102" x2="280" y2="122"/>
      <line x1="459" y1="102" x2="459" y2="122"/>
    </g>

    <!-- Row 2: Auth layer -->
    <rect x="20" y="122" width="520" height="36" rx="7" fill="var(--arch-accent-fill)" stroke="var(--arch-accent-stroke)" stroke-width="1"/>
    <text x="280" y="144" text-anchor="middle" fill="var(--text)" font-family="var(--font-mono)" font-size="10.2" font-weight="500">${escapeHtml(labels.gate)}</text>

    <!-- Connectors row 2 -> 3 -->
    <g stroke="var(--arch-line)" stroke-width="1.3">
      <line x1="126" y1="158" x2="126" y2="178"/>
      <line x1="305" y1="158" x2="305" y2="178"/>
      <line x1="462" y1="158" x2="462" y2="178"/>
    </g>

    <!-- Row 3: Core + AI + Pay/OCR -->
    <g font-family="var(--font-sans)">
      <rect x="20" y="178" width="212" height="58" rx="8" fill="var(--arch-node-alt)" stroke="var(--arch-stroke)" stroke-width="1.2"/>
      <text x="126" y="203" text-anchor="middle" fill="var(--text)" font-size="12.5" font-weight="600">${escapeHtml(labels.core)}</text>
      <text x="126" y="222" text-anchor="middle" fill="var(--text-muted)" font-size="10">${escapeHtml(labels.coreSub)}</text>

      <rect x="246" y="178" width="126" height="58" rx="8" fill="var(--arch-node-alt)" stroke="var(--arch-stroke)" stroke-width="1.2"/>
      <text x="309" y="203" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="600">${escapeHtml(labels.ai)}</text>
      <text x="309" y="222" text-anchor="middle" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="9.5">${escapeHtml(labels.aiSub)}</text>

      <rect x="386" y="178" width="154" height="58" rx="8" fill="var(--arch-node-alt)" stroke="var(--arch-stroke)" stroke-width="1.2"/>
      <text x="463" y="203" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="600">${escapeHtml(labels.pay)}</text>
      <text x="463" y="222" text-anchor="middle" fill="var(--text-muted)" font-size="9.5">${escapeHtml(labels.paySub)}</text>
    </g>

    <!-- Connectors row 3 -> 4 -->
    <g stroke="var(--arch-line)" stroke-width="1.3">
      <line x1="126" y1="236" x2="126" y2="256"/>
      <line x1="309" y1="236" x2="309" y2="256"/>
      <line x1="463" y1="236" x2="463" y2="256"/>
    </g>

    <!-- Row 4: Data & Tests -->
    <rect x="20" y="256" width="520" height="44" rx="8" fill="var(--arch-node)" stroke="var(--arch-stroke)" stroke-width="1.2"/>
    <text x="280" y="282" text-anchor="middle" fill="var(--text-secondary)" font-family="var(--font-mono)" font-size="10.2">${escapeHtml(labels.db)}</text>
  </svg>`;
}

export function renderVisibilityBadge(visibility, lang) {
  const t = I18N[lang];
  if (visibility === 'public') {
    return `<span class="visibility-badge is-public">${ICONS.globe}<span>${escapeHtml(t.repoPublicBadge)}</span></span>`;
  }
  if (visibility === 'coursework') {
    return `<span class="visibility-badge is-coursework">${ICONS.book}<span>${escapeHtml(t.repoCourseBadge)}</span></span>`;
  }
  return `<span class="visibility-badge is-private">${ICONS.lock}<span>${escapeHtml(t.repoPrivateBadge)}</span></span>`;
}

function renderRepoLink(repoUrl, visibility, lang, extraClass = '') {
  if (!repoUrl || visibility === 'coursework') return '';
  const t = I18N[lang];
  const label = visibility === 'public' ? t.repoPublicBtn : t.repoPrivateBtn;
  const icon = visibility === 'public' ? ICONS.github : ICONS.lock;
  return `<a class="btn btn-secondary btn-sm ${extraClass}" href="${escapeHtml(repoUrl)}" target="_blank" rel="noopener noreferrer">${icon}<span>${escapeHtml(label)}</span>${ICONS.external}</a>`;
}

export function renderPortfolio(data, lang) {
  const t = I18N[lang];
  const p = data.profile;

  const focusCards = p.focusAreas
    .map(
      (item) => `
      <div class="focus-card">
        <span class="focus-code">${escapeHtml(item.code)}</span>
        <div>
          <p class="focus-title">${escapeHtml(pick(item.title, lang))}</p>
          <p class="focus-detail">${escapeHtml(pick(item.detail, lang))}</p>
        </div>
      </div>`
    )
    .join('');

  const featuredHtml = data.featuredProjects
    .map((proj) => {
      const isArch = proj.visualType === 'architecture';
      const mediaContent = isArch
        ? `
          <div class="arch-svg-wrap">${renderEstateArchSvg(lang)}</div>
          <div class="media-caption">
            <span>${escapeHtml(pick(proj.visualNote, lang))}</span>
          </div>`
        : `
          <button type="button" class="media-frame" data-open-project="${escapeHtml(proj.id)}" aria-label="${escapeHtml(pick(proj.title, lang))} - ${escapeHtml(t.viewDetails)}">
            <img src="${escapeHtml(proj.coverImage)}" alt="${escapeHtml(pick(proj.coverAlt, lang))}" loading="lazy">
          </button>
          <div class="media-caption">
            <span>${escapeHtml(pick(proj.coverAlt, lang))}</span>
            <span>${proj.gallery.length} ${lang === 'zh' ? '张真实素材' : 'assets'}</span>
          </div>`;

      const metricsHtml = proj.metrics
        .map(
          (m) => `
          <div class="metric-box">
            <div class="metric-value">${escapeHtml(m.value)}</div>
            <div class="metric-label">${escapeHtml(pick(m.label, lang))}</div>
          </div>`
        )
        .join('');

      const tagsHtml = proj.techStack.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join('');

      return `
      <article class="project-card" id="project-${escapeHtml(proj.id)}">
        <div class="project-media">${mediaContent}</div>
        <div class="project-body">
          <div class="project-topline">
            <span class="project-index-cat">
              <span class="project-index">${escapeHtml(proj.index)}</span>
              <span>/</span>
              <span>${escapeHtml(pick(proj.category, lang))}</span>
            </span>
            ${renderVisibilityBadge(proj.repoVisibility, lang)}
          </div>
          <div>
            <h3 class="project-title">${escapeHtml(pick(proj.title, lang))}</h3>
            <p class="project-subtitle">${escapeHtml(pick(proj.subtitle, lang))}</p>
          </div>
          <p class="project-summary">${escapeHtml(pick(proj.summary, lang))}</p>
          <div class="metrics-row">${metricsHtml}</div>
          <div class="tag-list">${tagsHtml}</div>
          <p class="project-verify-print">${escapeHtml(pick(proj.verificationNote, lang))}${proj.repoUrl ? ` · ${escapeHtml(proj.repoUrl)}` : ''}</p>
          <div class="project-actions">
            <button type="button" class="btn btn-primary btn-sm" data-open-project="${escapeHtml(proj.id)}">
              <span>${escapeHtml(t.viewDetails)}</span>
              ${ICONS.arrowRight}
            </button>
            ${renderRepoLink(proj.repoUrl, proj.repoVisibility, lang)}
          </div>
        </div>
      </article>`;
    })
    .join('');

  const archiveHtml = data.archiveProjects
    .map((item) => {
      const tagsHtml = item.techStack.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join('');
      const verifyHtml = item.verificationNote
        ? `<p class="archive-note">${escapeHtml(pick(item.verificationNote, lang))}</p>`
        : '';
      return `
      <article class="archive-card">
        <div class="archive-top">
          <span class="archive-tag">${escapeHtml(pick(item.tag, lang))}</span>
          ${renderVisibilityBadge(item.repoVisibility, lang)}
        </div>
        <h3 class="archive-title">${escapeHtml(pick(item.title, lang))}</h3>
        <p class="archive-summary">${escapeHtml(pick(item.summary, lang))}</p>
        ${verifyHtml}
        <div class="archive-footer">
          <div class="tag-list">${tagsHtml}</div>
          ${renderRepoLink(item.repoUrl, item.repoVisibility, lang)}
        </div>
      </article>`;
    })
    .join('');

  const skillsHtml = data.skillGroups
    .map(
      (g) => `
      <div class="skill-card">
        <div class="skill-card-head">
          <span class="skill-index">${escapeHtml(g.index)}</span>
          <h3 class="skill-title">${escapeHtml(pick(g.title, lang))}</h3>
        </div>
        <div class="tag-list">
          ${g.skills.map((s) => `<span class="tag">${escapeHtml(s)}</span>`).join('')}
        </div>
      </div>`
    )
    .join('');

  const eduHtml = data.education
    .map(
      (e) => `
      <div class="edu-card">
        <div>
          <h3 class="edu-school">${escapeHtml(pick(e.school, lang))}</h3>
          <p class="edu-major">${escapeHtml(pick(e.major, lang))} · ${escapeHtml(pick(e.degree, lang))}</p>
          <p class="edu-notes">${escapeHtml(pick(e.notes, lang))}</p>
        </div>
        <div class="edu-badges">
          <span class="tag">${escapeHtml(pick(e.cohort, lang))}</span>
          <span class="tag">${escapeHtml(pick(e.location, lang))}</span>
        </div>
      </div>`
    )
    .join('');

  return `
  <section class="hero" id="top">
    <div class="container hero-grid">
      <div>
        <div class="status-pill">
          <span class="status-dot" aria-hidden="true"></span>
          <span>${escapeHtml(t.statusPill)}</span>
        </div>
        <h1 class="hero-title">${escapeHtml(pick(p.displayName, lang))}</h1>
        <p class="hero-role">${escapeHtml(pick(p.role, lang))}</p>
        <p class="hero-tagline">${escapeHtml(pick(p.tagline, lang))}</p>
        <p class="hero-summary">${escapeHtml(pick(p.summary, lang))}</p>
        <div class="hero-meta">
          <span class="hero-meta-item">${ICONS.cap}<span>${escapeHtml(pick(data.education[0].school, lang))} · ${escapeHtml(pick(p.graduation, lang))}</span></span>
          <span class="hero-meta-item">${ICONS.pin}<span>${escapeHtml(pick(p.location, lang))}</span></span>
          <span class="hero-meta-item">${ICONS.mail}<span>${escapeHtml(p.email)}</span></span>
        </div>
        <div class="hero-actions">
          <a class="btn btn-primary" href="#projects">
            <span>${escapeHtml(t.viewProjects)}</span>
            ${ICONS.arrowRight}
          </a>
          <a class="btn btn-secondary" href="${escapeHtml(p.github)}" target="_blank" rel="noopener noreferrer">
            ${ICONS.github}
            <span>${escapeHtml(t.githubProfile)}</span>
          </a>
          <button type="button" class="btn btn-secondary" data-copy-email="${escapeHtml(p.email)}">
            ${ICONS.mail}
            <span>${escapeHtml(t.copyEmail)}</span>
          </button>
        </div>
      </div>
      <div class="hero-panel">${focusCards}</div>
    </div>
  </section>

  <section class="section" id="projects">
    <div class="container">
      <div class="section-header">
        <div>
          <p class="section-eyebrow">${escapeHtml(t.projectsEyebrow)}</p>
          <h2 class="section-title">${escapeHtml(t.projectsTitle)}</h2>
        </div>
        <p class="section-subtitle">${escapeHtml(t.projectsSubtitle)}</p>
      </div>
      <div class="featured-list">${featuredHtml}</div>
    </div>
  </section>

  <section class="section" id="archive">
    <div class="container">
      <div class="section-header">
        <div>
          <p class="section-eyebrow">${escapeHtml(t.archiveEyebrow)}</p>
          <h2 class="section-title">${escapeHtml(t.archiveTitle)}</h2>
        </div>
        <p class="section-subtitle">${escapeHtml(t.archiveSubtitle)}</p>
      </div>
      <div class="archive-grid">${archiveHtml}</div>
    </div>
  </section>

  <section class="section" id="skills">
    <div class="container">
      <div class="section-header">
        <div>
          <p class="section-eyebrow">${escapeHtml(t.skillsEyebrow)}</p>
          <h2 class="section-title">${escapeHtml(t.skillsTitle)}</h2>
        </div>
        <p class="section-subtitle">${escapeHtml(t.skillsSubtitle)}</p>
      </div>
      <div class="skills-grid">${skillsHtml}</div>
    </div>
  </section>

  <section class="section" id="education">
    <div class="container">
      <div class="section-header">
        <div>
          <p class="section-eyebrow">${escapeHtml(t.eduEyebrow)}</p>
          <h2 class="section-title">${escapeHtml(t.eduTitle)}</h2>
        </div>
      </div>
      ${eduHtml}
    </div>
  </section>

  <section class="section" id="contact">
    <div class="container">
      <div class="contact-box">
        <div>
          <p class="section-eyebrow">${escapeHtml(t.contactEyebrow)}</p>
          <h2 class="contact-title">${escapeHtml(t.contactTitle)}</h2>
          <p class="contact-desc">${escapeHtml(t.contactDesc)}</p>
        </div>
        <div class="contact-actions">
          <a class="btn btn-primary" href="mailto:${escapeHtml(p.email)}">
            ${ICONS.mail}
            <span>${escapeHtml(p.email)}</span>
          </a>
          <button type="button" class="btn btn-secondary" data-copy-email="${escapeHtml(p.email)}">
            <span>${escapeHtml(t.copyEmail)}</span>
          </button>
          <a class="btn btn-secondary" href="${escapeHtml(p.github)}" target="_blank" rel="noopener noreferrer">
            ${ICONS.github}
            <span>${escapeHtml(p.githubHandle)}</span>
          </a>
        </div>
      </div>
    </div>
  </section>`;
}

export function renderProjectModalContent(proj, lang) {
  const t = I18N[lang];
  const metricsHtml = proj.metrics
    .map(
      (m) => `
      <div class="metric-box">
        <div class="metric-value">${escapeHtml(m.value)}</div>
        <div class="metric-label">${escapeHtml(pick(m.label, lang))}</div>
      </div>`
    )
    .join('');

  const gallerySection = proj.gallery?.length
    ? `
        <div>
          <h3 class="modal-section-title">${escapeHtml(t.modalGallery)}</h3>
          <div class="gallery-grid">
            ${proj.gallery
              .map(
                (item, idx) => `
                <button type="button" class="gallery-item ${item.type === 'diagram' ? 'is-diagram' : ''}" data-lightbox-index="${idx}">
                  <img src="${escapeHtml(item.src)}" alt="${escapeHtml(pick(item.caption, lang))}" loading="lazy">
                  <span class="gallery-caption">
                    <span>${escapeHtml(pick(item.caption, lang))}</span>
                    <span class="mono" style="font-size:0.7rem;color:var(--accent);">${escapeHtml(t.zoomHint)}</span>
                  </span>
                </button>`
              )
              .join('')}
          </div>
        </div>`
    : '';

  const archSection = proj.showArchitecture || proj.visualType === 'architecture'
    ? `
        <div>
          <h3 class="modal-section-title">${escapeHtml(t.modalArch)}</h3>
          <div class="modal-arch-box">${renderEstateArchSvg(lang)}</div>
          ${proj.visualNote ? `<p class="archive-note" style="margin-top:10px;">${escapeHtml(pick(proj.visualNote, lang))}</p>` : ''}
        </div>`
    : '';

  const visualSection = `${gallerySection}${archSection}`;

  const bodyHtml = `
    <div class="metrics-row">${metricsHtml}</div>
    <div>
      <h3 class="modal-section-title">${escapeHtml(t.modalBackground)}</h3>
      <p class="modal-text">${escapeHtml(pick(proj.background, lang))}</p>
    </div>
    <div>
      <h3 class="modal-section-title">${escapeHtml(t.modalHighlights)}</h3>
      <ul class="modal-highlights">
        ${proj.highlights.map((h) => `<li>${escapeHtml(pick(h, lang))}</li>`).join('')}
      </ul>
    </div>
    ${visualSection}
    <div>
      <h3 class="modal-section-title">${escapeHtml(t.modalTech)}</h3>
      <div class="tag-list">${proj.techStack.map((s) => `<span class="tag">${escapeHtml(s)}</span>`).join('')}</div>
    </div>
    <div>
      <h3 class="modal-section-title">${escapeHtml(t.modalVerify)}</h3>
      <div class="modal-verify">${escapeHtml(pick(proj.verificationNote, lang))}</div>
    </div>`;

  const footerNote =
    proj.repoVisibility === 'private'
      ? `<span class="private-hint">${escapeHtml(t.repoPrivateNote)}</span>`
      : `<span></span>`;

  const footerHtml = `
    ${footerNote}
    <div style="display:flex;gap:10px;flex-wrap:wrap;">
      ${renderRepoLink(proj.repoUrl, proj.repoVisibility, lang)}
      <button type="button" class="btn btn-primary btn-sm" id="modal-close-footer">${escapeHtml(t.close)}</button>
    </div>`;

  const metaHtml = `
    <span class="project-index">${escapeHtml(proj.index)}</span>
    <span>/</span>
    <span>${escapeHtml(pick(proj.category, lang))}</span>
    ${renderVisibilityBadge(proj.repoVisibility, lang)}`;

  return {
    metaHtml,
    title: pick(proj.title, lang),
    bodyHtml,
    footerHtml,
  };
}
