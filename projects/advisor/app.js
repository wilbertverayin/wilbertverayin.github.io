const API = "https://api.adviceslip.com/advice";
const HISTORY_KEY = "advisor:earlier";
const HISTORY_MAX = 5;

const $ = (id) => document.getElementById(id);
const figure = document.querySelector(".advice");
const quote = $("advice");
const slipEl = $("slip");
const nextBtn = $("next");
const copyBtn = $("copy");
const earlier = $("earlier");
const earlierList = $("earlier-list");

let current = null;
let earlierSlips = [];
try { earlierSlips = JSON.parse(sessionStorage.getItem(HISTORY_KEY)) || []; } catch { earlierSlips = []; }

async function fetchSlip(id) {
  const url = id ? `${API}/${id}` : `${API}?t=${Date.now()}`;
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  if (!data.slip) throw new Error(data.message?.text || "No advice found");
  return data.slip;
}

function show(slip, { push = true } = {}) {
  if (current && push && current.id !== slip.id) {
    earlierSlips = [current, ...earlierSlips.filter((s) => s.id !== current.id && s.id !== slip.id)].slice(0, HISTORY_MAX);
    sessionStorage.setItem(HISTORY_KEY, JSON.stringify(earlierSlips));
  }
  current = slip;
  figure.classList.remove("is-error");
  figure.classList.add("is-entering");
  quote.textContent = slip.advice;
  slipEl.textContent = `Slip № ${slip.id}`;
  figure.setAttribute("aria-busy", "false");
  requestAnimationFrame(() => requestAnimationFrame(() => figure.classList.remove("is-entering")));
  const url = new URL(location.href);
  url.searchParams.set("slip", slip.id);
  window.history.replaceState(null, "", url);
  renderEarlier();
}

function renderEarlier() {
  earlierList.replaceChildren(...earlierSlips.map((s) => {
    const li = document.createElement("li");
    const b = document.createElement("button");
    b.type = "button";
    b.title = s.advice;
    b.innerHTML = `<span class="num">№ ${s.id}</span><span class="txt"></span>`;
    b.querySelector(".txt").textContent = s.advice;
    b.addEventListener("click", () => show(s));
    li.append(b);
    return li;
  }));
  earlier.hidden = earlierSlips.length === 0;
}

async function next(id) {
  nextBtn.disabled = true;
  figure.setAttribute("aria-busy", "true");
  try {
    let slip = await fetchSlip(id);
    // The API caches for 2 s, so a fast second click can return the same slip.
    if (!id && current && slip.id === current.id) {
      await new Promise((r) => setTimeout(r, 2100));
      slip = await fetchSlip();
    }
    show(slip);
  } catch (err) {
    figure.setAttribute("aria-busy", "false");
    figure.classList.add("is-error");
    quote.textContent = id
      ? `Slip № ${id} doesn’t exist. Try another one.`
      : "Couldn’t reach the advice service. Check your connection and try again.";
    slipEl.textContent = " ";
    console.error(err);
  } finally {
    nextBtn.disabled = false;
  }
}

async function copyLink() {
  const text = current ? `“${current.advice}” ${location.href}` : location.href;
  try {
    await navigator.clipboard.writeText(text);
    copyBtn.dataset.state = "success";
    copyBtn.textContent = "Copied";
  } catch {
    copyBtn.textContent = "Copy failed";
  }
  setTimeout(() => { copyBtn.textContent = "Copy link"; delete copyBtn.dataset.state; }, 1600);
}

nextBtn.addEventListener("click", () => next());
copyBtn.addEventListener("click", copyLink);

document.addEventListener("keydown", (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const onControl = e.target.closest("button, a, input, textarea");
  if ((e.code === "Space" || e.key === "ArrowRight") && !onControl && !nextBtn.disabled) {
    e.preventDefault();
    next();
  }
});

renderEarlier();
const requested = Number(new URLSearchParams(location.search).get("slip"));
next(Number.isInteger(requested) && requested > 0 ? requested : undefined);
