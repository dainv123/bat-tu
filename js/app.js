import { getBaziChart } from "https://cdn.jsdelivr.net/npm/shunshi-bazi-core@0.2.0/+esm";
import {
  BRANCH_VI,
  PILLAR_LABELS,
  STEM_VI,
  branchElement,
  ganZhiVi,
  shiShenVi,
  stemElement,
} from "./labels.js";

const PLACES = {
  hanoi: { city: "河内", label: "Hà Nội" },
  hcm: { city: "胡志明市", label: "TP. Hồ Chí Minh" },
  danang: { latitude: 16.0544, longitude: 108.2022, label: "Đà Nẵng" },
  hue: { latitude: 16.4637, longitude: 107.5909, label: "Huế" },
  haiphong: { latitude: 20.8449, longitude: 106.6881, label: "Hải Phòng" },
  cantho: { latitude: 10.0452, longitude: 105.7469, label: "Cần Thơ" },
};

const PILLAR_KEYS = ["年柱", "月柱", "日柱", "时柱"];

const els = {
  form: document.getElementById("chart-form"),
  birthDate: document.getElementById("birth-date"),
  birthTime: document.getElementById("birth-time"),
  gender: document.getElementById("gender"),
  birthPlace: document.getElementById("birth-place"),
  customCoords: document.getElementById("custom-coords"),
  longitude: document.getElementById("longitude"),
  latitude: document.getElementById("latitude"),
  sectToggle: document.getElementById("sect-toggle"),
  solarToggle: document.getElementById("solar-toggle"),
  formStatus: document.getElementById("form-status"),
  formError: document.getElementById("form-error"),
  results: document.getElementById("results"),
  resultsTitle: document.getElementById("results-title"),
  resultsMeta: document.getElementById("results-meta"),
  pillars: document.getElementById("pillars"),
  shishenList: document.getElementById("shishen-list"),
  dayunStart: document.getElementById("dayun-start"),
  dayunList: document.getElementById("dayun-list"),
};

function setError(message) {
  if (!message) {
    els.formError.hidden = true;
    els.formError.textContent = "";
    return;
  }
  els.formError.hidden = false;
  els.formError.textContent = message;
}

function parseBirth() {
  const dateValue = els.birthDate.value;
  const timeValue = els.birthTime.value;
  if (!dateValue || !timeValue) {
    throw new Error("Vui lòng nhập đủ ngày và giờ sinh.");
  }

  const [year, month, day] = dateValue.split("-").map((n) => Number(n));
  const [hour, minute] = timeValue.split(":").map((n) => Number(n));

  if (![year, month, day, hour, minute].every(Number.isFinite)) {
    throw new Error("Ngày giờ sinh không hợp lệ.");
  }

  return { year, month, day, hour, minute };
}

function resolveLocation(useTrueSolarTime) {
  const placeKey = els.birthPlace.value;

  if (placeKey === "custom") {
    const longitude = Number(els.longitude.value);
    const latitude = Number(els.latitude.value);
    if (!Number.isFinite(longitude) || !Number.isFinite(latitude)) {
      if (useTrueSolarTime) {
        throw new Error("Giờ mặt trời thật cần kinh độ và vĩ độ hợp lệ.");
      }
      return { label: "Không chọn nơi", placeInput: {} };
    }
    return {
      label: `Tọa độ ${longitude}, ${latitude}`,
      placeInput: { longitude, latitude },
    };
  }

  if (!placeKey) {
    if (useTrueSolarTime) {
      throw new Error("Bật giờ mặt trời thật thì cần chọn nơi sinh hoặc nhập tọa độ.");
    }
    return { label: "Không chọn nơi", placeInput: {} };
  }

  const place = PLACES[placeKey];
  if (!place) {
    throw new Error("Nơi sinh không hỗ trợ.");
  }

  if (place.city) {
    return { label: place.label, placeInput: { city: place.city } };
  }

  return {
    label: place.label,
    placeInput: { latitude: place.latitude, longitude: place.longitude },
  };
}

function buildInput() {
  const birth = parseBirth();
  const gender = Number(els.gender.value) === 0 ? 0 : 1;
  const sect = els.sectToggle.checked ? 1 : 2;
  const useTrueSolarTime = els.solarToggle.checked;
  const { label, placeInput } = resolveLocation(useTrueSolarTime);

  return {
    input: {
      ...birth,
      gender,
      sect,
      useTrueSolarTime,
      ...placeInput,
    },
    placeLabel: label,
  };
}

function renderPillars(detail) {
  els.pillars.replaceChildren();

  for (const key of PILLAR_KEYS) {
    const pillar = detail[key];
    const article = document.createElement("article");
    article.className = "pillar";
    article.setAttribute("aria-label", PILLAR_LABELS[key]);

    const label = document.createElement("p");
    label.className = "pillar-label caption-3";
    label.textContent = PILLAR_LABELS[key];

    const ganZhi = document.createElement("div");
    ganZhi.className = "pillar-ganzhi";

    const stem = document.createElement("span");
    stem.className = "pillar-char";
    stem.dataset.element = stemElement(pillar.天干);
    stem.textContent = pillar.天干;
    stem.title = STEM_VI[pillar.天干] ?? pillar.天干;

    const branch = document.createElement("span");
    branch.className = "pillar-char";
    branch.dataset.element = branchElement(pillar.地支);
    branch.textContent = pillar.地支;
    branch.title = BRANCH_VI[pillar.地支] ?? pillar.地支;

    ganZhi.append(stem, branch);

    const vi = document.createElement("p");
    vi.className = "pillar-vi";
    vi.textContent = ganZhiVi(pillar.干支);

    const meta = document.createElement("dl");
    meta.className = "pillar-meta";

    const rows = [
      ["Thập thần", shiShenVi(pillar.主星)],
      ["Nạp âm", pillar.纳音],
      ["Tàng can", (pillar.藏干 ?? []).map((g) => STEM_VI[g] ?? g).join(" · ") || "—"],
    ];

    for (const [dtText, ddText] of rows) {
      const row = document.createElement("div");
      const dt = document.createElement("dt");
      dt.textContent = dtText;
      const dd = document.createElement("dd");
      dd.textContent = ddText;
      row.append(dt, dd);
      meta.append(row);
    }

    article.append(label, ganZhi, vi, meta);
    els.pillars.append(article);
  }
}

function renderShiShen(detail) {
  els.shishenList.replaceChildren();

  for (const key of PILLAR_KEYS) {
    const pillar = detail[key];
    const li = document.createElement("li");

    const label = document.createElement("span");
    label.className = "col-label";
    label.textContent = PILLAR_LABELS[key];

    const main = document.createElement("span");
    main.className = "col-main";
    main.textContent = `${pillar.主星} · ${shiShenVi(pillar.主星)}`;

    const side = document.createElement("span");
    side.className = "col-side";
    const hidden = pillar.副星?.length
      ? pillar.副星.map((s) => shiShenVi(s)).join(", ")
      : "—";
    side.textContent = `Phụ: ${hidden}`;

    li.append(label, main, side);
    els.shishenList.append(li);
  }
}

function renderDayun(chart) {
  const list = chart.八字.大运 ?? [];
  els.dayunStart.textContent = chart.八字.起运
    ? `Khởi vận: ${chart.八字.起运}${chart.八字.起运日期 ? ` (${chart.八字.起运日期})` : ""}`
    : "Danh sách đại vận theo thư viện.";

  els.dayunList.replaceChildren();

  for (const item of list) {
    const li = document.createElement("li");
    if (item.当前) li.classList.add("is-current");

    const label = document.createElement("span");
    label.className = "col-label";
    label.textContent = `${item.起始年龄}–${item.结束年龄} tuổi`;

    const main = document.createElement("span");
    main.className = "col-main";
    main.textContent = `${item.干支} · ${ganZhiVi(item.干支)}`;

    const side = document.createElement("span");
    side.className = "col-side";
    side.textContent = `${item.起始年份}–${item.结束年份} · ${shiShenVi(item.主星)}`;

    li.append(label, main, side);
    els.dayunList.append(li);
  }
}

function renderMeta(chart, placeLabel, input) {
  const bits = [
    `Nhật chủ ${STEM_VI[chart.八字.日主] ?? chart.八字.日主} (${chart.八字.日主})`,
    `Sect ${input.sect === 1 ? "1 · 晚子 → ngày sau" : "2 · 晚子 → ngày hiện tại"}`,
    input.useTrueSolarTime ? "Giờ mặt trời thật: bật" : "Giờ đồng hồ",
    placeLabel,
  ];

  if (chart.真太阳时) {
    bits.push(
      `Chỉnh ${chart.真太阳时.修正分钟 > 0 ? "+" : ""}${chart.真太阳时.修正分钟} phút → ${chart.真太阳时.真太阳时}`,
    );
  }

  els.resultsMeta.replaceChildren();
  for (const text of bits) {
    const span = document.createElement("span");
    span.textContent = text;
    els.resultsMeta.append(span);
  }

  els.resultsTitle.textContent = chart.八字.四柱;
}

function renderChart(chart, placeLabel, input) {
  const detail = chart.八字.柱位详细;
  els.results.classList.remove("is-ready");
  renderMeta(chart, placeLabel, input);
  renderPillars(detail);
  renderShiShen(detail);
  renderDayun(chart);
  els.results.hidden = false;
  // Force reflow so pillar stagger runs each submit.
  void els.results.offsetWidth;
  els.results.classList.add("is-ready");
  els.results.scrollIntoView({ behavior: "smooth", block: "start" });
}

function onPlaceChange() {
  const isCustom = els.birthPlace.value === "custom";
  els.customCoords.hidden = !isCustom;
}

async function onSubmit(event) {
  event.preventDefault();
  setError("");
  els.formStatus.textContent = "Đang lập số…";

  try {
    const { input, placeLabel } = buildInput();
    const chart = getBaziChart(input);
    renderChart(chart, placeLabel, input);
    els.formStatus.textContent = "Xong.";
  } catch (err) {
    console.error(err);
    els.formStatus.textContent = "";
    setError(err instanceof Error ? err.message : "Không lập được lá số.");
  }
}

els.birthPlace.addEventListener("change", onPlaceChange);
els.form.addEventListener("submit", onSubmit);
onPlaceChange();
