<template>
  <Teleport to="body">
    <Transition name="fade">
      <div
        v-if="loading.visible"
        class="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-black/60 backdrop-blur-sm"
      >
        <div class="flex flex-col items-center gap-3 text-white">
          <div class="w-12 h-12 border-4 border-t-transparent border-white rounded-full animate-spin" />
          <p class="text-sm font-medium text-center">{{ loading.message }}</p>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { useLoadingStore } from "@/store/useLoadingStore";
const loading = useLoadingStore();
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
