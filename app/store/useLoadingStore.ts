import { defineStore } from "pinia";

export const useLoadingStore = defineStore("loading", {
  state: () => ({
    visible: false,
    message: "กำลังโหลด...",
  }),
  actions: {
    show(msg?: string) {
      this.message = msg || "กำลังโหลด...";
      this.visible = true;
    },
    hide() {
      this.visible = false;
    },
  },
});
