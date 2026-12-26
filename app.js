(function () {
  'use strict';

  /* ---------- 常量 ---------- */
  var STORAGE_KEY = 'jiazong-state-v1';

  var ICONS = {
    home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
    receipt: '<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/>',
    pie: '<path d="M21.21 15.89A10 10 0 1 1 8 2.83"/><path d="M22 12A10 10 0 0 0 12 2v10z"/>',
    target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    settings: '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
    plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
    'chevron-left': '<path d="m15 18-6-6 6-6"/>',
    'chevron-right': '<path d="m9 18 6-6-6-6"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    pencil: '<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>',
    trash: '<path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/>',
    sparkles: '<path d="M9.9 2.7 11 6l3.3 1.1L11 8.2 9.9 11.5 8.8 8.2 5.5 7.1 8.8 6Z"/><path d="M19 13l.7 2.2L22 16l-2.3.8L19 19l-.7-2.2L16 16l2.3-.8Z"/>',
    mic: '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/>'
  };

  var CATEGORIES = {
    expense: ['餐饮', '交通', '购物', '居住', '娱乐', '医疗', '教育', '人情', '通讯', '其他'],
    income: ['工资', '奖金', '理财', '红包', '报销', '其他']
  };

  var CAT_META = {
    '餐饮': { emoji: '🍜', color: '#f59e0b' },
    '交通': { emoji: '🚗', color: '#3b82f6' },
    '购物': { emoji: '🛒', color: '#ec4899' },
    '居住': { emoji: '🏠', color: '#8b5cf6' },
    '娱乐': { emoji: '🎮', color: '#14b8a6' },
    '医疗': { emoji: '💊', color: '#ef4444' },
    '教育': { emoji: '📚', color: '#6366f1' },
    '人情': { emoji: '🎁', color: '#f97316' },
    '通讯': { emoji: '📱', color: '#06b6d4' },
    '其他': { emoji: '📦', color: '#64748b' },
    '工资': { emoji: '💰', color: '#059669' },
    '奖金': { emoji: '🏆', color: '#f59e0b' },
    '理财': { emoji: '📈', color: '#10b981' },
    '红包': { emoji: '🧧', color: '#ef4444' },
    '报销': { emoji: '🧾', color: '#3b82f6' }
  };

  var MEMBER_POOL = [
    { emoji: '👩', color: '#db2777' },
    { emoji: '👨', color: '#2563eb' },
    { emoji: '👵', color: '#7c3aed' },
    { emoji: '👴', color: '#0d9488' },
    { emoji: '🧑', color: '#ea580c' },
    { emoji: '👧', color: '#16a34a' },
    { emoji: '👦', color: '#0284c7' }
  ];

  var VIEWS = [
    { key: 'home', name: '首页', icon: 'home' },
    { key: 'details', name: '明细', icon: 'receipt' },
    { key: 'stats', name: '统计', icon: 'pie' },
    { key: 'budget', name: '预算', icon: 'target' },
    { key: 'members', name: '成员', icon: 'users' },
    { key: 'settings', name: '设置', icon: 'settings' }
  ];

  /* ---------- 工具 ---------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function pad(n) { return String(n).padStart(2, '0'); }
  function fmtNum(n) {
    return (Number(n) || 0).toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  function todayStr() {
    var d = new Date();
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }
  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
  function monthKey(y, m) { return y + '-' + pad(m); }
  function monthLabel(y, m) { return y + '年' + m + '月'; }
  function tint(hex, a) {
    var h = (hex || '#64748b').replace('#', '');
    var r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4, 6), 16);
    return 'rgba(' + r + ',' + g + ',' + b + ',' + a + ')';
  }
  function icon(name, size) {
    return '<svg width="' + (size || 20) + '" height="' + (size || 20) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || '') + '</svg>';
  }
  function fmtDateCN(s) {
    var d = new Date(s + 'T00:00:00');
    if (isNaN(d)) return s;
    var week = ['日', '一', '二', '三', '四', '五', '六'][d.getDay()];
    return (d.getMonth() + 1) + '月' + d.getDate() + '日 周' + week;
  }

  /* ---------- 种子数据 ---------- */
  function mkTx(type, category, note, amount, member, date) {
    return { id: uid(), type: type, category: category, note: note, amount: amount, member: member, date: date, createdAt: date + 'T12:00:00.000Z' };
  }

  function seedTransactions() {
    var now = new Date();
    var txs = [];
    var expenseBase = [
      ['餐饮', '周末聚餐', 268, '我'], ['餐饮', '买菜做饭', 120, '妈妈'], ['餐饮', '外卖午餐', 28, '我'],
      ['交通', '打车', 36, '我'], ['购物', '超市日用品', 156, '妈妈'], ['居住', '水电燃气', 320, '爸爸'],
      ['娱乐', '电影票', 86, '我'], ['通讯', '手机话费', 58, '爸爸'], ['教育', '孩子课外书', 99, '妈妈'],
      ['医疗', '感冒药', 45, '我']
    ];
    var incomeBase = [
      ['工资', '工资到账', 16000, '我'], ['工资', '工资到账', 12000, '爸爸'],
      ['理财', '基金收益', 320, '我'], ['红包', '收到红包', 200, '妈妈']
    ];
    for (var i = 5; i >= 0; i--) {
      var d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      var y = d.getFullYear(), m = d.getMonth() + 1;
      var factor = 0.82 + ((i * 37) % 5) * 0.09;
      for (var e = 0; e < expenseBase.length; e++) {
        var day = Math.min(28, 3 + ((e * 5 + (6 - i) * 2) % 24));
        var dateStr = y + '-' + pad(m) + '-' + pad(day);
        txs.push(mkTx('expense', expenseBase[e][0], expenseBase[e][1], Math.round(expenseBase[e][2] * factor), expenseBase[e][3], dateStr));
      }
      for (var inx = 0; inx < incomeBase.length; inx++) {
        var iday = Math.min(28, 8 + inx * 3);
        txs.push(mkTx('income', incomeBase[inx][0], incomeBase[inx][1], incomeBase[inx][2], incomeBase[inx][3], y + '-' + pad(m) + '-' + pad(iday)));
      }
    }
    // 当前月再补几条贴近今天的记录
    var cy = now.getFullYear(), cm = now.getMonth() + 1;
    txs.push(mkTx('expense', '餐饮', '早餐豆浆油条', 12, '我', cy + '-' + pad(cm) + '-' + pad(Math.max(1, now.getDate() - 1))));
    txs.push(mkTx('expense', '交通', '地铁通勤', 6, '我', cy + '-' + pad(cm) + '-' + pad(Math.max(1, now.getDate() - 1))));
    return txs;
  }

  function defaultState(withSeed) {
    var now = new Date();
    return {
      view: 'home',
      month: { year: now.getFullYear(), month: now.getMonth() + 1 },
      members: [
        { id: 'm1', name: '我', emoji: '🙂', color: '#0f766e' },
        { id: 'm2', name: '爸爸', emoji: '👨', color: '#2563eb' },
        { id: 'm3', name: '妈妈', emoji: '👩', color: '#db2777' }
      ],
      budgets: { total: 8000, categories: { '餐饮': 2000, '交通': 600, '购物': 1500, '娱乐': 500, '居住': 3000 } },
      customCategories: { expense: [], income: [] },
      filters: { type: 'all', category: 'all', member: 'all', search: '' },
      settings: { ai: { enabled: false, baseUrl: 'https://api.openai.com/v1/chat/completions', model: 'gpt-4o-mini', apiKey: '' } },
      transactions: withSeed === false ? [] : seedTransactions()
    };
  }

  function normalize(p) {
    var d = defaultState(false);
    return {
      view: p.view || d.view,
      month: p.month || d.month,
      members: p.members || d.members,
      budgets: p.budgets || d.budgets,
      customCategories: { expense: (p.customCategories && p.customCategories.expense) || [], income: (p.customCategories && p.customCategories.income) || [] },
      filters: Object.assign({}, d.filters, p.filters || {}),
      settings: {
        ai: Object.assign({}, d.settings.ai, p.settings && p.settings.ai ? p.settings.ai : {})
      },
      transactions: p.transactions || d.transactions
    };
  }

  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return normalize(JSON.parse(raw));
    } catch (e) {}
    return defaultState(true);
  }
  function saveState() { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }

  var state = loadState();
  var draft = null;
  var mode = 'manual';
  var pendingAi = null;
  var modalAiResult = null;
  var toastTimer = null;
  var activeRecognition = null;

  /* ---------- 数据查询 ---------- */
  function monthTxs(y, m) {
    var key = monthKey(y, m);
    return state.transactions.filter(function (t) { return t.date && t.date.indexOf(key) === 0; });
  }
  function monthTotals(y, m) {
    var income = 0, expense = 0;
    monthTxs(y, m).forEach(function (t) {
      if (t.type === 'income') income += Number(t.amount) || 0;
      else expense += Number(t.amount) || 0;
    });
    return { income: income, expense: expense, balance: income - expense };
  }
  function categoryBreakdown(y, m, type) {
    var map = {}, total = 0;
    monthTxs(y, m).forEach(function (t) {
      if (t.type !== type) return;
      map[t.category] = (map[t.category] || 0) + Number(t.amount || 0);
      total += Number(t.amount || 0);
    });
    return Object.keys(map).map(function (cat) {
      var amount = map[cat];
      return { category: cat, amount: amount, pct: total ? amount / total * 100 : 0, color: (CAT_META[cat] || {}).color || '#64748b' };
    }).sort(function (a, b) { return b.amount - a.amount; });
  }
  function lastNMonths(n) {
    var arr = [];
    for (var i = n - 1; i >= 0; i--) {
      var y = state.month.year, m = state.month.month - i;
      while (m <= 0) { m += 12; y--; }
      var t = monthTotals(y, m);
      arr.push({ year: y, month: m, income: t.income, expense: t.expense });
    }
    return arr;
  }
  function allCategories(type) {
    return CATEGORIES[type].concat(state.customCategories[type] || []);
  }
  function filteredTxs() {
    var key = monthKey(state.month.year, state.month.month);
    var f = state.filters;
    return monthTxs(state.month.year, state.month.month).filter(function (t) {
      if (f.type !== 'all' && t.type !== f.type) return false;
      if (f.category !== 'all' && t.category !== f.category) return false;
      if (f.member !== 'all' && t.member !== f.member) return false;
      if (f.search) {
        var q = f.search.toLowerCase();
        var hay = ((t.note || '') + ' ' + t.category).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    }).sort(function (a, b) {
      if (a.date === b.date) return String(b.createdAt || '').localeCompare(String(a.createdAt || ''));
      return b.date.localeCompare(a.date);
    });
  }
  function memberStats() {
    var map = {};
    state.members.forEach(function (m) { map[m.name] = { expense: 0, income: 0, count: 0 }; });
    monthTxs(state.month.year, state.month.month).forEach(function (t) {
      var s = map[t.member];
      if (!s) return;
      s.count++;
      if (t.type === 'income') s.income += Number(t.amount || 0);
      else s.expense += Number(t.amount || 0);
    });
    return map;
  }

  /* ---------- 图标/图表 ---------- */
  function donutSVG(items, total) {
    var r = 54, c = 2 * Math.PI * r, offset = 0;
    var segs = items.map(function (it) {
      var frac = total > 0 ? it.amount / total : 0;
      var seg = '<circle cx="80" cy="80" r="' + r + '" fill="none" stroke="' + it.color + '" stroke-width="16" stroke-dasharray="' + (frac * c).toFixed(2) + ' ' + c.toFixed(2) + '" stroke-dashoffset="' + (-offset * c).toFixed(2) + '" transform="rotate(-90 80 80)"></circle>';
      offset += frac;
      return seg;
    }).join('');
    if (!items.length) segs = '<circle cx="80" cy="80" r="' + r + '" fill="none" stroke="#e6e8eb" stroke-width="16"></circle>';
    return '<svg class="donut" viewBox="0 0 160 160">' + segs +
      '<text class="donut-center" x="80" y="74" text-anchor="middle"><tspan class="donut-total" x="80">总支出</tspan><tspan class="donut-sum" x="80" dy="24">￥' + fmtNum(total) + '</tspan></text></svg>';
  }

  function legendRowHTML(it) {
    return '<div class="legend-row"><span class="legend-dot" style="background:' + it.color + '"></span>' +
      '<span class="legend-name">' + esc(it.category) + '</span>' +
      '<span class="legend-pct">' + Math.round(it.pct) + '%</span>' +
      '<span class="legend-amt">' + fmtNum(it.amount) + '</span></div>';
  }

  function barsHTML(months) {
    var max = 1;
    months.forEach(function (m) { max = Math.max(max, m.income, m.expense); });
    return '<div class="bars">' + months.map(function (m) {
      var ih = Math.max(2, Math.round(m.income / max * 100));
      var eh = Math.max(2, Math.round(m.expense / max * 100));
      return '<div class="bar-col"><div class="bar-pair">' +
        '<div class="bar income" style="height:' + ih + '%"></div>' +
        '<div class="bar expense" style="height:' + eh + '%"></div></div>' +
        '<span class="bar-label">' + m.month + '月</span></div>';
    }).join('') + '</div>';
  }

  function txRowHTML(t) {
    var meta = CAT_META[t.category] || { emoji: '📦', color: '#64748b' };
    var sign = t.type === 'income' ? '+' : '-';
    return '<div class="tx-row">' +
      '<span class="tx-icon" style="background:' + tint(meta.color, 0.13) + '">' + meta.emoji + '</span>' +
      '<div class="tx-main"><div class="tx-name">' + esc(t.note || t.category) + '</div>' +
      '<div class="tx-meta">' + esc(t.category) + ' · ' + esc(t.member) + '</div></div>' +
      '<span class="tx-amt ' + t.type + '">' + sign + '￥' + fmtNum(t.amount) + '</span>' +
      '<div class="tx-actions">' +
      '<button class="icon-btn" data-action="edit-tx" data-id="' + t.id + '" title="编辑">' + icon('pencil', 16) + '</button>' +
      '<button class="icon-btn" data-action="delete-tx" data-id="' + t.id + '" title="删除">' + icon('trash', 16) + '</button></div></div>';
  }

  function txListHTML(txs) {
    if (!txs.length) return '<div class="empty"><div class="empty-icon">📭</div><div class="empty-title">暂无记录</div><div class="empty-desc">点击「记一笔」开始记录</div></div>';
    var groups = {};
    txs.forEach(function (t) { (groups[t.date] = groups[t.date] || []).push(t); });
    var dates = Object.keys(groups).sort(function (a, b) { return b.localeCompare(a); });
    return '<div class="tx-list">' + dates.map(function (d) {
      return '<div class="tx-day">' + fmtDateCN(d) + '</div>' + groups[d].map(txRowHTML).join('');
    }).join('') + '</div>';
  }

  function emptyHTML(title, desc) {
    return '<div class="empty"><div class="empty-icon">📭</div><div class="empty-title">' + esc(title) + '</div><div class="empty-desc">' + esc(desc) + '</div></div>';
  }

  /* ---------- 视图 ---------- */
  function aiCardHTML() {
    return '<section class="card ai-card">' +
      '<div class="ai-card-head"><span class="ai-badge">' + icon('sparkles', 15) + 'AI</span>' +
      '<div><h2 class="card-title">一句话智能记账</h2><p class="card-sub">说一句话，自动识别金额、分类、成员和日期</p></div></div>' +
      '<div class="ai-input-row"><input class="ai-input" id="ai-input" placeholder="例如：昨天和妈妈去超市买日用品花了 138.5 元" autocomplete="off">' +
      '<button class="btn mic-btn" data-action="voice-input" type="button" aria-label="语音输入">' + icon('mic', 18) + '</button>' +
      '<button class="btn btn-primary" data-action="ai-submit">识别</button></div>' +
      '<div class="ai-preview" id="ai-preview" hidden></div></section>';
  }

  function statCardHTML(label, value, note, cls) {
    return '<div class="stat-card ' + cls + '"><div class="stat-label">' + label + '</div>' +
      '<div class="stat-value">' + value + '</div><div class="stat-note">' + note + '</div></div>';
  }

  function homeHTML() {
    var y = state.month.year, m = state.month.month;
    var totals = monthTotals(y, m);
    var breakdown = categoryBreakdown(y, m, 'expense');
    var spent = totals.expense;
    var b = state.budgets;
    var pct = b.total ? Math.round(spent / b.total * 100) : 0;
    var fillCls = pct >= 100 ? 'over' : (pct >= 80 ? 'warn' : '');
    var recent = monthTxs(y, m).sort(function (a, b) { return b.date.localeCompare(a.date); }).slice(0, 6);

    return aiCardHTML() +
      '<div class="summary-grid">' +
      statCardHTML('本月收入', '+￥' + fmtNum(totals.income), '收入 ' + monthTxs(y, m).filter(function (t) { return t.type === 'income'; }).length + ' 笔', 'income') +
      statCardHTML('本月支出', '-￥' + fmtNum(totals.expense), '支出 ' + monthTxs(y, m).filter(function (t) { return t.type === 'expense'; }).length + ' 笔', 'expense') +
      statCardHTML('本月结余', (totals.balance < 0 ? '-' : '') + '￥' + fmtNum(Math.abs(totals.balance)), '收入减支出', 'balance') +
      '</div>' +
      '<div class="grid grid-2">' +
      '<div class="card"><div class="card-head"><div><h3 class="card-title">支出分类</h3><p class="card-sub">' + monthLabel(y, m) + ' 占比</p></div></div>' +
      '<div class="donut-box">' + donutSVG(breakdown, spent) + '<div class="legend">' + (breakdown.slice(0, 6).map(legendRowHTML).join('') || '<span class="muted">暂无支出</span>') + '</div></div></div>' +
      '<div class="card"><div class="card-head"><div><h3 class="card-title">本月预算</h3><p class="card-sub">总额 ￥' + fmtNum(b.total) + '</p></div><a class="muted link" data-view="budget">管理</a></div>' +
      '<div class="budget-total"><span class="budget-big">￥' + fmtNum(spent) + '</span><span class="muted">/ ￥' + fmtNum(b.total) + '</span></div>' +
      '<div class="budget-progress"><div class="budget-fill ' + fillCls + '" style="width:' + Math.min(100, pct) + '%"></div></div>' +
      '<div style="margin-top:10px" class="muted">已使用 ' + pct + '%' + (pct >= 100 ? '，已超支' : '') + '</div></div>' +
      '</div>' +
      '<div class="grid grid-2">' +
      '<div class="card"><div class="card-head"><div><h3 class="card-title">收支趋势</h3><p class="card-sub">近 6 个月</p></div></div>' + barsHTML(lastNMonths(6)) +
      '<div class="chart-legend-inline"><span><i class="lg-dot" style="background:var(--income)"></i>收入</span><span><i class="lg-dot" style="background:var(--expense)"></i>支出</span></div></div>' +
      '<div class="card"><div class="card-head"><div><h3 class="card-title">最近记录</h3><p class="card-sub">本月</p></div><a class="muted link" data-view="details">查看全部</a></div>' + txListHTML(recent) + '</div>' +
      '</div>';
  }

  function detailsHTML() {
    var f = state.filters;
    var cats = allCategories('expense').concat(allCategories('income'));
    var optsCat = ['<option value="all">全部分类</option>'].concat(cats.map(function (c) { return '<option value="' + esc(c) + '"' + (f.category === c ? ' selected' : '') + '>' + esc(c) + '</option>'; })).join('');
    var optsMember = ['<option value="all">全部成员</option>'].concat(state.members.map(function (m) { return '<option value="' + esc(m.name) + '"' + (f.member === m.name ? ' selected' : '') + '>' + esc(m.name) + '</option>'; })).join('');
    return '<div class="card">' +
      '<div class="filters">' +
      '<div class="seg">' +
      '<button data-action="set-filter" data-k="type" data-v="all" class="' + (f.type === 'all' ? 'active' : '') + '">全部</button>' +
      '<button data-action="set-filter" data-k="type" data-v="expense" class="' + (f.type === 'expense' ? 'active' : '') + '">支出</button>' +
      '<button data-action="set-filter" data-k="type" data-v="income" class="' + (f.type === 'income' ? 'active' : '') + '">收入</button>' +
      '</div>' +
      '<select class="field" data-filter="category">' + optsCat + '</select>' +
      '<select class="field" data-filter="member">' + optsMember + '</select>' +
      '<div class="search-box">' + icon('search', 16) + '<input class="field" id="search-input" placeholder="搜索备注/分类" value="' + esc(f.search) + '"></div>' +
      '</div>' +
      '<div id="details-list" style="margin-top:8px">' + txListHTML(filteredTxs()) + '</div>' +
      '</div>';
  }

  function statsHTML() {
    var y = state.month.year, m = state.month.month;
    var exp = categoryBreakdown(y, m, 'expense');
    var inc = categoryBreakdown(y, m, 'income');
    var expTotal = monthTotals(y, m).expense;
    var incTotal = monthTotals(y, m).income;
    return '<div class="grid grid-2">' +
      '<div class="card"><div class="card-head"><div><h3 class="card-title">支出结构</h3><p class="card-sub">' + monthLabel(y, m) + '</p></div></div>' +
      '<div class="donut-box">' + donutSVG(exp, expTotal) + '<div class="legend">' + (exp.slice(0, 6).map(legendRowHTML).join('') || '<span class="muted">暂无支出</span>') + '</div></div></div>' +
      '<div class="card"><div class="card-head"><div><h3 class="card-title">收入结构</h3><p class="card-sub">' + monthLabel(y, m) + '</p></div></div>' +
      '<div class="donut-box">' + donutSVG(inc, incTotal) + '<div class="legend">' + (inc.slice(0, 6).map(legendRowHTML).join('') || '<span class="muted">暂无收入</span>') + '</div></div></div>' +
      '</div>' +
      '<div class="card"><div class="card-head"><div><h3 class="card-title">近 6 月收支趋势</h3><p class="card-sub">以当前查看月份为终点</p></div></div>' + barsHTML(lastNMonths(6)) +
      '<div class="chart-legend-inline"><span><i class="lg-dot" style="background:var(--income)"></i>收入</span><span><i class="lg-dot" style="background:var(--expense)"></i>支出</span></div></div>';
  }

  function budgetHTML() {
    var y = state.month.year, m = state.month.month;
    var spent = monthTotals(y, m).expense;
    var b = state.budgets;
    var pct = b.total ? Math.round(spent / b.total * 100) : 0;
    var fillCls = pct >= 100 ? 'over' : (pct >= 80 ? 'warn' : '');
    var spentByCat = {};
    monthTxs(y, m).forEach(function (t) { if (t.type === 'expense') spentByCat[t.category] = (spentByCat[t.category] || 0) + Number(t.amount || 0); });

    var rows = allCategories('expense').map(function (cat) {
      var limit = b.categories[cat] || 0;
      var s = spentByCat[cat] || 0;
      var cpct = limit ? Math.round(s / limit * 100) : 0;
      var cfill = cpct >= 100 ? 'over' : (cpct >= 80 ? 'warn' : '');
      var meta = CAT_META[cat] || { emoji: '📦', color: '#64748b' };
      return '<div class="budget-row"><div class="budget-row-head">' +
        '<span class="cat-chip" style="background:' + tint(meta.color, 0.14) + '">' + meta.emoji + '</span>' +
        '<span class="budget-row-name">' + esc(cat) + '</span>' +
        '<span class="budget-row-amt"><span class="' + (cpct >= 100 ? 'over' : '') + '">' + fmtNum(s) + '</span> / ' + fmtNum(limit) + '</span></div>' +
        '<div class="budget-progress"><div class="budget-fill ' + cfill + '" style="width:' + Math.min(100, cpct) + '%"></div></div>' +
        '<div style="display:flex;gap:8px;margin-top:8px;align-items:center"><input class="field cat-budget-input" type="number" min="0" placeholder="0" value="' + (limit || '') + '" style="max-width:140px"><button class="btn btn-ghost btn-sm" data-action="save-cat-budget" data-cat="' + esc(cat) + '">保存</button></div></div>';
    }).join('');

    return '<div class="card"><div class="card-head"><div><h3 class="card-title">月度总预算</h3><p class="card-sub">' + monthLabel(y, m) + '</p></div></div>' +
      '<div class="budget-total"><span class="budget-big">￥' + fmtNum(spent) + '</span><span class="muted">/ ￥' + fmtNum(b.total) + '</span></div>' +
      '<div class="budget-progress"><div class="budget-fill ' + fillCls + '" style="width:' + Math.min(100, pct) + '%"></div></div>' +
      '<div style="display:flex;gap:8px;margin-top:14px;align-items:center"><input class="field" id="total-budget" type="number" min="0" value="' + b.total + '" style="max-width:160px"><button class="btn btn-primary btn-sm" data-action="save-total-budget">保存总预算</button></div></div>' +
      '<div class="card"><div class="card-head"><div><h3 class="card-title">分类预算</h3><p class="card-sub">按支出分类设置月度额度</p></div></div>' + rows + '</div>';
  }

  function membersHTML() {
    var stats = memberStats();
    var cards = state.members.map(function (m) {
      var s = stats[m.name] || { expense: 0, income: 0 };
      return '<div class="member-card card"><span class="avatar" style="background:' + m.color + '">' + m.emoji + '</span>' +
        '<div class="member-info"><div class="member-name">' + esc(m.name) + '</div>' +
        '<div class="member-stat">支 ￥' + fmtNum(s.expense) + ' · 收 ￥' + fmtNum(s.income) + '</div></div>' +
        (m.name !== '我' ? '<div class="member-actions"><button class="icon-btn" data-action="delete-member" data-id="' + m.id + '" title="移除">' + icon('trash', 16) + '</button></div>' : '') +
        '</div>';
    }).join('');
    return '<div class="card"><div class="card-head"><div><h3 class="card-title">家庭成员</h3><p class="card-sub">按成员统计 ' + monthLabel(state.month.year, state.month.month) + ' 收支</p></div></div>' +
      '<div class="member-grid">' + cards + '<button class="member-add" data-action="add-member">' + icon('plus', 20) + '<span>添加成员</span></button></div></div>';
  }

  function catManageSection(type) {
    var label = type === 'expense' ? '支出分类' : '收入分类';
    var cats = allCategories(type);
    var rows = cats.map(function (c) {
      var meta = CAT_META[c] || { emoji: '📦', color: '#64748b' };
      var isCustom = (state.customCategories[type] || []).indexOf(c) !== -1;
      return '<div class="cat-manage-row"><span class="cat-chip" style="background:' + tint(meta.color, 0.14) + '">' + meta.emoji + '</span>' +
        '<span class="cat-manage-name">' + esc(c) + '</span>' +
        (isCustom ? '<button class="icon-btn" style="margin-left:auto" data-action="delete-category" data-type="' + type + '" data-name="' + esc(c) + '" title="删除">' + icon('trash', 16) + '</button>' : '') +
        '</div>';
    }).join('');
    return '<div class="cat-manage-list"><div class="card-sub" style="margin:12px 0 4px">' + label + '</div>' + rows +
      '<button class="btn btn-ghost btn-sm" style="margin-top:8px" data-action="add-category" data-type="' + type + '">' + icon('plus', 15) + ' 新增分类</button></div>';
  }

  function settingsHTML() {
    var ai = state.settings.ai;
    return '<div class="grid grid-2">' +
      '<div class="card"><div class="card-head"><div><h3 class="card-title">分类管理</h3><p class="card-sub">自定义分类会出现在记账面板</p></div></div>' + catManageSection('expense') + catManageSection('income') + '</div>' +
      '<div class="card"><div class="card-head"><div><h3 class="card-title">数据</h3><p class="card-sub">数据仅保存在本机浏览器</p></div></div>' +
      '<div class="settings-list">' +
      '<div class="setting-row"><div class="setting-body"><div class="setting-name">导出数据</div><div class="setting-desc">下载 JSON 文件用于备份</div></div><button class="btn btn-ghost btn-sm" data-action="export-data">' + icon('download', 15) + ' 导出</button></div>' +
      '<div class="setting-row"><div class="setting-body"><div class="setting-name">导入数据</div><div class="setting-desc">从 JSON 文件恢复账单</div></div><button class="btn btn-ghost btn-sm" data-action="import-data">' + icon('upload', 15) + ' 导入</button></div>' +
      '<div class="setting-row"><div class="setting-body"><div class="setting-name">清空账单</div><div class="setting-desc">删除所有账单记录</div></div><button class="btn btn-danger btn-sm" data-action="clear-data">清空</button></div>' +
      '</div></div>' +
      '</div>' +
      '<div class="card"><div class="card-head"><div><h3 class="card-title">AI 智能记账</h3><p class="card-sub">本地解析始终可用；可启用云端大模型增强复杂句子</p></div></div>' +
      '<div class="settings-list">' +
      '<div class="setting-row"><div class="setting-body"><div class="setting-name">云端大模型增强</div><div class="setting-desc">开启后，复杂句子会发送到所配置的接口解析</div></div>' +
      '<label class="switch"><input type="checkbox" id="ai-enabled"' + (ai.enabled ? ' checked' : '') + '><span class="slider"></span></label></div>' +
      '<div class="setting-row"><div class="setting-body"><div class="setting-name">接口地址</div></div><input class="field" id="ai-base" style="max-width:360px" value="' + esc(ai.baseUrl) + '"></div>' +
      '<div class="setting-row"><div class="setting-body"><div class="setting-name">模型</div></div><input class="field" id="ai-model" style="max-width:180px" value="' + esc(ai.model) + '"></div>' +
      '<div class="setting-row"><div class="setting-body"><div class="setting-name">API Key</div></div><input class="field" id="ai-key" type="password" style="max-width:260px" placeholder="sk-..." value="' + esc(ai.apiKey) + '"></div>' +
      '<div class="setting-row"><button class="btn btn-primary" data-action="save-ai-settings">保存 AI 设置</button></div>' +
      '</div></div>';
  }

  /* ---------- 渲染 ---------- */
  function renderNav() {
    $('#side-nav').innerHTML = VIEWS.map(function (v) {
      return '<button class="nav-item' + (state.view === v.key ? ' active' : '') + '" data-nav="' + v.key + '">' + icon(v.icon, 19) + '<span>' + v.name + '</span></button>';
    }).join('');
    $('#bottom-nav').innerHTML = VIEWS.map(function (v) {
      return '<button class="nav-item' + (state.view === v.key ? ' active' : '') + '" data-nav="' + v.key + '">' + icon(v.icon, 21) + '<span>' + v.name + '</span></button>';
    }).join('');
  }

  function viewSubtitle() {
    var m = monthLabel(state.month.year, state.month.month);
    switch (state.view) {
      case 'home': return m + ' 收支总览';
      case 'details': return m + ' 账单明细';
      case 'stats': return m + ' 统计报表';
      case 'budget': return m + ' 预算管理';
      case 'members': return '家庭成员与分工';
      case 'settings': return '数据、分类与 AI 配置';
      default: return '';
    }
  }

  function render() {
    renderNav();
    var v = VIEWS.filter(function (x) { return x.key === state.view; })[0];
    $('#page-title').textContent = v ? v.name : '首页';
    $('#page-sub').textContent = viewSubtitle();
    $('#month-label').textContent = monthLabel(state.month.year, state.month.month);
    var c = $('#content');
    if (state.view === 'home') c.innerHTML = homeHTML();
    else if (state.view === 'details') c.innerHTML = detailsHTML();
    else if (state.view === 'stats') c.innerHTML = statsHTML();
    else if (state.view === 'budget') c.innerHTML = budgetHTML();
    else if (state.view === 'members') c.innerHTML = membersHTML();
    else if (state.view === 'settings') c.innerHTML = settingsHTML();
  }

  function navigate(view) {
    state.view = view;
    render();
  }

  function updateDetailsList() {
    var el = $('#details-list');
    if (el) el.innerHTML = txListHTML(filteredTxs());
  }

  function shiftMonth(delta) {
    var m = state.month.month + delta, y = state.month.year;
    while (m <= 0) { m += 12; y--; }
    while (m > 12) { m -= 12; y++; }
    state.month = { year: y, month: m };
    render();
  }

  /* ---------- Toast ---------- */
  function toast(msg) {
    var t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2200);
  }

  /* ---------- AI 结果展示 ---------- */
  function loadingHTML(msg) {
    return '<div class="ai-loading">' + icon('sparkles', 16) + ' ' + esc(msg || '识别中…') + '</div>';
  }
  function aiChips(r) {
    return '<span class="ai-chip ' + r.type + '">' + (r.type === 'income' ? '收入' : '支出') + '</span>' +
      '<span class="ai-chip">￥' + fmtNum(r.amount) + '</span>' +
      '<span class="ai-chip">' + esc(r.category) + '</span>' +
      (r.member && r.member !== '我' ? '<span class="ai-chip">' + esc(r.member) + '</span>' : '') +
      '<span class="ai-chip">' + esc(r.date) + '</span>';
  }
  function aiResultHTML(r) {
    if (!r.ok) return '<div class="ai-error">' + esc(r.message || '没识别出来，试试包含金额和用途') + '</div>';
    var hints = r.hints && r.hints.length ? ' · ' + r.hints.map(esc).join('、') : '';
    return '<div class="ai-result"><div class="ai-chips">' + aiChips(r) + '</div>' +
      '<div class="ai-note">' + (r.note ? '备注：' + esc(r.note) : '') + hints + '</div>' +
      '<div class="ai-actions"><button class="btn btn-primary btn-sm" data-action="ai-confirm">确认保存</button>' +
      '<button class="btn btn-ghost btn-sm" data-action="ai-edit">修改后再存</button></div></div>';
  }
  function modalAiResultHTML(r) {
    if (!r.ok) return '<div class="ai-error">' + esc(r.message || '没识别出来，试试包含金额和用途') + '</div>';
    return '<div class="ai-result"><div class="ai-chips">' + aiChips(r) + '</div>' +
      '<div class="ai-note">' + (r.note ? '备注：' + esc(r.note) : '') + '</div>' +
      '<div class="ai-actions"><button class="btn btn-primary btn-sm" data-action="m-ai-save">直接保存</button>' +
      '<button class="btn btn-ghost btn-sm" data-action="m-ai-fill">填入表单</button></div></div>';
  }

  function aiCtx() {
    return { members: state.members.map(function (m) { return m.name; }), categories: CATEGORIES, today: todayStr() };
  }

  function speechAvailable() {
    return !!(window.SpeechRecognition || window.webkitSpeechRecognition);
  }

  function speechErrorText(code) {
    switch (code) {
      case 'not-allowed':
      case 'service-not-allowed':
        return '麦克风权限被拒绝，请在浏览器地址栏左侧允许麦克风权限后重试';
      case 'audio-capture':
        return '未检测到麦克风设备，请确认麦克风已连接并可用';
      case 'network':
        return '语音识别连不上服务：Chrome/Edge 依赖 Google 服务，国内无法访问。macOS 上请改用 Safari 打开试试';
      case 'language-not-supported':
        return '当前浏览器不支持中文语音识别';
      case 'no-speech':
        return '没有听到声音，请靠近麦克风再说一次';
      case 'aborted':
        return '';
      default:
        return '语音识别失败（' + code + '），可改用文字输入';
    }
  }

  function startVoiceInput(inputEl, micBtn, onFinal) {
    if (!speechAvailable()) {
      toast('当前浏览器不支持语音识别，请使用 Chrome / Edge / Safari');
      return;
    }
    if (activeRecognition) {
      try { activeRecognition.stop(); } catch (e) {}
      activeRecognition = null;
      if (micBtn) micBtn.classList.remove('recording');
      return;
    }
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    var rec = new SR();
    rec.lang = 'zh-CN';
    rec.interimResults = true;
    rec.maxAlternatives = 1;
    var finalText = '';

    if (micBtn) micBtn.classList.add('recording');
    rec.onstart = function () {
      toast('正在聆听，请说话…');
    };
    rec.onresult = function (e) {
      var interim = '';
      for (var i = e.resultIndex; i < e.results.length; i++) {
        if (e.results[i].isFinal) finalText += e.results[i][0].transcript;
        else interim += e.results[i][0].transcript;
      }
      if (inputEl) inputEl.value = (finalText + interim).trim();
    };
    rec.onerror = function (e) {
      var msg = speechErrorText(e.error);
      if (msg) toast(msg);
    };
    rec.onend = function () {
      if (micBtn) micBtn.classList.remove('recording');
      activeRecognition = null;
      var text = inputEl ? inputEl.value.trim() : '';
      if (text && onFinal) onFinal(text);
    };

    activeRecognition = rec;
    try { rec.start(); } catch (e) {
      activeRecognition = null;
      if (micBtn) micBtn.classList.remove('recording');
      toast('无法启动语音识别');
    }
  }

  function handleAiSubmit() {
    var input = $('#ai-input');
    var text = input ? input.value.trim() : '';
    if (!text) return toast('先输入一句话');
    var pv = $('#ai-preview');
    pv.hidden = false;
    pv.innerHTML = loadingHTML('正在识别…');
    AI.parse(text, aiCtx(), state.settings.ai).then(function (r) {
      pendingAi = r;
      pv.innerHTML = aiResultHTML(r);
    });
  }

  function saveTxFromResult(r) {
    var tx = { id: uid(), type: r.type, amount: Number(r.amount) || 0, category: r.category || '其他', note: r.note || '', date: r.date || todayStr(), member: r.member || '我', createdAt: new Date().toISOString() };
    state.transactions.unshift(tx);
    saveState();
    render();
  }

  function confirmAiSave() {
    if (!pendingAi || !pendingAi.ok) return;
    saveTxFromResult(pendingAi);
    pendingAi = null;
    var input = $('#ai-input'); if (input) input.value = '';
    var pv = $('#ai-preview'); if (pv) { pv.hidden = true; pv.innerHTML = ''; }
    toast('已智能记入');
  }

  function editPendingAi() {
    if (!pendingAi || !pendingAi.ok) return;
    var r = pendingAi;
    pendingAi = null;
    var input = $('#ai-input'); if (input) input.value = '';
    var pv = $('#ai-preview'); if (pv) { pv.hidden = true; pv.innerHTML = ''; }
    openRecordModal({ type: r.type, amount: r.amount, category: r.category, note: r.note, date: r.date, member: r.member });
  }

  /* ---------- 记账弹窗 ---------- */
  function catGridHTML(type) {
    return allCategories(type).map(function (c) {
      var meta = CAT_META[c] || { emoji: '📦', color: '#64748b' };
      var active = draft && draft.category === c;
      return '<button class="cat-btn' + (active ? ' active' : '') + '" data-cat="' + esc(c) + '"><span class="cat-emoji">' + meta.emoji + '</span><span class="cat-name">' + esc(c) + '</span></button>';
    }).join('');
  }

  function buildRecordModal() {
    var memberOpts = state.members.map(function (m) {
      return '<option value="' + esc(m.name) + '"' + (draft.member === m.name ? ' selected' : '') + '>' + esc(m.name) + '</option>';
    }).join('');
    var manual = '<div class="type-toggle">' +
      '<button class="type-btn expense' + (draft.type === 'expense' ? ' active' : '') + '" data-set-type="expense">支出</button>' +
      '<button class="type-btn income' + (draft.type === 'income' ? ' active' : '') + '" data-set-type="income">收入</button></div>' +
      '<div class="amount-row"><span class="amount-symbol">￥</span><input class="amount-input" id="m-amount" type="number" inputmode="decimal" step="0.01" min="0" placeholder="0.00" value="' + (draft.amount === '' ? '' : draft.amount) + '"></div>' +
      '<div class="cat-grid" id="modal-cats">' + catGridHTML(draft.type) + '</div>' +
      '<div class="modal-field"><label>备注</label><input class="field" id="m-note" value="' + esc(draft.note) + '" placeholder="选填"></div>' +
      '<div class="modal-field"><label>日期</label><input class="field" id="m-date" type="date" value="' + esc(draft.date) + '"></div>' +
      '<div class="modal-field"><label>成员</label><select class="field" id="m-member">' + memberOpts + '</select></div>' +
      '<div class="modal-foot"><button class="btn btn-ghost" data-action="close-modal">取消</button><button class="btn btn-primary" data-action="save-record">保存</button></div>';

    var ai = '<div class="ai-modal"><textarea class="ai-input" id="m-ai-input" placeholder="一句话描述这笔账，例如：今天中午外卖花了 28 元"></textarea>' +
      '<div class="ai-modal-actions"><button class="btn mic-btn" data-action="m-voice-input" type="button" aria-label="语音输入">' + icon('mic', 18) + '</button>' +
      '<button class="btn btn-primary btn-block" data-action="m-ai-parse">' + icon('sparkles', 16) + ' 智能识别</button></div>' +
      '<div id="m-ai-result"></div></div>';

    var html = '<div class="modal">' +
      '<div class="modal-head"><div class="modal-tabs">' +
      '<button class="modal-tab' + (mode === 'manual' ? ' is-active' : '') + '" data-tab="manual">手动录入</button>' +
      '<button class="modal-tab' + (mode === 'ai' ? ' is-active' : '') + '" data-tab="ai">AI 一句话</button></div>' +
      '<button class="icon-btn" data-action="close-modal">' + icon('x', 18) + '</button></div>' +
      '<div id="modal-manual"' + (mode === 'ai' ? ' hidden' : '') + '>' + manual + '</div>' +
      '<div id="modal-ai"' + (mode === 'manual' ? ' hidden' : '') + '>' + ai + '</div></div>';
    $('#modal-backdrop').innerHTML = html;
    $('#modal-backdrop').hidden = false;
    if (mode === 'ai') setTimeout(function () { var t = $('#m-ai-input'); if (t) t.focus(); }, 0);
  }

  function openRecordModal(initial) {
    initial = initial || {};
    var existing = initial.id ? state.transactions.filter(function (t) { return t.id === initial.id; })[0] : null;
    draft = {
      id: initial.id || null,
      type: initial.type || (existing ? existing.type : 'expense'),
      amount: initial.amount !== undefined ? initial.amount : (existing ? existing.amount : ''),
      category: initial.category || (existing ? existing.category : null),
      note: initial.note || (existing ? existing.note : ''),
      date: initial.date || (existing ? existing.date : todayStr()),
      member: initial.member || (existing ? existing.member : (state.members[0] ? state.members[0].name : '我'))
    };
    mode = initial.aiMode ? 'ai' : 'manual';
    buildRecordModal();
  }

  function closeModal() {
    $('#modal-backdrop').hidden = true;
    $('#modal-backdrop').innerHTML = '';
    draft = null;
    modalAiResult = null;
  }

  function setModalTab(tab) {
    mode = tab;
    $$('.modal-tab').forEach(function (b) { b.classList.toggle('is-active', b.dataset.tab === tab); });
    $('#modal-manual').hidden = tab !== 'manual';
    $('#modal-ai').hidden = tab !== 'ai';
    if (tab === 'ai') setTimeout(function () { var t = $('#m-ai-input'); if (t) t.focus(); }, 0);
  }

  function setDraftType(t) {
    draft.type = t;
    $$('#modal-manual .type-btn').forEach(function (b) { b.classList.toggle('active', b.dataset.setType === t); });
    $('#modal-cats').innerHTML = catGridHTML(t);
  }

  function setDraftCategory(c) {
    draft.category = c;
    $$('#modal-cats .cat-btn').forEach(function (b) { b.classList.toggle('active', b.dataset.cat === c); });
  }

  function saveRecord() {
    var amount = parseFloat($('#m-amount').value);
    if (!amount || amount <= 0) return toast('请输入有效金额');
    var tx = {
      id: draft.id || uid(),
      type: draft.type,
      amount: amount,
      category: draft.category || '其他',
      note: ($('#m-note').value || '').trim(),
      date: $('#m-date').value || todayStr(),
      member: $('#m-member').value || (state.members[0] ? state.members[0].name : '我')
    };
    if (draft.id) {
      var i = state.transactions.findIndex(function (t) { return t.id === draft.id; });
      if (i >= 0) state.transactions[i] = Object.assign({}, state.transactions[i], tx);
    } else {
      tx.createdAt = new Date().toISOString();
      state.transactions.unshift(tx);
    }
    saveState();
    closeModal();
    render();
    toast('已保存');
  }

  function handleModalAi() {
    var text = $('#m-ai-input').value.trim();
    if (!text) return toast('请先输入一句话');
    var res = $('#m-ai-result');
    res.innerHTML = loadingHTML('正在识别…');
    AI.parse(text, aiCtx(), state.settings.ai).then(function (r) {
      modalAiResult = r;
      res.innerHTML = modalAiResultHTML(r);
    });
  }

  function confirmModalAi() {
    if (!modalAiResult || !modalAiResult.ok) return;
    saveTxFromResult(modalAiResult);
    modalAiResult = null;
    closeModal();
    toast('已智能记入');
  }

  function fillModalFromAi() {
    if (!modalAiResult || !modalAiResult.ok) return;
    var r = modalAiResult;
    draft.type = r.type;
    draft.category = r.category;
    draft.amount = r.amount;
    draft.note = r.note || '';
    draft.date = r.date;
    draft.member = r.member || '我';
    $('#m-amount').value = r.amount;
    $('#m-note').value = r.note || '';
    $('#m-date').value = r.date;
    $('#m-member').value = r.member || '我';
    $$('#modal-manual .type-btn').forEach(function (b) { b.classList.toggle('active', b.dataset.setType === r.type); });
    $('#modal-cats').innerHTML = catGridHTML(r.type);
    setModalTab('manual');
    toast('已识别，请核对后保存');
  }

  /* ---------- 数据操作 ---------- */
  function editTx(id) {
    var t = state.transactions.filter(function (x) { return x.id === id; })[0];
    if (!t) return;
    openRecordModal({ id: t.id, type: t.type, amount: t.amount, category: t.category, note: t.note, date: t.date, member: t.member });
  }

  function deleteTx(id) {
    if (!confirm('确定删除这条记录？')) return;
    state.transactions = state.transactions.filter(function (t) { return t.id !== id; });
    saveState();
    render();
    toast('已删除');
  }

  function addMember() {
    var name = (prompt('输入成员名称') || '').trim();
    if (!name) return;
    if (state.members.some(function (m) { return m.name === name; })) return toast('该成员已存在');
    var pick = MEMBER_POOL[state.members.length % MEMBER_POOL.length];
    state.members.push({ id: uid(), name: name, emoji: pick.emoji, color: pick.color });
    saveState();
    render();
    toast('已添加「' + name + '」');
  }

  function deleteMember(id) {
    var m = state.members.filter(function (x) { return x.id === id; })[0];
    if (!m) return;
    if (!confirm('移除「' + m.name + '」？其账单会保留，但成员将不再出现在下拉中。')) return;
    state.members = state.members.filter(function (x) { return x.id !== id; });
    saveState();
    render();
    toast('已移除');
  }

  function addCategory(type) {
    var name = (prompt('输入分类名称') || '').trim();
    if (!name) return;
    if (allCategories(type).indexOf(name) !== -1) return toast('该分类已存在');
    state.customCategories[type].push(name);
    saveState();
    render();
    toast('已添加分类「' + name + '」');
  }

  function deleteCategory(type, name) {
    state.customCategories[type] = state.customCategories[type].filter(function (c) { return c !== name; });
    saveState();
    render();
    toast('已删除分类「' + name + '」');
  }

  function saveTotalBudget() {
    var v = parseFloat($('#total-budget').value);
    if (!v || v < 0) return toast('请输入有效预算');
    state.budgets.total = v;
    saveState();
    render();
    toast('已保存总预算');
  }

  function saveCatBudget(cat, el) {
    var input = el.closest('.budget-row').querySelector('.cat-budget-input');
    var v = input ? parseFloat(input.value) : NaN;
    if (isNaN(v) || v < 0) return toast('请输入有效预算');
    state.budgets.categories[cat] = v;
    saveState();
    render();
    toast('已保存「' + cat + '」预算');
  }

  function exportData() {
    var data = JSON.stringify({ exportedAt: new Date().toISOString(), members: state.members, transactions: state.transactions, budgets: state.budgets, customCategories: state.customCategories, settings: state.settings }, null, 2);
    var blob = new Blob([data], { type: 'application/json' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = '家账备份-' + todayStr() + '.json';
    a.click();
    URL.revokeObjectURL(a.href);
    toast('已导出');
  }

  function importData() {
    var input = document.createElement('input');
    input.type = 'file';
    input.accept = 'application/json';
    input.onchange = function () {
      var f = input.files[0];
      if (!f) return;
      var r = new FileReader();
      r.onload = function () {
        try {
          var d = JSON.parse(r.result);
          state.members = d.members || state.members;
          state.transactions = d.transactions || [];
          state.budgets = d.budgets || state.budgets;
          state.customCategories = d.customCategories || state.customCategories;
          if (d.settings) state.settings = Object.assign({}, state.settings, d.settings);
          saveState();
          render();
          toast('已导入');
        } catch (e) {
          toast('导入失败：文件格式错误');
        }
      };
      r.readAsText(f);
    };
    input.click();
  }

  function clearData() {
    if (!confirm('确定清空所有账单？此操作不可恢复。')) return;
    state.transactions = [];
    saveState();
    render();
    toast('已清空账单');
  }

  function saveAiSettings() {
    state.settings.ai = {
      enabled: $('#ai-enabled').checked,
      baseUrl: ($('#ai-base').value || '').trim(),
      model: ($('#ai-model').value || '').trim(),
      apiKey: ($('#ai-key').value || '').trim()
    };
    saveState();
    render();
    toast('已保存 AI 设置');
  }

  /* ---------- 事件 ---------- */
  function onClick(e) {
    var el = e.target.closest('[data-action],[data-nav],[data-view],[data-tab],[data-set-type],[data-cat]');
    if (!el) return;
    if (el.dataset.nav) { navigate(el.dataset.nav); return; }
    if (el.dataset.view) { navigate(el.dataset.view); return; }
    if (el.dataset.action) {
      switch (el.dataset.action) {
        case 'open-record': openRecordModal(); break;
        case 'close-modal': closeModal(); break;
        case 'month-prev': shiftMonth(-1); break;
        case 'month-next': shiftMonth(1); break;
        case 'edit-tx': editTx(el.dataset.id); break;
        case 'delete-tx': deleteTx(el.dataset.id); break;
        case 'save-record': saveRecord(); break;
        case 'voice-input': startVoiceInput($('#ai-input'), el, handleAiSubmit); break;
        case 'ai-submit': handleAiSubmit(); break;
        case 'ai-confirm': confirmAiSave(); break;
        case 'ai-edit': editPendingAi(); break;
        case 'm-voice-input': startVoiceInput($('#m-ai-input'), el, handleModalAi); break;
        case 'm-ai-parse': handleModalAi(); break;
        case 'm-ai-save': confirmModalAi(); break;
        case 'm-ai-fill': fillModalFromAi(); break;
        case 'set-filter': setFilter(el.dataset.k, el.dataset.v); break;
        case 'add-member': addMember(); break;
        case 'delete-member': deleteMember(el.dataset.id); break;
        case 'add-category': addCategory(el.dataset.type); break;
        case 'delete-category': deleteCategory(el.dataset.type, el.dataset.name); break;
        case 'save-total-budget': saveTotalBudget(); break;
        case 'save-cat-budget': saveCatBudget(el.dataset.cat, el); break;
        case 'export-data': exportData(); break;
        case 'import-data': importData(); break;
        case 'clear-data': clearData(); break;
        case 'save-ai-settings': saveAiSettings(); break;
      }
      return;
    }
    if (el.dataset.tab) { setModalTab(el.dataset.tab); return; }
    if (el.dataset.setType) { setDraftType(el.dataset.setType); return; }
    if (el.dataset.cat) { setDraftCategory(el.dataset.cat); return; }
  }

  function setFilter(k, v) {
    state.filters[k] = v;
    if (k === 'type') render();
    else updateDetailsList();
  }

  function onInput(e) {
    if (e.target.id === 'search-input') {
      state.filters.search = e.target.value;
      updateDetailsList();
    }
  }

  function onChange(e) {
    if (e.target.dataset && e.target.dataset.filter) {
      state.filters[e.target.dataset.filter] = e.target.value;
      updateDetailsList();
    }
  }

  function onKeydown(e) {
    if (e.key === 'Enter' && e.target.id === 'ai-input') {
      e.preventDefault();
      handleAiSubmit();
    }
    if (e.key === 'Escape') {
      if (!$('#modal-backdrop').hidden) closeModal();
    }
  }

  /* ---------- 初始化 ---------- */
  document.addEventListener('click', onClick);
  document.addEventListener('input', onInput);
  document.addEventListener('change', onChange);
  document.addEventListener('keydown', onKeydown);
  $('#modal-backdrop').addEventListener('click', function (e) {
    if (e.target.id === 'modal-backdrop') closeModal();
  });
  $('#add-btn').addEventListener('click', function () { openRecordModal(); });
  $('#fab').addEventListener('click', function () { openRecordModal(); });
  $('#month-prev').addEventListener('click', function () { shiftMonth(-1); });
  $('#month-next').addEventListener('click', function () { shiftMonth(1); });

  render();
})();
