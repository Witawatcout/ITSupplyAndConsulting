<template>
  <div class="p-8 space-y-10 bg-gradient-to-br from-gray-50 to-blue-50 min-h-screen">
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
      <ul class="divide-y divide-gray-100">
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

const products: any = ref([
  {
    id: 9,
    brand_id: 11,
    category_id: 5,
    name: "susma7",
    slug: "dell-pro-14-pc14250-jade-1760295566967",
    part_number: "SNSPC1425012",
    price: "42000.00",
    image_url: "/uploads/product/image_490887947_6_20251013_015924.jpg",
    datasheet_url: "",
    description:
      "Essential performance in a modern new design\nA 14-inch AI-enabled PC with an optional integrated AI chip, exceptional battery life, an Intel® Core™ Ultra processor, and a sleek, modular design for enhanced durability.",
    status: "inactive",
    best_selling: 1,
    created_at: "2025-10-12T18:59:26.000Z",
    updated_at: "2025-10-31T12:08:44.000Z",
    brand_name: "Dell",
    category_name: "Notebook-Com",
  },
  {
    id: 8,
    brand_id: 11,
    category_id: 5,
    name: "Dell Pro 14 PC14250 (Jade)",
    slug: "dell-pro-14-pc14250-jade",
    part_number: "SNSPC1425009",
    price: "32900.00",
    image_url: "/uploads/product/image_490887947_3_20251013_015604.jpg",
    datasheet_url: "",
    description:
      "Essential performance in a modern new design A 14-inch AI-enabled PC with an optional integrated AI chip, exceptional battery life, an Intel® Core™ Ultra processor, and a sleek, modular design for enhanced durability.",
    status: "inactive",
    best_selling: 1,
    created_at: "2025-10-12T18:56:10.000Z",
    updated_at: "2025-10-31T12:08:44.000Z",
    brand_name: "Dell",
    category_name: "Notebook-Com",
  },
  {
    id: 7,
    brand_id: 11,
    category_id: 4,
    name: "Dell Pro Tower QCT1250",
    slug: "dell-pro-tower-qct1250",
    part_number: "SNSQCT125010",
    price: "27900.00",
    image_url: "/uploads/product/image_1470531933_4_20251013_015226.jpg",
    datasheet_url: "",
    description:
      "This space-saving, high-performance desktop looks as good as it performs, featuring a sleek design with improved cooling. You can choose a configuration with a 14th Gen Intel® Core™ processor or upgrade to an AI PC with a Neural Processing Unit (NPU) powered by an Intel® Core™ Ultra (2nd Series) processor for enhanced AI performance.",
    status: "inactive",
    best_selling: 0,
    created_at: "2025-10-12T18:52:30.000Z",
    updated_at: "2025-10-31T12:08:44.000Z",
    brand_name: "Dell",
    category_name: "PC-Com",
  },
  {
    id: 6,
    brand_id: 11,
    category_id: 4,
    name: "Dell Pro Slim QCS1250",
    slug: "dell-pro-slim-qcs1250",
    part_number: "SNSQCS125006",
    price: "25900.00",
    image_url: "/uploads/product/image_1470531933_0_20251013_014913.jpg",
    datasheet_url:
      "https://www.delltechnologies.com/asset/en-us/products/desktops-and-all-in-ones/technical-support/dell-pro-slim-product-brochure-intel.pdf",
    description:
      "Experience the perfect blend of form and function with Dell Pro Slim desktops. These professional-grade PCs feature optional modules and a space-saving, tool-less chassis design for effortless expandability. Boost productivity with Intel® Core™ (14th Gen) processors, or take it to the next level with Intel® Core™ Ultra (Series 2) processors for advanced AI-enhanced capabilities.",
    status: "active",
    best_selling: 1,
    created_at: "2025-10-12T18:49:18.000Z",
    updated_at: "2025-10-31T12:08:13.000Z",
    brand_name: "Dell",
    category_name: "PC-Com",
  },
  {
    id: 5,
    brand_id: 11,
    category_id: 3,
    name: "Dell Pro Max Tower T2 FCT2250",
    slug: "dell-pro-max-tower-t2-fct2250",
    part_number: "SNSFCT225001",
    price: "50800.00",
    image_url: "/uploads/product/image_1470531933_3_20251013_014429.jpg",
    datasheet_url:
      "https://www.delltechnologies.com/asset/en-us/products/workstations/technical-support/dell-pro-max-tower-t2-spec-sheet.pdf",
    description:
      "Features Intel® Core™ Ultra processors with a dedicated NPU, allowing apps using AI to run faster and smoother.",
    status: "active",
    best_selling: 0,
    created_at: "2025-10-12T18:44:53.000Z",
    updated_at: "2025-10-31T12:08:13.000Z",
    brand_name: "Dell",
    category_name: "Workstation",
  },
  {
    id: 4,
    brand_id: 11,
    category_id: 3,
    name: "Dell Pro Max Slim FCS1250",
    slug: "dell-pro-max-slim-fcs1250",
    part_number: "SNSFCS125001",
    price: "48500.00",
    image_url: "/uploads/product/image_623105802_4_20251013_013708.jpg",
    datasheet_url:
      "https://www.delltechnologies.com/asset/en-us/products/workstations/technical-support/dell-pro-max-slim-spec-sheet.pdf",
    description:
      "Features Intel® Core™ Ultra processors with a dedicated NPU, allowing apps using AI to run faster and smoother.",
    status: "active",
    best_selling: 1,
    created_at: "2025-10-12T18:39:56.000Z",
    updated_at: "2025-10-31T12:08:13.000Z",
    brand_name: "Dell",
    category_name: "Workstation",
  },
  {
    id: 3,
    brand_id: 11,
    category_id: 1,
    name: "Dell PowerEdge T560 Tower Server (2Socket)",
    slug: "dell-poweredge-t560-tower-server-2socket",
    part_number: "SNST5603",
    price: "157000.00",
    image_url: "/uploads/product/image_2099908491_30_20251012_182527.jpg",
    datasheet_url: "",
    description:
      "A purpose-built office-friendly server, maximizing next-gen technologies with GPU options to achieve enterprise-level performance.",
    status: "active",
    best_selling: 0,
    created_at: "2025-10-12T11:25:35.000Z",
    updated_at: "2025-10-31T12:08:13.000Z",
    brand_name: "Dell",
    category_name: "Server",
  },
  {
    id: 2,
    brand_id: 11,
    category_id: 1,
    name: "Dell PowerEdge R260 Rack Server (1Socket)",
    slug: "dell-poweredge-r260-rack-server-1socket",
    part_number: "SNSR2605",
    price: "79500.00",
    image_url: "/uploads/product/image_2099908491_0_20251012_181627.jpg",
    datasheet_url:
      "https://www.delltechnologies.com/asset/en-my/products/servers/technical-support/poweredge-r260-spec-sheet.pdf",
    description:
      "The R260 is a newly designed short-depth 1-socket rack server\ntailored for SMB and Near-Edge customers, offering the power\nand flexibility to keep them at the forefront of technology.",
    status: "active",
    best_selling: 1,
    created_at: "2025-10-12T11:21:12.000Z",
    updated_at: "2025-10-31T12:08:13.000Z",
    brand_name: "Dell",
    category_name: "Server",
  },
]);
const brands: any = ref([
  {
    id: 11,
    name: "Dell",
    slug: "dell",
    logo_url: "/uploads/brand/Dell_Logo.svg_20251012_171959.png",
  },
]);
const categories: any = ref([
  { id: 5, name: "Notebook-Com", slug: "notebook-com" },
  { id: 4, name: "PC-Com", slug: "pc-com" },
  { id: 1, name: "Server", slug: "server" },
  { id: 8, name: "susma", slug: "susma" },
  { id: 3, name: "Workstation", slug: "workstation" },
]);

// โหลดข้อมูล
onMounted(async () => {
  // const pRes = await $fetch("/api/products");
  // const bRes = await $fetch("/api/brands");
  // const cRes = await $fetch("/api/categories");

  // products.value = pRes.products;
  // brands.value = bRes.brands;
  // categories.value = cRes.categories;
});

// ค่าคำนวณ
const totalProducts = computed(() => products.value.length);
const activeProducts = computed(() =>
  products.value.filter((p) => p.status === "active").length
);
const inactiveProducts = computed(() =>
  products.value.filter((p) => p.status === "inactive").length
);
const bestSelling = computed(() =>
  products.value.filter((p) => p.best_selling === 1).length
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
      position: "bottom",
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
  products.value.filter((p) => p.best_selling === 1).slice(0, 5)
);
</script>