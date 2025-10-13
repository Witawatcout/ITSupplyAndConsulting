<template>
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

    <div class="p-4 border border-t-0 rounded-b-2xl border-gray-200">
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
</template>

<script setup lang="ts">
defineProps<{ item: any }>();
</script>
