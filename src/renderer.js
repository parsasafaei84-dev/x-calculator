import { create, all } from "mathjs";

let precision = 64;
let angle = "DEG";
let expression = "";
let lastAnswer = null;
let memory = null;
let history = [];
const $ = id => document.getElementById(id);
const engine = () => create(all, { number: "BigNumber", precision });
let math = engine();
const format = value => {
  if (value === null || value === undefined) return "—";
  try { return math.format(value, {notation:"auto", precision}); }
  catch { return String(value); }
};
function update() {
  $("expression").textContent = expression || "Ready";
  $("mode").textContent = angle;
  $("angle").textContent = angle;
  $("angleLabel").textContent = "ANGLE: " + angle;
  $("precision").textContent = precision + " DIGITS";
  $("memoryFlag").textContent = memory === null ? "" : "M";
  $("ansLabel").textContent = "ANS: " + (lastAnswer === null ? "—" : format(lastAnswer));
}
function insert(value) {
  if (value === "Ans") value = lastAnswer === null ? "0" : "(" + format(lastAnswer) + ")";
  expression += value;
  $("result").textContent = expression;
  update();
}
function calculate() {
  if (!expression.trim()) return;
  try {
    let source = expression.replace(/(d+(?:\.\d+)?)%/g, "($1/100)");
    const scope = {};
    if (angle === "DEG") {
      for (const fn of ["sin","cos","tan"]) scope[fn] = x => math[fn](math.multiply(x, math.divide(math.pi, 180)));
      for (const fn of ["asin","acos","atan"]) scope[fn] = x => math.multiply(math[fn](x), math.divide(180, math.pi));
    }
    const value = math.evaluate(source, scope);
    if (typeof value === "number" && !Number.isFinite(value)) throw new Error("Result is not finite");
    lastAnswer = value;
    $("result").textContent = format(value);
    history.unshift({q:expression,a:format(value)});
    history = history.slice(0,30);
    renderHistory();
    expression = "";
    update();
  } catch (err) {
    $("result").textContent = "Math Error";
    $("expression").textContent = err.message || "Invalid expression";
  }
}
function renderHistory() {
  $("history").innerHTML = history.length ? "" : "<div>History is empty</div>";
  history.forEach(item => {
    const row = document.createElement("div");
    row.className = "history-item";
    const q = document.createElement("span"); q.textContent = item.q;
    const a = document.createElement("strong"); a.textContent = item.a;
    row.append(q,a);
    row.addEventListener("click", () => { expression = item.q; $("result").textContent = item.a; update(); });
    $("history").append(row);
  });
}
function currentNumeric() {
  if (lastAnswer !== null) return lastAnswer;
  if (!expression) return math.bignumber(0);
  return math.evaluate(expression);
}
$("keys").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  const action = b.dataset.action;
  if (b.dataset.insert !== undefined) { insert(b.dataset.insert); return; }
  if (action === "equals") calculate();
  if (action === "clear") { expression=""; $("result").textContent="0"; update(); }
  if (action === "back") { expression=expression.slice(0,-1); $("result").textContent=expression||"0"; update(); }
  if (action === "ans") insert("Ans");
  if (action === "mc") { memory=null; update(); }
  if (action === "mr" && memory !== null) insert("(" + format(memory) + ")");
  if (action === "mplus") { try { memory=math.add(memory ?? 0,currentNumeric()); update(); } catch { $("result").textContent="Error"; } }
  if (action === "mminus") { try { memory=math.subtract(memory ?? 0,currentNumeric()); update(); } catch { $("result").textContent="Error"; } }
});
$("angle").addEventListener("click", () => { angle = angle === "DEG" ? "RAD" : "DEG"; update(); });
$("digits").addEventListener("change", e => {
  precision = Number(e.target.value);
  math = engine();
  if (lastAnswer !== null) $("result").textContent = format(lastAnswer);
  update();
});
$("clearHistory").addEventListener("click", () => { history=[]; renderHistory(); });
document.addEventListener("keydown", e => {
  if (/^[0-9.+\-*/()%]$/.test(e.key)) { insert(e.key); e.preventDefault(); }
  else if (e.key === "Enter" || e.key === "=") { calculate(); e.preventDefault(); }
  else if (e.key === "Backspace") { expression=expression.slice(0,-1); $("result").textContent=expression||"0"; update(); }
  else if (e.key === "Escape") { expression=""; $("result").textContent="0"; update(); }
});
update();