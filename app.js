/* ============================================================
   沒用按鈕 · The Useless Button — app logic
   全球計數使用 Abacus(免費、免註冊的計數 API)
   https://abacus.jasoncameron.dev
   ============================================================ */

(() => {
  "use strict";

  // --- 全球計數器設定 -------------------------------------------------
  // namespace 取一個夠獨特的字串,避免和別人的計數器撞在一起。
  const API = "https://abacus.jasoncameron.dev";
  const NAMESPACE = "useless-button-stwater20-2026";
  const KEY = "global-clicks";
  const HIT_URL = `${API}/hit/${NAMESPACE}/${KEY}`;
  const GET_URL = `${API}/get/${NAMESPACE}/${KEY}`;

  // --- DOM ------------------------------------------------------------
  const btn        = document.getElementById("uselessBtn");
  const fxLayer    = document.getElementById("fxLayer");
  const reactionEl = document.getElementById("reaction");
  const globalEl   = document.getElementById("globalCount");
  const youEl      = document.getElementById("youCount");
  const statusEl   = document.getElementById("syncStatus");
  const yearEl     = document.getElementById("year");

  const nf = new Intl.NumberFormat("en-US");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // --- 狀態 -----------------------------------------------------------
  let globalCount = 0;      // 目前顯示的全球數字
  let displayCount = 0;     // 計數動畫用的過渡值
  let youCount = Number(localStorage.getItem("ub_you") || 0);
  let online = true;

  youEl.textContent = nf.format(youCount);
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // 按下去給的無意義回饋語
  const REACTIONS = [
    "……什麼都沒發生。",
    "恭喜,你成功浪費了一次點擊。",
    "這次也一樣沒有用。",
    "嗯,確實沒事發生。",
    "全世界又多了一次無意義。",
    "你以為這次會不一樣嗎?",
    "很好,繼續。反正也不會怎樣。",
    "你的手指值得更好的對待。",
    "科學家仍在研究這有什麼用。",
    "0 分收穫,100 分紓壓。",
    "地球依然在轉,按鈕依然沒用。",
    "再按一下?我也攔不住你。",
    "這是你今天做過最沒意義的事。目前啦。",
    "偉大,毫無意義的偉大。",
  ];
  const MILESTONES = {
    10: "你已經按了 10 下。真的都沒事發生喔。",
    50: "50 下了。你確定不去做點別的?",
    100: "100 下!你正式成為無用大師。",
    250: "250 下…要不要喝口水?",
    500: "500 下。這份執著本身就是一種藝術。",
    1000: "1000 下。傳說級的沒事發生。",
  };

  // --- 顯示全球數字(帶滾動動畫) -------------------------------------
  function renderGlobal(target) {
    globalCount = target;
    // 背景分頁 / 減少動態:直接顯示,因為 rAF 在隱藏分頁會被凍結
    if (reduceMotion || document.hidden) {
      displayCount = target;
      globalEl.textContent = nf.format(target);
      return;
    }
    const start = displayCount;
    const diff = target - start;
    if (diff === 0) { globalEl.textContent = nf.format(target); return; }
    const dur = Math.min(600, 180 + Math.abs(diff) * 4);
    const t0 = performance.now();
    function tick(now) {
      const p = Math.min(1, (now - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      displayCount = Math.round(start + diff * eased);
      globalEl.textContent = nf.format(displayCount);
      if (p < 1) requestAnimationFrame(tick);
      else displayCount = target;
    }
    requestAnimationFrame(tick);
  }

  function setStatus(state) {
    if (state === "ok") {
      statusEl.textContent = "已與全球同步";
      statusEl.className = "counter-status ok";
      online = true;
    } else {
      statusEl.textContent = "離線模式(仍可以按)";
      statusEl.className = "counter-status off";
      online = false;
    }
  }

  // --- 初始:讀取目前全球數字 -----------------------------------------
  async function loadInitial() {
    try {
      const res = await fetch(GET_URL, { cache: "no-store" });
      if (!res.ok) throw new Error("bad status");
      const data = await res.json();
      renderGlobal(Number(data.value) || 0);
      setStatus("ok");
    } catch (err) {
      // 計數器可能還沒被建立;第一次 hit 後就會自動出現。
      renderGlobal(0);
      setStatus("off");
    }
  }

  // --- 點擊 -----------------------------------------------------------
  let pending = 0;   // 累積待送出的點擊(節流用)
  let sending = false;
  let flushTimer = null;

  function onClick(e) {
    // 立即回饋(樂觀更新)
    renderGlobal(globalCount + 1);
    youCount += 1;
    youEl.textContent = nf.format(youCount);
    localStorage.setItem("ub_you", String(youCount));

    spawnFx();
    pressAnim();
    showReaction();

    // 排程送出到伺服器
    pending += 1;
    scheduleFlush();
  }

  function showReaction() {
    const msg = MILESTONES[youCount] || REACTIONS[Math.floor(Math.random() * REACTIONS.length)];
    reactionEl.textContent = msg;
    reactionEl.classList.remove("flash");
    void reactionEl.offsetWidth; // reflow 重播動畫
    reactionEl.classList.add("flash");
  }

  function pressAnim() {
    btn.classList.add("is-press");
    setTimeout(() => btn.classList.remove("is-press"), 130);
  }

  function spawnFx() {
    if (reduceMotion) return;
    // ripple
    const r = document.createElement("span");
    r.className = "ripple";
    fxLayer.appendChild(r);
    setTimeout(() => r.remove(), 700);
    // floating +1
    const p = document.createElement("span");
    p.className = "plusone";
    p.textContent = "+1";
    const angle = (Math.random() - 0.5) * 60; // -30..30 deg spread
    p.style.left = `calc(50% + ${Math.sin(angle * Math.PI / 180) * 30}px)`;
    p.style.top = "38%";
    p.style.transform = "translateX(-50%)";
    fxLayer.appendChild(p);
    setTimeout(() => p.remove(), 900);
  }

  // --- 送出到伺服器(節流,避免狂點洗爆 API) --------------------------
  function scheduleFlush() {
    if (flushTimer) return;
    flushTimer = setTimeout(flush, 450);
  }

  async function flush() {
    flushTimer = null;
    if (sending || pending === 0) return;
    const batch = pending;
    pending = 0;
    sending = true;
    try {
      // Abacus 每次 hit 只 +1,所以連續打 batch 次
      let lastValue = null;
      for (let i = 0; i < batch; i++) {
        const res = await fetch(HIT_URL, { cache: "no-store" });
        if (!res.ok) throw new Error("bad status");
        const data = await res.json();
        lastValue = Number(data.value);
      }
      if (lastValue != null && lastValue > globalCount) {
        renderGlobal(lastValue); // 用伺服器真值校正(把別人的點擊也一起吃進來)
      }
      setStatus("ok");
    } catch (err) {
      setStatus("off");
      pending += batch; // 失敗的放回去,下次再試
    } finally {
      sending = false;
      if (pending > 0) scheduleFlush();
    }
  }

  // --- 定期輪詢,讓「別人的點擊」也會浮現 -----------------------------
  function startPolling() {
    setInterval(async () => {
      if (document.hidden || pending > 0 || sending) return;
      try {
        const res = await fetch(GET_URL, { cache: "no-store" });
        if (!res.ok) return;
        const data = await res.json();
        const v = Number(data.value) || 0;
        if (v > globalCount) renderGlobal(v);
        setStatus("ok");
      } catch (_) { /* 安靜略過 */ }
    }, 8000);
  }

  // --- 綁定 -----------------------------------------------------------
  btn.addEventListener("click", onClick);
  loadInitial();
  startPolling();

  // 送出未完成的點擊(關頁前盡量補送一次)
  window.addEventListener("pagehide", () => {
    if (pending > 0 && navigator.sendBeacon) {
      // sendBeacon 無法讀回應,但至少讓其中一次 hit 送達
      navigator.sendBeacon(HIT_URL);
    }
  });
})();
