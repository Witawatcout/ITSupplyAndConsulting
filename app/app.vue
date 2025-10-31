<template>
  <div>
    <UApp>
      <NuxtRouteAnnouncer />
      <NuxtLayout>
        <NuxtPage
          :transition="{
            name: 'page',
            mode: 'out-in',
          }"
        />
        <UiGlobalLoading />
      </NuxtLayout>
    </UApp>
  </div>
</template>
<script setup lang="ts">
import UiGlobalLoading from "@/components/GlobalLoading.vue"
</script>