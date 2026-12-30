import { describe, it, expect, beforeEach } from "vitest";
import { Calculator } from "./calculator.js";

describe("Lab 5: Calculator Encapsulation (#private, Getter/Setter, static)", () => {
  let calc;

  beforeEach(() => {
    calc = new Calculator("สมหญิง มีสุข");
  });

  it("1. ทั้ง 5 เมธอดคำนวณได้ถูกต้อง", () => {
    expect(calc.add(10, 5)).toBe(15);
    expect(calc.subtract(10, 4)).toBe(6);
    expect(calc.multiply(6, 7)).toBe(42);
    expect(calc.divide(10, 3)).toBeCloseTo(3.33, 2);
    expect(calc.modulo(10, 3)).toBe(1);
  });

  it("2. Getter result คืนค่าผลลัพธ์ล่าสุด", () => {
    expect(calc.result).toBe(0);
    calc.add(10, 5);
    expect(calc.result).toBe(15);
    calc.multiply(6, 7);
    expect(calc.result).toBe(42);
  });

  it("3. ภายนอกแก้ไข result โดยตรงไม่ได้", () => {
    calc.add(10, 5);
    expect(() => { calc.result = 999; }).toThrowError(TypeError);
    expect(calc.result).toBe(15);
  });

  it("4. หารหรือ MOD ด้วย 0 โยน Error และไม่เปลี่ยนผลลัพธ์เดิม", () => {
    calc.add(10, 5);
    expect(() => calc.divide(10, 0)).toThrowError("ห้ามหารด้วย 0");
    expect(() => calc.modulo(10, 0)).toThrowError("ห้ามหารเอาเศษ (MOD) ด้วย 0");
    expect(calc.result).toBe(15);
  });

  it("5. clear ล้างผลลัพธ์กลับเป็น 0", () => {
    calc.add(10, 5);
    calc.clear();
    expect(calc.result).toBe(0);
  });

  it("6. Setter ownerName ตรวจชื่อก่อนบันทึก", () => {
    calc.ownerName = "  สมชาย ชาตรี  ";
    expect(calc.ownerName).toBe("สมชาย ชาตรี");
    expect(() => { calc.ownerName = " "; }).toThrowError("ชื่อเจ้าของต้องมีอย่างน้อย 2 ตัวอักษร");
    expect(calc.ownerName).toBe("สมชาย ชาตรี");
  });

  it("7. static totalCalculators เพิ่มเมื่อสร้างเครื่องใหม่", () => {
    const initial = Calculator.totalCalculators;
    new Calculator("ทดสอบ 1");
    new Calculator("ทดสอบ 2");
    expect(Calculator.totalCalculators).toBe(initial + 2);
  });
});
