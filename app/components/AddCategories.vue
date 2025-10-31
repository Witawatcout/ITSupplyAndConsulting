<template>
  <div
    class="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4"
  >
    <div class="max-w-5xl mx-auto">
      <!-- Header Section -->
      <div class="bg-white rounded-2xl shadow-lg p-8 mb-8">
        <div class="flex items-center gap-3 mb-6">
          <div
            class="w-12 h-12 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-xl flex items-center justify-center"
          >
            <span class="text-2xl">🗂️</span>
          </div>
          <div>
            <h1 class="text-3xl font-bold text-gray-800">
              จัดการหมวดหมู่สินค้า
            </h1>
            <p class="text-gray-500 text-sm mt-1">
              เพิ่มและจัดการหมวดหมู่สินค้าของคุณ
            </p>
          </div>
        </div>

        <!-- Form Section -->
        <form @submit.prevent="handleSubmit" class="space-y-6">
          <div>
            <label class="block mb-2 font-semibold text-gray-700 text-sm">
              ชื่อหมวดหมู่ <span class="text-red-500">*</span>
            </label>
            <input
              v-model="form.name"
              type="text"
              class="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 transition-all"
              placeholder="เช่น Server, Network, Storage"
              required
            />
          </div>

          <div class="flex gap-3">
            <button
              type="submit"
              class="flex-1 bg-gradient-to-r from-indigo-500 to-indigo-600 text-white hover:from-indigo-600 hover:to-indigo-700 rounded-xl py-3 font-semibold shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <span>{{ editId ? "💾" : "➕" }}</span>
              <span>{{ editId ? "บันทึกการแก้ไข" : "เพิ่มหมวดหมู่" }}</span>
            </button>

            <button
              v-if="editId"
              type="button"
              class="px-6 bg-gray-100 text-gray-700 hover:bg-gray-200 rounded-xl font-semibold transition-all flex items-center gap-2"
              @click="cancelEdit"
            >
              <span>❌</span>
              <span>ยกเลิก</span>
            </button>
          </div>
        </form>
      </div>

      <!-- Category List Section -->
      <div class="bg-white rounded-2xl shadow-lg p-8">
        <div
          class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6"
        >
          <div>
            <h2 class="text-2xl font-bold text-gray-800">
              รายการหมวดหมู่ทั้งหมด
            </h2>
            <p class="text-gray-500 text-sm mt-1">
              {{ categories.length }} หมวดหมู่
            </p>
          </div>

          <!-- Search -->
          <div class="relative">
            <input
              v-model="search"
              @input="fetchCategories"
              type="text"
              placeholder="🔍 ค้นหาหมวดหมู่..."
              class="border-2 border-gray-200 px-4 py-3 pr-10 rounded-xl w-full md:w-72 focus:outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 transition-all"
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
                  class="p-4 text-left text-sm font-semibold text-gray-700 border-b w-20"
                >
                  #
                </th>
                <th
                  class="p-4 text-left text-sm font-semibold text-gray-700 border-b"
                >
                  ชื่อหมวดหมู่
                </th>
                <th
                  class="p-4 text-center text-sm font-semibold text-gray-700 border-b w-48"
                >
                  การจัดการ
                </th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="(c, i) in categories"
                :key="c.id"
                class="hover:bg-indigo-50 transition-colors border-b last:border-b-0"
              >
                <td class="p-4 text-gray-600 font-medium">{{ i + 1 }}</td>
                <td class="p-4">
                  <div class="flex items-center gap-3">
                    <div
                      class="w-10 h-10 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-lg flex items-center justify-center"
                    >
                      <span class="text-lg">📁</span>
                    </div>
                    <span class="font-semibold text-gray-800">{{
                      c.name
                    }}</span>
                  </div>
                </td>
                <td class="p-4">
                  <div class="flex items-center justify-center gap-2">
                    <button
                      @click="startEdit(c)"
                      class="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 hover:bg-blue-100 rounded-lg font-medium transition-colors"
                    >
                      <span>✏️</span>
                      <span>แก้ไข</span>
                    </button>
                    <button
                      @click="deleteCategory(c.id)"
                      class="inline-flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 hover:bg-red-100 rounded-lg font-medium transition-colors"
                    >
                      <span>🗑️</span>
                      <span>ลบ</span>
                    </button>
                  </div>
                </td>
              </tr>
              <tr v-if="!categories.length">
                <td colspan="3" class="text-center py-12">
                  <div class="flex flex-col items-center gap-3">
                    <span class="text-6xl">📂</span>
                    <p class="text-gray-500 font-medium">
                      ยังไม่มีข้อมูลหมวดหมู่
                    </p>
                    <p class="text-gray-400 text-sm">
                      เพิ่มหมวดหมู่แรกของคุณเลย!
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

const { post, del, get } = useApi();
const loading = useLoadingStore();
const toast = useToast();

const auth = useAuthStore();
const search = ref("");
const categories = ref<{ id: number; name: string; slug: string }[]>([]);
const emit = defineEmits(["onUpdate"]);

// ✅ form
const form = ref({ name: "" });
const editId = ref<number | null>(null);

/** โหลดหมวดหมู่ทั้งหมด */
async function fetchCategories() {
  loading.show();

  const res = await $fetch<{ categories: typeof categories.value }>(
    "/api/categories",
    { query: { search: search.value } }
  );
  categories.value = res.categories;
  loading.hide();
}

/** เพิ่มหรือแก้ไข */
async function handleSubmit() {
  if (!form.value.name.trim()) {
    toast.add({
      title: "Fail!",
      description: "กรุณากรอกชื่อหมวดหมู่.",
      color: "error",
    });
    return;
  }

  loading.show();

  try {
    if (editId.value) {
      // 🔹 แก้ไข
      loading.show();

      await $fetch(`/api/categories/${editId.value}`, {
        method: "PUT",
        body: { name: form.value.name },
        headers: { Authorization: `Bearer ${auth.token}` },
      });

      toast.add({
        title: "Success",
        description: "แก้ไขหมวดหมู่เรียบร้อยแล้ว.",
        color: "success",
      });
    } else {
      // 🔹 เพิ่มใหม่
      await post("/api/categories", { name: form.value.name });
      toast.add({
        title: "Success",
        description: "เพิ่มหมวดหมู่สำเร็จ.",
        color: "success",
      });
    }

    form.value.name = "";
    editId.value = null;
    await fetchCategories();
    emit("onUpdate");

    // Clear message after 3 seconds
    loading.hide();
  } catch (err: any) {
    console.error(err);
    toast.add({
      title: "Fail!",
      description: "เกิดข้อผิดพลาด.",
      color: "error",
    });
  } finally {
    loading.hide();
  }
}

/** ลบ */
async function deleteCategory(id: number) {
  const category = categories.value.find((c) => c.id === id);
  if (!confirm(`ต้องการลบหมวดหมู่ "${category?.name}" หรือไม่?`)) return;

  try {
    loading.show();

    await $fetch(`/api/categories/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${auth.token}` },
    });

    toast.add({
      title: "Success",
      description: `ลบหมวดหมู่ "${category?.name}" เรียบร้อยแล้ว`,
      color: "success",
    });

    await fetchCategories();
    emit("onUpdate");
    loading.hide();
  } catch (err) {
    console.error("❌ ลบไม่สำเร็จ:", err);
    toast.add({
      title: "Fail!",
      description: "ลบหมวดหมู่ไม่สำเร็จ.",
      color: "error",
    });
  }
}

/** เริ่มแก้ไข */
function startEdit(c: { id: number; name: string }) {
  editId.value = c.id;
  form.value.name = c.name;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/** ยกเลิกแก้ไข */
function cancelEdit() {
  editId.value = null;
  form.value.name = "";
}

onMounted(fetchCategories);
</script>

<style scoped></style>
