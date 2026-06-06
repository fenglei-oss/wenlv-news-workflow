const storageKey = "tourism-news-workflow-v1";

const icons = {
  radar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M19.1 4.9A10 10 0 1 1 4.9 19.1"/><path d="M12 12 21 3"/><path d="M12 12h.01"/><path d="M7.1 16.9a7 7 0 0 1 0-9.8"/><path d="M16.9 7.1a7 7 0 0 1 0 9.8"/></svg>`,
  kanban: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/><path d="M15 4v16"/></svg>`,
  folder: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/></svg>`,
  log: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/><path d="M8 13h8"/><path d="M8 17h6"/></svg>`,
  spark: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7Z"/><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8Z"/></svg>`,
  flame: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M8.5 14.5A3.5 3.5 0 0 0 12 20a5.5 5.5 0 0 0 5.5-5.5c0-3.8-3.2-6-4.2-9.5-.3 2.2-1.7 3.4-3.3 4.7-1.3 1-2.5 2.2-2.5 4.8Z"/><path d="M12 20a2.5 2.5 0 0 0 2.5-2.5c0-1.6-1.2-2.6-2.1-3.7-.2 1.2-.9 1.9-1.6 2.6A2.2 2.2 0 0 0 12 20Z"/></svg>`,
  link: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M10 13a5 5 0 0 0 7.1 0l2-2a5 5 0 0 0-7.1-7.1l-1.1 1.1"/><path d="M14 11a5 5 0 0 0-7.1 0l-2 2A5 5 0 0 0 12 20.1l1.1-1.1"/></svg>`,
  cursor: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="m4 4 7.1 16 2.2-6.8L20 11Z"/></svg>`
};

const hotItems = [
  {
    id: "h1",
    title: "贵州黔东南村寨非遗巡游短视频热度连续攀升",
    region: "贵州",
    type: "出圈",
    heat: 91,
    time: "今天 09:18",
    source: "抖音热榜",
    summary: "多条游客自拍视频进入本地榜单，评论集中在非遗服饰、村寨夜游与交通承载。",
    sentiment: ["非遗", "夜游", "年轻化", "交通", "体验感", "烟火气"],
    timeline: [
      ["08:20", "地方融媒发布周末巡游预告"],
      ["09:18", "短视频平台相关话题进入同城热榜"],
      ["10:05", "景区官方补充预约与接驳说明"]
    ],
    history: [
      ["2025端午苗寨夜游出圈", "高热度持续 36 小时，最终采用人文体验角度。"],
      ["侗族大歌沉浸式传播", "适合做短视频二创链路拆解。"]
    ]
  },
  {
    id: "h2",
    title: "西北环线热门景区发布暑期限流预约提醒",
    region: "甘肃",
    type: "节庆",
    heat: 76,
    time: "今天 08:42",
    source: "景区公告",
    summary: "多个景点同步提示暑期预约峰值，OTA搜索指数上涨，适合做服务信息选题。",
    sentiment: ["预约", "暑期", "亲子游", "限流", "错峰", "攻略"],
    timeline: [
      ["07:50", "景区公告更新预约规则"],
      ["08:42", "OTA平台关键词搜索量明显上行"],
      ["09:40", "地方文旅账号转发交通指南"]
    ],
    history: [
      ["莫高窟暑期预约问答", "服务型稿件传播稳定，投诉风险低。"],
      ["环线自驾安全提示", "适合与气象、交警数据交叉核验。"]
    ]
  },
  {
    id: "h3",
    title: "海岛民宿退订争议引发平台投诉集中反馈",
    region: "海南",
    type: "投诉",
    heat: 84,
    time: "今天 10:12",
    source: "OTA平台",
    summary: "雨季出行变化叠加高价房源退订条款，消费者对平台协调效率讨论升温。",
    sentiment: ["退订", "价格", "雨季", "权益", "协调", "预警"],
    timeline: [
      ["09:30", "OTA评论区出现集中反馈"],
      ["10:12", "社交平台投诉帖转发增加"],
      ["10:46", "平台客服账号发布处理入口"]
    ],
    history: [
      ["五一民宿退改争议", "需重点核验平台规则与商家合同。"],
      ["台风天气出游保障", "可延展至出行保险与平台治理。"]
    ]
  },
  {
    id: "h4",
    title: "江南古镇夜游灯会新增低空表演引发周边讨论",
    region: "江苏",
    type: "节庆",
    heat: 68,
    time: "昨天 22:36",
    source: "地方融媒",
    summary: "夜游项目带动客流增长，居民对噪音、疏散与商业化提出不同意见。",
    sentiment: ["夜经济", "灯会", "低空", "噪音", "客流", "治理"],
    timeline: [
      ["20:00", "活动开启首场低空表演"],
      ["22:36", "地方融媒发布现场图文"],
      ["23:20", "社区群讨论交通与噪音管理"]
    ],
    history: [
      ["古城夜游消费复苏", "适合用客流与商户访谈支撑。"],
      ["无人机表演安全管理", "需补监管口径。"]
    ]
  },
  {
    id: "h5",
    title: "川西小众徒步线路因攻略外溢出现垃圾清运压力",
    region: "四川",
    type: "突发",
    heat: 89,
    time: "今天 11:06",
    source: "社交媒体",
    summary: "攻略平台带火未成熟线路，志愿者和当地村社提示生态承载风险。",
    sentiment: ["小众", "徒步", "生态", "垃圾", "承载", "治理"],
    timeline: [
      ["08:15", "户外攻略帖进入平台推荐"],
      ["11:06", "当地志愿者发布清运压力说明"],
      ["12:10", "乡镇账号提示不要进入未开放区域"]
    ],
    history: [
      ["野景点安全边界报道", "适合做治理型解释稿。"],
      ["小众目的地流量反噬", "可复盘平台推荐责任。"]
    ]
  },
  {
    id: "h6",
    title: "东北老工业遗址研学游订单环比增长明显",
    region: "辽宁",
    type: "出圈",
    heat: 73,
    time: "今天 07:55",
    source: "OTA平台",
    summary: "毕业季研学订单增长，工业遗址与城市更新线路受到家庭客群关注。",
    sentiment: ["研学", "工业遗址", "城市更新", "家庭", "订单", "转型"],
    timeline: [
      ["07:55", "OTA平台披露研学线路订单增长"],
      ["08:30", "博物馆发布团体预约提醒"],
      ["09:15", "地方融媒补充城市更新背景"]
    ],
    history: [
      ["工业遗产变身文旅场景", "适合做转型观察。"],
      ["研学游规范化报道", "需补教育与市场监管视角。"]
    ]
  }
];

const columns = [
  { id: "todo", title: "待评估" },
  { id: "doing", title: "进行中" },
  { id: "done", title: "已采用" }
];

const defaultState = {
  selectedId: null,
  topics: [
    createTopic("h1", "todo", "核验官方活动安排与客流数据，优先看能否形成短视频传播复盘。"),
    createTopic("h3", "doing", "联系平台与消费者，避免只引用单方投诉。")
  ],
  logs: ["系统初始化：接入景区公告、地方融媒、社交媒体、OTA平台四类信源。"]
};

let state = loadState();

const hotPool = document.querySelector("#hotPool");
const kanbanBoard = document.querySelector("#kanbanBoard");
const detailContent = document.querySelector("#detailContent");
const detailSourceLine = document.querySelector("#detailSourceLine");
const regionFilter = document.querySelector("#regionFilter");
const typeFilter = document.querySelector("#typeFilter");
const aiSuggestionText = document.querySelector("#aiSuggestionText");
const actionOutput = document.querySelector("#actionOutput");
const triPanel = document.querySelector("#triPanel");

document.querySelectorAll("[data-icon]").forEach((node) => {
  const icon = icons[node.dataset.icon];
  if (icon) node.innerHTML = icon;
});

init();

function init() {
  renderRegionOptions();
  renderHotPool();
  renderKanban();
  renderDetails();
  bindEvents();
}

function loadState() {
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey));
    if (stored && Array.isArray(stored.topics)) return stored;
  } catch {
    return structuredClone(defaultState);
  }
  return structuredClone(defaultState);
}

function saveState() {
  localStorage.setItem(storageKey, JSON.stringify(state));
}

function createTopic(hotId, status, note) {
  const hot = hotItems.find((item) => item.id === hotId);
  return {
    id: `topic-${hotId}`,
    hotId,
    status,
    note: note || "等待编辑补充采访价值、风险点与发布窗口。",
    createdAt: new Date().toISOString(),
    title: hot?.title || "未命名选题",
    summary: hot?.summary || ""
  };
}

function bindEvents() {
  regionFilter.addEventListener("change", renderHotPool);
  typeFilter.addEventListener("change", renderHotPool);

  hotPool.addEventListener("click", (event) => {
    const card = event.target.closest(".hot-card");
    if (!card) return;
    const id = card.dataset.id;
    const action = event.target.closest("[data-action]")?.dataset.action;
    if (action === "stash") addTopic(id, "todo");
    if (action === "promote") addTopic(id, "doing");
    selectItem(id);
  });

  kanbanBoard.addEventListener("click", (event) => {
    const card = event.target.closest(".topic-card");
    if (card) selectItem(card.dataset.hotId);
  });

  kanbanBoard.addEventListener("dragstart", (event) => {
    const card = event.target.closest(".topic-card");
    if (!card) return;
    event.dataTransfer.setData("text/plain", card.dataset.topicId);
    event.dataTransfer.effectAllowed = "move";
  });

  kanbanBoard.addEventListener("dragover", (event) => {
    const zone = event.target.closest(".drop-zone");
    if (!zone) return;
    event.preventDefault();
    zone.classList.add("is-over");
  });

  kanbanBoard.addEventListener("dragleave", (event) => {
    const zone = event.target.closest(".drop-zone");
    if (zone && !zone.contains(event.relatedTarget)) zone.classList.remove("is-over");
  });

  kanbanBoard.addEventListener("drop", (event) => {
    const zone = event.target.closest(".drop-zone");
    if (!zone) return;
    event.preventDefault();
    zone.classList.remove("is-over");
    const topicId = event.dataTransfer.getData("text/plain");
    moveTopic(topicId, zone.dataset.status);
  });

  document.querySelector("#trendBtn").addEventListener("click", generateTrend);
  document.querySelector("#briefBtn").addEventListener("click", generateBrief);
  document.querySelector("#pushBtn").addEventListener("click", pushToCms);
  document.querySelector("#resetBoardBtn").addEventListener("click", resetBoard);
  document.querySelector("#clearAdoptedBtn").addEventListener("click", clearAdopted);

  document.querySelectorAll(".nav-item").forEach((button) => {
    button.addEventListener("click", () => activateNav(button));
  });

  bindSplitters();
}

function renderRegionOptions() {
  const regions = [...new Set(hotItems.map((item) => item.region))];
  regionFilter.insertAdjacentHTML(
    "beforeend",
    regions.map((region) => `<option value="${region}">${region}</option>`).join("")
  );
}

function renderHotPool() {
  const region = regionFilter.value;
  const type = typeFilter.value;
  const filtered = hotItems.filter((item) => {
    const regionMatch = region === "all" || item.region === region;
    const typeMatch = type === "all" || item.type === type;
    return regionMatch && typeMatch;
  });

  hotPool.innerHTML = filtered.map(renderHotCard).join("");
}

function renderHotCard(item) {
  const selected = state.selectedId === item.id ? " is-selected" : "";
  const alertClass = item.type === "突发" || item.type === "投诉" ? " alert" : "";
  const exists = state.topics.some((topic) => topic.hotId === item.id);
  return `
    <article class="hot-card${selected}" data-id="${item.id}">
      <h3>${escapeHtml(item.title)}</h3>
      <div class="card-meta">
        <span class="heat">${icons.flame}${item.heat}</span>
        <span class="type-chip${alertClass}">${item.type}</span>
        <span class="source-chip">${item.source}</span>
      </div>
      <div class="topic-summary">${escapeHtml(item.summary)}</div>
      <div class="topic-meta">
        <span>${item.region}</span>
        <span>${item.time}</span>
      </div>
      <div class="card-actions">
        <button class="light-button compact" data-action="stash">${exists ? "已暂存" : "暂存"}</button>
        <button class="primary-button compact" data-action="promote">选题</button>
      </div>
    </article>
  `;
}

function renderKanban() {
  kanbanBoard.innerHTML = columns
    .map((column) => {
      const topics = state.topics.filter((topic) => topic.status === column.id);
      return `
        <section class="kanban-column">
          <div class="column-head">
            <h3>${column.title}</h3>
            <span class="column-count">${topics.length}</span>
          </div>
          <div class="drop-zone" data-status="${column.id}">
            ${topics.map(renderTopicCard).join("") || `<div class="topic-summary">拖入热点卡片形成选题线索</div>`}
          </div>
        </section>
      `;
    })
    .join("");
}

function renderTopicCard(topic) {
  const hot = hotItems.find((item) => item.id === topic.hotId);
  if (!hot) return "";
  const selected = state.selectedId === hot.id ? " is-selected" : "";
  return `
    <article class="topic-card${selected}" draggable="true" data-topic-id="${topic.id}" data-hot-id="${hot.id}">
      <h3>${escapeHtml(topic.title)}</h3>
      <div class="topic-meta">
        <span class="heat">${icons.flame}${hot.heat}</span>
        <span class="source-chip">${hot.source}</span>
      </div>
      <p class="topic-summary">${escapeHtml(topic.summary)}</p>
      <div class="note-bubble">${escapeHtml(topic.note)}</div>
      <div class="link-line">${icons.link} 关联信源链：${hot.source} / ${hot.region}文旅线</div>
    </article>
  `;
}

function renderDetails() {
  const item = hotItems.find((hot) => hot.id === state.selectedId);
  if (!item) {
    detailSourceLine.textContent = "点击热点或选题查看完整线索";
    detailContent.innerHTML = `
      <div class="empty-state">
        ${icons.cursor}
        <strong>请选择一个热点</strong>
        <p>时间线、情感词云、相似历史选题会在这里汇总。</p>
      </div>
    `;
    return;
  }

  const topic = state.topics.find((candidate) => candidate.hotId === item.id);
  detailSourceLine.textContent = `${item.source} · ${item.region} · ${item.time}`;
  detailContent.innerHTML = `
    <div class="detail-title">
      <h3>${escapeHtml(item.title)}</h3>
      <div class="card-meta">
        <span class="heat">${icons.flame}${item.heat}</span>
        <span class="type-chip ${item.type === "突发" || item.type === "投诉" ? "alert" : ""}">${item.type}</span>
        <span class="source-chip">${item.source}</span>
      </div>
    </div>

    <div class="detail-grid">
      <div class="stat-box">
        <span>热度指数</span>
        <strong>${item.heat}</strong>
      </div>
      <div class="stat-box">
        <span>工作流状态</span>
        <strong>${topic ? statusName(topic.status) : "未入池"}</strong>
      </div>
    </div>

    <section class="section-block">
      <h3>完整时间线</h3>
      <div class="timeline">
        ${item.timeline.map(([time, text]) => `<div class="timeline-item"><time>${time}</time>${escapeHtml(text)}</div>`).join("")}
      </div>
    </section>

    <section class="section-block">
      <h3>情感分析词云</h3>
      <div class="word-cloud">
        ${item.sentiment.map((word) => `<span>${escapeHtml(word)}</span>`).join("")}
      </div>
    </section>

    <section class="section-block">
      <h3>相似历史选题参考</h3>
      <div class="history-list">
        ${item.history.map(([title, note]) => `<div class="history-card"><strong>${escapeHtml(title)}</strong><p>${escapeHtml(note)}</p></div>`).join("")}
      </div>
    </section>
  `;
}

function selectItem(id) {
  state.selectedId = id;
  saveState();
  renderHotPool();
  renderKanban();
  renderDetails();
}

function addTopic(hotId, status) {
  const existing = state.topics.find((topic) => topic.hotId === hotId);
  const hot = hotItems.find((item) => item.id === hotId);
  if (existing) {
    existing.status = status;
    addLog(`更新选题状态：${hot.title} -> ${statusName(status)}`);
  } else {
    state.topics.push(createTopic(hotId, status));
    addLog(`新增选题：${hot.title} -> ${statusName(status)}`);
  }
  saveState();
  renderKanban();
}

function moveTopic(topicId, status) {
  const topic = state.topics.find((item) => item.id === topicId);
  if (!topic) return;
  topic.status = status;
  addLog(`拖拽流转：${topic.title} -> ${statusName(status)}`);
  saveState();
  renderKanban();
  renderDetails();
}

function generateTrend() {
  const candidates = hotItems
    .slice()
    .sort((a, b) => b.heat - a.heat)
    .slice(0, 3)
    .map((item) => `${item.region}${item.type}`)
    .join("、");
  aiSuggestionText.textContent = `未来 6 小时关注 ${candidates}；建议优先处理投诉/突发类核验，再推进出圈类解释稿。`;
  addLog("AI趋势预测：已生成未来 6 小时选题优先级建议。");
  saveState();
}

function generateBrief() {
  const item = hotItems.find((hot) => hot.id === state.selectedId);
  if (!item) {
    actionOutput.textContent = "请先选择一个热点或选题卡片。";
    return;
  }
  actionOutput.innerHTML = `
    <strong>简报已生成</strong><br>
    ${escapeHtml(item.title)}。热度指数 ${item.heat}，主要信源为 ${item.source}，建议角度：${briefAngle(item)}。
  `;
  addLog(`生成简报：${item.title}`);
  saveState();
}

function pushToCms() {
  const item = hotItems.find((hot) => hot.id === state.selectedId);
  if (!item) {
    actionOutput.textContent = "请先选择一个热点或选题卡片。";
    return;
  }
  addTopic(item.id, "doing");
  actionOutput.innerHTML = `<strong>已推送</strong><br>${escapeHtml(item.title)} 已进入采编系统模拟队列，状态同步为进行中。`;
  addLog(`推送采编系统：${item.title}`);
  saveState();
  renderKanban();
}

function resetBoard() {
  state = structuredClone(defaultState);
  saveState();
  actionOutput.textContent = "样例数据已重置。";
  renderHotPool();
  renderKanban();
  renderDetails();
}

function clearAdopted() {
  const removed = state.topics.filter((topic) => topic.status === "done").length;
  state.topics = state.topics.filter((topic) => topic.status !== "done");
  addLog(`清理已采用选题：${removed} 条`);
  saveState();
  renderKanban();
}

function activateNav(button) {
  document.querySelectorAll(".nav-item").forEach((item) => item.classList.remove("is-active"));
  button.classList.add("is-active");
  const view = button.dataset.view;
  const tips = {
    radar: "热点雷达：按地域与事件类型快速捕获可操作线索。",
    board: "选题看板：拖拽推进待评估、进行中、已采用。",
    library: `素材库：当前已沉淀 ${state.topics.length} 条候选线索，可作为后续报道索引。`,
    logs: `工作流日志：${state.logs.slice(-3).join(" / ")}`
  };
  actionOutput.textContent = tips[view];
}

function bindSplitters() {
  let activeSplitter = null;

  document.querySelectorAll(".splitter").forEach((splitter) => {
    splitter.addEventListener("pointerdown", (event) => {
      activeSplitter = splitter.dataset.splitter;
      splitter.classList.add("is-dragging");
      splitter.setPointerCapture(event.pointerId);
    });

    splitter.addEventListener("pointerup", () => {
      activeSplitter = null;
      splitter.classList.remove("is-dragging");
    });
  });

  window.addEventListener("pointermove", (event) => {
    if (!activeSplitter) return;
    const rect = triPanel.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const percent = clamp((x / rect.width) * 100, 24, 58);

    if (activeSplitter === "left") {
      const right = parseFloat(getComputedStyle(triPanel).getPropertyValue("--right-col")) || 25;
      const middle = clamp(100 - percent - right, 30, 52);
      triPanel.style.setProperty("--left-col", `${percent}%`);
      triPanel.style.setProperty("--mid-col", `${middle}%`);
    }

    if (activeSplitter === "right") {
      const left = parseFloat(getComputedStyle(triPanel).getPropertyValue("--left-col")) || 35;
      const middle = clamp(percent - left, 30, 52);
      const right = clamp(100 - left - middle, 18, 36);
      triPanel.style.setProperty("--mid-col", `${middle}%`);
      triPanel.style.setProperty("--right-col", `${right}%`);
    }
  });
}

function addLog(text) {
  state.logs.push(`${new Date().toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" })} ${text}`);
  state.logs = state.logs.slice(-20);
}

function statusName(status) {
  return columns.find((column) => column.id === status)?.title || status;
}

function briefAngle(item) {
  if (item.type === "投诉") return "消费者权益、平台治理与雨季出行风险提示";
  if (item.type === "突发") return "流量外溢、生态承载与目的地治理";
  if (item.type === "出圈") return "从传播机制解释城市文旅热度形成";
  return "服务信息、预约规则与错峰出游提示";
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
