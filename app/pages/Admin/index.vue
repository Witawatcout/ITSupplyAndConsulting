<script setup lang="ts">
import { ref, computed } from "vue";
import type { NavigationMenuItem } from "@nuxt/ui";

// 👇 import หน้า component ที่จะใช้
import AdminPage from "./AdminPage/index.vue";
import AddProduct from "./Products/index.vue";
import AddBrand from "./Brands/Add.vue";

const items = computed<NavigationMenuItem[]>(() => [
  { 
    label: "Dashboard", 
    key: "admin", 
    component: AdminPage,
    icon: "📊"
  },
  { 
    label: "สินค้า", 
    key: "product", 
    component: AddProduct,
    icon: "🛒"
  },
  { 
    label: "แบรนด์", 
    key: "AddBrand", 
    component: AddBrand,
    icon: "🏷️"
  },
]);

const activeItem: any = ref(items.value[0]);
const isSidebarOpen = ref(true);

const action = (item: NavigationMenuItem, e?: Event) => {
  if (item.onSelect) item.onSelect(e as Event);
  activeItem.value = item;
};

const toggleSidebar = () => {
  isSidebarOpen.value = !isSidebarOpen.value;
};
</script>

<template>
  <div class="flex h-screen bg-gray-50">
    <!-- Sidebar -->
    <aside 
      class="bg-white shadow-lg transition-all duration-300 flex flex-col"
      :class="isSidebarOpen ? 'w-64' : 'w-20'"
    >
      <!-- Header -->
      <div class="p-6 border-b border-gray-200 flex items-center justify-between">
        <h1 
          v-if="isSidebarOpen" 
          class="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
        >
          Admin Panel
        </h1>
        <button
          @click="toggleSidebar"
          class="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          :title="isSidebarOpen ? 'ย่อเมนู' : 'ขยายเมนู'"
        >
          <span class="text-xl">{{ isSidebarOpen ? '◀' : '▶' }}</span>
        </button>
      </div>

      <!-- Navigation Items -->
      <nav class="flex-1 py-6 overflow-y-auto">
        <div class="space-y-2 px-3">
          <div
            v-for="item in items"
            :key="item.key"
            @click="action(item, $event)"
            class="relative group cursor-pointer rounded-xl transition-all duration-200"
            :class="[
              activeItem.key === item.key
                ? 'bg-gradient-to-r from-blue-50 to-purple-50 text-blue-600'
                : 'text-gray-600 hover:bg-gray-50'
            ]"
          >
            <div class="flex items-center gap-4 p-4">
              <!-- Icon -->
              <span class="text-2xl flex-shrink-0">{{ item.icon }}</span>
              
              <!-- Label -->
              <span 
                v-if="isSidebarOpen"
                class="font-medium transition-all duration-200"
                :class="activeItem.key === item.key ? 'text-blue-700' : 'text-gray-700'"
              >
                {{ item.label }}
              </span>

              <!-- Tooltip for collapsed state -->
              <div 
                v-if="!isSidebarOpen"
                class="absolute left-full ml-2 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-50"
              >
                {{ item.label }}
              </div>
            </div>

            <!-- Active Indicator -->
            <div
              v-if="activeItem.key === item.key"
              class="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-gradient-to-b from-blue-500 to-purple-500 rounded-r-full"
            />
          </div>
        </div>
      </nav>

      <!-- Footer -->
      <!-- <div class="p-4 border-t border-gray-200">
        <div 
          class="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 cursor-pointer transition-colors"
        >
          <div class="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold flex-shrink-0">
            A
          </div>
          <div v-if="isSidebarOpen" class="flex-1 min-w-0">
            <p class="font-semibold text-gray-800 text-sm truncate">Admin</p>
            <p class="text-xs text-gray-500 truncate">admin@example.com</p>
          </div>
        </div>
      </div> -->
    </aside>

    <!-- Main Content -->
    <main class="flex-1 overflow-y-auto">
      <!-- Top Bar -->
      <div class="bg-white shadow-sm border-b border-gray-200 px-8 py-4 sticky top-0 z-10">
        <div class="flex items-center justify-between">
          <div>
            <h2 class="text-2xl font-bold text-gray-800">{{ activeItem.label }}</h2>
            <p class="text-sm text-gray-500 mt-1">จัดการข้อมูล{{ activeItem.label }}</p>
          </div>
          
          <!-- Additional Actions (optional) -->
          <!-- <div class="flex items-center gap-3">
            <button class="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <span class="text-xl">🔔</span>
            </button>
            <button class="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <span class="text-xl">⚙️</span>
            </button>
          </div> -->
        </div>
      </div>

      <!-- Content Area -->
      <div class="p-6">
        <Transition name="page" mode="out-in">
          <component :is="activeItem.component" />
        </Transition>
      </div>
    </main>
  </div>
</template>

<style scoped>
/* Page Transition */
.page-enter-active,
.page-leave-active {
  transition: all 0.3s ease;
}

.page-enter-from {
  opacity: 0;
  transform: translateX(20px);
}

.page-leave-to {
  opacity: 0;
  transform: translateX(-20px);
}

/* Custom Scrollbar */
aside::-webkit-scrollbar {
  width: 6px;
}

aside::-webkit-scrollbar-track {
  background: transparent;
}

aside::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 3px;
}

aside::-webkit-scrollbar-thumb:hover {
  background: #94a3b8;
}

main::-webkit-scrollbar {
  width: 8px;
}

main::-webkit-scrollbar-track {
  background: #f8fafc;
}

main::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 4px;
}

main::-webkit-scrollbar-thumb:hover {
  background: #94a3b8;
}
</style>