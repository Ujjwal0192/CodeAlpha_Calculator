class DeskCalculator {
  constructor(prevEl, currEl) {
    this.prevEl = prevEl;
    this.currEl = currEl;
    this.clear();
  }

  clear() {
    this.curr = "0";
    this.prev = "";
    this.op = null;
  }

  del() {
    if (this.curr === "Error") {
      this.clear();
      return;
    }
    this.curr = this.curr.length > 1 ? this.curr.slice(0, -1) : "0";
  }

  append(num) {
    if (this.curr === "Error") this.curr = "0";
    if (num === "." && this.curr.includes(".")) return;
    if (this.curr === "0" && num !== ".") {
      this.curr = num;
    } else {
      this.curr += num;
    }
  }

  setOp(op) {
    if (this.curr === "Error") return;
    if (this.prev !== "") this.solve();
    this.op = op;
    this.prev = this.curr;
    this.curr = "0";
  }

  solve() {
    const a = parseFloat(this.prev);
    const b = parseFloat(this.curr);
    if (Number.isNaN(a) || Number.isNaN(b)) return;

    let res;
    switch (this.op) {
      case "+": res = a + b; break;
      case "−": res = a - b; break;
      case "×": res = a * b; break;
      case "÷":
        if (b === 0) {
          this.curr = "Error";
          this.prev = "";
          this.op = null;
          return;
        }
        res = a / b;
        break;
      default: return;
    }
    this.curr = String(Math.round(res * 1e10) / 1e10);
    this.prev = "";
    this.op = null;
  }

  render() {
    this.currEl.textContent = this.curr;
    this.prevEl.textContent = this.op ? `${this.prev} ${this.op}` : "";
  }
}

const calc = new DeskCalculator(
  document.getElementById("previousOperand"),
  document.getElementById("currentOperand")
);

document.querySelectorAll("[data-number]").forEach(b =>
  b.addEventListener("click", () => { calc.append(b.dataset.number); calc.render(); })
);
document.querySelectorAll("[data-operator]").forEach(b =>
  b.addEventListener("click", () => { calc.setOp(b.dataset.operator); calc.render(); })
);
document.querySelector('[data-action="equals"]').addEventListener("click", () => { calc.solve(); calc.render(); });
document.querySelector('[data-action="clear"]').addEventListener("click", () => { calc.clear(); calc.render(); });
document.querySelector('[data-action="delete"]').addEventListener("click", () => { calc.del(); calc.render(); });

document.addEventListener("keydown", e => {
  if ((e.key >= "0" && e.key <= "9") || e.key === ".") calc.append(e.key);
  else if (e.key === "+") calc.setOp("+");
  else if (e.key === "-") calc.setOp("−");
  else if (e.key === "*") calc.setOp("×");
  else if (e.key === "/") { e.preventDefault(); calc.setOp("÷"); }
  else if (e.key === "Enter" || e.key === "=") { e.preventDefault(); calc.solve(); }
  else if (e.key === "Backspace") calc.del();
  else if (e.key === "Escape") calc.clear();
  else return;
  calc.render();
});
