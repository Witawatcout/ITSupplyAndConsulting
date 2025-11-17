<template>
  <div class="container mx-auto px-3 sm:px-6 lg:px-8 py-10">
    <!-- 🧭 Breadcrumb -->
    <UBreadcrumb :items="breadcrumbItems" class="mb-6" />

    <div v-if="product">
      <!-- 🖼 Section 1: รูปภาพ + ข้อมูล -->
      <div class="grid grid-cols-1 lg:grid-cols-10 gap-8 lg:gap-12 items-start">
        <!-- Enhanced Carousel -->
        <div class="w-full lg:col-span-4">
          <!-- Main Image Container -->
          <div
            class="relative bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl shadow-lg overflow-hidden mb-4 border border-gray-200"
          >
            <UCarousel
              ref="carousel"
              v-slot="{ item }"
              arrows
              :items="productImages"
              :prev="{ onClick: onClickPrev }"
              :next="{ onClick: onClickNext }"
              class="w-full"
              @select="onSelect"
            >
              <div
                class="relative aspect-square w-full flex items-center justify-center p-6 sm:p-8 lg:p-10"
              >
                <NuxtImg
                  :src="item"
                  class="object-contain w-full h-full max-h-[400px] transition-transform duration-300 hover:scale-105"
                  alt="Product image"
                />
              </div>
            </UCarousel>

            <!-- Image Counter Badge -->
            <div
              class="absolute top-4 right-4 bg-black/60 backdrop-blur-sm text-white px-3 py-1.5 rounded-full text-xs font-medium"
            >
              {{ activeIndex + 1 }} / {{ productImages.length }}
            </div>
          </div>

          <!-- Thumbnail Gallery -->
          <div
            class="grid grid-cols-4 sm:grid-cols-5 gap-2 sm:gap-3 max-w-md mx-auto lg:max-w-none"
          >
            <div
              v-for="(item, index) in productImages"
              :key="index"
              class="relative aspect-square cursor-pointer rounded-lg overflow-hidden border-2 transition-all duration-300 hover:shadow-md"
              :class="
                activeIndex === index
                  ? 'border-mred shadow-lg scale-105'
                  : 'border-gray-200 opacity-60 hover:opacity-100 hover:border-gray-300'
              "
              @click="select(index)"
            >
              <img
                :src="item"
                class="w-full h-full object-cover"
                :alt="`Thumbnail ${index + 1}`"
              />
              <!-- Active Indicator -->
              <div
                v-if="activeIndex === index"
                class="absolute inset-0 bg-mred/10 pointer-events-none"
              ></div>
            </div>
          </div>
        </div>

        <!-- ข้อมูลสินค้า -->
        <div class="flex flex-col gap-3 text-center lg:text-left lg:col-span-6">
          <h1
            class="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 leading-snug"
          >
            {{ product.name }} <br />
          </h1>

          <h2 class="text-gray-500">รหัสสินค้า : {{ product.part_number }}</h2>

          <div class="flex flex-wrap justify-between gap-2">
            <div class="flex gap-2 justify-center lg:justify-start">
              <UBadge color="primary">{{ product.brand_name }}</UBadge>
              <UBadge color="secondary">{{ product.category_name }}</UBadge>
            </div>
            <template v-if="product.note !== ''">
              <UBadge color="warning">{{ product.note }}</UBadge>
            </template>
          </div>

          <p
            class="text-xl sm:text-2xl lg:text-3xl font-semibold text-mred mt-3"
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
            class="pt-4 flex justify-center lg:justify-end"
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
      <div
        class="mt-12 bg-gray-50 rounded-xl p-5 sm:p-8 shadow-sm border border-gray-100"
        v-if="attributes.length > 0"
      >
        <h2
          class="text-lg sm:text-xl lg:text-2xl font-bold mb-6 text-gray-900 text-center lg:text-left"
        >
          Description
        </h2>

        <div class="flex flex-col divide-y divide-gray-200">
          <div
            v-for="(attr, i) in attributes"
            :key="i"
            class="py-3 grid grid-cols-1 sm:grid-cols-[150px_1fr] gap-3 sm:gap-6"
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

      <!-- 🧩 Section 3: สินค้าหมวดเดียวกัน -->
      <div v-if="related.length" class="mt-16">
        <div class="flex items-center gap-3 mb-6">
          <div class="w-4 h-8 bg-mred rounded-md" />
          <h2
            class="text-xl sm:text-2xl font-bold text-mred text-center lg:text-left"
          >
            Same type of product
          </h2>
        </div>

        <Swiper
          :modules="[Navigation]"
          navigation
          :slides-per-view="1.2"
          :space-between="16"
          :breakpoints="{
            480: { slidesPerView: 1.5 },
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
            1280: { slidesPerView: 4 },
          }"
        >
          <SwiperSlide
            v-for="(item, index) in related"
            :key="index"
            class="flex"
          >
            <ProductCard :item="item" />
          </SwiperSlide>
        </Swiper>
      </div>

      <!-- 🛒 Section 4: สินค้าที่เกี่ยวข้อง -->
      <div v-if="recommended.length" class="mt-16">
        <div class="flex items-center gap-3 mb-6">
          <div class="w-4 h-8 bg-mred rounded-md" />
          <h2
            class="text-xl sm:text-2xl font-bold text-mred text-center lg:text-left"
          >
            Related Item
          </h2>
        </div>

        <Swiper
          :modules="[Navigation]"
          navigation
          :slides-per-view="1.2"
          :space-between="16"
          :breakpoints="{
            480: { slidesPerView: 1.5 },
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
            1280: { slidesPerView: 4 },
          }"
        >
          <SwiperSlide
            v-for="(item, index) in recommended"
            :key="index"
            class="flex"
          >
            <ProductCard :item="item" />
          </SwiperSlide>
        </Swiper>
      </div>
    </div>

    <!-- Loading -->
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

const carousel = useTemplateRef("carousel");
const activeIndex = ref(0);

function onClickPrev() {
  activeIndex.value--;
}
function onClickNext() {
  activeIndex.value++;
}
function onSelect(index: number) {
  activeIndex.value = index;
}

function select(index: number) {
  activeIndex.value = index;

  carousel.value?.emblaApi?.scrollTo(index);
}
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
