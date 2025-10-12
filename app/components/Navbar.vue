<script setup lang="ts">
import { useAuthStore } from "@/store/auth";
import type { NavigationMenuItem } from "@nuxt/ui";
const auth = useAuthStore();
const route = useRoute();

const underlineActive = ref(route.path);

const items = computed<NavigationMenuItem[]>(() => {
  const menu: NavigationMenuItem[] = [
    { label: "Home", to: "/" },
    { label: "Product", to: "/products" },
    { label: "About", to: "/about" },
  ];

  if (auth.token && auth.user?.role === "admin") {
    menu.push({ label: "Admin", to: "/admin" });
    menu.push({
      label: "Logout",
      onSelect: () => auth.logout(),
      to: "/login",
      icon: "i-lucide-log-out",
    });
  }
  return menu;
});

function isActive(itemTo: string) {
  // 🏠 Home ต้องตรงเป๊ะ
  if (itemTo === "/") {
    return route.path === "/";
  }
  // 🧭 อื่น ๆ เช็คว่า path เริ่มต้นด้วย itemTo (เช่น /products/... → /products)
  return route.path === itemTo || route.path.startsWith(`${itemTo}/`);
}

const action = (item: NavigationMenuItem, e?: Event) => {
  if (item.onSelect) item.onSelect(e as Event);
  underlineActive.value = item.to || "";
  if (item.to) navigateTo(item.to);
};
</script>

<template>
  <UHeader mode="slideover">
    <template #title>
      <div class="text-mred font-bold text-2xl">IT Supply And Consulting</div>
    </template>

    <template #right>
      <div class="gap-10 hidden lg:flex relative">
        <div
          v-for="item in items"
          :key="item.label"
          @click="action(item, $event)"
          class="relative cursor-pointer pb-1"
        >
          <span class="font-medium">{{ item.label }}</span>

          <!-- ✅ ใช้ฟังก์ชันเช็ค active -->
          <span
            class="absolute left-0 -bottom-0.5 h-[2px] bg-mredsub transition-all duration-300"
            :class="isActive(item.to) ? 'w-full' : 'w-0'"
          />
        </div>
      </div>
    </template>

    <template #body>
      <UNavigationMenu :items="items" orientation="vertical" class="-mx-2.5" />
    </template>
  </UHeader>
</template>
