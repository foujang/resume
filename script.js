// =========================================================
// script.js — ไฟล์ทำให้หน้าเว็บ "ขยับได้" (JavaScript)
// ตัวอย่างนี้: กดปุ่มแล้วสลับโหมดกลางวัน / กลางคืน
// =========================================================

// 1) หาปุ่มที่มี id="theme-toggle" บนหน้าเว็บ
const button = document.querySelector("#theme-toggle");

// 2) ถ้าเจอปุ่ม (กันพัง เผื่อเพื่อนลบปุ่มทิ้ง)
if (button) {
  // 3) บอกว่า "เมื่อถูกคลิก ให้ทำสิ่งนี้"
  button.addEventListener("click", function () {
    // 4) ใส่/ถอด class "dark" ที่ <body>  (CSS จะเปลี่ยนสีให้เอง)
    document.body.classList.toggle("dark");

    // 5) เปลี่ยนข้อความบนปุ่มให้ตรงกับโหมด
    if (document.body.classList.contains("dark")) {
      button.textContent = "☀️ โหมดกลางวัน";
    } else {
      button.textContent = "🌙 โหมดกลางคืน";
    }
  });
}
