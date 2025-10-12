<template>
  <div class="max-w-7xl mx-auto px-4 py-10">
    <!-- 🧭 Breadcrumb -->
    <UBreadcrumb :items="breadcrumbItems" class="mb-4" />

    <div v-if="product">
      <!-- 🖼 Section 1: รูปภาพ + ข้อมูล -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
        <!-- Carousel -->
        <div class="w-full">
          <UCarousel
            v-model="currentSlide"
            :items="productImages"
            class="rounded-xl overflow-hidden shadow-xl"
            indicators
            arrows
          >
            <template #default="{ item }">
              <NuxtImg
                :src="item"
                class="object-contain w-full h-[280px] sm:h-[350px] md:h-[400px] bg-gray-50"
                alt="Product image"
              />
            </template>
          </UCarousel>
        </div>

        <!-- ข้อมูลสินค้า -->
        <div class="flex flex-col gap-4 text-center md:text-left">
          <h1
            class="text-2xl sm:text-3xl font-bold text-gray-900 leading-snug break-words"
          >
            {{ product.name }}
          </h1>

          <div
            class="flex justify-center md:justify-start flex-wrap gap-2 sm:gap-3"
          >
            <UBadge color="primary">{{ product.brand_name }}</UBadge>
            <UBadge color="secondary">{{ product.category_name }}</UBadge>
          </div>

          <p
            class="text-2xl sm:text-3xl font-semibold text-mred mt-3 text-center md:text-left"
          >
            ฿{{ Number(product.price).toLocaleString() }}
          </p>

          <p
            class="text-gray-700 whitespace-pre-line leading-relaxed text-sm sm:text-base"
          >
            {{ product.description }}
          </p>

          <div
            v-if="product.datasheet_url"
            class="pt-4 flex justify-center md:justify-end"
          >
            <a
              :href="product.datasheet_url"
              target="_blank"
              class="inline-flex items-center gap-2 text-blue-600 hover:underline"
            >
              <Icon name="heroicons:document-arrow-down" /> Datasheet
            </a>
          </div>
        </div>
      </div>

      <!-- 📋 Section 2: รายละเอียดสินค้า -->
      <div class="mt-12 bg-gray-50 rounded-xl p-6 sm:p-8 shadow-sm">
        <h2
          class="text-xl sm:text-2xl font-bold mb-6 text-gray-900 text-center md:text-left"
        >
          รายละเอียดสินค้า
        </h2>

        <div class="flex flex-col divide-y divide-gray-200">
          <div
            v-for="(attr, i) in attributes"
            :key="i"
            class="py-3 grid grid-cols-1 sm:grid-cols-[180px_1fr] gap-3 sm:gap-6 items-start"
          >
            <label class="font-medium text-gray-700 text-sm sm:text-base">{{
              attr.name
            }}</label>
            <span
              class="text-gray-600 leading-relaxed text-sm sm:text-base break-words"
              >{{ attr.value }}</span
            >
          </div>
        </div>
      </div>
      <div v-if="recommended.length" class="mt-16">
        <h2
          class="text-2xl font-bold mb-6 text-gray-900 text-center md:text-left"
        >
          สินค้าที่ประเภทเดียวกัน
        </h2>

        <Swiper
          :modules="[Navigation]"
          :slides-per-view="1"
          :space-between="20"
          navigation
          :breakpoints="{
            500: { slidesPerView: 1 },
            600: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
            1200: { slidesPerView: 4 },
          }"
        >
          <SwiperSlide v-for="(item, index) in related" :key="index">
            <NuxtLink
                :to="`/products/${item.slug}`"
                class="group relative rounded-2xl bg-white shadow-md hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
              >
                <div
                  class="rounded-t-2xl bg-gray-100 aspect-[4/3] flex items-center justify-center overflow-hidden"
                >
                  <NuxtImg
                    :src="item.image_url"
                    :alt="item.name"
                    class="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                <div class="p-4  border border-t-0 rounded-b-2xl border-gray-200">
                  <h3 class="text-sm font-medium text-gray-900 line-clamp-2 truncate">
                    {{ item.name }}
                  </h3>

                  <div class="mt-3 flex items-center justify-between">
                    <div class="text-xs text-gray-500">
                      {{ item.brand_name }} • {{ item.category_name }}
                    </div>
                    <div class="text-right text-lg font-bold text-rose-600">
                      ฿{{ Number(item.price).toLocaleString() }}
                    </div>
                  </div>
                </div>
              </NuxtLink>
          </SwiperSlide>
        </Swiper>
      </div>
      <!-- 🛒 Section 3: สินค้าที่เกี่ยวข้อง -->
      <div v-if="recommended.length" class="mt-16">
        <h2
          class="text-2xl font-bold mb-6 text-gray-900 text-center md:text-left"
        >
          สินค้าที่เกี่ยวข้อง
        </h2>

        <Swiper
          :modules="[Navigation]"
          :slides-per-view="1"
          :space-between="20"
          navigation
          :breakpoints="{
            500: { slidesPerView: 1 },
            600: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
            1200: { slidesPerView: 4 },
          }"
        >
          <SwiperSlide v-for="(item, index) in recommended" :key="index">
            <NuxtLink
                :to="`/products/${item.slug}`"
                class="group relative rounded-2xl bg-white shadow-md hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
              >
                <div
                  class="rounded-t-2xl bg-gray-100 aspect-[4/3] flex items-center justify-center overflow-hidden"
                >
                  <NuxtImg
                    :src="item.image_url"
                    :alt="item.name"
                    class="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                <div class="p-4  border border-t-0 rounded-b-2xl border-gray-200">
                  <h3 class="text-sm font-medium text-gray-900 line-clamp-2 truncate">
                    {{ item.name }}
                  </h3>

                  <div class="mt-3 flex items-center justify-between">
                    <div class="text-xs text-gray-500">
                      {{ item.brand_name }} • {{ item.category_name }}
                    </div>
                    <div class="text-right text-lg font-bold text-rose-600">
                      ฿{{ Number(item.price).toLocaleString() }}
                    </div>
                  </div>
                </div>
              </NuxtLink>
          </SwiperSlide>
        </Swiper>
      </div>
    </div>

    <!-- Loading state -->
    <div
      v-else
      class="flex flex-col items-center justify-center py-40 text-gray-500"
    >
      <Icon
        name="eos-icons:bubble-loading"
        size="40"
        class="animate-spin mb-3"
      />
      กำลังโหลดข้อมูลสินค้า...
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRoute } from "vue-router";
import { Swiper, SwiperSlide } from "swiper/vue";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const route = useRoute();
const { get } = useApi();

const product = ref<any>(null);
const attributes = ref<{ name: string; value: string }[]>([]);
const images = ref<{ image_url: string }[]>([]);
const recommended = ref<any[]>([]);
const related = ref<any[]>([]);

const currentSlide = ref(0);

const productImages = computed(() => images.value.map((img) => img.image_url));

const breadcrumbItems = computed(() => {
  if (!product.value) return [];
  return [
    {
      label: "Products",
      icon: "i-lucide-boxes",
      to: "/products",
    },
    {
      label: product.value.brand_name,
      icon: "i-lucide-building-2",
      to: {
        path: "/products",
        query: { brand: product.value.brand_name },
      },
    },
    {
      label: product.value.category_name,
      icon: "i-lucide-tags",
      to: {
        path: "/products",
        query: { category: product.value.category_name },
      },
    },
    {
      label: product.value.name,
      icon: "i-lucide-monitor-smartphone",
    },
  ];
});

onMounted(async () => {
  const slug = route.params.slug;
  const res = await get<{
    product: any;
    attributes: { name: string; value: string }[];
    images: { image_url: string }[];
    recommended: any[];
    related: any[];

  }>(`/api/products/${slug}`);

  product.value = res.product;
  attributes.value = res.attributes;
  images.value = res.images;
  recommended.value = res.recommended || [];
  related.value = res.related || [];
});
</script>

<style scoped>
/* ✅ ปิด pagination dot */
.swiper-pagination {
  display: none !important;
}
:deep(.swiper-button-prev) {
  width: 25px;
  height: 25px;
  color: #be123c; /* สีลูกศร */
}
:deep(.swiper-button-next) {
  width: 25px;
  height: 25px;
  color: #be123c; /* สีลูกศร */
}
</style>
