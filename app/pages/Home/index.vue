<template>
  <div class="pt-20 flex flex-col container mx-auto">
    <div class="space-y-10 flex flex-col justify-center items-center">
      <div class="text-center font-black text-5xl">
        IT Supply And Consulting
      </div>
      <div>
        <p class="text-center text-mred">
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Maiores
          cumque repudiandae repellat eos pariatur natus nesciunt, dolorum
          dolore similique aperiam.
        </p>
        <p class="text-center text-mred">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus,
          nemo.
        </p>
      </div>
      <div
        @click="navigateTo('products')"
        class="bg-mred px-5 py-3 rounded-full text-white items-center flex gap-1 cursor-pointer"
      >
        View Product
        <Icon name="line-md:arrow-small-right" size="20" />
      </div>
      <div class="relative h-[37.5rem] flex flex-col items-center md:block">
        <!-- รูปแรก -->
        <NuxtImg
          src="/home/ithardware1.webp"
          class="rounded-xl relative left-0 md:left-36 transition-transform duration-150 hover:scale-105 shadow-2xl"
          alt="server"
          width="587"
          height="352"
        />

        <!-- รูปที่สอง -->
        <NuxtImg
          src="/home/ithardware2.webp"
          class="rounded-xl relative top-5 md:absolute md:top-36 md:-left-72 shadow-2xl transition-transform duration-150 hover:scale-105"
          alt="server"
          width="587"
          height="352"
        />
      </div>
    </div>

    <div class="flex flex-col">
      <div class="flex items-center gap-3">
        <div class="w-4 h-8 bg-mred rounded-md" />
        Hot Selling
      </div>
      <div class="flex flex-col gap-5">
        <div class="flex justify-between items-center">
          <label class="font-bold text-xl"> Best Selling Products</label>
          <div
            class="bg-mred px-5 py-3 rounded-lg text-white cursor-pointer"
            @click="navigateTo('products')"
          >
            View All
          </div>
        </div>
        <div class="h-[400px]">
          <Swiper
            :modules="[Navigation, Autoplay]"
            :slides-per-view="1"
            :space-between="20"
            navigation
            :autoplay="{ delay: 7000, disableOnInteraction: false }"
            class="w-full h-full"
            :breakpoints="{
              500: { slidesPerView: 1 },
              600: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
              1200: { slidesPerView: 4 },
            }"
          >
            <SwiperSlide
              v-for="(item, index) in bestSellingProduct"
              :key="index"
              class="pb-1"
            >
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
                  <h3 class="text-sm font-medium text-gray-900 line-clamp-2">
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
    </div>

    <div class="flex flex-col mt-20 lg:mt-50 gap-20">
      <div class="flex flex-col lg:flex-row gap-5">
        <div class="lg:w-1/2">
          <NuxtImg src="/home/ithardware3.webp" alt="server" height="450" />
        </div>
        <div class="lg:w-1/2">
          <p class="text-center lg:text-left">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse modi
            eaque ducimus corporis natus. Nisi asperiores error dolores tempora,
            blanditiis cumque beatae et vitae repudiandae perspiciatis
            assumenda. Perspiciatis consequuntur molestiae aliquid, animi in
            tempore fuga nostrum dolorum porro unde, autem libero assumenda!
            Voluptatum totam asperiores consectetur magnam ut non sequi.
          </p>
        </div>
      </div>

      <div class="flex flex-col lg:flex-row gap-5">
        <div class="lg:w-1/2">
          <p class="text-center lg:text-left">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse modi
            eaque ducimus corporis natus. Nisi asperiores error dolores tempora,
            blanditiis cumque beatae et vitae repudiandae perspiciatis
            assumenda. Perspiciatis consequuntur molestiae aliquid, animi in
            tempore fuga nostrum dolorum porro unde, autem libero assumenda!
            Voluptatum totam asperiores consectetur magnam ut non sequi.
          </p>
        </div>
        <div class="lg:w-1/2">
          <NuxtImg src="/home/ithardware4.webp" alt="server" height="450" />
        </div>
      </div>
    </div>

    <div class="mt-20 lg:mt-50">
      <div class="flex items-center gap-3">
        <div class="w-4 h-8 bg-mred rounded-md" />
        <label class="text-mred"> Our Products </label>
      </div>
      <div class="flex justify-between items-center mb-5">
        <label class="font-bold text-xl"> Explore Our Products</label>
        <div
          class="bg-mred px-5 py-3 rounded-lg text-white cursor-pointer"
          @click="navigateTo('products')"
        >
          View All
        </div>
      </div>
      <div>
        <ProductGrid :products="allProduct" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Swiper, SwiperSlide } from "swiper/vue";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { useProductStore } from "~/store/useProduct";

const { post, del, get } = useApi();
const product = useProductStore();

const allProduct = ref();
const maxProduct = ref();

const bestSellingProduct = ref();

onMounted(async () => {
  await product.fetchProducts();

  allProduct.value = product.products;
  maxProduct.value = allProduct.value
    .sort(() => Math.random() - 0.5)
    .slice(0, 8);

  bestSellingProduct.value = allProduct.value.filter(
    (item: any) => item.best_selling == 1
  );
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
