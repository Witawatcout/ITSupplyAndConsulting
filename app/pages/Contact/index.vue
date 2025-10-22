<template>
  <div class="min-h-screen flex flex-col justify-center items-center bg-white p-4">
    <div class="w-full max-w-2xl bg-white/95 backdrop-blur-xl shadow-2xl rounded-3xl px-8 py-12 border border-white/20 relative z-10 transform hover:scale-[1.01] transition-transform duration-300">
      <!-- Header -->
      <div class="text-center mb-12">
        <h1 class="text-4xl font-light text-black mb-3 tracking-tight">
          ติดต่อเรา
        </h1>
        <p class="text-gray-500 font-light">กรอกข้อมูลด้านล่าง แล้วเราจะติดต่อกลับโดยเร็วที่สุด</p>
      </div>

      <!-- Form -->
      <form @submit.prevent="submitForm" class="flex flex-col gap-6">
        <div>
          <label class="block text-sm font-medium text-black mb-2">ชื่อผู้ติดต่อ</label>
          <input
            v-model="form.name"
            type="text"
            required
            placeholder="ชื่อ-นามสกุลของคุณ"
            class="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:outline-none focus:border-black transition-colors duration-200"
          />
        </div>

        <div>
          <label class="block text-sm font-medium text-black mb-2">อีเมล</label>
          <input
            v-model="form.email"
            type="email"
            required
            placeholder="your@email.com"
            class="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:outline-none focus:border-black transition-colors duration-200"
          />
        </div>

        <div>
          <label class="block text-sm font-medium text-black mb-2">เบอร์ติดต่อกลับ</label>
          <input
            v-model="form.phone"
            type="tel"
            placeholder="0812345678"
            class="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:outline-none focus:border-black transition-colors duration-200"
          />
        </div>

        <div>
          <label class="block text-sm font-medium text-black mb-2">ข้อมูลเพิ่มเติม</label>
          <textarea
            v-model="form.message"
            required
            rows="5"
            placeholder="ต้องการสอบถามเกี่ยวกับสินค้า/บริการ..."
            class="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:outline-none focus:border-black transition-colors duration-200 resize-none"
          ></textarea>
        </div>

        <button
          type="submit"
          :disabled="loading"
          class="mt-2 w-full py-3.5 bg-black hover:bg-gray-800 text-white font-medium rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span v-if="!loading">ส่งข้อความ</span>
          <span v-else>กำลังส่ง...</span>
        </button>
      </form>

      <!-- Success Message -->
      <Transition name="fade">
        <div
          v-if="success"
          class="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg"
        >
          <div class="flex items-start gap-3">
            <svg class="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
            </svg>
            <div>
              <p class="font-medium text-green-900 text-sm">ส่งข้อความสำเร็จ</p>
              <p class="text-green-700 text-sm mt-1">ขอบคุณที่ติดต่อเรา ทีมงานจะติดต่อกลับโดยเร็วที่สุด</p>
            </div>
          </div>
        </div>
      </Transition>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue"

const form = ref({
  name: "",
  email: "",
  phone: "",
  message: "",
})
const loading = ref(false)
const success = ref(false)

async function submitForm() {
  loading.value = true
  success.value = false
  try {
    const res = await $fetch("/api/contact", {
      method: "POST",
      body: form.value,
    })
    if (res.success) {
      success.value = true
      form.value = { name: "", email: "", phone: "", message: "" }
    }
  } catch (err) {
    console.error("❌ submit error:", err)
    alert("ส่งไม่สำเร็จ กรุณาลองใหม่อีกครั้ง")
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>