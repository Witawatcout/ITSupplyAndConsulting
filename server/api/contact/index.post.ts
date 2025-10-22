import { query } from "~~/server/utils/db";
import nodemailer, { TransportOptions } from "nodemailer";
import { useRuntimeConfig } from "#imports";

export default defineEventHandler(async (event) => {
  const user = await requireAuth(event);
  if (user.role !== "admin") {
    throw createError({
      statusCode: 403,
      statusMessage: "Forbidden: Admin only",
    });
  }
  const config = useRuntimeConfig();

  const body = await readBody(event);
  const { name, email, phone, message } = body;

  // ✅ ตรวจสอบข้อมูลพื้นฐาน
  if (!name || !email || !message) {
    throw createError({
      statusCode: 400,
      statusMessage: "Missing required fields",
    });
  }

  // ✅ บันทึกลงฐานข้อมูล
  await query(
    `INSERT INTO contact_messages (name, email, phone, message)
     VALUES (?, ?, ?, ?)`,
    [name, email, phone, message]
  );

  // ✅ ตั้งค่า SMTP (ใช้ของ Plesk / Gmail / Outlook ได้)
  const transporter = nodemailer.createTransport({
    host: config.mailHost, // ✅ mail server ของโดเมน
    port: config.mailPort, // ส่วนใหญ่ใช้ 465 (SSL) หรือ 587 (TLS)
    secure: true, // ถ้าใช้ port 465 ให้เป็น true
    auth: {
      user: config.mailAdmin, // ใส่อีเมลผู้ส่งจริง
      pass: config.mailPass, // ใส่รหัสผ่านจริงไว้ใน .env
    },
  } as TransportOptions);

  // ✅ ส่งเมลแจ้งเตือน
  await transporter.sendMail({
    from: `"ITSupply Contact Form" <${email}>`,
    to: "witawatcout@itsupplyandconsulting.co.th",
    subject: "📬 New Contact Message from Website",
    html: `
  <div style="font-family: 'Segoe UI', Arial, sans-serif; background-color:#f7f7f7; padding:30px;">
    <div style="max-width:600px; margin:auto; background:#fff; border-radius:8px; overflow:hidden; box-shadow:0 4px 8px rgba(0,0,0,0.05);">
      <div style="background-color:#1d4ed8; color:#fff; padding:16px 24px; font-size:18px; font-weight:bold;">
        📩 ข้อความใหม่จากแบบฟอร์มติดต่อเว็บไซต์
      </div>
      <div style="padding:24px;">
        <p style="font-size:15px; color:#333;">คุณได้รับข้อความใหม่จากเว็บไซต์ <b>IT Supply & Consulting</b></p>
        <table style="width:100%; border-collapse:collapse; margin-top:16px;">
          <tr>
            <td style="padding:8px; font-weight:bold; width:150px; color:#555;">ชื่อผู้ติดต่อ:</td>
            <td style="padding:8px; color:#222;">${name}</td>
          </tr>
          <tr>
            <td style="padding:8px; font-weight:bold; color:#555;">อีเมล:</td>
            <td style="padding:8px; color:#222;">${email}</td>
          </tr>
          <tr>
            <td style="padding:8px; font-weight:bold; color:#555;">เบอร์ติดต่อกลับ:</td>
            <td style="padding:8px; color:#222;">${phone || "-"}</td>
          </tr>
          <tr>
            <td style="padding:8px; font-weight:bold; color:#555; vertical-align:top;">ข้อความ:</td>
            <td style="padding:8px; color:#222;">${message}</td>
          </tr>
        </table>
        <p style="font-size:14px; color:#666; margin-top:24px;">ส่งเมื่อ: ${new Date().toLocaleString(
          "th-TH",
          { dateStyle: "long", timeStyle: "short" }
        )}</p>
      </div>
      <div style="background-color:#f3f4f6; padding:12px 24px; text-align:center; font-size:13px; color:#777;">
        อีเมลนี้ส่งจากแบบฟอร์มติดต่อบนเว็บไซต์ <a href="https://itsupplyandconsulting.co.th" style="color:#1d4ed8; text-decoration:none;">itsupplyandconsulting.co.th</a>
      </div>
    </div>
  </div>
  `,
  });

  // ✅ ส่งอีเมลตอบกลับถึงลูกค้า
  await transporter.sendMail({
    from: `"IT Supply & Consulting" <${config.mailAdmin}>`,
    to: email,
    subject: "📨 ขอบคุณที่ติดต่อ IT Supply & Consulting",
    html: `
  <div style="font-family:'Segoe UI',Arial,sans-serif;background-color:#f7f7f7;padding:30px;">
    <div style="max-width:600px;margin:auto;background:#fff;border-radius:8px;overflow:hidden;box-shadow:0 4px 8px rgba(0,0,0,0.05);">
      <div style="background-color:#1d4ed8;color:#fff;padding:16px 24px;font-size:18px;font-weight:bold;">
        🙏 ขอบคุณที่ติดต่อเรา
      </div>
      <div style="padding:24px;">
        <p style="font-size:15px;color:#333;">สวัสดีคุณ <b>${name}</b>,</p>
        <p style="font-size:15px;color:#333;">
          ขอบคุณที่ติดต่อ <b>IT Supply & Consulting</b><br />
          ทีมงานได้รับข้อความของคุณเรียบร้อยแล้ว และจะติดต่อกลับโดยเร็วที่สุด
        </p>

        <p style="margin-top:20px;font-size:15px;color:#333;">📋 <b>สรุปข้อมูลที่คุณส่ง:</b></p>
        <table style="width:100%;border-collapse:collapse;margin-top:10px;">
          <tr>
            <td style="padding:6px;font-weight:bold;width:140px;color:#555;">อีเมล:</td>
            <td style="padding:6px;color:#222;">${email}</td>
          </tr>
          <tr>
            <td style="padding:6px;font-weight:bold;color:#555;">เบอร์ติดต่อกลับ:</td>
            <td style="padding:6px;color:#222;">${phone || "-"}</td>
          </tr>
          <tr>
            <td style="padding:6px;font-weight:bold;color:#555;vertical-align:top;">ข้อความ:</td>
            <td style="padding:6px;color:#222;">${message}</td>
          </tr>
        </table>

        <p style="margin-top:24px;font-size:14px;color:#555;">
          หากต้องการสอบถามเพิ่มเติม สามารถติดต่อเราได้ที่<br />
          📞 โทร: <b>02-277-5820</b><br />
          ✉️ อีเมล: <a href="mailto:info@itsupplyandconsulting.co.th">info@itsupplyandconsulting.co.th</a>
        </p>
      </div>
      <div style="background-color:#f3f4f6;padding:12px 24px;text-align:center;font-size:13px;color:#777;">
        อีเมลนี้ส่งโดยระบบอัตโนมัติ กรุณาอย่าตอบกลับ<br/>
        © ${new Date().getFullYear()} IT Supply & Consulting Co.,Ltd.
      </div>
    </div>
  </div>
  `,
  });

  return { success: true, message: "Message saved and email sent." };
});
