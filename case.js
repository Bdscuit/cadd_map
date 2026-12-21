/* ==========================================================================
   CADD 交互式知识地图 · case.js
   四个独立案例详情页共用的渲染器与图集放大交互。
   数据唯一来源：cases-data.js 中的 window.CADD_CASES / window.CADD_NODE_META / window.CADD_IMAGE_CREDITS。
   ========================================================================== */

(() => {
  'use strict';

  const cases = Array.isArray(window.CADD_CASES) ? window.CADD_CASES : [];
  const nodeMeta = window.CADD_NODE_META && typeof window.CADD_NODE_META === 'object'
    ? window.CADD_NODE_META
    : {};

  const page = document.querySelector('.case-detail[data-case-id]');
  const root = document.querySelector('#case-detail-root');
  if (!page || !root) return;

  const caseId = page.dataset.caseId;
  const item = cases.find((entry) => entry.id === caseId);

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

  const tagTones = {
    AIDD: 'aidd',
    SBDD: 'sbdd',
    Docking: 'sbdd',
    MD: 'sbdd',
    干湿闭环: 'loop'
  };

  function showMissingCase() {
    document.title = '找不到案例 · CADD 交互式知识地图';
    root.innerHTML = `
      <div class="detail-error">
        <p class="detail-kicker">CASE NOT FOUND</p>
        <h1>找不到这个案例</h1>
        <p>当前地址没有对应的案例数据。请返回案例索引查看已核对的公开文献案例。</p>
        <a class="button-quiet" href="./index.html#cases">← 返回案例索引</a>
      </div>`;
  }

  if (!item) {
    showMissingCase();
    return;
  }

  function updateTopbar() {
    const slot = document.querySelector('[data-case-slot]');
    const state = document.querySelector('[data-case-state]');
    if (slot) slot.textContent = item.slot;
    if (state) state.textContent = item.state;
  }

  function getCaseTone() {
    return tagTones[item.tags[0]] || 'overview';
  }

  /* 把完整 citation 中的 DOI 转成安全的 https://doi.org/ 链接，其余文字原样保留。 */
  function citationMarkup(citation) {
    const match = String(citation).match(/10\.\d{4,9}\/[^\s]+/);
    if (!match) return escapeHTML(citation);

    const doi = match[0].replace(/[.,;]+$/, '');
    const before = citation.slice(0, match.index);
    const after = citation.slice(match.index + doi.length);
    const href = `https://doi.org/${encodeURI(doi)}`;

    return `${escapeHTML(before)}<a class="doi-link" href="${escapeHTML(href)}" target="_blank" rel="noopener noreferrer">${escapeHTML(doi)}</a>${escapeHTML(after)}`;
  }

  function getMethodSteps() {
    return String(item.methodChain)
      .split(/\s*→\s*/)
      .map((step) => step.trim())
      .filter(Boolean);
  }

  function getFigures() {
    if (Array.isArray(item.gallery) && item.gallery.length) {
      return item.gallery.map((figure) => ({
        ...figure,
        redrawn: figure.redrawn === true,
        placeholder: figure.placeholder === true
      }));
    }

    /* 兼容旧数据：没有详情图时，才回退到索引预览并明确标成占位。 */
    const fallbackImage = item.image || item.indexImage;
    if (!fallbackImage) return [];
    return [{
      image: fallbackImage,
      imageAlt: item.imageAlt || item.indexImageAlt || '配图占位',
      figureNote: item.figureNote || item.indexFigureNote || '',
      credit: '',
      license: '',
      sourceUrl: '',
      licenseUrl: '',
      redrawn: false,
      placeholder: true,
      width: 800,
      height: 450
    }];
  }

  function getFigureKind(figure) {
    if (figure.placeholder === true) return 'placeholder';
    if (figure.redrawn === true) return 'redrawn';
    return 'original';
  }

  function figureCreditMarkup(figure) {
    const parts = [];
    if (figure.credit) {
      parts.push(`<span class="figure-credit-item"><span class="figure-meta-label">Credit</span> ${escapeHTML(figure.credit)}</span>`);
    }
    if (figure.license) {
      const licenseText = escapeHTML(figure.license);
      const licenseMarkup = figure.licenseUrl
        ? `<a href="${escapeHTML(figure.licenseUrl)}" target="_blank" rel="noopener noreferrer">${licenseText}<span aria-hidden="true"> ↗</span></a>`
        : licenseText;
      parts.push(`<span class="figure-credit-item"><span class="figure-meta-label">License</span> ${licenseMarkup}</span>`);
    }
    if (figure.sourceUrl) {
      const doi = String(figure.sourceUrl).replace(/^https?:\/\/(?:dx\.)?doi\.org\//i, '');
      parts.push(`<span class="figure-credit-item"><a href="${escapeHTML(figure.sourceUrl)}" target="_blank" rel="noopener noreferrer">DOI: ${escapeHTML(doi)}<span aria-hidden="true"> ↗</span></a></span>`);
    }
    if (!parts.length) return '';
    return `<p class="figure-credit">${parts.join('<span class="figure-meta-sep" aria-hidden="true"> · </span>')}</p>`;
  }

  function figureCaptionMarkup(figure) {
    return `<span class="gallery-caption-text">${escapeHTML(figure.figureNote || '')}</span>${figureCreditMarkup(figure)}`;
  }

  function tagsMarkup() {
    return item.tags.map((tag) => `<span class="case-tag case-tag--${tagTones[tag] || 'neutral'}">${escapeHTML(tag)}</span>`).join('');
  }

  function figuresMarkup(figures) {
    return figures.map((figure, index) => {
      const kind = getFigureKind(figure);
      const badge = kind === 'placeholder'
        ? '<span class="gallery-badge gallery-badge--placeholder">配图占位</span>'
        : kind === 'redrawn'
          ? '<span class="gallery-badge gallery-badge--redrawn">重绘示意</span>'
          : '';
      return `
      <figure class="gallery-item${index === 0 ? ' gallery-item--main' : ''}" data-figure-kind="${kind}">
        <button class="gallery-zoom" type="button" data-gallery-index="${index}" data-figure-kind="${kind}" aria-label="放大查看：${escapeHTML(figure.imageAlt)}">
          <img src="${escapeHTML(figure.image)}" width="${Number(figure.width) || 800}" height="${Number(figure.height) || 450}" loading="lazy" decoding="async" alt="${escapeHTML(figure.imageAlt)}">
          ${badge}
          <span class="gallery-zoom-hint" aria-hidden="true">点击放大</span>
        </button>
        <figcaption class="gallery-caption">${figureCaptionMarkup(figure)}</figcaption>
      </figure>`;
    }).join('');
  }

  function imageCreditsMarkup() {
    const credits = window.CADD_IMAGE_CREDITS;
    if (!credits || !Array.isArray(credits.items)) return '';
    const itemsMarkup = credits.items.map((entry) => {
      const linksMarkup = (entry.links || []).map((link) => (
        `<a href="${escapeHTML(link.href)}" target="_blank" rel="noopener noreferrer">${escapeHTML(link.label)}<span aria-hidden="true"> ↗</span></a>`
      )).join('');
      return `<li><strong>${escapeHTML(entry.label)}</strong>：${escapeHTML(entry.text)}${linksMarkup ? ` <span class="image-credit-links">${linksMarkup}</span>` : ''}</li>`;
    }).join('');
    return `
      <details class="footer-credits">
        <summary>图片来源与致谢 / Image Credits</summary>
        <div class="footer-credits-body">
          <ul>${itemsMarkup}</ul>
          <p class="footer-credits-note">${escapeHTML(credits.note)}</p>
        </div>
      </details>`;
  }

  function methodMarkup() {
    return getMethodSteps().map((step, index) => `
      <li class="method-step">
        <span class="method-index" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>
        <p>${escapeHTML(step)}</p>
      </li>`).join('');
  }

  function buildQaMarkup() {
    if (!Array.isArray(item.designQa) || item.designQa.length === 0) return '';
    return `
      <section class="detail-block detail-block--qa" aria-labelledby="qa-heading">
        <header class="detail-block-head">
          <span class="detail-block-index" aria-hidden="true">Q&amp;A</span>
          <h2 id="qa-heading">设计问答</h2>
        </header>
        <div class="qa-list">
          ${item.designQa.map((entry, index) => `
            <article class="qa-item">
              <h3 class="qa-question"><span class="qa-mark" aria-hidden="true">Q${index + 1}</span>${escapeHTML(entry.question)}</h3>
              <p class="qa-answer">${escapeHTML(entry.answer)}</p>
            </article>`).join('')}
        </div>
      </section>`;
  }

  function buildNodeLinksMarkup() {
    const links = (item.relatedNodes || [])
      .map((nodeId) => ({ nodeId, meta: nodeMeta[nodeId] }))
      .filter((entry) => entry.meta);

    if (!links.length) return '';

    return `
      <section class="detail-block" aria-labelledby="node-links-heading">
        <header class="detail-block-head">
          <span class="detail-block-index" aria-hidden="true">MAP</span>
          <h2 id="node-links-heading">关联地图节点</h2>
        </header>
        <div class="case-node-chips detail-node-chips" role="group" aria-label="关联地图节点">
          ${links.map(({ nodeId, meta }) => `
            <a class="case-node-chip" href="./index.html?focus=${encodeURIComponent(nodeId)}#knowledge-map" data-tone="${escapeHTML(meta.tone)}" aria-label="在地图中查看：${escapeHTML(meta.title)}"><span class="tone-dot" aria-hidden="true"></span>${escapeHTML(meta.title)}</a>`).join('')}
        </div>
      </section>`;
  }

  function buildFooter() {
    return `
      <footer class="case-footer">
        <div class="container">
          <div class="case-footer-nav">
            <a class="button-quiet" href="./index.html#cases"><span aria-hidden="true">←</span> 返回案例索引</a>
            <a class="button-quiet" href="./index.html#knowledge-map">打开知识地图 <span aria-hidden="true">↗</span></a>
            <a class="button-quiet" href="./glossary.html">术语表 <span aria-hidden="true">→</span></a>
          </div>
          <div class="case-footer-grid">
            <section class="case-footer-reference">
              <h2>当前案例文献</h2>
              <p>${citationMarkup(item.citation)}</p>
            </section>
            <section class="case-footer-about">
              <h2>课程设计</h2>
              <p class="case-footer-affiliation"><img class="cpu-emblem cpu-emblem--footer" src="./assets/cpu-emblem.png" width="32" height="32" alt="中国药科大学校徽" loading="lazy" decoding="async"><span>中国药科大学 · 孟目的学院（药学拔尖创新班）</span></p>
              <p class="case-footer-motto">校训 · 精业济群</p>
              <p>案例内容与文献据公开资料核对；图片按各图图注列出来源与许可，重绘示意图非原文原图。</p>
            </section>
            <section class="case-footer-links">
              <h2>相关链接</h2>
              <ul>
                <li><a href="https://www.cpu.edu.cn" target="_blank" rel="noopener noreferrer">中国药科大学官网 <span aria-hidden="true">↗</span></a></li>
                <li><a href="https://bdscuit.github.io" target="_blank" rel="noopener noreferrer">个人博客 <span aria-hidden="true">↗</span></a></li>
              </ul>
            </section>
          </div>
          ${imageCreditsMarkup()}
          <div class="case-footer-bottom">
            <p>诚信说明：不编造制作过程与测试记录，不虚构案例数据或文献，不公开真实姓名、学号、邮箱等个人隐私。</p>
            <p class="case-footer-copy">© 2026 bdscuit <span aria-hidden="true">·</span> 课程设计作品</p>
          </div>
        </div>
      </footer>`;
  }

  function renderDialog() {
    const firstFigure = figures[0];
    if (!firstFigure) return '';
    const firstKind = getFigureKind(firstFigure);
    return `
      <dialog id="gallery-dialog" class="gallery-dialog" data-figure-kind="${firstKind}" aria-labelledby="gallery-dialog-caption">
        <div class="gallery-dialog-panel">
          <button class="gallery-dialog-close" type="button" aria-label="关闭大图">×</button>
          <figure class="gallery-dialog-figure">
            <img id="gallery-dialog-image" src="${escapeHTML(firstFigure.image)}" width="${Number(firstFigure.width) || 800}" height="${Number(firstFigure.height) || 450}" loading="lazy" decoding="async" alt="${escapeHTML(firstFigure.imageAlt)}">
            <figcaption id="gallery-dialog-caption">${figureCaptionMarkup(firstFigure)}</figcaption>
          </figure>
        </div>
      </dialog>`;
  }

  document.title = `${item.slot}｜${item.title} · CADD 交互式知识地图`;
  const description = document.querySelector('meta[name="description"]');
  if (description) description.setAttribute('content', item.summaryProblem);
  page.dataset.tone = getCaseTone();
  updateTopbar();

  const figures = getFigures();
  const figuresHTML = figuresMarkup(figures);
  const relatedNodesMarkup = buildNodeLinksMarkup();
  const titleParts = String(item.title).split('：');
  const titleMarkup = titleParts.length > 1
    ? `<span class="detail-title-subject">${escapeHTML(titleParts[0])}：</span><span class="detail-title-topic">${escapeHTML(titleParts.slice(1).join('：'))}</span>`
    : escapeHTML(item.title);

  root.innerHTML = `
    <article class="container case-article" aria-labelledby="detail-title">
      <header class="detail-hero">
        <p class="detail-kicker">EVIDENCE FILE / ${escapeHTML(item.slot)}</p>
        <h1 id="detail-title" class="detail-title">${titleMarkup}</h1>
        <div class="detail-tags">${tagsMarkup()}</div>
        <div class="detail-problem">
          <p class="detail-problem-label"><span class="problem-mark" aria-hidden="true">?</span>卡在哪</p>
          <p>${escapeHTML(item.problem)}</p>
        </div>
      </header>

      <section class="detail-gallery" aria-labelledby="gallery-heading">
        <header class="detail-section-heading">
          <p class="detail-kicker">FIGURES / 图示与证据</p>
          <h2 id="gallery-heading">先看图，再读证据</h2>
          <p class="detail-lead">图源与许可见各图图注；CC 原图整图保持原样，重绘为教学示意。点击可放大查看，按 Esc 或点击遮罩关闭。</p>
        </header>
        <div class="figure-gallery">${figuresHTML}</div>
      </section>

      <div class="detail-blocks">
        <section class="detail-block" aria-labelledby="method-heading">
          <header class="detail-block-head">
            <span class="detail-block-index" aria-hidden="true">01</span>
            <h2 id="method-heading">怎么做</h2>
          </header>
          <ol class="method-timeline">${methodMarkup()}</ol>
        </section>

        <section class="detail-block" aria-labelledby="result-heading">
          <header class="detail-block-head">
            <span class="detail-block-index" aria-hidden="true">02</span>
            <h2 id="result-heading">关键结果</h2>
          </header>
          <p class="result-text">${escapeHTML(item.conclusion)}</p>
          <ul class="key-data detail-key-data" aria-label="关键数据">${item.keyData.map((value) => `<li>${escapeHTML(value)}</li>`).join('')}</ul>
        </section>

        <section class="case-limitation detail-limitation" aria-labelledby="limitation-heading">
          <h2 class="case-limitation-label" id="limitation-heading">别忽略</h2>
          <p>${escapeHTML(item.limitation)}</p>
        </section>

        ${buildQaMarkup()}

        <section class="detail-block" aria-labelledby="citation-heading">
          <header class="detail-block-head">
            <span class="detail-block-index" aria-hidden="true">REF</span>
            <h2 id="citation-heading">文献</h2>
          </header>
          <p class="detail-citation">${citationMarkup(item.citation)}</p>
        </section>

        ${relatedNodesMarkup}
      </div>
    </article>
    ${renderDialog()}
    ${buildFooter()}`;

  const dialog = root.querySelector('#gallery-dialog');
  const dialogImage = root.querySelector('#gallery-dialog-image');
  const dialogCaption = root.querySelector('#gallery-dialog-caption');
  const dialogClose = root.querySelector('.gallery-dialog-close');
  let lastGalleryTrigger = null;

  if (dialog && dialogImage && dialogCaption && dialogClose && typeof dialog.showModal === 'function') {
    root.querySelectorAll('.gallery-zoom').forEach((button) => {
      button.addEventListener('click', () => {
        const figure = figures[Number(button.dataset.galleryIndex)];
        if (!figure) return;
        lastGalleryTrigger = button;
        dialogImage.src = figure.image;
        dialogImage.alt = figure.imageAlt;
        dialogImage.setAttribute('width', Number(figure.width) || 800);
        dialogImage.setAttribute('height', Number(figure.height) || 450);
        dialog.dataset.figureKind = getFigureKind(figure);
        dialogCaption.innerHTML = figureCaptionMarkup(figure);
        document.documentElement.classList.add('dialog-open');
        dialog.showModal();
        dialogClose.focus();
      });
    });

    dialogClose.addEventListener('click', () => dialog.close());

    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });

    dialog.addEventListener('close', () => {
      document.documentElement.classList.remove('dialog-open');
      lastGalleryTrigger?.focus();
    });
  }
})();
