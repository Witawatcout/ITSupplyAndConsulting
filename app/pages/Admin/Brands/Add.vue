<template>
  <div
    class="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4"
  >
    <div class="max-w-5xl mx-auto">
      <!-- Header Section -->
      <div class="bg-white rounded-2xl shadow-lg p-8 mb-8">
        <div class="flex items-center gap-3 mb-6">
          <div
            class="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center"
          >
            <span class="text-2xl">🏷️</span>
          </div>
          <div>
            <h1 class="text-3xl font-bold text-gray-800">จัดการแบรนด์</h1>
            <p class="text-gray-500 text-sm mt-1">เพิ่มและจัดการแบรนด์สินค้า</p>
          </div>
        </div>

        <!-- Form Section -->
        <form @submit.prevent="submitBrand" class="space-y-6">
          <div class="grid md:grid-cols-2 gap-6">
            <!-- Brand Name Input -->
            <div class="md:col-span-2">
              <label class="block mb-2 font-semibold text-gray-700 text-sm">
                ชื่อแบรนด์ <span class="text-red-500">*</span>
              </label>
              <input
                v-model="form.name"
                type="text"
                class="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-100 transition-all"
                placeholder="เช่น Dell, HP, Lenovo, Apple"
                required
              />
            </div>

            <!-- Logo Upload -->
            <div class="md:col-span-2">
              <label class="block mb-2 font-semibold text-gray-700 text-sm">
                โลโก้แบรนด์
              </label>
              <div class="flex flex-col md:flex-row gap-6">
                <div class="flex-1">
                  <div
                    class="border-2 border-dashed border-gray-300 rounded-xl p-6 hover:border-blue-400 transition-all cursor-pointer bg-gray-50 hover:bg-blue-50"
                  >
                    <input
                      type="file"
                      accept="image/*"
                      @change="onFileChange"
                      class="hidden"
                      id="logo-upload"
                    />
                    <label
                      for="logo-upload"
                      class="cursor-pointer block text-center"
                    >
                      <div class="text-4xl mb-2">📸</div>
                      <p class="text-gray-600 font-medium">
                        คลิกเพื่ออัปโหลดโลโก้
                      </p>
                    </label>
                  </div>
                </div>

                <!-- Preview -->
                <div v-if="previewUrl" class="flex items-center justify-center">
                  <div class="relative">
                    <div
                      class="w-32 h-32 border-2 border-gray-200 rounded-xl overflow-hidden shadow-md bg-white p-2"
                    >
                      <img
                        :src="previewUrl"
                        alt="Logo Preview"
                        class="object-contain w-full h-full"
                      />
                    </div>
                    <button
                      type="button"
                      @click="clearPreview"
                      class="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full text-xs hover:bg-red-600 transition-colors"
                    >
                      ✕
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Submit Button -->
          <div class="pt-4">
            <button
              type="submit"
              class="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-600 hover:to-blue-700 rounded-xl py-4 text-lg font-semibold shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span class="flex items-center justify-center gap-2">
                <span>➕</span>
                <span>เพิ่มแบรนด์</span>
              </span>
            </button>
          </div>
        </form>
      </div>

      <!-- Brand List Section -->
      <div class="bg-white rounded-2xl shadow-lg p-8">
        <div
          class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6"
        >
          <div>
            <h2 class="text-2xl font-bold text-gray-800">
              รายการแบรนด์ทั้งหมด
            </h2>
            <p class="text-gray-500 text-sm mt-1">{{ brands.length }} แบรนด์</p>
          </div>

          <!-- Search -->
          <div class="relative">
            <input
              v-model="search"
              @input="fetchBrands"
              type="text"
              placeholder="🔍 ค้นหาแบรนด์..."
              class="border-2 border-gray-200 px-4 py-3 pr-10 rounded-xl w-full md:w-72 focus:outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-100 transition-all"
            />
            <span
              class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
              >🔍</span
            >
          </div>
        </div>

        <!-- Table -->
        <div class="overflow-x-auto rounded-xl border border-gray-200">
          <table class="w-full">
            <thead class="bg-gradient-to-r from-gray-50 to-gray-100">
              <tr>
                <th
                  class="p-4 text-left text-sm font-semibold text-gray-700 border-b"
                >
                  #
                </th>
                <th
                  class="p-4 text-left text-sm font-semibold text-gray-700 border-b"
                >
                  โลโก้
                </th>
                <th
                  class="p-4 text-left text-sm font-semibold text-gray-700 border-b"
                >
                  ชื่อแบรนด์
                </th>
                <th
                  class="p-4 text-center text-sm font-semibold text-gray-700 border-b"
                >
                  การจัดการ
                </th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="(b, i) in brands"
                :key="b.id"
                class="hover:bg-blue-50 transition-colors border-b last:border-b-0"
              >
                <td class="p-4 text-gray-600 font-medium">{{ i + 1 }}</td>
                <td class="p-4">
                  <div
                    class="w-16 h-16 bg-gray-50 rounded-lg border border-gray-200 flex items-center justify-center overflow-hidden p-2"
                  >
                    <img
                      v-if="b.logo_url"
                      :src="b.logo_url"
                      :alt="b.name"
                      class="w-full h-full object-contain"
                    />
                    <span v-else class="text-2xl text-gray-300">🏷️</span>
                  </div>
                </td>
                <td class="p-4">
                  <span class="font-semibold text-gray-800">{{ b.name }}</span>
                </td>
                <td class="p-4 text-center">
                  <button
                    @click="deleteBrand(b)"
                    class="inline-flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 hover:bg-red-100 rounded-lg font-medium transition-colors"
                  >
                    <span>🗑️</span>
                    <span>ลบ</span>
                  </button>
                </td>
              </tr>
              <tr v-if="!brands.length">
                <td colspan="4" class="text-center py-12">
                  <div class="flex flex-col items-center gap-3">
                    <span class="text-6xl">📦</span>
                    <p class="text-gray-500 font-medium">
                      ยังไม่มีข้อมูลแบรนด์
                    </p>
                    <p class="text-gray-400 text-sm">
                      เพิ่มแบรนด์แรกของคุณเลย!
                    </p>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useAuthStore } from "@/store/auth";
import { useLoadingStore } from "~/store/useLoadingStore";
const { post, del } = useApi();
const loading = useLoadingStore();
const toast = useToast();

const auth = useAuthStore();
const previewUrl = ref<string | null>(null);
const file = ref<File | null | undefined>(null);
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
  const f: any = input.files[0];
  file.value = f;
  previewUrl.value = URL.createObjectURL(f);
};

/** 🔹 ล้างรูป preview */
const clearPreview = () => {
  previewUrl.value = null;
  file.value = null;
  const input = document.getElementById("logo-upload") as HTMLInputElement;
  if (input) input.value = "";
};

/** 🔹 เพิ่มแบรนด์ */
const submitBrand = async () => {
  if (!form.value.name) {
    alert("กรุณากรอกชื่อแบรนด์");
    return;
  }

  try {
    loading.show();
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
      toast.add({
        title: "Success",
        description: "เพิ่มแบรนด์เรียบร้อยแล้ว.",
        color: "success",
      });
      form.value = { name: "", logo_url: "" };
      clearPreview();
      await fetchBrands();

      loading.hide();
    }
  } catch (err: any) {
    console.error(err);

    toast.add({
      title: "Fail",
      description: "เกิดข้อผิดพลาด.",
      color: "error",
    });
  } finally {
  }
};

/** 🔹 ลบแบรนด์ */
async function deleteBrand(item: any) {
  if (!confirm(`ต้องการลบแบรนด์ "${item.name}" หรือไม่?`)) return;

  try {
    loading.show();

    if (item.logo_url) {
      await del(`/api/upload?url=${encodeURIComponent(item.logo_url)}`);
    }

    await $fetch(`/api/brands/${item.id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${auth.token}`,
      },
    });

    await fetchBrands();
    loading.hide();
    toast.add({
      title: "Success",
      description: "ลบแบรนด์เรียบร้อยแล้ว.",
      color: "success",
    });
  } catch (err) {
    console.error("❌ ลบแบรนด์ไม่สำเร็จ:", err);
    toast.add({
      title: "Fail",
      description: "ลบแบรนด์ไม่สำเร็จ.",
      color: "error",
    });
  }
}

onMounted(fetchBrands);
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
