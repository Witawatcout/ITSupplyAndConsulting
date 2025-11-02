<template>
  <div
    class="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4"
  >
    <div class="max-w-6xl mx-auto">
      <!-- Header Section -->
      <div class="bg-white rounded-2xl shadow-lg p-8 mb-8">
        <div class="flex items-center gap-3 mb-6">
          <div
            class="w-12 h-12 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center"
          >
            <span class="text-2xl">🛒</span>
          </div>
          <div>
            <h1 class="text-3xl font-bold text-gray-800">เพิ่มสินค้าใหม่</h1>
            <p class="text-gray-500 text-sm mt-1">เพิ่มและจัดการข้อมูลสินค้า</p>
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
                    คลิกเพื่ออัปโหลดรูปภาพ
                  </p>
                  <p class="text-gray-400 text-sm">
                    รองรับไฟล์ PNG, JPG, GIF (สามารถเลือกหลายไฟล์)
                  </p>
                  <p class="text-teal-600 text-xs mt-2">
                    💡 รูปจะถูกอัปโหลดเมื่อกดปุ่มบันทึกสินค้า
                  </p>
                </label>
              </div>

              <!-- Preview Grid -->
              <div v-if="selectedFiles.length" class="space-y-3">
                <p class="text-sm font-semibold text-gray-600">
                  📋 รูปภาพที่เลือก ({{ selectedFiles.length }} รูป)
                </p>
                <div
                  class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4"
                >
                  <div
                    v-for="(file, i) in selectedFiles"
                    :key="i"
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
                        :src="file.preview"
                        alt="preview"
                        class="object-cover w-full h-32 transition-transform duration-200 group-hover:scale-105"
                      />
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
                  class="md:col-span-4 w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-amber-400 focus:ring-4 focus:ring-amber-100 transition-all"
                  placeholder="สินค้ามีในสต๊อก, กรุณาตรวจสอบสินค้าก่อนสั่งซื้อ"
                />
              </div>
            </div>
          </div>

          <!-- Submit Button -->
          <div class="pt-4">
            <button
              type="submit"
              class="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 text-white hover:from-emerald-600 hover:to-emerald-700 rounded-xl py-4 text-lg font-semibold shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              :disabled="uploading"
            >
              <span
                v-if="uploading"
                class="flex items-center justify-center gap-2"
              >
                <span class="animate-spin">⏳</span>
                <span>กำลังบันทึกและอัปโหลดรูปภาพ...</span>
              </span>
              <span v-else class="flex items-center justify-center gap-2">
                <span>💾</span>
                <span>บันทึกสินค้า</span>
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useAuthStore } from "@/store/auth";
import { useProductStore } from "~/store/useProduct";
import { useLoadingStore } from "~/store/useLoadingStore";

const loading = useLoadingStore();
const auth = useAuthStore();
const { post, del } = useApi();
const brands = ref();
const categories = ref();
const uploading = ref(false);
const selectedFiles = ref<{ file: File; preview: string }[]>([]);
const selectedCoverIndex = ref(0);
const product = useProductStore();
const toast = useToast();

const form: any = ref({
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

const updateCate = async () => {
  categories.value = await $fetch("/api/categories?active=1");
};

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

  // Reset input
  input.value = "";
}

/** ลบไฟล์ที่เลือก (ก่อนอัปโหลด) */
function removeSelectedFile(index: number) {
  // Revoke URL เพื่อไม่ให้ memory leak
  if (selectedFiles.value && selectedFiles.value[index]) {
    URL.revokeObjectURL(selectedFiles.value[index].preview);
  }
  selectedFiles.value.splice(index, 1);

  // Adjust cover index if needed
  if (selectedCoverIndex.value >= selectedFiles.value.length) {
    selectedCoverIndex.value = Math.max(0, selectedFiles.value.length - 1);
  }
}

/** บันทึกสินค้า + อัปโหลดรูป */
async function submitProduct() {
  if (!form.value.name || !form.value.brand_id || !form.value.category_id) {
    toast.add({
      title: "Required Field",
      description: "กรุณากรอกข้อมูลให้ครบถ้วน.",
      color: "error",
    });
    return;
  }

  uploading.value = true;

  try {
    loading.show("กำลังเพิ่มสินค้า...");
    let uploadedUrls: string[] = [];

    // อัปโหลดรูปภาพ (ถ้ามี)
    if (selectedFiles.value.length > 0) {
      const formData = new FormData();

      // เรียงลำดับให้รูปปกอยู่ตำแหน่งแรก
      const sortedFiles = [...selectedFiles.value];
      if (selectedCoverIndex.value > 0) {
        const coverFile: any = sortedFiles.splice(
          selectedCoverIndex.value,
          1
        )[0];
        sortedFiles.unshift(coverFile);
      }

      sortedFiles.forEach((item) => formData.append("file", item.file));

      const uploadRes: any = await post<{ success: boolean; urls: string[] }>(
        "/api/upload?type=product",
        formData
      );
      // const uploadRes = await $fetch<{ success: boolean; urls: string[] }>(
      //   "/api/upload?type=product",
      //   {
      //     method: "POST",
      //     body: formData,
      //     headers: {
      //       Authorization: `Bearer ${auth.token}`,
      //     },
      //   }
      // );

      if (uploadRes.success && uploadRes.urls) {
        uploadedUrls = uploadRes.urls;
      }
    }

    // ตั้งค่า image_url และ images
    if (uploadedUrls.length > 0) {
      form.value.image_url = uploadedUrls[0]; // รูปปก
      form.value.images = uploadedUrls.map((url) => ({ image_url: url }));
    }

    // บันทึกสินค้า

    const res: any = await post("/api/products", form.value);
    // const res = await $fetch("/api/products", {
    //   method: "POST",
    //   body: form.value,
    //   headers: {
    //     Authorization: `Bearer ${auth.token}`,
    //   },
    // });

    // Reset form
    form.value = {
      brand_id: "",
      category_id: "",
      name: "",
      part_number: "",
      price: 0,
      image_url: "",
      datasheet_url: "",
      description: "",
      attributes: [],
      images: [],
      status: "active",
      best_selling: 1,
      note:""
    };

    // Clear selected files
    selectedFiles.value.forEach((item) => URL.revokeObjectURL(item.preview));
    selectedFiles.value = [];
    selectedCoverIndex.value = 0;

    await product.refreshProducts();
    loading.hide();

    toast.add({
      title: "Success",
      description: "เพิ่มสินค้าเรียบร้อยแล้ว.",
      color: "success",
    });
  } catch (err: any) {
    console.error(err);
    toast.add({
      title: "Fail to Add Product",
      description: "เกิดข้อผิดพลาดในการเพิ่มสินค้า.",
      color: "error",
    });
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
