<script setup lang="ts">
import { useAuthStore } from "@/store/auth";
import type { NavigationMenuItem } from "@nuxt/ui";

const auth = useAuthStore();
const route = useRoute();

// เก็บ state ของเมนู active
const underlineActive:any = ref(route.path);

// เมนู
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

// ฟังก์ชันคลิก
const action = (item: NavigationMenuItem, e?: Event) => {
  if (item.onSelect) item.onSelect(e as Event);
  underlineActive.value = item.to || "";
  if (item.to) navigateTo(item.to);
};

// อัปเดตอัตโนมัติเมื่อ route เปลี่ยน
watch(
  () => route.path,
  (newPath) => (underlineActive.value = newPath)
);
</script>

<template>
  <UHeader mode="slideover">
    <template #title>
      <div class="text-mred font-bold text-2xl">IT Supply And Consulting</div>
    </template>

    <!-- Desktop -->
    <template #right>
      <div class="gap-10 hidden lg:flex relative">
        <div
          v-for="item in items"
          :key="item.label"
          @click="action(item, $event)"
          class="relative cursor-pointer pb-1"
        >
          <span class=" font-medium">{{ item.label }}</span>
          <!-- underline -->
          <span
            class="absolute left-0 -bottom-0.5 h-[2px] bg-mredsub transition-all duration-300"
            :class="underlineActive === item.to ? 'w-full' : 'w-0'"
          />
        </div>
      </div>
    </template>

    <!-- Mobile -->
    <template #body>
      <UNavigationMenu :items="items" orientation="vertical" class="-mx-2.5" />
    </template>
  </UHeader>
</template>
