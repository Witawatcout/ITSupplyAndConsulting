<script setup lang="ts">
import KBank from "@/assets/logo/KBank.png";
import SCB from "@/assets/logo/SCB.png";

const bankImg = [KBank, SCB];

const menu = [
  { label: "Home", to: "/" },
  { label: "Product", to: "/products" },
  { label: "Contact", to: "/contact" },
];
</script>

<template>
<div
  class="px-4 pt-16 md:px-24 lg:px-8 w-full bg-gradient-to-br from-neutral-950 via-zinc-900 to-neutral-800 text-white"
>
  <div class="container mx-auto w-full">
    <div class="grid gap-16 row-gap-10 mb-8 lg:grid-cols-6">
      <div class="md:max-w-md lg:col-span-2">
        <a
          title="IT Supply And Consulting Co"
          class="inline-flex items-center"
        >
          <span class="text-xl font-bold tracking-wide text-mred uppercase"
            >IT SUPPLY AND CONSULTING CO.,LTD.
          </span>
        </a>
        <div class="mt-4 lg:max-w-sm">
          <p class="text-sm text-white">
            บ.ไอที ซัพพลาย แอนด์ คอนซัลติ ง จก. <br />
            ที่อยู่ 156/6 ซ.สยามรัตนา ถ.ประชาราษฎร์บำเพ็ญ แขวงห้วยขวาง
            เขตห้วยขวาง กรุงเทพฯ 10320 <br />
            โทร. 02 277 5820
          </p>

          <p class="mt-4 text-sm text-white">
            อีเมล :
            <a
              href="mailto:info@itsupplyandconsulting.co.th"
              class="text-mred hover:underline"
            >
              info@itsupplyandconsulting.co.th
            </a>
            <br />

            เว็บไซต์ :
            <a
              href="https://itsupplyandconsulting.co.th"
              target="_blank"
              rel="noopener noreferrer"
              class="text-mred hover:underline"
            >
              https://itsupplyandconsulting.co.th
            </a>
          </p>
          <p class="text-sm text-white mt-4">
            เวลาทําการ : จันทร์ - ศุกร์ 9.00น. ถึง 17.30น.
          </p>
        </div>
      </div>

      <!-- Enhanced Payment Section -->
      <div class="md:max-w-md lg:col-span-2">
        <h2 class="text-lg font-semibold mb-4 text-white flex items-center gap-2">
          <svg class="w-5 h-5 text-mred" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
          </svg>
          ช่องทางการชำระเงิน
        </h2>
        
        <div class="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10">
          <p class="text-xs text-gray-400 mb-3 uppercase tracking-wide">รองรับการชำระผ่าน</p>
          
          <div class="grid grid-cols-3 gap-3">
            <template v-for="(value, index) in bankImg" :key="index">
              <div class="group relative">
                <div class="bg-white rounded-lg p-2 flex items-center justify-center aspect-[4/2] overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-mred/20 hover:scale-105">
                  <NuxtImg 
                    :src="value" 
                    class="w-full h-full object-contain"
                    :alt="`Payment method ${index + 1}`"
                  />
                </div>
                <!-- Hover effect overlay -->
                <div class="absolute inset-0 bg-gradient-to-t from-mred/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg pointer-events-none"></div>
              </div>
            </template>
          </div>

          <div class="mt-4 pt-4 border-t border-white/10">
            <div class="flex items-center gap-2 text-xs text-gray-400">
              <svg class="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
              </svg>
              <span>ชำระเงินปลอดภัย 100%</span>
            </div>
          </div>
        </div>
      </div>

      <div class="md:max-w-md lg:col-span-2">
        <div>
          <p class="font-semibold tracking-wide text-white">Category</p>
          <div class="mt-2 space-y-2">
            <div
              v-for="value in menu"
              @click="navigateTo(value.to)"
              class="text-white transition-colors duration-300 hover:text-mred cursor-pointer"
            >
              {{ value.label }}
            </div>
          </div>
        </div>
      </div>
    </div>

    <div
      class="flex flex-col justify-between pt-5 pb-10 border-t border-white/10 sm:flex-row"
    >
      <p class="text-sm text-gray-400">
        © Copyright {{ new Date().getFullYear() }} IT Supply And Consulting
        Co., LTD
      </p>
    </div>
  </div>
</div>
</template>
