/**
 * Karma Compass — Dashboard Controller
 * Handles filters, KPI context, priority signals, AI workflow actions,
 * trust/sync UI, URL state, and Chart.js instances.
 */

(function () {
  'use strict';

  // ==================== STATE ====================
  const state = {
    resort: 'all',
    tier: 'all',
    dateRange: '30d',
  };

  // Tracks approved/in-review insight IDs (persists in sessionStorage)
  const insightStatuses = loadInsightStatuses();

  // Previous KPI values for morph animation (not from-zero on filter change)
  const lastKpiValues = {};

  let hasInitialAnimated = false;
  let chartsInitialized = false;
  let briefingAnimToken = 0;
  let lastSyncTime = new Date();

  const charts = {};

  Chart.defaults.color = 'rgba(255, 255, 255, 0.35)';
  Chart.defaults.borderColor = 'rgba(255, 255, 255, 0.04)';
  Chart.defaults.font.family = "'Inter', -apple-system, sans-serif";

  const GOLD = 'rgba(212, 175, 55, 0.75)';
  const GOLD_FILL = 'rgba(212, 175, 55, 0.06)';
  const GOLD_PALETTE = [
    'rgba(212, 175, 55, 0.7)',
    'rgba(212, 175, 55, 0.5)',
    'rgba(212, 175, 55, 0.35)',
    'rgba(212, 175, 55, 0.22)',
    'rgba(212, 175, 55, 0.15)',
  ];

  // ==================== DOM REFERENCES ====================
  const els = {
    filterResort: document.getElementById('filterResort'),
    filterTier: document.getElementById('filterTier'),
    filterDate: document.getElementById('filterDate'),
    filterContext: document.getElementById('filterContext'),
    execGreeting: document.getElementById('execGreeting'),
    execHeadline: document.getElementById('execHeadline'),
    execBullets: document.getElementById('execBullets'),
    execNextStep: document.getElementById('execNextStep'),
    briefingTimestamp: document.getElementById('briefingTimestamp'),
    briefingScope: document.getElementById('briefingScope'),
    execContent: document.querySelector('.executive-summary__content'),
    kpiGrid: document.getElementById('kpiGrid'),
    aiInsightsBody: document.getElementById('aiInsightsBody'),
    activityTimeline: document.getElementById('activityTimeline'),
    propertiesGrid: document.getElementById('propertiesGrid'),
    prioritiesGrid: document.getElementById('prioritiesGrid'),
    prioritiesCount: document.getElementById('prioritiesCount'),
    todaysPrioritiesGrid: document.getElementById('todaysPrioritiesGrid'),
    currentTime: document.getElementById('currentTime'),
    lastSynced: document.getElementById('lastSynced'),
    btnRefresh: document.getElementById('btnRefresh'),
  };

  // ==================== INITIALIZATION ====================
  function init() {
    loadStateFromURL();
    populateFilters();
    bindEvents();
    startClock();
    refreshDashboard(true);
    initScrollReveal();
    initAIAssistant();
  }

  function populateFilters() {
    KARMA_DATA.resorts.forEach((r) => els.filterResort.add(new Option(r.name, r.id)));
    KARMA_DATA.tiers.forEach((t) => els.filterTier.add(new Option(t.name, t.id)));
    KARMA_DATA.dateRanges.forEach((d) => els.filterDate.add(new Option(d.name, d.id)));

    els.filterResort.value = state.resort;
    els.filterTier.value = state.tier;
    els.filterDate.value = state.dateRange;
  }

  function bindEvents() {
    els.filterResort.addEventListener('change', () => {
      state.resort = els.filterResort.value;
      syncURL();
      refreshDashboard();
    });
    els.filterTier.addEventListener('change', () => {
      state.tier = els.filterTier.value;
      syncURL();
      refreshDashboard();
    });
    els.filterDate.addEventListener('change', () => {
      state.dateRange = els.filterDate.value;
      syncURL();
      refreshDashboard();
    });

    els.btnRefresh.addEventListener('click', () => refreshData());
  }

  // ==================== URL STATE PERSISTENCE ====================
  function loadStateFromURL() {
    const params = new URLSearchParams(window.location.search);
    if (params.has('resort')) state.resort = params.get('resort');
    if (params.has('tier')) state.tier = params.get('tier');
    if (params.has('date')) state.dateRange = params.get('date');
  }

  function syncURL() {
    const params = new URLSearchParams();
    if (state.resort !== 'all') params.set('resort', state.resort);
    if (state.tier !== 'all') params.set('tier', state.tier);
    if (state.dateRange !== '30d') params.set('date', state.dateRange);
    const qs = params.toString();
    const url = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
    history.replaceState(null, '', url);
  }

  // ==================== INSIGHT STATUS PERSISTENCE ====================
  function loadInsightStatuses() {
    try {
      return JSON.parse(sessionStorage.getItem('karma_insight_status') || '{}');
    } catch {
      return {};
    }
  }

  function saveInsightStatuses() {
    sessionStorage.setItem('karma_insight_status', JSON.stringify(insightStatuses));
  }

  function setInsightStatus(id, status) {
    insightStatuses[id] = status;
    saveInsightStatuses();
    updateAIInsights();
  }

  // ==================== CLOCK & SYNC ====================
  function startClock() {
    function tick() {
      const now = new Date();
      els.currentTime.textContent = now.toLocaleTimeString('en-US', {
        hour: '2-digit', minute: '2-digit', hour12: true,
      });
      els.currentTime.setAttribute('datetime', now.toISOString());
      updateSyncLabel();
    }
    tick();
    setInterval(tick, 1000);
  }

  function updateSyncLabel() {
    const diff = Math.floor((Date.now() - lastSyncTime.getTime()) / 1000);
    if (diff < 10) els.lastSynced.textContent = 'Updated just now';
    else if (diff < 60) els.lastSynced.textContent = `Updated ${diff}s ago`;
    else els.lastSynced.textContent = `Updated ${Math.floor(diff / 60)}m ago`;
  }

  function refreshData() {
    els.btnRefresh.classList.add('syncing');
    els.lastSynced.textContent = 'Updating…';

    setTimeout(() => {
      lastSyncTime = new Date();
      els.btnRefresh.classList.remove('syncing');
      refreshDashboard();
    }, 900);
  }

  function getGreeting() {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning, Richards';
    if (hour < 17) return 'Good afternoon, Richards';
    return 'Good evening, Richards';
  }

  // ==================== DASHBOARD REFRESH ====================
  function refreshDashboard(isInitial) {
    updatePriorities();
    updateTodaysPriorities();
    updateExecutiveSummary(isInitial);
    updateFilterContext();
    updateKPIs(isInitial);
    updateCharts(isInitial);
    updateAIInsights();
    updateTimeline();
    updateProperties();
    syncPropertyCardHighlight();

    if (isInitial) {
      els.briefingTimestamp.textContent = 'Just now';
      lastSyncTime = new Date();
    }
  }

  // ==================== PRIORITY SIGNALS ====================
  function updatePriorities() {
    const priorities = getPriorities(state.resort);
    els.prioritiesCount.textContent = priorities.length > 0 ? `· ${priorities.length}` : '';

    els.prioritiesGrid.innerHTML = priorities.map((p) => `
      <button type="button" class="priority-card glass-card glass-card--interactive priority-card--${p.severity}" data-resort="${p.resort}" role="listitem"${p.resort && p.resort !== 'all' ? ` aria-label="${p.title}. ${p.detail}. Filter to ${KARMA_DATA.resorts.find((r) => r.id === p.resort)?.name || p.resort}."` : ''}>
        <span class="priority-card__severity">${getSeverityLabel(p.severity)}</span>
        <h3 class="priority-card__title">${p.title}</h3>
        <p class="priority-card__detail">${p.detail}</p>
        <div class="priority-card__footer">
          <span class="priority-card__owner">${p.owner}</span>
          <span class="priority-card__deadline">${p.deadline}</span>
        </div>
      </button>
    `).join('');

    els.prioritiesGrid.querySelectorAll('.priority-card').forEach((card) => {
      card.addEventListener('click', () => {
        const resort = card.dataset.resort;
        if (resort && resort !== 'all') {
          state.resort = resort;
          els.filterResort.value = resort;
          syncURL();
          refreshDashboard();
        }
      });
    });
  }

  function getSeverityLabel(severity) {
    return { critical: 'Critical', watch: 'Monitoring', opportunity: 'Opportunity' }[severity] || severity;
  }

  // ==================== TODAY'S PRIORITIES ====================
  function updateTodaysPriorities() {
    const items = getTodaysPriorities(state.resort);

    els.todaysPrioritiesGrid.innerHTML = items.map((item) => {
      const actionRow = item.action
        ? `<div class="priority-item__row">
             <span class="priority-item__label">Suggested action</span>
             <span class="priority-item__value priority-item__value--action">${item.action}</span>
           </div>`
        : '';

      return `
        <article class="priority-item">
          <div class="priority-item__top">
            <span class="priority-item__indicator priority-item__indicator--${item.severity}" aria-hidden="true"></span>
            <h3 class="priority-item__name">${item.title}</h3>
          </div>
          <div class="priority-item__rows">
            <div class="priority-item__row">
              <span class="priority-item__label">Severity</span>
              <span class="priority-item__value priority-item__value--${item.severity}">${item.severityLabel}</span>
            </div>
            ${actionRow}
          </div>
        </article>
      `;
    }).join('');
  }

  // ==================== EXECUTIVE BRIEFING (AI-generated) ====================
  function updateExecutiveSummary(isInitial) {
    const briefing = generateExecutiveBriefing(state.resort, state.tier, state.dateRange);
    els.execGreeting.textContent = getGreeting();

    if (isInitial) {
      renderBriefing(briefing, true);
      return;
    }

    const token = ++briefingAnimToken;
    els.execContent.classList.add('briefing-exit');
    els.execContent.classList.remove('briefing-enter');

    window.setTimeout(() => {
      if (token !== briefingAnimToken) return;
      renderBriefing(briefing, false);
      els.execContent.classList.remove('briefing-exit');
      els.execContent.classList.add('briefing-enter');
      window.setTimeout(() => els.execContent.classList.remove('briefing-enter'), 480);
    }, 260);
  }

  function renderBriefing(briefing, isInitial) {
    els.briefingScope.textContent = briefing.scope;
    els.execHeadline.textContent = briefing.headline;
    els.execBullets.innerHTML = briefing.bullets
      .map((b, i) => `<li class="briefing-line" style="--line-delay: ${isInitial ? 0.18 + i * 0.07 : i * 0.06}s">${b}</li>`)
      .join('');
    els.execNextStep.textContent = briefing.nextStep;
    els.briefingTimestamp.textContent = new Date().toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
  }

  function updateFilterContext() {
    const resortName = KARMA_DATA.resorts.find((r) => r.id === state.resort)?.name || 'All Resorts';
    const tierName = KARMA_DATA.tiers.find((t) => t.id === state.tier)?.name || 'All Tiers';
    const dateName = KARMA_DATA.dateRanges.find((d) => d.id === state.dateRange)?.name || 'Last 30 Days';

    els.filterContext.textContent = `${resortName} · ${tierName} · ${dateName}`;
  }

  // ==================== KPIs WITH CONTEXT ====================
  function updateKPIs(isInitial) {
    const kpis = getFilteredKPIs(state.resort, state.tier, state.dateRange);
    const context = getKPIContext(state.resort);

    if (!isInitial) els.kpiGrid.classList.add('kpi-morphing');

    els.kpiGrid.querySelectorAll('[data-kpi]').forEach((el) => {
      const key = el.dataset.kpi;
      const format = el.dataset.format;
      const target = kpis[key];
      const from = hasInitialAnimated ? (lastKpiValues[key] ?? target) : 0;

      animateCounter(el, from, target, format, isInitial && !hasInitialAnimated);
      lastKpiValues[key] = target;

      const ctxEl = els.kpiGrid.querySelector(`[data-kpi-context="${key}"]`);
      if (ctxEl && context[key]) {
        ctxEl.innerHTML = renderKPIContext(context[key], key);
      }
    });

    if (isInitial) hasInitialAnimated = true;
    else window.setTimeout(() => els.kpiGrid.classList.remove('kpi-morphing'), 500);
  }

  function renderKPIContext(ctx, key) {
    const deltaClass = ctx.positive ? 'up' : 'down';
    const deltaText = formatDelta(ctx, key);
    let html = `<span class="kpi-delta kpi-delta--${deltaClass}">${deltaText} ${ctx.deltaLabel}</span>`;

    if (ctx.target != null) {
      if (key === 'satisfactionScore') html += `<span class="kpi-target">Target ${ctx.target}/5</span>`;
      else if (key === 'avgStayDuration') html += `<span class="kpi-target">Target ${ctx.target} nights</span>`;
      else if (key === 'occupancy') html += `<span class="kpi-target">Target ${ctx.target}%</span>`;
    }
    return html;
  }

  function formatDelta(ctx, key) {
    const sign = ctx.delta >= 0 ? '+' : '';
    if (key === 'satisfactionScore') return `${sign}${ctx.delta} pts`;
    if (key === 'avgStayDuration') return `${sign}${ctx.delta} nights`;
    return `${sign}${ctx.delta}%`;
  }

  function animateCounter(el, from, target, format, animateFromZero) {
    const label = el.getAttribute('aria-label') || '';

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const formatted = formatKPIValue(target, format);
      el.textContent = formatted;
      el.classList.add('is-ready');
      if (label) el.setAttribute('aria-label', `${label}: ${formatted}`);
      return;
    }

    const duration = animateFromZero ? 1000 : 520;
    const startVal = animateFromZero ? 0 : from;
    const start = performance.now();

    if (el._animFrame) cancelAnimationFrame(el._animFrame);

    if (animateFromZero) el.classList.remove('is-ready');
    else el.classList.add('is-ready');

    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = startVal + (target - startVal) * eased;
      const formatted = formatKPIValue(current, format);
      el.textContent = formatted;
      if (label) el.setAttribute('aria-label', `${label}: ${formatted}`);

      if (progress < 1) {
        el._animFrame = requestAnimationFrame(step);
      } else {
        el.classList.remove('kpi-counting');
        el.classList.add('is-ready');
        if (label) el.setAttribute('aria-label', `${label}: ${formatKPIValue(target, format)}`);
      }
    }

    el.classList.add('kpi-counting');
    el._animFrame = requestAnimationFrame(step);
  }

  function formatKPIValue(value, format) {
    switch (format) {
      case 'percent': return (Math.round(value * 10) / 10).toFixed(1) + '%';
      case 'compact': return formatCompactNumber(Math.round(value));
      case 'nights': return (Math.round(value * 10) / 10).toFixed(1);
      case 'score': return (Math.round(value * 10) / 10).toFixed(1);
      default: return Math.round(value).toLocaleString();
    }
  }

  function formatCompactNumber(num) {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(0) + 'K';
    return num.toLocaleString();
  }

  // ==================== CHARTS ====================
  const CHART_ANIM = { duration: 720, easing: 'easeOutQuart' };

  function updateCharts(isInitial) {
    const grid = document.querySelector('.charts-grid');
    const run = () => {
      upsertMembershipGrowthChart();
      upsertBookingsByResortChart();
      upsertOccupancyTrendChart();
      upsertTierDistributionChart();
      chartsInitialized = true;
    };

    if (isInitial || !chartsInitialized) {
      run();
      return;
    }

    grid?.classList.add('charts-fade');
    window.setTimeout(() => {
      run();
      grid?.classList.remove('charts-fade');
      grid?.classList.add('charts-enter');
      window.setTimeout(() => grid?.classList.remove('charts-enter'), 400);
    }, 160);
  }

  function upsertMembershipGrowthChart() {
    const ctx = document.getElementById('chartMembershipGrowth');
    const data = getFilteredMembershipGrowth(state.resort, state.dateRange);
    if (charts.membershipGrowth) {
      charts.membershipGrowth.data.labels = data.labels;
      charts.membershipGrowth.data.datasets[0].data = data.data;
      charts.membershipGrowth.update('active');
      return;
    }
    createMembershipGrowthChart();
  }

  function upsertBookingsByResortChart() {
    const source = KARMA_DATA.bookingsByResort;
    let labels, values, colors;
    if (state.resort === 'all') {
      labels = source.labels;
      values = source.data;
      colors = GOLD_PALETTE.slice(0, values.length);
    } else {
      const idx = source.labels.findIndex((l) => l.toLowerCase() === state.resort);
      labels = [source.labels[idx] || state.resort];
      values = [source.data[idx] || 0];
      colors = [GOLD];
    }

    if (charts.bookingsByResort && charts.bookingsByResort.data.labels.length === labels.length) {
      charts.bookingsByResort.data.labels = labels;
      charts.bookingsByResort.data.datasets[0].data = values;
      charts.bookingsByResort.data.datasets[0].backgroundColor = colors;
      charts.bookingsByResort.update('active');
      return;
    }
    destroyChart('bookingsByResort');
    createBookingsByResortChart();
  }

  function upsertOccupancyTrendChart() {
    if (charts.occupancyTrend) {
      const data = getFilteredOccupancyTrend(state.resort, state.dateRange);
      charts.occupancyTrend.data.labels = data.labels;
      charts.occupancyTrend.data.datasets[0].data = data.data;
      charts.occupancyTrend.update('active');
      return;
    }
    createOccupancyTrendChart();
  }

  function upsertTierDistributionChart() {
    const data = getFilteredTierDistribution(state.resort, state.tier);
    if (charts.tierDistribution && charts.tierDistribution.data.labels.length === data.labels.length) {
      charts.tierDistribution.data.labels = data.labels;
      charts.tierDistribution.data.datasets[0].data = data.data;
      charts.tierDistribution.data.datasets[0].backgroundColor = GOLD_PALETTE.slice(0, data.labels.length);
      charts.tierDistribution.update('active');
      return;
    }
    destroyChart('tierDistribution');
    createTierDistributionChart();
  }

  function destroyChart(key) {
    if (charts[key]) { charts[key].destroy(); charts[key] = null; }
  }

  function getTooltipConfig() {
    return {
      backgroundColor: 'rgba(12, 12, 12, 0.94)',
      titleColor: 'rgba(255, 255, 255, 0.7)',
      bodyColor: 'rgba(255, 255, 255, 0.5)',
      borderColor: 'rgba(255, 255, 255, 0.08)',
      borderWidth: 1,
      padding: 10,
      cornerRadius: 8,
      titleFont: { weight: '500', size: 11, family: "'Inter', sans-serif" },
      bodyFont: { size: 11, family: "'Inter', sans-serif" },
    };
  }

  function createMembershipGrowthChart() {
    const ctx = document.getElementById('chartMembershipGrowth');
    const data = getFilteredMembershipGrowth(state.resort, state.dateRange);
    charts.membershipGrowth = new Chart(ctx, {
      type: 'line',
      data: {
        labels: data.labels,
        datasets: [{
          label: 'Members', data: data.data,
          borderColor: GOLD, backgroundColor: GOLD_FILL,
          borderWidth: 1.5, fill: true, tension: 0.35,
          pointRadius: 0, pointHoverRadius: 4,
          pointBackgroundColor: GOLD, pointBorderColor: 'transparent',
        }],
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        animation: CHART_ANIM,
        plugins: { legend: { display: false }, tooltip: getTooltipConfig() },
        scales: {
          x: {
            grid: { display: false },
            border: { display: false },
            ticks: { font: { size: 11, family: "'Inter'" }, color: 'rgba(255,255,255,0.35)', padding: 8 },
          },
          y: {
            grid: { color: 'rgba(255,255,255,0.03)', drawBorder: false },
            border: { display: false },
            ticks: { font: { size: 11, family: "'Inter'" }, color: 'rgba(255,255,255,0.3)', padding: 12, callback: (v) => v.toLocaleString() },
          },
        },
      },
    });
  }

  function createBookingsByResortChart() {
    const ctx = document.getElementById('chartBookingsByResort');
    const source = KARMA_DATA.bookingsByResort;
    let labels, data, colors;
    if (state.resort === 'all') {
      labels = source.labels; data = source.data; colors = GOLD_PALETTE.slice(0, data.length);
    } else {
      const idx = source.labels.findIndex((l) => l.toLowerCase() === state.resort);
      labels = [source.labels[idx] || state.resort];
      data = [source.data[idx] || 0];
      colors = [GOLD];
    }
    charts.bookingsByResort = new Chart(ctx, {
      type: 'doughnut',
      data: { labels, datasets: [{ data, backgroundColor: colors, borderColor: '#050505', borderWidth: 2, hoverOffset: 4 }] },
      options: {
        responsive: true, maintainAspectRatio: false, cutout: '72%',
        animation: { animateRotate: true, ...CHART_ANIM },
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              padding: 20, usePointStyle: true, pointStyle: 'circle',
              font: { size: 11, family: "'Inter'" }, color: 'rgba(255,255,255,0.4)',
            },
          },
          tooltip: getTooltipConfig(),
        },
      },
    });
  }

  function createOccupancyTrendChart() {
    const ctx = document.getElementById('chartOccupancyTrend');
    const data = getFilteredOccupancyTrend(state.resort, state.dateRange);
    const context = getKPIContext(state.resort);
    const targetLine = context.occupancy?.target || 72;

    const gradient = ctx.getContext('2d').createLinearGradient(0, 0, 0, 220);
    gradient.addColorStop(0, 'rgba(212, 175, 55, 0.45)');
    gradient.addColorStop(1, 'rgba(212, 175, 55, 0.08)');

    charts.occupancyTrend = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: data.labels,
        datasets: [{
          label: 'Occupancy %', data: data.data,
          backgroundColor: gradient, borderRadius: 4, borderSkipped: false,
        }],
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        animation: CHART_ANIM,
        plugins: {
          legend: { display: false },
          tooltip: { ...getTooltipConfig(), callbacks: { label: (c) => c.parsed.y.toFixed(1) + '%' } },
        },
        scales: {
          x: {
            grid: { display: false }, border: { display: false },
            ticks: { font: { size: 11, family: "'Inter'" }, color: 'rgba(255,255,255,0.3)' },
          },
          y: {
            min: 50, max: 100,
            grid: { color: 'rgba(255,255,255,0.03)', drawBorder: false },
            border: { display: false },
            ticks: { font: { size: 11, family: "'Inter'" }, color: 'rgba(255,255,255,0.3)', callback: (v) => v + '%' },
          },
        },
      },
      plugins: [{
        id: 'targetLine',
        afterDraw(chart) {
          const { ctx: c, chartArea, scales } = chart;
          const y = scales.y.getPixelForValue(targetLine);
          c.save();
          c.strokeStyle = 'rgba(255, 255, 255, 0.12)';
          c.setLineDash([4, 4]);
          c.lineWidth = 1;
          c.beginPath();
          c.moveTo(chartArea.left, y);
          c.lineTo(chartArea.right, y);
          c.stroke();
          c.fillStyle = 'rgba(255, 255, 255, 0.25)';
          c.font = '500 9px Inter, sans-serif';
          c.fillText(`${targetLine}% target`, chartArea.right - 64, y - 5);
          c.restore();
        },
      }],
    });
  }

  function createTierDistributionChart() {
    const ctx = document.getElementById('chartTierDistribution');
    const data = getFilteredTierDistribution(state.resort, state.tier);
    charts.tierDistribution = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: data.labels,
        datasets: [{ label: 'Members', data: data.data, backgroundColor: GOLD_PALETTE.slice(0, data.labels.length), borderRadius: 4, borderSkipped: false }],
      },
      options: {
        indexAxis: 'y', responsive: true, maintainAspectRatio: false,
        animation: CHART_ANIM,
        plugins: { legend: { display: false }, tooltip: getTooltipConfig() },
        scales: {
          x: {
            grid: { color: 'rgba(255,255,255,0.03)', drawBorder: false },
            border: { display: false },
            ticks: { font: { size: 11, family: "'Inter'" }, color: 'rgba(255,255,255,0.3)', callback: (v) => v.toLocaleString() },
          },
          y: {
            grid: { display: false }, border: { display: false },
            ticks: { font: { size: 11, family: "'Inter'" }, color: 'rgba(255,255,255,0.45)', weight: '500' },
          },
        },
      },
    });
  }

  // ==================== AI INSIGHTS WITH WORKFLOW ====================
  function updateAIInsights() {
    const insights = getAIInsights(state.resort);
    els.aiInsightsBody.innerHTML = insights.map((insight) => {
      const status = insightStatuses[insight.id] || 'new';
      const statusLabel = { new: 'New', in_review: 'In Review', approved: 'Approved' }[status];

      return `
        <div class="insight-card${status === 'approved' ? ' insight-card--approved' : ''}" data-id="${insight.id}">
          <div class="insight-card__header">
            <span class="insight-card__type">${getInsightTypeLabel(insight.type)}</span>
            <span class="insight-card__status insight-card__status--${status}">${statusLabel}</span>
          </div>
          <h3 class="insight-card__title">${insight.title}</h3>
          <p class="insight-card__body">${insight.body}</p>
          <div class="insight-card__meta">
            <span class="insight-card__confidence">${insight.confidence}% confidence</span>
            <span class="insight-card__revenue">${insight.revenueImpact}</span>
          </div>
          ${status !== 'approved' ? `
          <div class="insight-card__actions">
            <button class="insight-btn insight-btn--primary" data-action="approve" data-id="${insight.id}">${insight.primaryAction}</button>
            <button class="insight-btn insight-btn--secondary" data-action="assign" data-id="${insight.id}">${insight.secondaryAction}</button>
          </div>` : ''}
        </div>
      `;
    }).join('');

    els.aiInsightsBody.querySelectorAll('[data-action]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = btn.dataset.id;
        const action = btn.dataset.action;
        setInsightStatus(id, action === 'approve' ? 'approved' : 'in_review');
      });
    });
  }

  function getInsightTypeLabel(type) {
    return { alert: 'Attention', opportunity: 'Opportunity', success: 'Positive', insight: 'Insight' }[type] || type;
  }

  // ==================== TIMELINE ====================
  function updateTimeline() {
    const activities = getFilteredActivity(state.resort, state.tier);
    els.activityTimeline.innerHTML = activities.map((item) => `
      <div class="timeline-item" role="listitem">
        <div class="timeline-item__avatar" aria-hidden="true">${item.initials}</div>
        <div class="timeline-item__content">
          <div><span class="timeline-item__name">${item.name}</span><span class="timeline-item__tier">${item.tier}</span></div>
          <p class="timeline-item__activity">${item.activity}</p>
          <time class="timeline-item__time">${item.time}</time>
        </div>
      </div>
    `).join('');
  }

  // ==================== PROPERTIES ====================
  function updateProperties() {
    els.propertiesGrid.innerHTML = KARMA_DATA.properties.map((prop) => {
      const growthClass = prop.growth >= 0 ? 'up' : 'down';
      const growthPrefix = prop.growth >= 0 ? '+' : '';
      const isActive = state.resort === prop.id;
      return `
        <button type="button" class="property-card glass-card glass-card--interactive${isActive ? ' active' : ''}" data-resort="${prop.id}" role="listitem" aria-pressed="${isActive}" aria-label="${prop.name}, ${prop.subtitle}. Occupancy ${prop.occupancy} percent. ${prop.bookings.toLocaleString()} bookings. Growth ${growthPrefix}${prop.growth} percent.">
          <div class="property-card__mark" aria-hidden="true">${prop.name.charAt(0)}</div>
          <h3 class="property-card__name">${prop.name}</h3>
          <p class="property-card__subtitle">${prop.subtitle}</p>
          <div class="property-card__stats">
            <div class="property-stat"><span class="property-stat__label">Occupancy</span><span class="property-stat__value">${prop.occupancy}%</span></div>
            <div class="property-stat"><span class="property-stat__label">Bookings</span><span class="property-stat__value">${prop.bookings.toLocaleString()}</span></div>
            <div class="property-stat"><span class="property-stat__label">Growth</span><span class="property-stat__value property-stat__value--${growthClass}">${growthPrefix}${prop.growth}%</span></div>
          </div>
        </button>
      `;
    }).join('');

    els.propertiesGrid.querySelectorAll('.property-card').forEach((card) => {
      card.addEventListener('click', () => {
        state.resort = card.dataset.resort;
        els.filterResort.value = state.resort;
        syncURL();
        refreshDashboard();
      });
    });
  }

  function syncPropertyCardHighlight() {
    els.propertiesGrid.querySelectorAll('.property-card').forEach((card) => {
      const isActive = card.dataset.resort === state.resort;
      card.classList.toggle('active', isActive);
      card.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });
  }

  /** Subtle scroll-triggered fade for below-the-fold sections */
  function initScrollReveal() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    document.querySelectorAll('.reveal-on-scroll').forEach((el) => observer.observe(el));
  }

  document.addEventListener('DOMContentLoaded', init);
})();

/**
 * Floating AI assistant — modal chat with suggested questions and mock responses.
 */
function initAIAssistant() {
  const fab = document.getElementById('aiFab');
  const modal = document.getElementById('aiModal');
  const backdrop = document.getElementById('aiModalBackdrop');
  const closeBtn = document.getElementById('aiModalClose');
  const conversation = document.getElementById('aiConversation');
  const suggestions = document.getElementById('aiSuggestions');
  const input = document.getElementById('aiInput');
  const sendBtn = document.getElementById('aiSend');

  if (!fab || !modal) return;

  let isOpen = false;
  let isThinking = false;
  const CLOSE_MS = 450;

  /** Mock responses keyed by normalized question */
  const RESPONSES = {
    'which resort needs attention?': () => {
      const goa = KARMA_DATA.kpiBase.goa;
      return `<p><strong>Goa</strong> requires the most immediate attention. Occupancy is at ${goa.occupancy}% — 7.2 points below the 72% target.</p><p>Weekend inventory remains underutilized while weekday demand holds strong. I recommend reviewing the Gold Member Weekend Campaign — estimated lift of +8% occupancy.</p>`;
    },
    'show occupancy trends.': () => {
      const trend = KARMA_DATA.occupancyTrend.all.data;
      const latest = trend[trend.length - 1];
      const prior = trend[trend.length - 2];
      const change = (latest - prior).toFixed(1);
      return `<p>Portfolio occupancy is trending upward at <strong>${latest}%</strong>, up ${change} points week-over-week.</p><p>Bali leads at 91.2%, Vietnam follows at 86.5%. Goa is the outlier at 64.8%, pulling the portfolio average down. All other properties are at or above target.</p>`;
    },
    'recommend a marketing campaign.': () => {
      return `<p>Based on current signals, I recommend launching a <strong>Gold Member Weekend Campaign</strong> targeted at Goa.</p><p>Gold tier booking frequency is 34% below portfolio average. A weekend rate bundle with loyalty bonus points could recover an estimated 8% occupancy — roughly $240K in projected revenue.</p>`;
    },
    'summarize member activity.': () => {
      const activities = KARMA_DATA.memberActivity.all.slice(0, 4);
      const items = activities.map((a) => `• ${a.name} (${a.tier}) — ${a.activity}`).join('</p><p>');
      return `<p>Recent activity across the portfolio:</p><p>${items}</p><p>Platinum engagement is notably high — redemptions and upgrades account for 50% of today's activity.</p>`;
    },
  };

  function openModal() {
    if (isOpen) return;
    isOpen = true;
    modal._previousFocus = document.activeElement;
    modal.classList.remove('is-closing');
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    fab.setAttribute('aria-expanded', 'true');
    fab.classList.add('is-hidden');
    document.body.style.overflow = 'hidden';
    setTimeout(() => input.focus(), CLOSE_MS);
  }

  function closeModal() {
    if (!isOpen) return;
    isOpen = false;
    modal.classList.add('is-closing');
    modal.classList.remove('is-open');
    fab.setAttribute('aria-expanded', 'false');
    fab.classList.remove('is-hidden');
    document.body.style.overflow = '';

    setTimeout(() => {
      modal.classList.remove('is-closing');
      modal.setAttribute('aria-hidden', 'true');
      if (modal._previousFocus && typeof modal._previousFocus.focus === 'function') {
        modal._previousFocus.focus();
      }
    }, CLOSE_MS);
  }

  function scrollToBottom() {
    const body = modal.querySelector('.ai-modal__body');
    if (body) body.scrollTop = body.scrollHeight;
  }

  function appendUserMessage(text) {
    const el = document.createElement('div');
    el.className = 'ai-message ai-message--user';
    el.innerHTML = `<p>${escapeHtml(text)}</p>`;
    conversation.appendChild(el);
    scrollToBottom();
  }

  function appendTypingIndicator() {
    const el = document.createElement('div');
    el.className = 'ai-message ai-message--assistant ai-message--typing';
    el.id = 'aiTyping';
    el.innerHTML = '<div class="ai-typing"><span></span><span></span><span></span></div>';
    conversation.appendChild(el);
    scrollToBottom();
    return el;
  }

  function appendAssistantMessage(html) {
    const typing = document.getElementById('aiTyping');
    if (typing) typing.remove();

    const el = document.createElement('div');
    el.className = 'ai-message ai-message--assistant';
    el.innerHTML = html;
    conversation.appendChild(el);
    scrollToBottom();
  }

  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  function getResponse(question) {
    const q = question.trim().toLowerCase();

    if (q.includes('resort') && q.includes('attention')) return RESPONSES['which resort needs attention?']();
    if (q.includes('occupancy') || q.includes('trend')) return RESPONSES['show occupancy trends.']();
    if (q.includes('marketing') || q.includes('campaign')) return RESPONSES['recommend a marketing campaign.']();
    if (q.includes('member') || q.includes('activity')) return RESPONSES['summarize member activity.']();

    return `<p>I understand you're asking about "${escapeHtml(question)}". Based on current portfolio data, occupancy sits at 78.4% with Goa as the primary area needing attention. Would you like me to drill into a specific resort or metric?</p>`;
  }

  function setSuggestionsDisabled(disabled) {
    suggestions.querySelectorAll('.ai-suggestion').forEach((btn) => {
      btn.disabled = disabled;
    });
    sendBtn.disabled = disabled;
  }

  function askQuestion(question) {
    const q = question.trim();
    if (!q || isThinking) return;

    isThinking = true;
    setSuggestionsDisabled(true);
    appendUserMessage(q);
    input.value = '';

    appendTypingIndicator();

    setTimeout(() => {
      appendAssistantMessage(getResponse(q));
      isThinking = false;
      setSuggestionsDisabled(false);
      input.focus();
    }, 900 + Math.random() * 400);
  }

  fab.addEventListener('click', openModal);
  closeBtn.addEventListener('click', closeModal);
  backdrop.addEventListener('click', closeModal);

  sendBtn.addEventListener('click', () => askQuestion(input.value));

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') askQuestion(input.value);
  });

  suggestions.querySelectorAll('.ai-suggestion').forEach((btn) => {
    btn.addEventListener('click', () => askQuestion(btn.dataset.question));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen) closeModal();
  });

  modal.addEventListener('keydown', (e) => {
    if (!isOpen || e.key !== 'Tab') return;
    const focusable = modal.querySelectorAll(
      'button:not([disabled]), input:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
    );
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });
}
