<template>
  <div class="flex flex-col">
    <div class="flex gap-5 ml-10">
      <div
        v-for="item in items"
        :key="item.key"
        @click="action(item, $event)"
        class="relative cursor-pointer pb-1"
      >
        <span class="font-medium">{{ item.label }}</span>
        <span
          class="absolute left-0 -bottom-0.5 h-[2px] bg-mredsub transition-all duration-300"
          :class="underlineActive.key === item.key ? 'w-full' : 'w-0'"
        />
      </div>
    </div>
        <div class="flex-1">
      <Transition name="page" mode="out-in">
        <component :is="underlineActive.component" />
      </Transition>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { NavigationMenuItem } from "@nuxt/ui";
import Contact from "./Contact.vue";
import Dashboard from "./Dashboard.vue";


const items = computed<NavigationMenuItem[]>(() => [
  { label: "Dashboard", key: "Dashboard", component: Dashboard },
  { label: "Contact", key: "Contact", component: Contact },
]);

const underlineActive: any = ref(items.value[0]);

const action = (item: NavigationMenuItem, e?: Event) => {
  if (item.onSelect) item.onSelect(e as Event);
  underlineActive.value = item;
};
</script>

<style scoped></style>
