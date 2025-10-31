<template>
  <div class="min-h-screen bg-gray-50 py-10">
    <div class="max-w-5xl mx-auto bg-white rounded-xl shadow p-8">
      <h1 class="text-2xl font-semibold text-gray-700 mb-8">แก้ไขสินค้า 🛒</h1>

      <!-- ✅ ฟอร์มเพิ่มสินค้า -->
      <template v-if="form">
        <form @submit.prevent="submitProduct" class="space-y-8">
          <!-- Brand & Category -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label class="block mb-1 font-medium text-gray-700l text-black"
                >แบรนด์</label
              >
              <select
                v-model="form.brand_id"
                class="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-300"
              >
                <option disabled value="">-- เลือกแบรนด์ --</option>
                <option v-for="b in brands?.brands" :key="b.id" :value="b.id">
                  {{ b.name }}
                </option>
              </select>
            </div>
            <div class="flex flex-col w-full">
              <label class="w-full mb-1 font-medium text-gray-700"
                >หมวดหมู่</label
              >
              <div class="flex gap-3 justify-center items-center">
                <select
                  v-model="form.category_id"
                  class="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-300"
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
                <div>
                  <UModal
                    title="เพิ่มหมวดหมู่"
                    :close="{
                      color: 'primary',
                      variant: 'outline',
                      class: 'rounded-full',
                    }"
                  >
                    <UButton label="เพิ่ม" color="primary" variant="subtle" />

                    <template #body>
                      <AddCategories @on-update="updateCate" />
                    </template>
                  </UModal>
                </div>
              </div>
            </div>
          </div>

          <!-- Name & Part -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label class="block mb-1 font-medium text-gray-700l"
                >ชื่อสินค้า</label
              >
              <input
                v-model="form.name"
                type="text"
                class="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-300"
                placeholder="เช่น Dell PowerEdge R740"
                required
              />
            </div>
            <div>
              <label class="block mb-1 font-medium text-gray-700l"
                >Part Number</label
              >
              <input
                v-model="form.part_number"
                type="text"
                class="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-300"
                placeholder="Optional"
              />
            </div>
          </div>

          <!-- Price -->
          <div>
            <label class="block mb-1 font-medium text-gray-700l">ราคา</label>
            <input
              v-model.number="form.price"
              type="number"
              class="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-300 w-60"
              placeholder="เช่น 25000"
            />
          </div>

          <!-- Description -->
          <div>
            <label class="block mb-1 font-medium text-gray-700l"
              >รายละเอียด</label
            >
            <textarea
              v-model="form.description"
              rows="4"
              class="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-300"
              placeholder="รายละเอียดสินค้า..."
            ></textarea>
          </div>

          <!-- Datasheet -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label class="block mb-1 font-medium text-gray-700l"
                >Datasheet URL</label
              >
              <input
                v-model="form.datasheet_url"
                type="text"
                class="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-300"
                placeholder="/uploads/pdf/file.pdf"
              />
            </div>
          </div>

          <!-- Attributes -->
          <div class="bg-gray-50 p-4 rounded-lg border">
            <div class="flex items-center justify-between mb-2">
              <label class="font-medium text-gray-700"
                >คุณสมบัติสินค้า (Attributes)</label
              >
              <button
                type="button"
                class="bg-gray-100 text-gray-700 hover:bg-gray-200 px-3 py-1 rounded-md text-sm"
                @click="addAttribute"
              >
                + เพิ่ม
              </button>
            </div>

            <div
              v-for="(attr, i) in form.attributes"
              :key="i"
              class="grid grid-cols-1 md:grid-cols-3 gap-3 mb-2"
            >
              <input
                v-model="attr.name"
                class="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-300"
                placeholder="ชื่อ เช่น CPU / RAM"
              />
              <input
                v-model="attr.value"
                class="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-300"
                placeholder="ค่า เช่น i7 / 16GB"
              />
              <button
                type="button"
                class="bg-red-100 text-red-700 hover:bg-red-200 px-3 py-1 rounded-md text-sm"
                @click="removeAttribute(i)"
              >
                ลบ
              </button>
            </div>
          </div>
          <div class="space-y-4">
            <div class="space-y-3">
              <label class="block mb-1 font-medium text-gray-700l text-gray-700"
                >อัปโหลดรูปภาพ</label
              >
              <UInput
                type="file"
                multiple
                accept="image/*"
                @change="onFileChange"
              />
            </div>

            <!-- 🔹 Preview section -->
            <div
              v-if="previewUrls.length"
              class="grid grid-cols-2 md:grid-cols-4 gap-4"
            >
              <div
                v-for="(src, i) in previewUrls"
                :key="i"
                class="relative group border rounded-lg overflow-hidden shadow-sm bg-red-200"
              >
                {{ src.path  }}

                <img
                  :src="src.localUrl"
                  alt="preview"
                  class="object-cover w-full h-40 transition-transform duration-200 group-hover:scale-105"
                  @click="
                    () => {
                      src.path ? (form.image_url = src.path) : null;
                    }
                  "
                />

                <button
                  type="button"
                  class="absolute top-1 left-1 bg-green-500 rounded-full w-6 h-6 flex items-center justify-center opacity-80 hover:opacity-100"
                  v-if="src.path == form.image_url"
                >
                  <Icon name="bitcoin-icons:check-filled" size="20" />
                </button>
                <button
                  type="button"
                  @click="removeImage(i)"
                  class="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center opacity-80 hover:opacity-100"
                >
                  ✕
                </button>
              </div>
              
            </div>
          </div>

          <!-- Best Selling -->
          <div>
            <label class="block mb-1 font-medium text-gray-700l"
              >Best Selling</label
            >
            <select
              v-model="form.best_selling"
              class="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-300 w-60"
            >
              <option value="1">True</option>
              <option value="0">False</option>
            </select>
          </div>

          <!-- Status -->
          <div>
            <label class="block mb-1 font-medium text-gray-700l">สถานะ</label>
            <select
              v-model="form.status"
              class="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-300 w-60"
            >
              <option value="active">เปิดใช้งาน</option>
              <option value="inactive">ปิดใช้งาน</option>
            </select>
          </div>

          <!-- Submit -->
          <div class="pt-6">
            <button
              type="submit"
              class="bg-green-500 text-white hover:bg-green-600 rounded-md w-full py-3 text-lg font-semibold"
            >
              ✅ อัพเดทสินค้า
            </button>
          </div>
        </form>
      </template>

      <!-- Success Message -->
      <div
        v-if="message"
        class="mt-5 p-3 rounded bg-green-100 text-green-800 text-center"
      >
        {{ message }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useAuthStore } from "@/store/auth";
import { useProductStore } from "~/store/useProduct";

const auth = useAuthStore();
const { post, del } = useApi();
const message = ref("");
const brands = ref();
const categories = ref();
const uploading = ref(false);
const files = ref<File[]>([]);
const previewUrls = ref<{ localUrl: string; path?: string }[]>([]);
const product = useProductStore();

const prop = defineProps({
  productData: Object,
});
const form: any = ref();

const updateCate = async () => {
  categories.value = await $fetch("/api/categories?active=1");
};

function addAttribute() {
  form.value.attributes.push({ name: "", value: "" });
}
function removeAttribute(i: number) {
  form.value.attributes.splice(i, 1);
}
function addImage() {
  form.value.images.push({ image_url: "" });
}

async function submitProduct() {
  try {
    console.log(form.value);
    // const res = await $fetch("/api/products", {
    //   method: "POST",
    //   body: form.value,
    //   headers: {
    //     Authorization: `Bearer ${auth.token}`,
    //   },
    // });
    // message.value = "✅ เพิ่มสินค้าเรียบร้อยแล้ว";
    // console.log("Product Created:", res);
    // form.value.name = "";
    await product.fetchProducts();
  } catch (err: any) {
    console.error(err);
    message.value = "❌ เกิดข้อผิดพลาด: " + err?.data?.statusMessage;
  }
}

async function onFileChange(e: Event) {
  const input = e.target as HTMLInputElement;
  const selected = Array.from(input.files || []);
  if (!selected.length) return;

  const formData = new FormData();
  selected.forEach((f) => formData.append("file", f));

  try {
    const res = await $fetch<{ success: boolean; urls: string[] }>(
      "/api/upload?type=product",
      {
        method: "POST",
        body: formData,
        headers: {
          Authorization: `Bearer ${auth.token}`,
        },
      }
    );

    if (res.success) {
      // ✅ แสดง preview (local)
      const newPreviews = selected.map((f, i) => ({
        localUrl: URL.createObjectURL(f),
        path: res.urls?.[i],
      }));
      previewUrls.value.push(...newPreviews);

      // ✅ เก็บ URL จริงจากเซิร์ฟเวอร์
      if (res.urls[0]) {
        const newImages = res.urls.map((url) => ({ image_url: url }));
        form.value.images.push(...newImages);

        form.value.image_url = res.urls[0];
      }
    }
  } catch (err) {
    console.error("❌ Upload failed:", err);
    alert("อัปโหลดรูปภาพไม่สำเร็จ");
  }
}

/** ลบรูปภาพ */
async function removeImage(index: number) {
  const image = form.value.images[index];
  if (!image) return;
  const imageUrl = typeof image === "string" ? image : image.image_url;

  // ถ้ามี URL จริง (ไฟล์ที่อัปโหลดแล้ว)
  if (imageUrl && imageUrl.startsWith("/uploads/")) {
    try {
      const res = await del(`/api/upload?url=${encodeURIComponent(imageUrl)}`);
    } catch (err) {
      console.error("❌ ลบรูปจาก server ไม่สำเร็จ:", err);
    }
  }

  // ✅ ลบออกจาก state/UI
  previewUrls.value.splice(index, 1);
  form.value.images.splice(index, 1);
  if (previewUrls.value.length > 0 && previewUrls.value[0]?.path) {
    form.value.image_url = previewUrls.value[0].path;
  }
}

watch(
  () => prop.productData,
  async (newValue, oldValue) => {
    if (newValue && newValue.slug) {
      const res: any = await post("/api/products/productadmin", {
        slug: newValue.slug,
      });

      form.value = res.product;
      form.value.attributes = res.attributes || [];
      previewUrls.value = res.images.map((img: any) => ({
        localUrl: img.image_url,
        path: img.image_url,
      }));
      form.value.images = res.images
    }
  },
  { deep: true, immediate: true }
);

onMounted(async () => {
  brands.value = await $fetch("/api/brands?active=1");
  categories.value = await $fetch("/api/categories?active=1");
});
</script>

<style scoped></style>
