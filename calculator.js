// Lab 5: JavaScript ES2022 private fields and encapsulation.
export class Calculator {
  static totalCalculators = 0;

  #result = 0;
  #ownerName = "";

  constructor(ownerName) {
    this.ownerName = ownerName;
    Calculator.totalCalculators++;
  }

  add(a, b) {
    this.#result = a + b;
    return this.#result;
  }

  subtract(a, b) {
    this.#result = a - b;
    return this.#result;
  }

  multiply(a, b) {
    this.#result = a * b;
    return this.#result;
  }

  divide(a, b) {
    if (b === 0) throw new Error("ห้ามหารด้วย 0");
    this.#result = a / b;
    return this.#result;
  }

  modulo(a, b) {
    if (b === 0) throw new Error("ห้ามหารเอาเศษ (MOD) ด้วย 0");
    this.#result = a % b;
    return this.#result;
  }

  clear() {
    this.#result = 0;
  }

  get result() {
    return this.#result;
  }

  get ownerName() {
    return this.#ownerName;
  }

  set ownerName(newName) {
    if (typeof newName !== "string" || newName.trim().length < 2) {
      throw new Error("ชื่อเจ้าของต้องมีอย่างน้อย 2 ตัวอักษร");
    }
    this.#ownerName = newName.trim();
  }
}

// Demo when run directly with `node calculator.js`; importing in tests stays quiet.
if (process.argv[1] && import.meta.url === new URL(`file://${process.argv[1]}`).href) {
  const calc = new Calculator("สมหญิง มีสุข");
  console.log("=== เครื่องคิดเลขของ", calc.ownerName, "===");
  console.log("10 + 5 =", calc.add(10, 5));
  console.log("10 - 4 =", calc.subtract(10, 4));
  console.log("6 * 7 =", calc.multiply(6, 7));
  console.log("20 / 4 =", calc.divide(20, 4));
  console.log("10 % 3 (MOD) =", calc.modulo(10, 3));
  console.log("ผลลัพธ์ล่าสุด =", calc.result);
  calc.clear();
  console.log("หลังล้างค่า =", calc.result);
  console.log("จำนวนเครื่องคิดเลขทั้งหมด =", Calculator.totalCalculators);
}
