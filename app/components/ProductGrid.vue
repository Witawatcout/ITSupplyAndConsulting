<!-- ProductGrid.vue (หรือวางตรงหน้า products ก็ได้) -->
<template>
  <div
    class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
    v-if="products"
  >
    <NuxtLink
      v-for="(p, i) in products"
      :key="i"
      :to="`/products/${p.slug}`"
      class="group relative rounded-2xl border border-gray-200/70 bg-white overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
    >
      <!-- รูป (คุมสัดส่วนด้วย aspect-ratio) -->
      <div
        class="relative bg-gray-100 w-full aspect-[4/3] flex items-center justify-center overflow-hidden"
      >
        <NuxtImg
          :src="p.image_url"
          :alt="p.name"
          class="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
        />

        <!-- แถบไล่สีด้านล่างให้ราคาเด่นขึ้น -->
        <div
          class="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/50 to-transparent opacity-90"
        />
        <!-- badge hot -->
        <div v-if="p.best_selling" class="absolute left-3 top-3">
          <span
            class="inline-flex items-center rounded-full bg-rose-600 text-white text-xs font-medium px-2.5 py-1 shadow/50"
          >
            🔥 Hot
          </span>
        </div>
      </div>

      <!-- เนื้อหา -->
      <div class="p-4">
        <h3
          class="text-sm line-clamp-2 font-medium text-gray-900 min-h-[2.5rem]"
        >
          {{ p.name }}
        </h3>

        <div class="mt-3 flex items-center justify-between">
          <div class="text-xs text-gray-500">
            {{ p.brand_name }} • {{ p.category_name }}
          </div>
          <!-- ราคาเด่น -->
          <div class="text-right">
            <div class="text-lg font-extrabold tracking-tight text-rose-600">
              ฿{{ Number(p.price).toLocaleString() }}
            </div>
          </div>
        </div>
      </div>

      <!-- เส้นไฮไลต์เวลา hover -->
      <div
        class="absolute inset-x-0 bottom-0 h-0.5 bg-rose-600 scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300"
      ></div>
    </NuxtLink>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  products: Array<{
    name: string;
    slug: string;
    image_url: string;
    price: string | number;
    brand_name?: string;
    category_name?: string;
    best_selling?: number | boolean;
  }> | undefined;
}>();
</script>
