import formidable from "formidable";
import { promises as fs } from "fs";
import path from "path";

export default defineEventHandler(async (event) => {
  const user = await requireAuth(event); // ✅ ตรวจสอบ token
  if (user.role !== "admin") {
    throw createError({
      statusCode: 403,
      statusMessage: "Forbidden: Admin only",
    });
  }

  const query = getQuery(event);
  const type = (query.type as string) || "general";

  const safeType = type.replace(/[^a-zA-Z0-9_-]/g, "");
  const uploadDir = path.join(process.cwd(), "public/uploads", safeType);
  await fs.mkdir(uploadDir, { recursive: true });

  const form = formidable({
    multiples: true,
    uploadDir,
    keepExtensions: true,
  });

  const [fields, files] = await new Promise<
    [formidable.Fields, formidable.Files]
  >((resolve, reject) => {
    form.parse(event.node.req, (err, fields, files) => {
      if (err) reject(err);
      else resolve([fields, files]);
    });
  });

  const allFiles = Object.values(files).flatMap((f) =>
    Array.isArray(f) ? f : [f]
  );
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
      const newFilePath = path.join(uploadDir, newFileName); // ✅ fixed!

      await fs.rename(file.filepath, newFilePath);

      urls.push(`/uploads/${safeType}/${newFileName}`); // ✅ fixed URL
    }
  }

  return { success: true, urls };
});
