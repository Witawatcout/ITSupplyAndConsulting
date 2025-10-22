<template>
  <div class=" container mx-auto py-10 px-4 min-h-screen flex flex-col">
    <!-- หัวข้อ -->
    <div class="flex justify-between items-center mb-8">
      <h1 class="text-3xl font-bold text-[#CF0F47]">
        📬 รายการติดต่อจากลูกค้า
      </h1>
      <UButton
        color="neutral"
        icon="i-lucide-refresh-ccw"
        @click="fetchContact"
        label="รีเฟรช"
      />
    </div>

    <!-- โหลดข้อมูล -->
    <div v-if="loading" class="flex justify-center items-center py-20">
      <div
        class="animate-spin rounded-full h-10 w-10 border-4 border-[#CF0F47] border-t-transparent"
      ></div>
    </div>

    <!-- ไม่มีข้อมูล -->
    <div
      v-else-if="!contacts.length"
      class="text-center text-gray-500 py-20 h-full "
    >
      ไม่มีข้อมูลการติดต่อในระบบ
    </div>

    <!-- แสดงข้อมูล -->
    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <UCard
        v-for="item in contacts"
        :key="item.id"
        class="border border-gray-200 shadow-sm hover:shadow-lg transition-shadow duration-300"
      >
        <template #header>
          <div class="flex justify-between items-center">
            <h2 class="font-semibold text-lg text-[#CF0F47]">
              {{ item.name }}
            </h2>
            <span class="text-xs text-gray-400">
              {{ formatDate(item.created_at) }}
            </span>
          </div>
        </template>

        <p class="text-sm text-gray-700 leading-relaxed mb-3">
          {{ item.message }}
        </p>

        <div class="text-sm text-gray-600 space-y-1">
          <div><b>อีเมล:</b> {{ item.email }}</div>
          <div><b>เบอร์โทร:</b> {{ item.phone || "-" }}</div>
        </div>

        <template #footer>
          <div class="flex justify-end">
            <UButton
              color="neutral"
              variant="subtle"
              size="sm"
              icon="i-lucide-mail"
              :label="`ตอบกลับ`"
              @click="reply(item.email)"
            />
          </div>
        </template>
      </UCard>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";

const contacts = ref<any[]>([]);
const loading = ref(true);

const fetchContact = async () => {
  loading.value = true;
  try {
    const res: any = await $fetch("/api/contact");
    contacts.value = res.contact || [];
  } catch (err) {
    console.error("❌ error:", err);
  } finally {
    loading.value = false;
  }
};

const reply = (email: string) => {
  window.open(`mailto:${email}`, "_blank");
};

const formatDate = (iso: string) => {
  const d = new Date(iso);
  return d.toLocaleString("th-TH", {
    dateStyle: "short",
    timeStyle: "short",
  });
};

onMounted(fetchContact);
</script>

<style scoped>

</style>
