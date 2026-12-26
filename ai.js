/* 家账 · AI 智能记账引擎
 * 本地优先：内置规则解析，离线可用、文本不出本机。
 * 可选：在「设置 - AI」中配置云端大模型后，复杂句子走 LLM，失败自动回退本地。 */
(function (global) {
  'use strict';

  var CN_DIGITS = { 零: 0, 一: 1, 二: 2, 两: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9 };

  var EXPENSE_KEYWORDS = {
    '餐饮': ['吃', '餐', '饭', '早餐', '午餐', '晚餐', '外卖', '奶茶', '咖啡', '水果', '买菜', '超市', '零食', '酒', '烧烤', '火锅', '聚餐', '餐厅', '早点', '夜宵'],
    '交通': ['打车', '滴滴', '出租', '地铁', '公交', '高铁', '火车', '加油', '停车', '机票', '飞机', '汽车', '共享单车', '骑行', '车票', '过路费'],
    '购物': ['买', '购', '淘宝', '京东', '拼多多', '衣服', '鞋', '包', '化妆品', '日用品', '家具', '电器', '手机', '数码', '超市', '商场'],
    '居住': ['房租', '物业', '水费', '电费', '燃气', '煤气', '维修', '装修', '家居', '宽带', '房贷'],
    '娱乐': ['电影', '游戏', 'KTV', '唱歌', '旅游', '门票', '演出', '健身', '运动', '按摩', '美容', '乐园', '酒店'],
    '医疗': ['药', '医院', '挂号', '看病', '体检', '牙', '诊所', '疫苗', '检查'],
    '教育': ['学费', '培训', '书', '课程', '考试', '辅导', '兴趣班', '文具', '报名'],
    '人情': ['红包', '礼物', '份子', '随礼', '请客', '送礼', '结婚', '生日', '人情'],
    '通讯': ['话费', '流量', '宽带', '网费', '手机费', '充值']
  };

  var INCOME_KEYWORDS = {
    '工资': ['工资', '薪水', '发薪', '月薪', '薪'],
    '奖金': ['奖金', '年终奖', '绩效', '提成'],
    '理财': ['理财', '利息', '基金', '股票', '收益', '分红', '余额宝', '存款', '债券'],
    '红包': ['红包', '转账', '收钱', '收款'],
    '报销': ['报销', '退款', '退费', '返现']
  };

  var INCOME_HINTS = ['工资', '薪水', '发薪', '奖金', '年终奖', '理财', '利息', '基金', '股票', '收益', '分红', '收到', '到账', '收入', '报销', '退款', '收钱', '收款', '赚', '返现', '余额宝'];
  var EXPENSE_HINTS = ['花', '买', '付', '消费', '支出', '打车', '吃', '餐', '喝', '订', '缴', '交', '充值', '加油', '购', '买', '付费'];

  function pad(n) { return String(n).padStart(2, '0'); }
  function fmtDate(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }

  // 解析中文数字（覆盖常见金额表达，如 一百二、一千五、一万二、三万五）。
  function parseSection(s) {
    if (!s) return 0;
    var total = 0, num = 0, unit = 1;
    for (var i = 0; i < s.length; i++) {
      var ch = s[i];
      if (CN_DIGITS[ch] !== undefined) {
        num = CN_DIGITS[ch];
      } else if (ch === '十') {
        total += (num || 1) * 10;
        num = 0;
        unit = 10;
      } else if (ch === '百') {
        total += (num || 1) * 100;
        num = 0;
        unit = 100;
      } else if (ch === '千') {
        total += (num || 1) * 1000;
        num = 0;
        unit = 1000;
      }
    }
    if (num > 0) total += num * (unit >= 100 ? unit / 10 : 1);
    return total;
  }

  function cnToNumber(s) {
    s = s.replace(/两/g, '二').replace(/零/g, '');
    if (!s) return NaN;
    var parts = s.split('万');
    if (parts.length === 2) {
      var high = parts[0] ? parseSection(parts[0]) : 1;
      var lowRaw = parts[1];
      var low = lowRaw ? parseSection(lowRaw) : 0;
      var bareLow = /^[一二三四五六七八九]$/.test(lowRaw);
      return high * 10000 + (bareLow ? low * 1000 : low);
    }
    return parseSection(s);
  }

  function extractAmount(text) {
    var m;
    m = text.match(/[￥¥]\s*(\d+(?:\.\d{1,2})?)/);
    if (m) return { value: parseFloat(m[1]), span: m[0] };

    m = text.match(/(\d+(?:\.\d{1,2})?)\s*(?:元|块钱|块|圆|人民币)/);
    if (m) return { value: parseFloat(m[1]), span: m[0] };

    m = text.match(/([零一二两三四五六七八九十百千万]+)\s*(?:元|块钱|块|圆|人民币)/);
    if (m) {
      var v = cnToNumber(m[1]);
      if (!isNaN(v)) return { value: v, span: m[0] };
    }

    m = text.match(/(?:花了|花|买了|买|付了|付|消费了|消费|支出了|支出|收入|到账|收到|转了|发了|用了|充了)\s*(\d+(?:\.\d{1,2})?)/);
    if (m) return { value: parseFloat(m[1]), span: m[0] };

    return null;
  }

  function parseDate(text, today) {
    var base = today ? new Date(today + 'T00:00:00') : new Date();
    var rel = { '大前天': -3, '前天': -2, '昨天': -1, '今天': 0, '明天': 1, '后天': 2 };
    for (var word in rel) {
      if (text.indexOf(word) !== -1) {
        var d = new Date(base);
        d.setDate(d.getDate() + rel[word]);
        return { date: fmtDate(d), span: word, explicit: true };
      }
    }
    var m = text.match(/(\d{1,2})\s*月\s*(\d{1,2})\s*[日号]/);
    if (m) {
      var d2 = new Date(base.getFullYear(), parseInt(m[1], 10) - 1, parseInt(m[2], 10));
      return { date: fmtDate(d2), span: m[0], explicit: true };
    }
    return { date: fmtDate(base), span: null, explicit: false };
  }

  function detectType(text) {
    var income = 0, expense = 0;
    for (var i = 0; i < INCOME_HINTS.length; i++) if (text.indexOf(INCOME_HINTS[i]) !== -1) income++;
    for (var j = 0; j < EXPENSE_HINTS.length; j++) if (text.indexOf(EXPENSE_HINTS[j]) !== -1) expense++;
    if (text.indexOf('发红包') !== -1 || text.indexOf('给红包') !== -1) expense += 2;
    return income > expense ? 'income' : 'expense';
  }

  function detectCategory(text, type) {
    var map = type === 'income' ? INCOME_KEYWORDS : EXPENSE_KEYWORDS;
    var best = null, bestScore = 0;
    for (var cat in map) {
      var score = 0;
      var words = map[cat];
      for (var i = 0; i < words.length; i++) {
        if (text.indexOf(words[i]) !== -1) score += words[i].length + 1;
      }
      if (score > bestScore) { bestScore = score; best = cat; }
    }
    return { category: best || '其他', score: bestScore };
  }

  function detectMember(text, members) {
    var names = (members || []).filter(function (n) { return n && n !== '我'; });
    for (var i = 0; i < names.length; i++) {
      if (text.indexOf(names[i]) !== -1) return { member: names[i], span: names[i] };
    }
    return { member: null, span: null };
  }

  function buildNote(text, removeSpans) {
    var note = text;
    (removeSpans || []).forEach(function (s) { if (s) note = note.replace(s, ''); });
    note = note
      .replace(/[，。！？,.!?、；;：:\s]+/g, ' ')
      .replace(/(我|我们|家里|一笔|一下|的|了)/g, ' ')
      .replace(/(花了|花|买了|买|付了|付|支付|消费|支出|收入|到账|收到|转了|发了|交了|缴了|充了|记)/g, ' ')
      .replace(/(和|一起|跟)/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    return note;
  }

  function parseLocal(text, ctx) {
    ctx = ctx || {};
    var hints = [];
    var amount = extractAmount(text);
    if (!amount) {
      return { ok: false, source: 'local', message: '没有识别到金额，请带上金额和用途，例如「打车花了 36 元」。' };
    }
    var type = detectType(text);
    var cat = detectCategory(text, type);
    if (cat.score === 0) hints.push('分类未明确，默认「其他」');
    var mem = detectMember(text, ctx.members);
    var date = parseDate(text, ctx.today);
    if (date.explicit) hints.push('日期识别为 ' + (date.span || date.date));
    var note = buildNote(text, [amount.span, date.span, mem.span]);

    var confidence = 0.55;
    if (cat.score > 0) confidence += 0.2;
    if (mem.member) confidence += 0.1;
    if (date.explicit) confidence += 0.1;
    confidence = Math.min(confidence, 0.98);

    return {
      ok: true,
      source: 'local',
      type: type,
      amount: amount.value,
      category: cat.category,
      note: note,
      date: date.date,
      member: mem.member || (ctx.members && ctx.members[0]) || '我',
      confidence: confidence,
      hints: hints
    };
  }

  function extractJson(str) {
    var start = str.indexOf('{');
    var end = str.lastIndexOf('}');
    if (start === -1 || end <= start) return null;
    try { return JSON.parse(str.slice(start, end + 1)); } catch (e) { return null; }
  }

  function systemPrompt(ctx) {
    var expense = (ctx.categories && ctx.categories.expense) ? ctx.categories.expense.join(',') : '餐饮,交通,购物,居住,娱乐,医疗,教育,人情,通讯,其他';
    var income = (ctx.categories && ctx.categories.income) ? ctx.categories.income.join(',') : '工资,奖金,理财,红包,报销,其他';
    var members = (ctx.members && ctx.members.length) ? ctx.members.join(',') : '我';
    return '你是家庭记账的智能解析助手。把用户的一句话记账描述解析成 JSON，只输出一个 JSON 对象，不要输出任何解释文字。' +
      '字段：{"type":"expense|income","amount":number,"category":string,"note":string,"date":"YYYY-MM-DD","member":string,"confidence":number}。' +
      '规则：amount 为正数；今天日期是 ' + (ctx.today || '') + '，昨天/前天据此推算，未说明日期用今天；' +
      '支出分类只能从 [' + expense + '] 选择，收入分类只能从 [' + income + '] 选择，无法判断用「其他」；' +
      'member 从 [' + members + '] 选择，无法判断用「我」；note 保留地点、物品、用途等具体描述，去掉金额、日期、分类词。';
  }

  async function parseWithCloud(text, ctx, ai) {
    var url = ai.baseUrl || 'https://api.openai.com/v1/chat/completions';
    var model = ai.model || 'gpt-4o-mini';
    var controller = new AbortController();
    var timer = setTimeout(function () { controller.abort(); }, 15000);
    try {
      var resp = await fetch(url, {
        method: 'POST',
        signal: controller.signal,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer ' + ai.apiKey
        },
        body: JSON.stringify({
          model: model,
          temperature: 0,
          messages: [
            { role: 'system', content: systemPrompt(ctx) },
            { role: 'user', content: text }
          ]
        })
      });
      if (!resp.ok) throw new Error('HTTP ' + resp.status);
      var data = await resp.json();
      var content = data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content;
      var parsed = extractJson(content || '');
      if (!parsed) throw new Error('empty json');
      return normalizeCloudResult(parsed, ctx);
    } finally {
      clearTimeout(timer);
    }
  }

  function normalizeCloudResult(p, ctx) {
    var expense = (ctx.categories && ctx.categories.expense) || [];
    var income = (ctx.categories && ctx.categories.income) || [];
    var type = p.type === 'income' ? 'income' : 'expense';
    var allowed = type === 'income' ? income : expense;
    var category = allowed.indexOf(p.category) !== -1 ? p.category : '其他';
    return {
      ok: true,
      source: 'cloud',
      type: type,
      amount: Math.max(0, Number(p.amount) || 0),
      category: category,
      note: String(p.note || ''),
      date: /^\d{4}-\d{2}-\d{2}$/.test(p.date) ? p.date : (ctx.today || fmtDate(new Date())),
      member: String(p.member || '我'),
      confidence: Number(p.confidence) || 0.8,
      hints: ['由云端大模型解析']
    };
  }

  async function parse(text, ctx, ai) {
    if (ai && ai.enabled && ai.apiKey) {
      try {
        return await parseWithCloud(text, ctx, ai);
      } catch (e) {
        var fallback = parseLocal(text, ctx);
        if (fallback.ok) fallback.hints.push('云端解析失败，已回退本地识别');
        else fallback.message = '云端解析失败，且本地也未识别到金额';
        return fallback;
      }
    }
    return parseLocal(text, ctx);
  }

  global.AI = { parse: parse, parseLocal: parseLocal };
})(window);
