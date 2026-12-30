# OOP Lab 05: Calculator (JavaScript ES6+)

## วิธีรัน

ต้องมี Node.js และติดตั้ง dependencies ก่อน:

```sh
npm install
npm start
npm test
```

## UML Class Diagram

```mermaid
classDiagram
  class Calculator {
    -result: number
    -ownerName: string
    +totalCalculators: number$
    +Calculator(ownerName)
    +add(a, b): number
    +subtract(a, b): number
    +multiply(a, b): number
    +divide(a, b): number
    +modulo(a, b): number
    +clear(): void
    +result: number
    +ownerName: string
  }
```

`result` และ `ownerName` เป็นข้อมูล private ในคลาส (`#result`, `#ownerName`); `result` อ่านผ่าน getter ส่วน `ownerName` ผ่าน getter/setter ที่ trim ช่องว่างและปฏิเสธชื่อสั้นกว่า 2 ตัวอักษร `totalCalculators` เป็น static property ของคลาสและเพิ่มเมื่อสร้าง instance ที่ผ่านการตรวจชื่อแล้ว

## สรุปผล

คลาสรองรับการบวก ลบ คูณ หาร และ MOD โดยเก็บผลล่าสุดไว้ใน `#result` การหารและ MOD ด้วยศูนย์โยน Error โดยยังคงผลก่อนหน้าไว้ `clear()` ตั้งผลเป็น 0 การทดสอบ Vitest ครอบคลุม 7 กรณีตามโจทย์

## AI Disclosure Log

| วันที่ | เครื่องมือ | การใช้งาน | สิ่งที่ได้/ปรับแก้ | การตรวจสอบ |
|---|---|---|---|---|
| 30/12/69 | ChatGPT (Codex) | ช่วยสร้างคลาส Calculator, ชุดทดสอบ Vitest และ README/UML จากโจทย์ใบงาน | เพิ่ม private fields, getter/setter, static counter, guard หารศูนย์ และตัวอย่างรัน | รัน `node calculator.js` และ `npx vitest run` |

## โครงงานร่างครั้งที่ 1: เครื่องคิดเลขบนเว็บ

### โจทย์

ผู้ใช้ต้องการเครื่องคิดเลขบนเว็บที่กดตัวเลขและตัวดำเนินการได้ เห็นค่าที่กำลังป้อนและผลลัพธ์ทันที และเปิดดูรายการคำนวณก่อนหน้าได้ โครงงานนี้ออกแบบส่วนหลักเป็น 4 คลาส โดยคลาส `Calculator` ใช้การคำนวณและการเก็บผลล่าสุดตามที่ทำใน Lab 5 ส่วนคลาสหน้าจอ ปุ่มกด และประวัติเป็นแบบร่างสำหรับการต่อยอดเว็บเครื่องคิดเลขเดิม

### UML Class Diagram

```mermaid
classDiagram
  class Calculator {
    -result: number
    -ownerName: string
    +totalCalculators: number$
    +add(a, b): number
    +subtract(a, b): number
    +multiply(a, b): number
    +divide(a, b): number
    +modulo(a, b): number
    +clear(): void
  }
  class CalculatorDisplay {
    -currentText: string
    +showInput(value): void
    +showResult(value): void
    +showError(message): void
  }
  class Keypad {
    -buttons: string[]
    +press(key): void
    +clear(): void
  }
  class CalculationHistory {
    -entries: string[]
    +add(expression, result): void
    +getAll(): string[]
    +clear(): void
  }
  Keypad ..> Calculator : sends operations
  Calculator ..> CalculatorDisplay : updates display
  Calculator ..> CalculationHistory : records results
```

`CalculatorDisplay`, `Keypad` และ `CalculationHistory` เป็นคลาสในแบบร่างเพื่ออธิบายการต่อยอดเว็บ ส่วนไฟล์ JavaScript ใน Lab 5 ขณะนี้ทำคลาส `Calculator` และชุดทดสอบของคลาสนี้แล้ว

### สิ่งที่เตรียมส่ง

อัปโหลดไฟล์โครงงานนี้พร้อม `calculator.js`, `calculator.test.js`, `package.json` และ README ไปยัง repository GitHub แล้วแนบลิงก์ repository ในการส่งงาน

> Quiz 1–3 และการสอบตามโจทย์กำหนดให้ทำโดยไม่ใช้ AI
