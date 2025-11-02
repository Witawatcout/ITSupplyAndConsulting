<template>
  <div class="pt-20 pb-10 flex flex-col container mx-auto gap-10">
    <!-- 🔹 หัวข้อ -->
    <div class="flex justify-between items-center flex-wrap gap-4">
      <h1 class="text-2xl font-medium">
        {{ titleText }}
      </h1>

      <!-- Filter Select -->
      <div class="flex gap-3">
        <USelectMenu
          v-model="brandFilter"
          :items="brands"
          placeholder="เลือกแบรนด์"
          class="w-40"
        />
        <USelectMenu
          v-model="categoryFilter"
          :items="categories"
          placeholder="เลือกหมวดหมู่"
          class="w-40"
        />
      </div>
    </div>

    <!-- 🔹 Loading -->
    <div
      v-if="loading"
      class="flex-1 flex flex-col items-center justify-center py-40 text-gray-500"
    >
      <Icon
        name="eos-icons:bubble-loading"
        size="40"
        class="animate-spin mb-3"
      />
      กำลังโหลดข้อมูลสินค้า...
    </div>

    <!-- 🔹 รายการสินค้า -->
    <div v-else>
     
        <!-- <div v-for="(value, index) in filteredProducts" :key="index">
          <UBlogPost
            :title="value.name"
            :image="value.image_url"
            :to="`/products/${value.slug}`"
            :badge="value.best_selling ? { label: 'Hot', color: 'error' } : undefined"
            class="w-full h-full"
          >
            <template #description>
              <div class="text-lg font-bold mt-5 flex justify-end">
                ฿{{ Number(value.price).toLocaleString() }}
              </div>
            </template>
          </UBlogPost>
        </div> -->
        <ProductGrid :products="filteredProducts" />

      <!-- ไม่มีสินค้า -->
      <div
        v-if="!filteredProducts.length && !loading"
        class="text-center text-gray-500 py-10"
      >
        ไม่มีสินค้าที่ตรงกับเงื่อนไข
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
const categoryFilter = ref<string>();
const brandFilter = ref<string>();
const loading = ref(true); // ✅ เพิ่มสถานะ loading

onMounted(async () => {
  try {
    // โหลดสินค้าAllครั้งเดียว
    await product.fetchProducts();

    allProduct.value = product.products;
    allProduct.value = allProduct.value.filter((item) => item.status === "active")

    // ดึงรายชื่อแบรนด์และหมวดจากข้อมูลสินค้าโดยตรง
    brands.value = ["All", ...new Set(product.products.map((p) => p.brand_name))];
    categories.value = ["All", ...new Set(product.products.map((p) => p.category_name))];

    // อ่านค่า filter จาก URL ถ้ามี
    categoryFilter.value = route.query.category as string;
    brandFilter.value = route.query.brand as string;
  } catch (err) {
    console.error("โหลดข้อมูลสินค้าไม่สำเร็จ:", err);
  } finally {
    // ✅ ปิดโหลดเสมอไม่ว่าจะสำเร็จหรือ error
    loading.value = false;
  }
});

// ✅ คำนวณสินค้าหลังกรอง
const filteredProducts = computed(() => {
  return allProduct.value.filter((p) => {
    const matchBrand =
      !brandFilter.value || brandFilter.value === "All" || p.brand_name === brandFilter.value;
    const matchCategory =
      !categoryFilter.value || categoryFilter.value === "All" || p.category_name === categoryFilter.value;
    return matchBrand && matchCategory;
  });
});

// ✅ หัวข้อหน้าปัจจุบัน
const titleText = computed(() => {
  const brand = brandFilter.value && brandFilter.value !== "All" ? brandFilter.value : "";
  const category = categoryFilter.value && categoryFilter.value !== "" ? categoryFilter.value : "";

  if (brand && category) return `${brand} ${category} Products`;
  if (brand) return `${brand} Products`;
  if (category) return `${category} Products`;

  return "All Products";
});

</script>
<style scoped>


</style>