<template>
  <div class="p-8 space-y-10 bg-gradient-to-br from-gray-50 to-blue-50 min-h-screen container mx-auto">
  <template v-if="products&& brands && categories">
    <!-- สรุปจำนวนสินค้า -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
      <UCard class="text-center p-6 bg-gradient-to-br from-blue-500 to-blue-600 text-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
        <p class="text-blue-100 text-sm font-medium">สินค้าทั้งหมด</p>
        <h1 class="text-4xl font-bold mt-2">{{ totalProducts }}</h1>
      </UCard>

      <UCard class="text-center p-6 bg-gradient-to-br from-green-500 to-emerald-600 text-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
        <p class="text-green-100 text-sm font-medium">เปิดใช้งาน</p>
        <h1 class="text-4xl font-bold mt-2">{{ activeProducts }}</h1>
      </UCard>

      <UCard class="text-center p-6 bg-gradient-to-br from-red-500 to-pink-600 text-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
        <p class="text-red-100 text-sm font-medium">ปิดใช้งาน</p>
        <h1 class="text-4xl font-bold mt-2">{{ inactiveProducts }}</h1>
      </UCard>

      <UCard class="text-center p-6 bg-gradient-to-br from-amber-500 to-orange-600 text-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
        <p class="text-amber-100 text-sm font-medium">ขายดี</p>
        <h1 class="text-4xl font-bold mt-2">{{ bestSelling }}</h1>
      </UCard>
    </div>

    <!-- กราฟสัดส่วนตามหมวดหมู่ -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
      <UCard class="shadow-xl hover:shadow-2xl transition-shadow duration-300 bg-white">
        <template #header>
          <div class="font-semibold text-lg flex items-center gap-2 text-gray-800">
            <UIcon name="i-lucide-pie-chart" class="text-blue-600" />
            <span class="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              สัดส่วนสินค้าแต่ละหมวด
            </span>
          </div>
        </template>

        <div class="h-[300px] p-4">
          <Pie :data="pieData" :options="pieOptions" />
        </div>
      </UCard>

      <UCard class="shadow-xl hover:shadow-2xl transition-shadow duration-300 bg-white">
        <template #header>
          <div class="font-semibold text-lg flex items-center gap-2 text-gray-800">
            <UIcon name="i-lucide-bar-chart" class="text-green-600" />
            <span class="bg-gradient-to-r from-green-600 to-teal-600 bg-clip-text text-transparent">
              สินค้าแยกตามหมวดหมู่
            </span>
          </div>
        </template>

        <div class="h-[300px] p-4">
          <Bar :data="barData" :options="barOptions" />
        </div>
      </UCard>
    </div>

    <!-- แบรนด์ทั้งหมด -->
    <UCard class="shadow-xl hover:shadow-2xl transition-shadow duration-300 bg-white">
      <template #header>
        <div class="font-semibold text-lg flex items-center gap-2 text-gray-800">
          <UIcon name="i-lucide-building-2" class="text-indigo-600" />
          <span class="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            แบรนด์ที่มีสินค้า
          </span>
        </div>
      </template>

      <div class="flex flex-wrap gap-6 p-6">
        <div
          v-for="brand in brands"
          :key="brand.id"
          class="flex flex-col items-center w-32 text-center p-4 rounded-xl bg-gradient-to-br from-gray-50 to-gray-100 hover:from-blue-50 hover:to-purple-50 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer"
        >
          <div class="w-20 h-20 bg-white rounded-lg shadow-sm flex items-center justify-center p-2">
            <img :src="brand.logo_url" alt="logo" class="w-full h-full object-contain" />
          </div>
          <p class="mt-3 text-sm font-medium text-gray-700">{{ brand.name }}</p>
        </div>
      </div>
    </UCard>

    <!-- Top สินค้าขายดี -->
    <UCard class="shadow-xl hover:shadow-2xl transition-shadow duration-300 bg-white">
      <template #header>
        <div class="font-semibold text-lg flex items-center gap-2 text-gray-800">
          <UIcon name="i-lucide-star" class="text-yellow-500" />
          <span class="bg-gradient-to-r from-yellow-600 to-orange-600 bg-clip-text text-transparent">
            สินค้าขายดี (Best Selling)
          </span>
        </div>
      </template>
      <ul class="divide-y divide-gray-100 max-h-96 overflow-auto">
        <li
          v-for="p in topProducts"
          :key="p.id"
          class="py-4 px-2 flex items-center justify-between hover:bg-gradient-to-r hover:from-amber-50 hover:to-orange-50 rounded-lg transition-all duration-300 cursor-pointer"
        >
          <div class="flex items-center gap-4">
            <div class="relative">
              <UAvatar :src="p.image_url" size="lg" class="shadow-md" />
              <div class="absolute -top-1 -right-1 w-6 h-6 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg">
                <UIcon name="i-lucide-star" class="text-white text-xs" />
              </div>
            </div>
            <div>
              <p class="font-semibold text-gray-800">{{ p.name }}</p>
              <p class="text-sm text-gray-500 mt-1">{{ p.category_name }}</p>
            </div>
          </div>
          <UBadge class="bg-gradient-to-r from-yellow-400 to-orange-500 text-white border-0 shadow-md px-4 py-1.5 font-medium">
            ขายดี
          </UBadge>
        </li>
      </ul>
    </UCard>
  </template>

  </div>
  
</template>

<script setup lang="ts">
import { Pie, Bar } from "vue-chartjs";
import {
  Chart as ChartJS,
  ArcElement,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
  Title,
} from "chart.js";

ChartJS.register(ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend, Title);

const products: any = ref();
const brands: any = ref();
const categories: any = ref();

// โหลดข้อมูล
onMounted(async () => {
  const pRes = await $fetch("/api/products");
  const bRes = await $fetch("/api/brands");
  const cRes = await $fetch("/api/categories");

  products.value = pRes.products;
  brands.value = bRes.brands;
  categories.value = cRes.categories;
});

// ค่าคำนวณ
const totalProducts = computed(() => products.value.length);
const activeProducts = computed(() =>
  products.value.filter((p:any) => p.status === "active").length
);
const inactiveProducts = computed(() =>
  products.value.filter((p:any) => p.status === "inactive").length
);
const bestSelling = computed(() =>
  products.value.filter((p:any) => p.best_selling === 1).length
);

const categoryCounts = computed(() => {
  const map: Record<string, number> = {};
  for (const cat of categories.value) map[cat.name] = 0;
  for (const p of products.value)
    map[p.category_name] = (map[p.category_name] || 0) + 1;
  return map;
});

const pieData = computed(() => ({
  labels: Object.keys(categoryCounts.value),
  datasets: [
    {
      data: Object.values(categoryCounts.value),
      backgroundColor: [
        "#3b82f6",
        "#10b981",
        "#f97316",
        "#ef4444",
        "#a855f7",
      ],
      borderWidth: 2,
      borderColor: "#fff",
    },
  ],
}));

const pieOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      labels: {
        padding: 15,
        font: {
          size: 12,
          family: "'Inter', sans-serif",
        },
      },
    },
  },
};

const barData = computed(() => ({
  labels: Object.keys(categoryCounts.value),
  datasets: [
    {
      label: "จำนวนสินค้า",
      data: Object.values(categoryCounts.value),
      backgroundColor: "rgba(59, 130, 246, 0.8)",
      borderColor: "#3b82f6",
      borderWidth: 2,
      borderRadius: 8,
    },
  ],
}));

const barOptions = {
  responsive: true,
  maintainAspectRatio: false,
  scales: {
    y: {
      beginAtZero: true,
      grid: {
        color: "rgba(0, 0, 0, 0.05)",
      },
    },
    x: {
      grid: {
        display: false,
      },
    },
  },
  plugins: {
    legend: {
      display: false,
    },
  },
};

const topProducts = computed(() =>
  products.value.filter((p:any) => p.best_selling === 1).slice(0, 5)
);
</script>