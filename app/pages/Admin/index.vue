<script setup lang="ts">
import { ref, computed } from "vue";
import type { NavigationMenuItem } from "@nuxt/ui";

// 👇 import หน้า component ที่จะใช้
import AdminPage from "./AdminPage/index.vue";
import AddProduct from "./Products/Add.vue";
import AddBrand from "./Brands/Add.vue";


const items = computed<NavigationMenuItem[]>(() => [
  { label: "Admin", key: "admin", component: AdminPage },
  { label: "Product", key: "product", component: AddProduct },
  { label: "Brand", key: "AddBrand", component: AddBrand },

]);

const underlineActive: any = ref(items.value[0]);

const action = (item: NavigationMenuItem, e?: Event) => {
  if (item.onSelect) item.onSelect(e as Event);
  underlineActive.value = item;
};
</script>

<template>
  <div class="flex flex-col gap-3 p-3">
    <div class="flex gap-5">
      <div
        v-for="item in items"
        :key="item.key"
        @click="action(item, $event)"
        class="relative cursor-pointer pb-1"
      >
        <span class="font-medium">{{ item.label }}</span>
        <span
          class="absolute left-0 -bottom-0.5 h-[2px] bg-mredsub transition-all duration-300"
          :class="underlineActive.key === item.key ? 'w-full' : 'w-0'"
        />
      </div>
    </div>

      <div class="flex-1">
    <Transition name="page" mode="out-in">
        <component :is="underlineActive.component" />
    </Transition>
      </div>
  </div>
</template>
