<template>
  <Home/>

</template>
<script setup lang="ts">
import Home from "~/pages/Home/index.vue"
import { useAuthStore } from "@/store/auth";
const auth = useAuthStore();
</script>