# ระบบบันทึกการขาย (Sales Recording System)

## Overview
เว็บแอปพลิเคชันสำหรับบันทึกการขาย พร้อมสรุปยอดรายวันและรายเดือน ใช้ HTML, JavaScript และ Local Storage สำหรับจัดเก็บข้อมูล

## Recent Changes
- **2025-11-17**: แปลงระบบจาก Node.js + PostgreSQL เป็น HTML + JavaScript + Local Storage
- **2025-11-17**: แตกไฟล์โปรเจ็กต์จาก gg.zip และย้ายไฟล์ทั้งหมดมาที่ root directory
- **2025-11-17**: ลบไฟล์ backend (server.js, database.js, package.json) ออกทั้งหมด
- **2025-11-17**: เปลี่ยน workflow เป็น Python HTTP server

## Project Architecture
- **index.html**: หน้าเว็บหลักที่มี UI/UX ครบถ้วน
- **assets/js/app.js**: JavaScript สำหรับจัดการข้อมูลด้วย Local Storage
- **assets/css/custom.css**: CSS สำหรับธีมสีเขียว/ขาว/ดำ และ Dark Mode
- **Python HTTP Server**: ใช้สำหรับ serve static files

## Tech Stack
- **Frontend**: HTML5, JavaScript (Vanilla JS)
- **Storage**: Browser Local Storage
- **Styling**: Bootstrap 5.3.2, Custom CSS
- **Font**: Kanit (Google Fonts)
- **Server**: Python HTTP Server

## Features
- ✅ เพิ่ม/แก้ไข/ลบรายการขาย
- ✅ บันทึกวันที่, สินค้า, ยอดขาย, กำไร
- ✅ จัดการหมวดหมู่สินค้า (เพิ่ม/ลบ)
- ✅ สรุปยอดขายรายวัน (30 วันล่าสุด)
- ✅ สรุปยอดขายรายเดือน (24 เดือนล่าสุด)
- ✅ ดูรายละเอียดแต่ละวัน/เดือน
- ✅ กรองข้อมูลตามหมวดหมู่
- ✅ ดูผลสรุปรวมทั้งหมด
- ✅ Dark Mode (บันทึกใน localStorage)
- ✅ Responsive Design (รองรับมือถือ)

## การรันโปรเจ็กต์
เปิดเว็บไซต์ในเบราว์เซอร์ที่ port 5000

## Data Storage
ข้อมูลทั้งหมดเก็บใน Browser Local Storage:
- `sales`: รายการขายทั้งหมด
- `categories`: หมวดหมู่สินค้า
- `theme`: การตั้งค่า Dark/Light Mode

## หมายเหตุ
- ข้อมูลจะถูกเก็บในเบราว์เซอร์ของผู้ใช้เท่านั้น
- หากล้าง Browser Data ข้อมูลจะหายไป
- เหมาะสำหรับการใช้งานส่วนตัว
