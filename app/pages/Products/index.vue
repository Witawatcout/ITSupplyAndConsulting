<template>
  <div
    class="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50"
  >
    <!-- Hero Section with Gradient Background -->
    <div class="relative pt-24 pb-16 overflow-hidden">
      <!-- Animated Decorative Background Elements -->
      <div class="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          class="absolute -top-40 -right-40 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl animate-float"
        ></div>
        <div
          class="absolute top-60 -left-40 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl animate-float-delayed"
        ></div>
        <div
          class="absolute bottom-20 right-1/3 w-64 h-64 bg-pink-400/20 rounded-full blur-3xl animate-pulse-slow"
        ></div>
      </div>

      <div class="container mx-auto px-4 relative z-10">
        <!-- Header Section -->
        <div
          class="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-8 animate-slide-down"
        >
          <!-- Title with Animation -->
          <div class="space-y-3">
            <div class="flex items-center gap-3">
              <div
                class="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg animate-bounce-in hover:scale-110 transition-transform duration-300"
              >
                <Icon name="mdi:package-variant" class="text-white text-2xl" />
              </div>
              <h1
                class="text-4xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent animate-fade-in"
              >
                {{ titleText }}
              </h1>
            </div>
            <p class="text-gray-600 ml-15 animate-fade-in-delayed">
              พบสินค้าทั้งหมด
              <span class="font-bold text-blue-600 animate-number-count">{{
                filteredProducts.length
              }}</span>
              รายการ
            </p>
          </div>

          <!-- Filter Section with Glass Effect -->
          <div
            class="flex flex-wrap gap-3 bg-white/80 backdrop-blur-md rounded-2xl p-4 shadow-xl border border-white/20 animate-slide-left hover:shadow-2xl transition-shadow duration-300"
          >
            <div class="flex items-center gap-2">
              <Icon
                name="mdi:filter-variant"
                class="text-gray-500 text-xl animate-pulse"
              />
              <span class="text-sm font-semibold text-gray-700"
                >กรองสินค้า:</span
              >
            </div>

            <USelectMenu
              v-model="brandFilter"
              :items="brands"
              placeholder="🏷️ เลือกแบรนด์"
              class="w-44 hover:scale-105 transition-transform duration-200"
            >
              <template #label>
                <span class="flex items-center gap-2">
                  <Icon name="mdi:tag" class="text-blue-500" />
                  {{ brandFilter || "แบรนด์ทั้งหมด" }}
                </span>
              </template>
            </USelectMenu>

            <USelectMenu
              v-model="categoryFilter"
              :items="categories"
              placeholder="📂 เลือกหมวดหมู่"
              class="w-44 hover:scale-105 transition-transform duration-200"
            >
              <template #label>
                <span class="flex items-center gap-2">
                  <Icon name="mdi:folder" class="text-purple-500" />
                  {{ categoryFilter || "หมวดหมู่ทั้งหมด" }}
                </span>
              </template>
            </USelectMenu>

            <!-- Clear Filters Button -->
            <button
              v-if="brandFilter !== 'All' || categoryFilter !== 'All'"
              @click="clearFilters"
              class="px-4 py-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-xl text-sm font-semibold transition-all border border-red-200 flex items-center gap-2 animate-scale-in hover:scale-110"
            >
              <Icon name="mdi:close-circle" class="animate-spin-slow" />
              ล้างตัวกรอง
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Products Section -->
    <div class="container mx-auto px-4 pb-20">
      <!-- Loading State -->
      <div
        v-if="loading"
        class="flex flex-col items-center justify-center py-32 animate-fade-in"
      >
        <div class="relative">
          <div
            class="w-20 h-20 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"
          ></div>
          <Icon
            name="mdi:package-variant"
            class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-blue-600 text-2xl animate-pulse"
          />
        </div>
        <p class="mt-6 text-gray-600 font-medium animate-pulse">
          กำลังโหลดข้อมูลสินค้า...
        </p>
        <p class="text-sm text-gray-400 mt-2 animate-fade-in-delayed">
          โปรดรอสักครู่
        </p>
      </div>

      <!-- Products Grid -->
      <div v-else class="animate-fade-in">
        <Transition name="products-grid" mode="out-in">
          <ProductGrid
            :key="filteredProducts.length"
            :products="filteredProducts"
          />
        </Transition>

        <!-- Empty State -->
        <div
          v-if="!filteredProducts.length && !loading"
          class="flex flex-col items-center justify-center py-20 animate-scale-in"
        >
          <div
            class="w-32 h-32 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center mb-6 animate-bounce-in"
          >
            <Icon
              name="mdi:package-variant-remove"
              class="text-6xl text-gray-400 animate-wiggle"
            />
          </div>
          <h3 class="text-2xl font-bold text-gray-700 mb-3 animate-fade-in">
            ไม่พบสินค้า
          </h3>
          <p class="text-gray-500 mb-6 animate-fade-in-delayed">
            ไม่มีสินค้าที่ตรงกับเงื่อนไขการค้นหา
          </p>
          <button
            @click="clearFilters"
            class="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all flex items-center gap-2 animate-scale-in hover:scale-110"
          >
            <Icon name="mdi:refresh" class="animate-spin-slow" />
            แสดงสินค้าทั้งหมด
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRoute } from "vue-router";
import { useProductStore } from "~/store/useProduct";

const route = useRoute();
const { get } = useApi();
const product = useProductStore();
const allProduct = ref<any[]>([]);
const categories = ref<string[]>([]);
const brands = ref<string[]>([]);
const categoryFilter = ref<string>("All");
const brandFilter = ref<string>("All");
const loading = ref(true);

onMounted(async () => {
  try {
    await product.fetchProducts();

    allProduct.value = product.products.filter(
      (item) => item.status === "active"
    );

    brands.value = [
      "All",
      ...Array.from(new Set(product.products.map((p) => p.brand_name))).sort(
        (a, b) => a.localeCompare(b, "th") // ← รองรับไทย–อังกฤษ
      ),
    ];

    categories.value = [
      "All",
      ...Array.from(new Set(product.products.map((p) => p.category_name))).sort(
        (a, b) => a.localeCompare(b, "th")
      ),
    ];

    categoryFilter.value = (route.query.category as string) || "All";
    brandFilter.value = (route.query.brand as string) || "All";
  } catch (err) {
    console.error("โหลดข้อมูลสินค้าไม่สำเร็จ:", err);
  } finally {
    loading.value = false;
  }
});

const filteredProducts = computed(() => {
  return allProduct.value.filter((p) => {
    const matchBrand =
      brandFilter.value === "All" || p.brand_name === brandFilter.value;
    const matchCategory =
      categoryFilter.value === "All" ||
      p.category_name === categoryFilter.value;
    return matchBrand && matchCategory;
  });
});

const titleText = computed(() => {
  const brand = brandFilter.value !== "All" ? brandFilter.value : "";
  const category = categoryFilter.value !== "All" ? categoryFilter.value : "";

  if (brand && category) return `${brand} - ${category}`;
  if (brand) return `สินค้า ${brand}`;
  if (category) return `หมวดหมู่ ${category}`;

  return "สินค้าทั้งหมด";
});

const clearFilters = () => {
  brandFilter.value = "All";
  categoryFilter.value = "All";
};
</script>

<style scoped>
/* Floating Animation */
@keyframes float {
  0%,
  100% {
    transform: translateY(0px) translateX(0px);
  }
  50% {
    transform: translateY(-20px) translateX(10px);
  }
}

@keyframes float-delayed {
  0%,
  100% {
    transform: translateY(0px) translateX(0px);
  }
  50% {
    transform: translateY(-30px) translateX(-15px);
  }
}

.animate-float {
  animation: float 6s ease-in-out infinite;
}

.animate-float-delayed {
  animation: float-delayed 8s ease-in-out infinite;
}

/* Pulse Slow Animation */
@keyframes pulse-slow {
  0%,
  100% {
    opacity: 0.6;
    transform: scale(1);
  }
  50% {
    opacity: 0.8;
    transform: scale(1.05);
  }
}

.animate-pulse-slow {
  animation: pulse-slow 4s ease-in-out infinite;
}

/* Slide Down Animation */
@keyframes slide-down {
  from {
    opacity: 0;
    transform: translateY(-30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-slide-down {
  animation: slide-down 0.6s ease-out;
}

/* Slide Up Animation */
@keyframes slide-up {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-slide-up {
  animation: slide-up 0.6s ease-out;
}

/* Slide Left Animation */
@keyframes slide-left {
  from {
    opacity: 0;
    transform: translateX(30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.animate-slide-left {
  animation: slide-left 0.6s ease-out;
}

/* Fade In Animation */
@keyframes fade-in {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.animate-fade-in {
  animation: fade-in 0.8s ease-out;
}

.animate-fade-in-delayed {
  animation: fade-in 0.8s ease-out 0.3s both;
}

/* Scale In Animation */
@keyframes scale-in {
  from {
    opacity: 0;
    transform: scale(0.8);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

.animate-scale-in {
  animation: scale-in 0.5s ease-out;
}

/* Bounce In Animation */
@keyframes bounce-in {
  0% {
    opacity: 0;
    transform: scale(0.3);
  }
  50% {
    opacity: 1;
    transform: scale(1.05);
  }
  70% {
    transform: scale(0.9);
  }
  100% {
    transform: scale(1);
  }
}

.animate-bounce-in {
  animation: bounce-in 0.6s ease-out;
}

/* Bounce Slow Animation */
@keyframes bounce-slow {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

.animate-bounce-slow {
  animation: bounce-slow 2s ease-in-out infinite;
}

/* Wiggle Animation */
@keyframes wiggle {
  0%,
  100% {
    transform: rotate(0deg);
  }
  25% {
    transform: rotate(-10deg);
  }
  75% {
    transform: rotate(10deg);
  }
}

.animate-wiggle {
  animation: wiggle 1s ease-in-out infinite;
}

/* Spin Slow Animation */
@keyframes spin-slow {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.animate-spin-slow {
  animation: spin-slow 3s linear infinite;
}

/* Number Count Animation */
@keyframes number-count {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-number-count {
  animation: number-count 0.5s ease-out;
}

/* Animation Delays */
.animation-delay-100 {
  animation-delay: 0.1s;
}

.animation-delay-200 {
  animation-delay: 0.2s;
}

.animation-delay-400 {
  animation-delay: 0.4s;
}

/* Products Grid Transition */
.products-grid-enter-active,
.products-grid-leave-active {
  transition: all 0.5s ease;
}

.products-grid-enter-from {
  opacity: 0;
  transform: translateY(30px);
}

.products-grid-leave-to {
  opacity: 0;
  transform: translateY(-30px);
}
</style>
