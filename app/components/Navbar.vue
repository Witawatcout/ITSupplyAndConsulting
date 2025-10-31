<script setup lang="ts">
import { useAuthStore } from "@/store/auth";
import type { NavigationMenuItem } from "@nuxt/ui";
import { useProductStore } from "~/store/useProduct";
import Logo from "~~/public/favicon.ico"
const auth = useAuthStore();
const route = useRoute();

const underlineActive: any = ref(route.path);

const items = computed<NavigationMenuItem[]>(() => {
  const menu: NavigationMenuItem[] = [
    { label: "Home", to: "/" },
    { label: "Product", to: "/products" },
    { label: "Contact", to: "/contact" },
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

function isActive(itemTo: string | NavigationMenuItem) {
  // 🏠 Home ต้องตรงเป๊ะ
  if (itemTo === "/") {
    return route.path === "/";
  }
  return route.path === itemTo || route.path.startsWith(`${itemTo}/`);
}

const action = (item: NavigationMenuItem, e?: Event) => {
  if (item.onSelect) item.onSelect(e as Event);
  underlineActive.value = item.to || "";
  if (item.to) navigateTo(item.to);
};

const open = ref(false);
const product = useProductStore();

const selectedItem = ref(null);
function handleSelect({ item }: any) {
  navigateTo(`/products/${item.slug}`);
}

onMounted(async () => {
  await product.fetchProducts();
});

watch(selectedItem, (val: any) => {
  if (val) {
    open.value = false;
    navigateTo(`/products/${val.slug}`);
    selectedItem.value = null;
  }
});
</script>

<template>
  <UHeader mode="slideover">
  <template #title>
    <div class="flex items-center gap-3">
      <img
        :src="Logo"
        alt="IT Supply Logo"
        class="w-8 h-8 rounded hidden sm:flex"
      />
      <span class="text-mred font-bold md:text-2xl">
        IT Supply And Consulting
      </span>
    </div>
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
            v-if="item.to"
            class="absolute left-0 -bottom-0.5 h-[2px] bg-mredsub transition-all duration-300"
            :class="isActive(item.to) ? 'w-full' : 'w-0'"
          />
        </div>
      </div>
      <div class="hidden lg:flex ml-5">
        <UModal v-model:open="open">
          <UButton
            color="neutral"
            variant="subtle"
            icon="i-lucide-search"
            class=" px-3 py-2"
          />

          <template #content>
            <UCommandPalette
              v-model="selectedItem"
              close
              :groups="[{ id: 'users', items: product.products }]"
              label-key="name"
              @update:modelValue="handleSelect"
              @update:open="open = $event"
              placeholder="ค้นหาสินค้า..."
            />
          </template>
        </UModal>
      </div>
    </template>

    <template #body>
      <UNavigationMenu :items="items" orientation="vertical" class="-mx-2.5" />
      <UModal v-model:open="open">
        <UButton
          color="neutral"
          variant="subtle"
          icon="i-lucide-search"
          class=""
        />

        <template #content>
          <UCommandPalette
            v-model="selectedItem"
            close
            :groups="[{ id: 'users', items: product.products }]"
            label-key="name"
            @update:modelValue="handleSelect"
            @update:open="open = $event"
            placeholder="ค้นหาสินค้า..."
          />
        </template>
      </UModal>
    </template>
  </UHeader>
</template>
