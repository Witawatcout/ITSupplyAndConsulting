<template>
  <div class="md:p-10 flex flex-col container mx-auto">
    <div class="flex justify-between items-center flex-wrap gap-4">
      <h1 class="text-2xl font-medium">Product List</h1>

      <div class="flex gap-3 flex-wrap justify-end grow">
        <UModal v-model:open="openModal">
          <!-- ปุ่มเปิด Modal -->
          <UButton
            color="primary"
            icon="i-lucide-settings-2"
            variant="solid"
            :disabled="
              table?.tableApi?.getFilteredSelectedRowModel().rows.length == 0
            "
          >
            เปลี่ยนสถานะที่เลือก ({{
              table?.tableApi?.getFilteredSelectedRowModel().rows.length || 0
            }})
          </UButton>

          <!-- เนื้อหา Modal -->
          <template #content>
            <div class="p-6 space-y-6">
              <!-- รายการสินค้าที่เลือก -->
              <div
                v-if="
                  table?.tableApi?.getFilteredSelectedRowModel().rows.length
                "
              >
                <h2
                  class="text-xl font-semibold text-gray-800 flex items-center gap-2 mb-2"
                >
                  <UIcon name="i-lucide-list-check" class="text-green-600" />
                  รายการที่เลือก
                </h2>

                <div
                  class="max-h-60 overflow-auto rounded-lg border border-gray-200 bg-gray-50 p-3 space-y-2"
                >
                  <div
                    v-for="(
                      value, i
                    ) in table?.tableApi?.getFilteredSelectedRowModel().rows"
                    :key="i"
                    class="flex items-center gap-2 text-gray-700"
                  >
                    <UIcon name="i-lucide-box" class="text-gray-400" />
                    <span>{{ value.original.name }}</span>
                  </div>
                </div>
              </div>

              <!-- ปุ่มเลือกสถานะ -->
              <div
                class="flex justify-between items-center pt-2 border-t border-gray-200"
              >
                <div class="flex gap-3">
                  <UButton
                    @click="status = 'active'"
                    icon="i-lucide-check-circle"
                    :color="status === 'active' ? 'success' : 'neutral'"
                    variant="solid"
                  >
                    เปิดใช้งาน
                  </UButton>

                  <UButton
                    @click="status = 'inactive'"
                    icon="i-lucide-x-circle"
                    :color="status === 'inactive' ? 'error' : 'neutral'"
                    variant="solid"
                  >
                    ปิดใช้งาน
                  </UButton>
                </div>

                <UButton
                  @click="
                    changeStatus(
                      table?.tableApi
                        ?.getFilteredSelectedRowModel()
                        .rows.map((r) => r.original.id) || [],
                      status
                    )
                  "
                  color="secondary"
                  icon="i-lucide-send"
                  variant="soft"
                >
                  ตกลง
                </UButton>
              </div>
            </div>
          </template>
        </UModal>

        <UButton
          color="error"
          icon="i-lucide-trash"
          :disabled="
            table?.tableApi?.getFilteredSelectedRowModel().rows.length == 0
          "
          @click="
            deleteSelected(table?.tableApi?.getFilteredSelectedRowModel().rows)
          "
        >
          ลบที่เลือก ({{
            table?.tableApi?.getFilteredSelectedRowModel().rows.length || 0
          }})
        </UButton>
        <UInput
          v-model="globalFilter"
          class="max-w-sm"
          placeholder="Filter..."
          :disabled="
            table?.tableApi?.getFilteredSelectedRowModel().rows.length
              ? true
              : false
          "
        />
        <USelectMenu
          v-model="brandFilter"
          :items="brands"
          placeholder="เลือกแบรนด์"
          :disabled="
            table?.tableApi?.getFilteredSelectedRowModel().rows.length
              ? true
              : false
          "
          class="w-40"
        />
        <USelectMenu
          v-model="categoryFilter"
          :items="categories"
          placeholder="เลือกหมวดหมู่"
          :disabled="
            table?.tableApi?.getFilteredSelectedRowModel().rows.length
              ? true
              : false
          "
          class="w-40"
        />
      </div>
    </div>
    <div class="mt-4 mb-2 pt-1 border-t border-accented text-sm text-muted">
      {{ table?.tableApi?.getFilteredSelectedRowModel().rows.length || 0 }} of
      {{ table?.tableApi?.getFilteredRowModel().rows.length || 0 }} row(s)
      selected.
    </div>
    <UTable
      ref="tableRef"
      :data="filteredProducts"
      :columns="columns"
      class="flex-1"
    >
      <template #name-cell="{ row }">
        <div class="flex items-center gap-3">
          <UAvatar
            :src="`${row.original.image_url}`"
            size="2xl"
            :alt="`${row.original.name} avatar`"
            class="size-24 rounded-lg"
          />
          <div>
            <p class="font-medium text-highlighted">
              {{ row.original.name }}
            </p>
            <p>
              {{ row.original.position }}
            </p>
          </div>
        </div>
      </template>

      <template #status-cell="{ row }">
        <div class="flex items-center gap-3">
          <UButton
            :color="row.original.status == `active` ? 'success' : 'error'"
            size="md"
            >{{ row.original.status.toUpperCase() }}</UButton
          >
          <div>
            <!-- <p class="font-medium text-highlighted">
              {{ row.original.status }}
            </p> -->
          </div>
        </div>
      </template>
      <template #action-cell="{ row }">
        <UDropdownMenu :items="getDropdownActions(row.original)">
          <UButton
            icon="i-lucide-ellipsis-vertical"
            color="neutral"
            variant="ghost"
            aria-label="Actions"
          />
        </UDropdownMenu>
      </template>
    </UTable>
    <UModal
      :open="openDialogEdit"
      fullscreen
      :title="`แก้ไขสินค้า ${currProductSelect?.name || ''}`"
      @update:open="(val) => (openDialogEdit = val)"
    >
      <template #body>
        <Edit :product-data="currProductSelect" />
      </template>
    </UModal>
  </div>
</template>

<script setup lang="ts">
import type { TableColumn, DropdownMenuItem } from "@nuxt/ui";
import { useClipboard } from "@vueuse/core";
import { useProductStore } from "~/store/useProduct";
import Edit from "./Edit.vue";
import { useLoadingStore } from "~/store/useLoadingStore";

interface User {
  id: number;
  name: string;
  position: string;
  email: string;
  role: string;
}

const { post, del, put } = useApi();
const loading = useLoadingStore();

const status = ref("active");
const product = useProductStore();
const UCheckbox = resolveComponent("UCheckbox");
const table = useTemplateRef("tableRef");
const toast = useToast();
const globalFilter = ref("");
const allProduct = computed(() => product.products);
const brands = ref<string[]>([]);
const categories = ref<string[]>([]);
const categoryFilter = ref<string>();
const brandFilter = ref<string>();
const openModal = ref(false);
const filteredProducts = computed(() => {
  return allProduct.value.filter((p) => {
    // ✅ ฟิลเตอร์แบรนด์
    const matchBrand =
      !brandFilter.value ||
      brandFilter.value === "All" ||
      p.brand_name?.toLowerCase() === brandFilter.value.toLowerCase();

    // ✅ ฟิลเตอร์หมวดหมู่
    const matchCategory =
      !categoryFilter.value ||
      categoryFilter.value === "All" ||
      p.category_name?.toLowerCase() === categoryFilter.value.toLowerCase();

    // ✅ ฟิลเตอร์ข้อความค้นหา (global filter)
    const search = globalFilter.value?.toLowerCase() || "";
    const matchGlobal =
      !search ||
      p.name?.toLowerCase().includes(search) ||
      p.part_number?.toLowerCase().includes(search) ||
      p.brand_name?.toLowerCase().includes(search) ||
      p.category_name?.toLowerCase().includes(search);

    return matchBrand && matchCategory && matchGlobal;
  });
});

const columns: TableColumn<User>[] = [
  {
    id: "select",
    header: ({ table }) =>
      h(UCheckbox, {
        modelValue: table.getIsSomePageRowsSelected()
          ? "indeterminate"
          : table.getIsAllPageRowsSelected(),
        "onUpdate:modelValue": (value: boolean | "indeterminate") => {
          table.toggleAllPageRowsSelected(!!value);
        },
        "aria-label": "Select all",
      }),
    cell: ({ row }) =>
      h(UCheckbox, {
        modelValue: row.getIsSelected()
          ? true
          : row.getIsSomeSelected()
          ? "indeterminate"
          : false,
        "onUpdate:modelValue": (value: boolean | "indeterminate") =>
          row.toggleSelected(!!value),
        "aria-label": "Select row",
      }),
  },
  {
    accessorKey: "name",
    header: "Name",
  },
  {
    accessorKey: "part_number",
    header: "Part Number",
  },
  {
    accessorKey: "brand_name",
    header: "Brand",
  },
  {
    accessorKey: "category_name",
    header: "Category",
  },
  {
    accessorKey: "status",
    header: "Status",
  },
  {
    id: "action",
  },
];

const currProductSelect = ref();
const openDialogEdit = ref(false);

function getDropdownActions(data: any): DropdownMenuItem[][] {
  return [
    [
      {
        label: "Edit",
        icon: "i-lucide-edit",
        onSelect() {
          currProductSelect.value = data;
          openDialogEdit.value = true;
        },
      },
      {
        label: "Delete",
        icon: "i-lucide-trash",
        color: "error",
        onSelect() {
          deleteSelected([
            {
              original: {
                id: data.id,
                image_url: data.image_url,
              },
            },
          ]);
        },
      },
    ],
  ];
}

const deleteSelected = async (selectedRows: any) => {
  try {
    const userResponse = confirm("ต้องการที่จะลบใช่หรือมั้ย");
    if (!userResponse) return;
    loading.show();
    const res: any = await del("/api/products", selectedRows);
    await product.refreshProducts();
    toast.add({
      title: "Success",
      description: "ลบสินค้าเรียบร้อยแล้ว.",
      color: "success",
    });
    // table.value?.tableApi.getFilteredSelectedRowModel

    if (table.value) {
      table.value.tableApi.resetRowSelection();
    }
    loading.hide();
  } catch {
    toast.add({
      title: "Fail!",
      description: "เกิดข้อผิดพลาดในการลบสินค้า.",
      color: "error",
    });
  }
};

const changeStatus = async (id: number[], status: string) => {
  const res: any = await put("/api/products/active", {
    ids: id,
    status: status,
  });
  openModal.value = false;
  await product.refreshProducts();
};

onMounted(async () => {
  try {
    await product.fetchProducts();

    console.log(allProduct.value);

    brands.value = [
      "All",
      ...new Set(product.products.map((p) => p.brand_name)),
    ];
    categories.value = [
      "All",
      ...new Set(product.products.map((p) => p.category_name)),
    ];
  } catch (err) {
    console.error("โหลดข้อมูลสินค้าไม่สำเร็จ:", err);
  } finally {
    // ✅ ปิดโหลดเสมอไม่ว่าจะสำเร็จหรือ error
  }
});
</script>
