import formidable from "formidable";
import { promises as fs } from "fs";
import path from "path";

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig();

  const user = await requireAuth(event);
  if (user.role !== "admin") {
    throw createError({ statusCode: 403, statusMessage: "Forbidden: Admin only" });
  }

  const query = getQuery(event);
  const type = (query.type as string) || "general";
  const safeType = type.replace(/[^a-zA-Z0-9_-]/g, "");

  // ✅ แทนที่จะใช้ process.cwd()
  const uploadDir = path.resolve("public/uploads", safeType);

  // 🔥 ถ้าเป็น production ให้ชี้ไปที่ .output/public
  const prodDir = path.resolve(".output/public/uploads", safeType);
  const finalDir = config.envName=== "prod" ? prodDir : uploadDir;

  await fs.mkdir(finalDir, { recursive: true });

  const form = formidable({
    multiples: true,
    uploadDir: finalDir,
    keepExtensions: true,
  });

  const [fields, files] = await new Promise<[formidable.Fields, formidable.Files]>((resolve, reject) => {
    form.parse(event.node.req, (err, fields, files) => {
      if (err) reject(err);
      else resolve([fields, files]);
    });
  });

  const allFiles = Object.values(files).flatMap((f) => (Array.isArray(f) ? f : [f]));
  const urls: string[] = [];

  for (const file of allFiles) {
    if (file) {
      const ext = path.extname(file.originalFilename || "");
      const name = path.basename(file.originalFilename || "file", ext);

      const now = new Date();
      const timestamp = now
        .toLocaleString("sv-SE", { timeZone: "Asia/Bangkok" })
        .replace(/[-:]/g, "")
        .replace(" ", "_")
        .slice(0, 15);

      const newFileName = `${name}_${timestamp}${ext}`;
      const newFilePath = path.join(finalDir, newFileName);
      await fs.rename(file.filepath, newFilePath);

      // ✅ URL ใช้ public root เสมอ
      urls.push(`/uploads/${safeType}/${newFileName}`);
    }
  }

  return { success: true, urls };
});
