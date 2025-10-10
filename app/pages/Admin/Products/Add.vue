<template>
  <div class="min-h-screen bg-gray-50 py-10">
    <div class="max-w-5xl mx-auto bg-white rounded-xl shadow p-8">
      <h1 class="text-2xl font-semibold text-gray-700 mb-8">
        เพิ่มสินค้าใหม่ 🛒
      </h1>

      <!-- ✅ ฟอร์มเพิ่มสินค้า -->
      <form @submit.prevent="submitProduct" class="space-y-8">
        <!-- Brand & Category -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label class="form-label text-black">แบรนด์</label>
            <select v-model="form.brand_id" class="form-input">
              <option disabled value="">-- เลือกแบรนด์ --</option>
              <option v-for="b in brands?.brands" :key="b.id" :value="b.id">
                {{ b.name }}
              </option>
            </select>
          </div>
          <div>
            <label class="form-label">หมวดหมู่</label>
            <select v-model="form.category_id" class="form-input">
              <option disabled value="">-- เลือกหมวดหมู่ --</option>
              <option
                v-for="c in categories?.categories"
                :key="c.id"
                :value="c.id"
              >
                {{ c.name }}
              </option>
            </select>
          </div>
        </div>

        <!-- Name & Part -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label class="form-label">ชื่อสินค้า</label>
            <input
              v-model="form.name"
              type="text"
              class="form-input"
              placeholder="เช่น Dell PowerEdge R740"
              required
            />
          </div>
          <div>
            <label class="form-label">Part Number</label>
            <input
              v-model="form.part_number"
              type="text"
              class="form-input"
              placeholder="Optional"
            />
          </div>
        </div>

        <!-- Price -->
        <div>
          <label class="form-label">ราคา</label>
          <input
            v-model.number="form.price"
            type="number"
            class="form-input w-60"
            placeholder="เช่น 25000"
          />
        </div>

        <!-- Description -->
        <div>
          <label class="form-label">รายละเอียด</label>
          <textarea
            v-model="form.description"
            rows="4"
            class="form-input"
            placeholder="รายละเอียดสินค้า..."
          ></textarea>
        </div>

        <!-- Datasheet -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label class="form-label">Datasheet URL</label>
            <input
              v-model="form.datasheet_url"
              type="text"
              class="form-input"
              placeholder="/uploads/pdf/file.pdf"
            />
          </div>
          <div>
            <label class="form-label">รูปหลัก (URL)</label>
            <input
              v-model="form.image_url"
              type="text"
              class="form-input"
              placeholder="/uploads/product/main.jpg"
            />
          </div>
        </div>

        <!-- Attributes -->
        <div class="bg-gray-50 p-4 rounded-lg border">
          <div class="flex items-center justify-between mb-2">
            <label class="font-medium text-gray-700"
              >คุณสมบัติสินค้า (Attributes)</label
            >
            <button type="button" class="btn-gray" @click="addAttribute">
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
              class="form-input"
              placeholder="ชื่อ เช่น CPU / RAM"
            />
            <input
              v-model="attr.value"
              class="form-input"
              placeholder="ค่า เช่น i7 / 16GB"
            />
            <button type="button" class="btn-red" @click="removeAttribute(i)">
              ลบ
            </button>
          </div>
        </div>

        <!-- Images -->
        <!-- <div class="bg-gray-50 p-4 rounded-lg border">
          <div class="flex items-center justify-between mb-2">
            <label class="font-medium text-gray-700">รูปภาพเพิ่มเติม</label>
            <button type="button" class="btn-gray" @click="addImage">
              + เพิ่ม
            </button>
          </div>

          <div
            v-for="(img, i) in form.images"
            :key="i"
            class="grid grid-cols-1 md:grid-cols-3 gap-3 mb-2"
          >
            <input
              v-model="img.image_url"
              class="form-input"
              placeholder="/uploads/product/extra.jpg"
            />
            <button
              type="button"
              class="btn-red col-span-1 md:col-span-1"
              @click="removeImage(i)"
            >
              ลบ
            </button>
          </div>
        </div> -->

        <div class="space-y-4">
          <div class="space-y-3">
            <label class="form-label font-medium text-gray-700"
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
              class="relative group border rounded-lg overflow-hidden shadow-sm"
            >
              <img
                :src="src"
                alt="preview"
                class="object-cover w-full h-40 transition-transform duration-200 group-hover:scale-105"
              />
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
          <label class="form-label">Best Selling</label>
          <select v-model="form.best_selling" class="form-input w-60">
            <option value=1>True</option>
            <option value=0>False</option>
          </select>
        </div>

        <!-- Status -->
        <div>
          <label class="form-label">สถานะ</label>
          <select v-model="form.status" class="form-input w-60">
            <option value="active">เปิดใช้งาน</option>
            <option value="inactive">ปิดใช้งาน</option>
          </select>
        </div>

        <!-- Submit -->
        <div class="pt-6">
          <button
            type="submit"
            class="btn-green w-full py-3 text-lg font-semibold"
          >
            ✅ บันทึกสินค้า
          </button>
        </div>
      </form>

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

const auth = useAuthStore();
const { post, del } = useApi();
const message = ref("");
const brands = ref();
const categories = ref();
const uploading = ref(false);
const files = ref<File[]>([]);
const previewUrls = ref<string[]>([]);

const form = ref({
  brand_id: "",
  category_id: "",
  name: "",
  part_number: "",
  price: 0,
  image_url: "",
  datasheet_url: "",
  description: "",
  attributes: [] as { name: string; value: string }[],
  images: [] as { image_url: string }[], // ✅ ตรงกับ type
  status: "active",
  best_selling:1
});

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
function addImage() {
  form.value.images.push({ image_url: "" });
}

async function submitProduct() {
  try {
    const res = await $fetch("/api/products", {
      method: "POST",
      body: form.value,
      headers: {
        Authorization: `Bearer ${auth.token}`,
      },
    });
    message.value = "✅ เพิ่มสินค้าเรียบร้อยแล้ว";
    console.log("Product Created:", res);
    form.value.name = "";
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
      const newPreviews = selected.map((f) => URL.createObjectURL(f));
      previewUrls.value.push(...newPreviews);

      // ✅ เก็บ URL จริงจากเซิร์ฟเวอร์
      const newImages = res.urls.map((url) => ({ image_url: url }));
      form.value.images.push(...newImages);

      console.log("✅ Uploaded:", newImages);
    }
  } catch (err) {
    console.error("❌ Upload failed:", err);
    alert("อัปโหลดรูปภาพไม่สำเร็จ");
  }
}

/** ลบรูปภาพ */
async function removeImage(index: number) {
  const image = form.value.images[index];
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
}
</script>

<style scoped></style>
