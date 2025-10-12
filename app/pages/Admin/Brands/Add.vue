<template>
  <div class="min-h-screen bg-gray-50 py-10">
    <div class="max-w-4xl mx-auto bg-white rounded-xl shadow p-8">
      <h1 class="text-2xl font-semibold text-gray-700 mb-8">
        เพิ่มแบรนด์ใหม่ 🏷️
      </h1>

      <!-- ✅ ฟอร์มเพิ่มแบรนด์ -->
      <form @submit.prevent="submitBrand" class="space-y-8">
        <div>
          <label class="block mb-1 font-medium text-gray-700l text-black">ชื่อแบรนด์</label>
          <input
            v-model="form.name"
            type="text"
            class="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-300"
            placeholder="เช่น Dell, HP, Lenovo"
            required
          />
        </div>

        <div class="space-y-4">
          <div class="space-y-3">
            <label class="block mb-1 font-medium text-gray-700l font-medium text-gray-700"
              >อัปโหลดโลโก้แบรนด์</label
            >
            <UInput type="file" accept="image/*" @change="onFileChange" />
          </div>

          <!-- Preview -->
          <div
            v-if="previewUrl"
            class="w-40 h-40 border rounded-lg overflow-hidden shadow-sm"
          >
            <img
              :src="previewUrl"
              alt="Logo Preview"
              class="object-contain w-full h-full"
            />
          </div>
        </div>

        <div class="pt-6">
          <button
            type="submit"
            class="bg-green-500 text-white hover:bg-green-600 rounded-md w-full py-3 text-lg font-semibold"
            :disabled="loading"
          >
            {{ loading ? "⏳ กำลังบันทึก..." : "✅ เพิ่มแบรนด์" }}
          </button>
        </div>
      </form>

      <!-- Success message -->
      <div
        v-if="message"
        class="mt-5 p-3 rounded bg-green-100 text-green-800 text-center"
      >
        {{ message }}
      </div>

      <!-- ✅ ตารางรายการแบรนด์ -->
      <div class="mt-12">
        <div class="flex items-center justify-between mb-4">
          <h2 class="text-xl font-semibold text-gray-700">
            รายการแบรนด์ทั้งหมด
          </h2>
          <input
            v-model="search"
            @input="fetchBrands"
            type="text"
            placeholder="🔍 ค้นหาแบรนด์..."
            class="border px-3 py-2 rounded-md w-60 focus:ring-2 focus:ring-red-400"
          />
        </div>

        <table class="w-full border-collapse border border-gray-200">
          <thead class="bg-gray-100">
            <tr>
              <th class="p-3 border">#</th>
              <th class="p-3 border text-left">โลโก้</th>
              <th class="p-3 border text-left">ชื่อแบรนด์</th>
              <th class="p-3 border text-center">การจัดการ</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="(b, i) in brands"
              :key="b.id"
              class="hover:bg-gray-50 transition"
            >
              <td class="border p-2 text-center">{{ i + 1 }}</td>
              <td class="border p-2">
                <img
                  v-if="b.logo_url"
                  :src="b.logo_url"
                  class="w-12 h-12 object-contain"
                />
              </td>
              <td class="border p-2">{{ b.name }}</td>
              <td class="border p-2 text-center">
                <button
                  @click="deleteBrand(b)"
                  class="text-red-600 hover:text-red-800 font-medium"
                >
                  ลบ
                </button>
              </td>
            </tr>
            <tr v-if="!brands.length">
              <td colspan="5" class="text-center text-gray-500 py-4">
                ❌ ยังไม่มีข้อมูลแบรนด์
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useAuthStore } from "@/store/auth";
const { post, del } = useApi();

const auth = useAuthStore();
const loading = ref(false);
const message = ref("");
const previewUrl = ref<string | null>(null);
const file = ref<File | null>(null);
const brands = ref<
  { id: number; name: string; slug: string; logo_url: string }[]
>([]);
const search = ref("");

const form = ref({
  name: "",
  logo_url: "",
});

/** 🔹 โหลดรายการแบรนด์ */
async function fetchBrands() {
  const res = await $fetch<{ brands: typeof brands.value }>("/api/brands", {
    query: { search: search.value },
  });
  brands.value = res.brands;
}

/** 🔹 อัปโหลดโลโก้ */
const onFileChange = (e: Event) => {
  const input = e.target as HTMLInputElement;
  if (!input.files?.length) return;
  const f = input.files[0];
  file.value = f;
  previewUrl.value = URL.createObjectURL(f);
};

/** 🔹 เพิ่มแบรนด์ */
const submitBrand = async () => {
  if (!form.value.name) {
    alert("กรุณากรอกชื่อแบรนด์");
    return;
  }

  loading.value = true;
  try {
    let uploadedLogo = "";

    if (file.value) {
      const formData = new FormData();
      formData.append("file", file.value);
      const uploadRes = await post<{ success: boolean; urls: string[] }>(
        "/api/upload?type=brand",
        formData
      );
      if (uploadRes.success && uploadRes.urls?.[0])
        uploadedLogo = uploadRes.urls[0];
    }

    const res = await $fetch<{ success: boolean; id: number }>("/api/brands", {
      method: "POST",
      body: {
        name: form.value.name,
        logo_url: uploadedLogo || form.value.logo_url,
      },
      headers: {
        Authorization: `Bearer ${auth.token}`,
      },
    });

    if (res.success) {
      message.value = "✅ เพิ่มแบรนด์เรียบร้อยแล้ว";
      form.value = { name: "", logo_url: "" };
      previewUrl.value = null;
      file.value = null;
      await fetchBrands(); // 🔁 โหลดใหม่
    }
  } catch (err: any) {
    console.error(err);
    message.value =
      "❌ เกิดข้อผิดพลาด: " + (err?.data?.statusMessage || err.message);
  } finally {
    loading.value = false;
  }
};

/** 🔹 ลบแบรนด์ */
async function deleteBrand(item: any) {
  console.log(item);
  if (!confirm("ต้องการลบแบรนด์นี้จริงหรือไม่?")) return;
  try {
    const res = await del(
      `/api/upload?url=${encodeURIComponent(item.logo_url)}`
    );

    await $fetch(`/api/brands/${item.id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${auth.token}`,
      },
    });
    await fetchBrands();
  } catch (err) {
    console.error("❌ ลบแบรนด์ไม่สำเร็จ:", err);
    alert("ลบแบรนด์ไม่สำเร็จ");
  }
}

onMounted(fetchBrands);
</script>

<style scoped></style>
