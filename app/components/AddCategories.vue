<template>
  <div class="flex flex-col justify-center">
    <h1 class="text-2xl font-semibold text-gray-700">
      จัดการหมวดหมู่สินค้า 🗂️
    </h1>

    <!-- ✅ Form: Add / Edit -->
    <form @submit.prevent="handleSubmit" class="space-y-6">
      <div>
        <label class="block mb-1 font-medium text-gray-700l"
          >ชื่อหมวดหมู่</label
        >
        <input
          v-model="form.name"
          type="text"
          class="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-300"
          placeholder="เช่น Server, Network, Storage"
          required
        />
      </div>

      <div class="pt-4 flex gap-3">
        <button
          type="submit"
          class="bg-green-500 text-white hover:bg-green-600 rounded-md px-6 py-2"
          :disabled="loading"
        >
          {{ editId ? "💾 บันทึกการแก้ไข" : "➕ เพิ่มหมวดหมู่" }}
        </button>

        <button
          v-if="editId"
          type="button"
          class="bg-gray-100 text-gray-700 hover:bg-gray-200 rounded-md text-sm px-6 py-2"
          @click="cancelEdit"
        >
          ❌ ยกเลิก
        </button>
      </div>
    </form>

    <!-- ✅ Message -->
    <div
      v-if="message"
      class="mt-5 p-3 rounded text-center"
      :class="
        message.includes('❌')
          ? 'bg-red-100 text-red-800'
          : 'bg-green-100 text-green-800'
      "
    >
      {{ message }}
    </div>

    <!-- ✅ Category Table -->
    <div class="mt-10">
      <div class="flex justify-between items-center mb-3">
        <h2 class="text-xl font-semibold text-gray-700">รายการหมวดหมู่</h2>
        <input
          v-model="search"
          @input="fetchCategories"
          placeholder="🔍 ค้นหา..."
          class="border px-3 py-2 rounded-md w-60 focus:ring-2 focus:ring-red-400"
        />
      </div>

      <table class="w-full border border-gray-200 border-collapse">
        <thead class="bg-gray-100">
          <tr>
            <th class="p-3 border">#</th>
            <th class="p-3 border text-left">ชื่อหมวดหมู่</th>
            <th class="p-3 border text-center w-40">การจัดการ</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="(c, i) in categories"
            :key="c.id"
            class="hover:bg-gray-50 transition"
          >
            <td class="border p-2 text-center">{{ i + 1 }}</td>
            <td class="border p-2">{{ c.name }}</td>
            <td class="border p-2 text-center space-x-3">
              <button
                class="text-blue-600 hover:text-blue-800"
                @click="startEdit(c)"
              >
                แก้ไข
              </button>
              <button
                class="text-red-600 hover:text-red-800"
                @click="deleteCategory(c.id)"
              >
                ลบ
              </button>
            </td>
          </tr>
          <tr v-if="!categories.length">
            <td colspan="4" class="text-center text-gray-500 py-4">
              ❌ ไม่มีข้อมูลหมวดหมู่
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useAuthStore } from "@/store/auth";

const { post, del,get } = useApi();
const auth = useAuthStore();
const loading = ref(false);
const message = ref("");
const search = ref("");
const categories = ref<{ id: number; name: string; slug: string }[]>([]);
  const emit = defineEmits(['onUpdate']);
// ✅ form
const form = ref({ name: "" });
const editId = ref<number | null>(null);

/** โหลดหมวดหมู่ทั้งหมด */
async function fetchCategories() {
  const res = await $fetch<{ categories: typeof categories.value }>(
    "/api/categories",
    { query: { search: search.value } }
  );
  categories.value = res.categories;
}

/** เพิ่มหรือแก้ไข */
async function handleSubmit() {
  if (!form.value.name.trim()) {
    message.value = "❌ กรุณากรอกชื่อหมวดหมู่";
    return;
  }

  loading.value = true;
  try {
    if (editId.value) {
      // 🔹 แก้ไข
      await $fetch(`/api/categories/${editId.value}`, {
        method: "PUT",
        body: { name: form.value.name },
        headers: { Authorization: `Bearer ${auth.token}` },
      });
      message.value = "✅ แก้ไขหมวดหมู่เรียบร้อยแล้ว";
    } else {
      // 🔹 เพิ่มใหม่
      await post("/api/categories", { name: form.value.name });
      message.value = "✅ เพิ่มหมวดหมู่สำเร็จ";
    }

    form.value.name = "";
    editId.value = null;
    await fetchCategories();
    emit("onUpdate")
  } catch (err: any) {
    console.error(err);
    message.value =
      "❌ เกิดข้อผิดพลาด: " + (err?.data?.statusMessage || err.message);
  } finally {
    loading.value = false;
  }
}

/** ลบ */
async function deleteCategory(id: number) {
  if (!confirm("ต้องการลบหมวดหมู่นี้หรือไม่?")) return;
  try {
    await $fetch(`/api/categories/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${auth.token}` },
    });
    await fetchCategories();
    emit("onUpdate")

  } catch (err) {
    console.error("❌ ลบไม่สำเร็จ:", err);
  }
}

/** เริ่มแก้ไข */
function startEdit(c: { id: number; name: string }) {
  editId.value = c.id;
  form.value.name = c.name;
}

/** ยกเลิกแก้ไข */
function cancelEdit() {
  editId.value = null;
  form.value.name = "";
}

onMounted(fetchCategories);
</script>

<style scoped></style>
