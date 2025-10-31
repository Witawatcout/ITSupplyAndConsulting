<template>
  <div class="md:p-10 flex flex-col container mx-auto">
    <div class="flex justify-between items-center flex-wrap gap-4">
      <h1 class="text-2xl font-medium">Product List</h1>

      <div class="flex gap-3 flex-wrap justify-end grow">
        <UButton
          color="info"
          icon="i-lucide-trash"
          :disabled="
            table?.tableApi?.getFilteredSelectedRowModel().rows.length == 0
          "
          @click="
            changeStatus(table?.tableApi?.getFilteredSelectedRowModel().rows)
          "
        >
          เปลี่ยนสถานะที่เลือก ({{
            table?.tableApi?.getFilteredSelectedRowModel().rows.length || 0
          }})
        </UButton>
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
      @update:open="(val) => openDialogEdit = val"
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

interface User {
  id: number;
  name: string;
  position: string;
  email: string;
  role: string;
}
const product = useProductStore();
const UCheckbox = resolveComponent("UCheckbox");
const table = useTemplateRef("tableRef");
const toast = useToast();
const { copy } = useClipboard();
const globalFilter = ref("");
const allProduct = ref<any[]>([]);
const brands = ref<string[]>([]);
const categories = ref<string[]>([]);
const categoryFilter = ref<string>();
const loading = ref(true); // ✅ เพิ่มสถานะ loading
const brandFilter = ref<string>();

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
      },
    ],
  ];
}

const deleteSelected = (data: any) => {
  console.log(data);
};

const changeStatus = (data: any) => {
  console.log(data);
};

onMounted(async () => {
  try {
    // โหลดสินค้าAllครั้งเดียว
    await product.fetchProducts();

    allProduct.value = product.products;

    console.log(allProduct.value);

    // ดึงรายชื่อแบรนด์และหมวดจากข้อมูลสินค้าโดยตรง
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
    loading.value = false;
  }
});
</script>
