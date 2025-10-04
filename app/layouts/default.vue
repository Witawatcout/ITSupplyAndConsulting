<template>
  <div class="flex flex-col min-h-screen">
    <!-- Navbar -->
    <Navbar />

    <!-- Content -->
    <main class="flex-1 px-3 flex flex-col">
      <slot />
    </main>

    <!-- Footer (จะถูกดันไปอยู่ล่างเสมอ) -->
    <Footer />
  </div>
</template>
