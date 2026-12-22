// Homepage behaviour: colour, thickness, region -> phone, area sum, menu. Nothing is sent anywhere.
import { REGION_GROUPS, PRICES, money, tel } from "../data/shop";

const $ = <T extends HTMLElement>(s: string, root: ParentNode = document) => root.querySelector<T>(s);
const $$ = <T extends HTMLElement>(s: string, root: ParentNode = document) => [...root.querySelectorAll<T>(s)];
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
const phone = matchMedia("(max-width: 767px)");
const EASE = "cubic-bezier(.2, .7, .2, 1)";

/* Menu (phone and tablet) */
const menu = $<HTMLButtonElement>(".menu");
const nav = $("#nav");
if (menu && nav) {
  const set = (open: boolean) => {
    nav.classList.toggle("is-open", open);
    menu.setAttribute("aria-expanded", String(open));
    menu.textContent = open ? "Закрити" : "Меню";
  };
  menu.addEventListener("click", () => set(menu.getAttribute("aria-expanded") !== "true"));
  nav.addEventListener("click", (e) => { if ((e.target as HTMLElement).closest("a")) set(false); });
  document.addEventListener("click", (e) => { if (!(e.target as HTMLElement).closest(".header")) set(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.getAttribute("aria-expanded") === "true") { set(false); menu.focus(); }
  });
}

/* The wall is re-laid course by course in the chosen colour */
const wall = $("#wall");
const layer = wall && $(".wall__layer", wall);
const next = wall && $(".wall__next", wall);
const colourName = $("[data-colour-name]");
const wallRadios = $$<HTMLInputElement>('input[name="wall"]');
let laying: Animation | null = null;
let turn = 0;

/** Courses are laid from the bottom up and from the right, where the wall is joined; every edge falls on a joint. */
function layingFrames(el: HTMLElement): Keyframe[] {
  const half = parseFloat(getComputedStyle(layer!, "::before").width) || el.clientWidth / 14;
  const course = half * 0.6709;
  const rows = Math.ceil(el.clientHeight / course);
  const full = Math.ceil(el.clientWidth / half) + 2;
  const lag = 5, step = 6;
  const last = Math.ceil((full + (rows - 1) * lag) / step);
  return Array.from({ length: last + 1 }, (_, f) => {
    const pts: string[] = ["100% 100%"];
    for (let j = rows - 1; j >= 0; j--) {
      const laid = Math.max(0, f * step - (rows - 1 - j) * lag + ((rows - 1) % 2));
      const x = `calc(100% - ${Math.min(laid, full) * half}px)`;
      pts.push(`${x} ${(j + 1) * course}px`, `${x} ${j * course}px`);
    }
    pts.push("100% 0");
    return { clipPath: f === last ? "polygon(100% 100%, " + pts.slice(1).join(", ") + ")" : `polygon(${pts.join(", ")})`, easing: "steps(1, end)" };
  });
}

async function setWall(input: HTMLInputElement) {
  if (!wall || !layer || !next) return;
  const mine = ++turn;
  if (colourName) colourName.textContent = input.dataset.name ?? "";
  const url = (phone.matches ? input.dataset.s : input.dataset.l) ?? "";
  const img = new Image();
  img.src = url;
  try { await img.decode(); } catch { /* the plain swap below still works */ }
  if (mine !== turn) return;
  const apply = () => {
    wall.style.setProperty("--tile-l", `url("${input.dataset.l}")`);
    wall.style.setProperty("--tile-s", `url("${input.dataset.s}")`);
    next.hidden = true;
  };
  laying?.cancel();
  if (reduce.matches) return apply();
  next.style.backgroundImage = `url("${url}")`;
  next.hidden = false;
  laying = phone.matches
    ? next.animate([{ clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0)" }], { duration: 450, easing: EASE })
    : next.animate(layingFrames(next), { duration: 700 });
  laying.onfinish = apply;
}
wallRadios.forEach((r) => {
  r.addEventListener("change", () => { if (r.checked) void setWall(r); });
  r.parentElement?.addEventListener("pointerenter", () => { new Image().src = (phone.matches ? r.dataset.s : r.dataset.l) ?? ""; }, { once: true });
});

/* Thickness -> price */
const price = $("[data-price].num");
$$<HTMLInputElement>('input[name="thickness"]').forEach((r) => r.addEventListener("change", () => {
  if (!r.checked || !price) return;
  price.textContent = r.dataset.price ?? "";
  $("[data-price-note]")!.textContent = `товщина ${r.value} мм`;
  $("[data-price-old]")!.textContent = r.dataset.old ?? "";
  if (!reduce.matches) price.animate([{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }], { duration: 200, easing: EASE });
}));

/* Region -> the manager's number, one state for the first screen and the contacts */
const region = $<HTMLSelectElement>("#region");
const call = $<HTMLAnchorElement>("[data-call]");
const second = $<HTMLAnchorElement>("[data-call-second]");
const status = $("[data-call-status]");
function setRegion() {
  if (!region || !call || !second) return;
  const group = REGION_GROUPS.find((g) => g.id === region.value);
  call.href = group ? tel(group.phones[0]) : "#contacts";
  call.textContent = group ? `Подзвонити ${group.phones[0].replace(/ /g, "\u00a0")}` : "Обрати номер";
  second.hidden = !group;
  if (group) { second.href = tel(group.phones[1]); second.textContent = group.phones[1]; }
  if (status) status.textContent = group ? `Ваші номери: ${group.phones.join(", ")}` : "";
  $$("[data-group]").forEach((row) => {
    const on = row.dataset.group === group?.id;
    row.classList.toggle("is-mine", on);
    const mark = $("[data-mine]", row);
    if (mark) mark.hidden = !on;
  });
}
region?.addEventListener("change", setRegion);
setRegion();

/* Short phones: the call comes before the choices, in the DOM as well as on the screen */
const short = matchMedia("(max-width: 767px) and (max-height: 740px)");
const choice = $("[data-choice]");
const callBlock = $("[data-call-block]");
const order = () => { if (choice && callBlock) short.matches ? callBlock.after(choice) : callBlock.before(choice); };
short.addEventListener("change", order);
if (short.matches) order();


/* All 16 colours: large frame, name, way back to the wall */
const panelImg = $<HTMLImageElement>("[data-panel]");
const tryBtn = $<HTMLButtonElement>("[data-try]");
const tryNote = $("[data-try-note]");
const panelRadios = $$<HTMLInputElement>('input[name="panel"]');
const pickPanel = (r: HTMLInputElement) => {
  if (!panelImg) return;
  panelImg.srcset = r.dataset.srcset ?? "";
  panelImg.src = r.dataset.src ?? "";
  panelImg.alt = r.dataset.alt ?? "";
  $("[data-panel-name]")!.textContent = r.dataset.name ?? "";
  const sample = $<HTMLImageElement>(".sample__img", r.parentElement!);
  if (sample) $("[data-grow]")?.style.setProperty("--cut-tile", `url("${sample.currentSrc || sample.src}")`);
  if (tryBtn) tryBtn.hidden = !r.dataset.wall;
  if (tryNote) tryNote.hidden = !!r.dataset.wall;
};
panelRadios.forEach((r) => r.addEventListener("change", () => { if (r.checked) pickPanel(r); }));
tryBtn?.addEventListener("click", () => {
  const id = panelRadios.find((r) => r.checked)?.value;
  const target = wallRadios.find((r) => r.value === id);
  if (!target) return;
  target.checked = true;
  scrollTo({ top: 0, behavior: reduce.matches ? "auto" : "smooth" });
  target.focus({ preventScroll: true });
  void setWall(target);
});

/* Area x price */
const area = $<HTMLInputElement>("#area");
const areaError = $("[data-error]");
const areaHint = $("[data-hint]");
function sum() {
  if (!area) return;
  const raw = area.value.replace(/\s/g, "").replace(",", ".");
  const n = /^\d+(\.\d{0,2})?$/.test(raw) ? Number(raw) : NaN;
  const ok = n >= 1 && n <= 5000;
  $$("[data-sum]").forEach((el) => {
    el.textContent = ok ? money(Math.round(n * PRICES[Number(el.dataset.sum) as 50 | 100])) : "—";
  });
  area.setAttribute("aria-invalid", String(!ok));
  if (areaError) areaError.textContent = ok ? "" : "Вкажіть площу від 1 до 5 000 м²";
}
area?.addEventListener("input", () => { if (areaHint) areaHint.hidden = true; sum(); });
if (area && area.value !== "100") { if (areaHint) areaHint.hidden = true; sum(); }

/* The insulation grows once, when the cut comes into view */
const cut = $("[data-grow]");
if (cut) {
  if (reduce.matches || !("IntersectionObserver" in window)) cut.classList.add("is-seen");
  else {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { cut.classList.add("is-seen"); io.disconnect(); } }, { threshold: 0.25 });
    io.observe(cut);
  }
}
