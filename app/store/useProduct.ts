// useProductStore.ts
export const useProductStore = defineStore("product", () => {
  const products = ref<any[]>([]);
  const loaded = ref(false);
  let loadingPromise: Promise<any> | null = null;

  async function fetchProducts() {
    if (loaded.value) return;
    if (loadingPromise) return loadingPromise; // ✅ กันซ้ำ

    const { get } = useApi();
    loadingPromise = get("/api/products")
      .then((res: any) => {
        if (res.products) {
          products.value = res.products;
          loaded.value = true;
        }
      })
      .finally(() => {
        loadingPromise = null;
      });

    return loadingPromise;
  }

  async function refreshProducts() {
    const { get } = useApi();
    const res: any = await get("/api/products");
    products.value = res.products;
    loaded.value = true;
  }

  return { products, loaded, fetchProducts,refreshProducts };
});
