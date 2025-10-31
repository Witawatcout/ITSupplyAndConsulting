<template>
  <div class="flex flex-col h-full">
    <!-- Tabs Navigation -->
    <div class="bg-white border-b border-gray-200 shadow-sm">
      <div class="flex gap-1 px-8 pt-4">
        <div
          v-for="item in items"
          :key="item.key"
          @click="action(item, $event)"
          class="relative cursor-pointer px-6 py-3 rounded-t-xl transition-all duration-200 group"
          :class="[
            underlineActive.key === item.key
              ? 'bg-white text-blue-600 font-semibold'
              : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
          ]"
        >
          <div class="flex items-center gap-2">
            <span class="text-lg">{{ item.icon }}</span>
            <span class="font-medium">{{ item.label }}</span>
          </div>
          
          <!-- Active Indicator -->
          <div
            class="absolute left-0 right-0 bottom-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300"
            :class="underlineActive.key === item.key ? 'opacity-100' : 'opacity-0'"
          />
        </div>
      </div>
    </div>

    <!-- Content Area -->
    <div class="flex-1 overflow-y-auto bg-gray-50">
      <Transition name="page" mode="out-in">
        <component :is="underlineActive.component" />
      </Transition>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from "vue";
import type { NavigationMenuItem } from "@nuxt/ui";
import Contact from "./Contact.vue";
import Dashboard from "./Dashboard.vue";

const items = computed<NavigationMenuItem[]>(() => [
  { 
    label: "Dashboard", 
    key: "Dashboard", 
    component: Dashboard,
    icon: "📊"
  },
  { 
    label: "ข้อความติดต่อ", 
    key: "Contact", 
    component: Contact,
    icon: "💬"
  },
]);

const underlineActive: any = ref(items.value[0]);

const action = (item: NavigationMenuItem, e?: Event) => {
  if (item.onSelect) item.onSelect(e as Event);
  underlineActive.value = item;
};
</script>

<style scoped>
/* Page Transition */
.page-enter-active,
.page-leave-active {
  transition: all 0.25s ease;
}

.page-enter-from {
  opacity: 0;
  transform: translateY(10px);
}

.page-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>