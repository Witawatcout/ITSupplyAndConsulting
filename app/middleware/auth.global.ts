import { useAuthStore } from "@/store/auth";

export default defineNuxtRouteMiddleware((to) => {
  const auth = useAuthStore();

  // ✅ หน้า public ทั้งหมด
  const publicPages = ["/", "/login", "/contact"];
  const publicPrefixes = ["/products"]; // ✅ อนุญาตทุกหน้าใต้ products

  // ✅ ถ้าอยู่ใน publicPages → ผ่าน
  if (publicPages.includes(to.path)) return;

  // ✅ ถ้า path เริ่มต้นด้วย publicPrefixes → ผ่าน
  if (publicPrefixes.some(prefix => to.path.startsWith(prefix))) return;

  // ❌ ไม่มี token → เตะไป login
  if (!auth.token) return navigateTo("/login");

  // ✅ เฉพาะ admin route เท่านั้นที่ต้องตรวจ role
  if (to.path.startsWith("/admin") && auth.user?.role !== "admin") {
    return navigateTo("/"); // หรือ "/403"
  }
});
