# IT Supply & Consulting

เว็บไซต์แค็ตตาล็อกสินค้าและระบบจัดการข้อมูลสำหรับธุรกิจจำหน่ายอุปกรณ์ไอที พัฒนาเป็น Full-stack application ด้วย Nuxt 4 โดยรวมหน้าเว็บไซต์สำหรับลูกค้าและระบบหลังบ้านสำหรับผู้ดูแลไว้ในโปรเจกต์เดียว

## เกี่ยวกับโปรเจกต์

ลูกค้าสามารถดูสินค้า ค้นหาและกรองตามแบรนด์หรือหมวดหมู่ ดูรายละเอียดและรูปภาพสินค้า รวมถึงส่งข้อความติดต่อบริษัทได้ ส่วนผู้ดูแลระบบสามารถเข้าสู่ระบบเพื่อจัดการสินค้า แบรนด์ หมวดหมู่ รูปภาพ และตรวจสอบข้อความจากลูกค้า

## ฟีเจอร์หลัก

- หน้า Home แสดงสินค้าแนะนำและสินค้าขายดี
- รายการสินค้า พร้อมตัวกรองแบรนด์และหมวดหมู่
- หน้ารายละเอียดสินค้า รูปภาพ และคุณสมบัติสินค้า
- แบบฟอร์มติดต่อ พร้อมบันทึกข้อมูลและส่งอีเมลแจ้งเตือน
- ระบบเข้าสู่ระบบและกำหนดสิทธิ์ผู้ดูแลด้วย JWT
- Dashboard สรุปข้อมูลสินค้าและแสดงกราฟ
- ระบบเพิ่ม แก้ไข ลบ และเปิด/ปิดการแสดงสินค้า
- ระบบจัดการแบรนด์ หมวดหมู่ และอัปโหลดรูปภาพ

## เทคโนโลยีที่ใช้

| ส่วน | เทคโนโลยี |
| --- | --- |
| Frontend | Nuxt 4, Vue 3, TypeScript |
| UI | Nuxt UI, Tailwind CSS, Swiper |
| State Management | Pinia |
| Backend | Nuxt Server API / Nitro |
| Database | MySQL, mysql2 |
| Authentication | JWT, bcryptjs |
| Email | Nodemailer |
| Dashboard | Chart.js, vue-chartjs |

## โครงสร้างระบบ

```text
app/
├── components/       UI components ที่นำกลับมาใช้ซ้ำ
├── pages/            หน้าเว็บไซต์และระบบ Admin
├── store/            State management ด้วย Pinia
└── middleware/       ตรวจสอบสิทธิ์การเข้าถึงหน้าเว็บ
server/
├── api/              API สำหรับสินค้า แบรนด์ หมวดหมู่ และการติดต่อ
├── types/            TypeScript types ฝั่ง server
└── utils/            Database, JWT และ authentication utilities
public/                Static assets และรูปภาพสินค้า
```

## การติดตั้ง

สิ่งที่ต้องมี:

- Node.js 20 ขึ้นไป
- npm
- MySQL

```bash
git clone https://github.com/Witawatcout/ITSupplyAndConsulting.git
cd ITSupplyAndConsulting
npm install
```

สร้างไฟล์ `.env.development` สำหรับตั้งค่าฐานข้อมูล, JWT และระบบอีเมล จากนั้นเริ่ม development server:

```bash
npm run dev
```

เปิดเว็บไซต์ที่ `http://localhost:3000`

## คำสั่งที่ใช้บ่อย

```bash
npm run dev          # Development server
npm run build        # Build สำหรับ production
npm run build:prod   # Build โดยใช้ .env.production
npm run preview      # Preview production build
```

## Environment variables

โปรเจกต์ใช้ตัวแปรสำหรับการเชื่อมต่อ MySQL, การลงนาม JWT และ SMTP โดยไฟล์ `.env`, `.env.development` และ `.env.production` จะไม่ถูกเก็บใน Git เพื่อป้องกันข้อมูลสำคัญรั่วไหล

> Repository นี้ไม่รวม credentials และข้อมูลฐานข้อมูลจริง ผู้ที่นำโปรเจกต์ไปรันต้องสร้าง environment variables และฐานข้อมูลของตนเอง

## ผู้พัฒนา

พัฒนาโดย [Witawatcout](https://github.com/Witawatcout) เพื่อใช้เป็นผลงาน Portfolio ด้าน Full-stack Web Development