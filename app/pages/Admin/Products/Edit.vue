<template>
  <div
    class="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4"
  >
    <div class="max-w-6xl mx-auto">
      <!-- Header Section -->
      <div class="bg-white rounded-2xl shadow-lg p-8 mb-8">
        <div class="flex items-center gap-3 mb-6">
          <div
            class="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center"
          >
            <span class="text-2xl">✏️</span>
          </div>
          <div>
            <h1 class="text-3xl font-bold text-gray-800">แก้ไขสินค้า</h1>
            <p class="text-gray-500 text-sm mt-1">แก้ไขข้อมูลสินค้าที่มีอยู่</p>
          </div>
        </div>

        <!-- Form Section -->
        <form @submit.prevent="submitProduct" class="space-y-8">
          <!-- Brand & Category Section -->
          <div
            class="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-100"
          >
            <h3
              class="font-semibold text-gray-700 mb-4 flex items-center gap-2"
            >
              <span>🏷️</span>
              <span>แบรนด์และหมวดหมู่</span>
            </h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label class="block mb-2 font-semibold text-gray-700 text-sm">
                  แบรนด์ <span class="text-red-500">*</span>
                </label>
                <select
                  v-model="form.brand_id"
                  class="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-100 transition-all bg-white"
                  required
                >
                  <option disabled value="">-- เลือกแบรนด์ --</option>
                  <option v-for="b in brands?.brands" :key="b.id" :value="b.id">
                    {{ b.name }}
                  </option>
                </select>
              </div>

              <div>
                <label class="block mb-2 font-semibold text-gray-700 text-sm">
                  หมวดหมู่ <span class="text-red-500">*</span>
                </label>
                <div class="flex gap-3">
                  <select
                    v-model="form.category_id"
                    class="flex-1 border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-100 transition-all bg-white"
                    required
                  >
                    <option disabled value="">-- เลือกหมวดหมู่ --</option>
                    <option
                      v-for="c in categories?.categories"
                      :key="c.id"
                      :value="c.id"
                    >
                      {{ c.name }}
                    </option>
                  </select>
                  <UModal
                    title="เพิ่มหมวดหมู่"
                    :close="{
                      color: 'primary',
                      variant: 'outline',
                      class: 'rounded-full',
                    }"
                    fullscreen
                  >
                    <UButton
                      label="เพิ่ม"
                      color="primary"
                      variant="subtle"
                      class="whitespace-nowrap"
                    />
                    <template #body>
                      <AddCategories @on-update="updateCate" />
                    </template>
                  </UModal>
                </div>
              </div>
            </div>
          </div>

          <!-- Product Info Section -->
          <div
            class="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-100"
          >
            <h3
              class="font-semibold text-gray-700 mb-4 flex items-center gap-2"
            >
              <span>📝</span>
              <span>ข้อมูลสินค้า</span>
            </h3>

            <div class="space-y-6">
              <!-- Name & Part Number -->
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label class="block mb-2 font-semibold text-gray-700 text-sm">
                    ชื่อสินค้า <span class="text-red-500">*</span>
                  </label>
                  <input
                    v-model="form.name"
                    type="text"
                    class="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-purple-400 focus:ring-4 focus:ring-purple-100 transition-all"
                    placeholder="เช่น Dell PowerEdge R740"
                    required
                  />
                </div>
                <div>
                  <label class="block mb-2 font-semibold text-gray-700 text-sm">
                    Part Number
                  </label>
                  <input
                    v-model="form.part_number"
                    type="text"
                    class="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-purple-400 focus:ring-4 focus:ring-purple-100 transition-all"
                    placeholder="Optional"
                  />
                </div>
              </div>

              <!-- Price -->
              <div>
                <label class="block mb-2 font-semibold text-gray-700 text-sm">
                  ราคา (บาท)
                </label>
                <input
                  v-model.number="form.price"
                  type="number"
                  class="w-full md:w-80 border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-purple-400 focus:ring-4 focus:ring-purple-100 transition-all"
                  placeholder="เช่น 25000"
                />
              </div>

              <!-- Description -->
              <div>
                <label class="block mb-2 font-semibold text-gray-700 text-sm">
                  รายละเอียดสินค้า
                </label>
                <textarea
                  v-model="form.description"
                  rows="4"
                  class="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-purple-400 focus:ring-4 focus:ring-purple-100 transition-all resize-none"
                  placeholder="รายละเอียดสินค้า..."
                ></textarea>
              </div>

              <!-- Datasheet URL -->
              <div>
                <label class="block mb-2 font-semibold text-gray-700 text-sm">
                  Datasheet URL
                </label>
                <input
                  v-model="form.datasheet_url"
                  type="text"
                  class="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-purple-400 focus:ring-4 focus:ring-purple-100 transition-all"
                  placeholder="https://www.cisco.com"
                />
              </div>
            </div>
          </div>

          <!-- Attributes Section -->
          <div
            class="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 border border-amber-100"
          >
            <div class="flex items-center justify-between mb-4">
              <h3 class="font-semibold text-gray-700 flex items-center gap-2">
                <span>⚙️</span>
                <span>คุณสมบัติสินค้า</span>
              </h3>
              <button
                type="button"
                class="bg-white hover:bg-amber-50 text-amber-700 border-2 border-amber-200 px-4 py-2 rounded-xl text-sm font-semibold transition-all shadow-sm hover:shadow"
                @click="addAttribute"
              >
                ➕ เพิ่มคุณสมบัติ
              </button>
            </div>

            <div class="space-y-3">
              <div
                v-for="(attr, i) in form.attributes"
                :key="i"
                class="grid grid-cols-1 md:grid-cols-12 gap-3 items-center"
              >
                <input
                  v-model="attr.name"
                  class="md:col-span-4 w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-amber-400 focus:ring-4 focus:ring-amber-100 transition-all"
                  placeholder="ชื่อ เช่น CPU / RAM"
                />
                <input
                  v-model="attr.value"
                  class="md:col-span-6 w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-amber-400 focus:ring-4 focus:ring-amber-100 transition-all"
                  placeholder="ค่า เช่น Intel i7 / 16GB DDR4"
                />
                <button
                  type="button"
                  class="md:col-span-2 bg-red-50 hover:bg-red-100 text-red-600 px-4 py-3 rounded-xl text-sm font-semibold transition-all border border-red-200"
                  @click="removeAttribute(i)"
                >
                  🗑️ ลบ
                </button>
              </div>
              <div
                v-if="!form.attributes.length"
                class="text-center py-8 text-gray-400"
              >
                <p class="text-sm">
                  ยังไม่มีคุณสมบัติสินค้า คลิก "เพิ่มคุณสมบัติ" เพื่อเพิ่ม
                </p>
              </div>
            </div>
          </div>

          <!-- Images Section -->
          <div
            class="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl p-6 border border-teal-100"
          >
            <h3
              class="font-semibold text-gray-700 mb-4 flex items-center gap-2"
            >
              <span>📸</span>
              <span>รูปภาพสินค้า</span>
            </h3>

            <div class="space-y-4">
              <!-- Upload Zone -->
              <div
                class="border-2 border-dashed border-teal-300 rounded-xl p-8 hover:border-teal-400 transition-all cursor-pointer bg-white hover:bg-teal-50"
              >
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  @change="onFileChange"
                  class="hidden"
                  id="product-images"
                />
                <label
                  for="product-images"
                  class="cursor-pointer block text-center"
                >
                  <div class="text-5xl mb-3">🖼️</div>
                  <p class="text-gray-600 font-semibold mb-1">
                    คลิกเพื่ออัปโหลดรูปภาพเพิ่มเติม
                  </p>
                  <p class="text-gray-400 text-sm">
                    รองรับไฟล์ PNG, JPG, GIF (สามารถเลือกหลายไฟล์)
                  </p>
                  <p class="text-teal-600 text-xs mt-2">
                    💡 รูปใหม่จะถูกอัปโหลดเมื่อกดปุ่มบันทึก
                  </p>
                </label>
              </div>

              <!-- Preview Grid -->
              <div v-if="existingImages.length + selectedFiles.length > 0" class="space-y-3">
                <p class="text-sm font-semibold text-gray-600">
                  📋 รูปภาพทั้งหมด ({{ existingImages.length + selectedFiles.length }} รูป)
                  <span v-if="existingImages.length > 0" class="text-blue-600">
                    - {{ existingImages.length }} รูปเดิม, {{ selectedFiles.length }} รูปใหม่
                  </span>
                </p>
                <div
                  class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4"
                >
                  <!-- รูปที่มีอยู่แล้ว -->
                  <div
                    v-for="(img, i) in existingImages"
                    :key="'existing-' + i"
                    class="relative group"
                  >
                    <div
                      class="relative border-2 rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-all cursor-pointer"
                      :class="
                        i === selectedCoverIndex
                          ? 'border-teal-500 ring-4 ring-teal-200'
                          : 'border-gray-200'
                      "
                      @click="selectedCoverIndex = i"
                    >
                      <img
                        :src="img.image_url"
                        alt="existing"
                        class="object-cover w-full h-32 transition-transform duration-200 group-hover:scale-105"
                      />
                      <div
                        class="absolute top-2 right-2 bg-blue-500 text-white rounded-full px-2 py-0.5 text-xs font-bold shadow-lg"
                      >
                        เดิม
                      </div>
                      <div
                        v-if="i === selectedCoverIndex"
                        class="absolute top-2 left-2 bg-teal-500 text-white rounded-full px-2 py-1 text-xs font-bold shadow-lg flex items-center gap-1"
                      >
                        <span>✓</span>
                        <span>ปก</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      @click="removeExistingImage(i)"
                      class="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-7 h-7 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg hover:bg-red-600"
                    >
                      ✕
                    </button>
                  </div>

                  <!-- รูปใหม่ที่เลือก -->
                  <div
                    v-for="(file, i) in selectedFiles"
                    :key="'new-' + i"
                    class="relative group"
                  >
                    <div
                      class="relative border-2 rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-all cursor-pointer"
                      :class="
                        existingImages.length + i === selectedCoverIndex
                          ? 'border-teal-500 ring-4 ring-teal-200'
                          : 'border-gray-200'
                      "
                      @click="selectedCoverIndex = existingImages.length + i"
                    >
                      <img
                        :src="file.preview"
                        alt="preview"
                        class="object-cover w-full h-32 transition-transform duration-200 group-hover:scale-105"
                      />
                      <div
                        class="absolute top-2 right-2 bg-green-500 text-white rounded-full px-2 py-0.5 text-xs font-bold shadow-lg"
                      >
                        ใหม่
                      </div>
                      <div
                        v-if="existingImages.length + i === selectedCoverIndex"
                        class="absolute top-2 left-2 bg-teal-500 text-white rounded-full px-2 py-1 text-xs font-bold shadow-lg flex items-center gap-1"
                      >
                        <span>✓</span>
                        <span>ปก</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      @click="removeSelectedFile(i)"
                      class="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-7 h-7 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg hover:bg-red-600"
                    >
                      ✕
                    </button>
                  </div>
                </div>
                <p class="text-xs text-gray-500 italic">
                  💡 คลิกที่รูปภาพเพื่อเลือกเป็นรูปหน้าปก
                </p>
              </div>
            </div>
          </div>

          <!-- Settings Section -->
          <div
            class="bg-gradient-to-br from-slate-50 to-gray-50 rounded-xl p-6 border border-slate-200"
          >
            <h3
              class="font-semibold text-gray-700 mb-4 flex items-center gap-2"
            >
              <span>⚙️</span>
              <span>การตั้งค่า</span>
            </h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <!-- Best Selling -->
              <div>
                <label class="block mb-2 font-semibold text-gray-700 text-sm">
                  สินค้าขายดี
                </label>
                <select
                  v-model="form.best_selling"
                  class="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-slate-400 focus:ring-4 focus:ring-slate-100 transition-all bg-white"
                >
                  <option :value="1">⭐ ใช่ (แสดงในหน้าแรก)</option>
                  <option :value="0">❌ ไม่ใช่</option>
                </select>
              </div>

              <!-- Status -->
              <div>
                <label class="block mb-2 font-semibold text-gray-700 text-sm">
                  สถานะ
                </label>
                <select
                  v-model="form.status"
                  class="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-slate-400 focus:ring-4 focus:ring-slate-100 transition-all bg-white"
                >
                  <option value="active">✅ เปิดใช้งาน</option>
                  <option value="inactive">⏸️ ปิดใช้งาน</option>
                </select>
              </div>

              <div>
                <label class="block mb-2 font-semibold text-gray-700 text-sm">
                  Note สินค้า
                </label>
                <input
                  v-model="form.note"
                  class="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-slate-400 focus:ring-4 focus:ring-slate-100 transition-all"
                  placeholder="สินค้ามีในสต๊อก, กรุณาตรวจสอบสินค้าก่อนสั่งซื้อ"
                />
              </div>
            </div>
          </div>

          <!-- Submit Button -->
          <div class="pt-4">
            <button
              type="submit"
              class="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-600 hover:to-blue-700 rounded-xl py-4 text-lg font-semibold shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              :disabled="uploading"
            >
              <span
                v-if="uploading"
                class="flex items-center justify-center gap-2"
              >
                <span class="animate-spin">⏳</span>
                <span>กำลังบันทึกการแก้ไข...</span>
              </span>
              <span v-else class="flex items-center justify-center gap-2">
                <span>💾</span>
                <span>บันทึกการแก้ไข</span>
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from "vue";
import { useAuthStore } from "@/store/auth";
import { useProductStore } from "~/store/useProduct";
import { useLoadingStore } from "~/store/useLoadingStore";

const loading = useLoadingStore();
const auth = useAuthStore();
const { post, put } = useApi();
const brands = ref();
const categories = ref();
const uploading = ref(false);
const existingImages = ref<{ image_url: string }[]>([]); // รูปที่มีอยู่แล้วในระบบ
const selectedFiles = ref<{ file: File; preview: string }[]>([]); // รูปใหม่ที่เลือก
const selectedCoverIndex = ref(0);
const product = useProductStore();
const toast = useToast();

const form: any = ref({
  id: null,
  brand_id: "",
  category_id: "",
  name: "",
  part_number: "",
  price: 0,
  image_url: "",
  datasheet_url: "",
  description: "",
  attributes: [] as { name: string; value: string }[],
  images: [] as { image_url: string }[],
  status: "active",
  best_selling: 1,
  note: "",
});

const prop = defineProps({
  productData: Object,
});

const updateCate = async () => {
  categories.value = await $fetch("/api/categories?active=1");
};

watch(
  () => prop.productData,
  async (newValue) => {
    if (newValue && newValue.slug) {
      const res: any = await post("/api/products/productadmin", {
        slug: newValue.slug,
      });

      form.value = { ...res.product };
      form.value.attributes = res.attributes || [];
      
      // เก็บรูปที่มีอยู่แล้ว
      existingImages.value = res.images.map((img: any) => ({
        image_url: img.image_url,
      }));
      
      // ล้างรูปใหม่ที่อาจเลือกไว้
      selectedFiles.value.forEach((item) => URL.revokeObjectURL(item.preview));
      selectedFiles.value = [];
      selectedCoverIndex.value = 0;
    }
  },
  { deep: true, immediate: true }
);

onMounted(async () => {
  brands.value = await $fetch("/api/brands?active=1");
  categories.value = await $fetch("/api/categories?active=1");
});

function addAttribute() {
  form.value.attributes.push({ name: "", value: "" });
}

function removeAttribute(i: number) {
  form.value.attributes.splice(i, 1);
}

/** เลือกไฟล์ (ยังไม่อัปโหลด) */
function onFileChange(e: Event) {
  const input = e.target as HTMLInputElement;
  const selected = Array.from(input.files || []);
  if (!selected.length) return;

  // สร้าง preview URLs
  const newFiles = selected.map((file) => ({
    file,
    preview: URL.createObjectURL(file),
  }));

  selectedFiles.value.push(...newFiles);

  input.value = "";
}

function removeExistingImage(index: number) {
  existingImages.value.splice(index, 1);
  
  // ปรับ cover index ถ้าจำเป็น
  const totalImages = existingImages.value.length + selectedFiles.value.length;
  if (selectedCoverIndex.value >= totalImages) {
    selectedCoverIndex.value = Math.max(0, totalImages - 1);
  }
}

function removeSelectedFile(index: number) {
  // Revoke URL เพื่อไม่ให้ memory leak
  if (selectedFiles.value && selectedFiles.value[index]) {
    URL.revokeObjectURL(selectedFiles.value[index].preview);
  }
  selectedFiles.value.splice(index, 1);

  // Adjust cover index if needed
  const totalImages = existingImages.value.length + selectedFiles.value.length;
  if (selectedCoverIndex.value >= totalImages) {
    selectedCoverIndex.value = Math.max(0, totalImages - 1);
  }
}

async function submitProduct() {
  if (!form.value.name || !form.value.brand_id || !form.value.category_id) {
    toast.add({
      title: "Required Field",
      description: "กรุณากรอกข้อมูลให้ครบถ้วน",
      color: "error",
    });
    return;
  }

  uploading.value = true;

  try {
    loading.show("กำลังแก้ไขสินค้า...");
    
    let uploadedUrls: string[] = [];

    // อัปโหลดรูปใหม่ (ถ้ามี)
    if (selectedFiles.value.length > 0) {
      const formData = new FormData();
      selectedFiles.value.forEach((item) => formData.append("file", item.file));

      const uploadRes: any = await post<{ success: boolean; urls: string[] }>(
        "/api/upload?type=product",
        formData
      );

      if (uploadRes.success && uploadRes.urls) {
        uploadedUrls = uploadRes.urls;
      }
    }

    // รวมรูปเดิมและรูปใหม่
    const allImages:any = [
      ...existingImages.value.map(img => ({ image_url: img.image_url })),
      ...uploadedUrls.map(url => ({ image_url: url }))
    ];

    // จัดเรียงรูปตาม selectedCoverIndex
    if (selectedCoverIndex.value > 0 && allImages.length > 0) {
      const coverImage:any = allImages.splice(selectedCoverIndex.value, 1)[0];
      allImages.unshift(coverImage);
    }

    // กำหนดรูปปกและรูปทั้งหมด
    if (allImages&&allImages.length > 0) {
      form.value.image_url = allImages[0].image_url;
      form.value.images = allImages;
    }

    // อัปเดตสินค้า
    const res = await put("/api/products/" + form.value.id, form.value);

    // อัปเดต existingImages หลังบันทึกสำเร็จ
    existingImages.value = allImages;
    selectedFiles.value.forEach((item) => URL.revokeObjectURL(item.preview));
    selectedFiles.value = [];
    selectedCoverIndex.value = 0;

    await product.refreshProducts();
    loading.hide();

    toast.add({
      title: "Success",
      description: "แก้ไขสินค้าเรียบร้อยแล้ว",
      color: "success",
    });
  } catch (err: any) {
    console.error(err);
    toast.add({
      title: "Fail to Update Product",
      description: "เกิดข้อผิดพลาดในการแก้ไขสินค้า",
      color: "error",
    });
    loading.hide();
  } finally {
    uploading.value = false;
  }
}
</script>

<style scoped>
@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.animate-spin {
  animation: spin 1s linear infinite;
}
</style>