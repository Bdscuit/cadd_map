/* ==========================================================================
   CADD 交互式知识地图 · glossary.js
   读取 window.CADD_GLOSSARY / window.CADD_GLOSSARY_NODE_META / window.CADD_CASES，
   渲染术语卡，并处理搜索、分类筛选、空状态与清空操作。
   ========================================================================== */

(() => {
  'use strict';

  const terms = Array.isArray(window.CADD_GLOSSARY) ? window.CADD_GLOSSARY : [];
  const nodeMeta = window.CADD_GLOSSARY_NODE_META && typeof window.CADD_GLOSSARY_NODE_META === 'object'
    ? window.CADD_GLOSSARY_NODE_META
    : {};
  const cases = Array.isArray(window.CADD_CASES) ? window.CADD_CASES : [];
  const caseById = new Map(cases.map((entry) => [entry.id, entry]));
  const categories = ['全部', '方法类别', '计算与模拟', '配体与成药性', '流程与案例', '数据格式'];

  const list = document.querySelector('#glossary-list');
  const form = document.querySelector('#glossary-search-form');
  const searchInput = document.querySelector('#glossary-search');
  const filterGroup = document.querySelector('#glossary-categories');
  const status = document.querySelector('#glossary-status');
  const empty = document.querySelector('#glossary-empty');
  const emptyMessage = document.querySelector('#glossary-empty-message');
  const clearButton = document.querySelector('#glossary-clear');
  const emptyClear = document.querySelector('#glossary-empty-clear');

  if (!list || !form || !searchInput || !filterGroup || !status || !empty) return;

  const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (character) => {
    switch (character) {
      case '&': return '&amp;';
      case '<': return '&lt;';
      case '>': return '&gt;';
      case '"': return '&quot;';
      case "'": return '&#39;';
      default: return character;
    }
  });

  const normalize = (value) => String(value ?? '')
    .normalize('NFKC')
    .toLocaleLowerCase('zh-CN')
    .replace(/[\s\-–—_/\\()（）[\]【】·.,，。:：]+/g, '');

  const searchTokens = (value) => String(value ?? '')
    .normalize('NFKC')
    .toLocaleLowerCase('zh-CN')
    .split(/[\s\-–—_/\\()（）[\]【】·.,，。:：]+/)
    .filter(Boolean);

  const state = {
    query: '',
    category: '全部'
  };

  function searchText(entry) {
    return normalize([
      entry.term,
      entry.zh,
      entry.en,
      ...(Array.isArray(entry.aliases) ? entry.aliases : [])
    ].join(' '));
  }

  function nodeChipMarkup(nodeId) {
    const meta = nodeMeta[nodeId] || { title: nodeId, tone: 'overview' };
    return `
      <a class="case-node-chip glossary-node-chip" href="./index.html?focus=${encodeURIComponent(nodeId)}#knowledge-map" data-tone="${escapeHTML(meta.tone)}" aria-label="在地图中查看：${escapeHTML(meta.title)}">
        <span class="tone-dot" aria-hidden="true"></span>${escapeHTML(meta.title)}
      </a>`;
  }

  function caseLinkMarkup(caseId) {
    const entry = caseById.get(caseId);
    const fallbackTitle = String(caseId).replace(/^case-/, '');
    const shortTitle = entry ? String(entry.title).split('：')[0] : fallbackTitle;
    const label = entry ? `${entry.slot} · ${shortTitle}` : fallbackTitle;
    return `
      <a class="glossary-case-link" href="./${encodeURIComponent(caseId)}.html">
        <span>${escapeHTML(label)}</span><span aria-hidden="true">→</span>
      </a>`;
  }

  function cardMarkup(entry) {
    const showZh = entry.zh && entry.zh !== entry.term;
    const nodeChips = Array.isArray(entry.nodes) ? entry.nodes : [];
    const caseLinks = Array.isArray(entry.cases) ? entry.cases : [];
    return `
      <article class="glossary-card" id="term-${escapeHTML(entry.id)}" aria-labelledby="term-${escapeHTML(entry.id)}-title" data-category="${escapeHTML(entry.category)}" data-search="${escapeHTML(searchText(entry))}" data-tokens="${escapeHTML(searchTokens([entry.term, entry.zh, entry.en, ...(Array.isArray(entry.aliases) ? entry.aliases : [])].join(' ')).join(' '))}">
        <header class="glossary-card-head">
          <div class="glossary-term-wrap">
            <h2 class="glossary-term" id="term-${escapeHTML(entry.id)}-title">${escapeHTML(entry.term)}</h2>
            ${showZh ? `<span class="glossary-zh">${escapeHTML(entry.zh)}</span>` : ''}
          </div>
          <span class="glossary-category">${escapeHTML(entry.category)}</span>
        </header>
        ${entry.en ? `<p class="glossary-en">${escapeHTML(entry.en)}</p>` : ''}
        <p class="glossary-definition">${escapeHTML(entry.definition)}</p>
        <div class="glossary-boundary">
          <span class="glossary-boundary-label">边界 / 常见误解</span>
          <p>${escapeHTML(entry.boundary)}</p>
        </div>
        <div class="glossary-related">
          <section class="glossary-related-group" aria-label="${escapeHTML(entry.term)} 的关联地图节点">
            <h3>关联地图节点</h3>
            <div class="case-node-chips glossary-node-chips">${nodeChips.length ? nodeChips.map(nodeChipMarkup).join('') : '<span class="glossary-none">暂无关联节点</span>'}</div>
          </section>
          <section class="glossary-related-group" aria-label="${escapeHTML(entry.term)} 的相关案例">
            <h3>相关案例</h3>
            <div class="glossary-case-links">${caseLinks.length ? caseLinks.map(caseLinkMarkup).join('') : '<span class="glossary-none">暂未关联直接案例</span>'}</div>
          </section>
        </div>
      </article>`;
  }

  function renderCategories() {
    filterGroup.innerHTML = categories.map((category) => `
      <button class="glossary-filter-button" type="button" data-glossary-category="${escapeHTML(category)}" aria-pressed="${category === state.category}">${escapeHTML(category)}</button>`).join('');
  }

  function setClearState() {
    const disabled = !state.query.trim() && state.category === '全部';
    if (clearButton) clearButton.disabled = disabled;
    if (emptyClear) emptyClear.disabled = disabled;
  }

  function applyFilters() {
    const needle = normalize(state.query.trim());
    let visible = 0;
    list.querySelectorAll('.glossary-card').forEach((card) => {
      const inCategory = state.category === '全部' || card.dataset.category === state.category;
      const shortLatin = /^[a-z0-9]+$/.test(needle) && needle.length <= 2;
      const matches = !needle || (shortLatin
        ? card.dataset.tokens.split(' ').includes(needle)
        : card.dataset.search.includes(needle));
      const show = inCategory && matches;
      card.hidden = !show;
      if (show) visible += 1;
    });

    list.hidden = visible === 0;
    empty.hidden = visible !== 0;
    status.textContent = `显示 ${visible} / ${terms.length} 个术语`;
    if (!visible) {
      const query = state.query.trim();
      if (emptyMessage) {
        emptyMessage.textContent = query
          ? `没有找到与“${query}”匹配的术语。可以换中文、英文全称、缩写或别名搜索。`
          : '当前分类暂无可显示的术语，请切换分类。';
      }
    }
    filterGroup.querySelectorAll('.glossary-filter-button').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.glossaryCategory === state.category));
    });
    setClearState();
  }

  function clearFilters({ focusSearch = false } = {}) {
    state.query = '';
    state.category = '全部';
    searchInput.value = '';
    applyFilters();
    if (focusSearch) searchInput.focus();
  }

  renderCategories();
  list.innerHTML = terms.map(cardMarkup).join('');
  applyFilters();

  searchInput.addEventListener('input', () => {
    state.query = searchInput.value;
    applyFilters();
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    state.query = searchInput.value;
    applyFilters();
  });

  searchInput.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && searchInput.value) {
      event.preventDefault();
      state.query = '';
      searchInput.value = '';
      applyFilters();
    }
  });

  filterGroup.addEventListener('click', (event) => {
    const button = event.target.closest('[data-glossary-category]');
    if (!button) return;
    state.category = button.dataset.glossaryCategory;
    applyFilters();
  });

  clearButton?.addEventListener('click', () => clearFilters({ focusSearch: true }));
  emptyClear?.addEventListener('click', () => clearFilters({ focusSearch: true }));
})();
