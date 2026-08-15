<script setup>
import AppToast from './components/ui/AppToast.vue'
</script>

<template>
  <div class="min-h-screen bg-gray-100">
    <nav class="bg-indigo-700 text-white shadow-md">
      <div class="max-w-6xl mx-auto px-4 py-3 flex items-center gap-6">
        <span class="font-bold text-lg">🛍 Gestión de Productos</span>
        <RouterLink to="/" class="hover:text-indigo-200" active-class="font-semibold underline">Dashboard</RouterLink>
        <RouterLink to="/products" class="hover:text-indigo-200" active-class="font-semibold underline">Productos</RouterLink>
        <RouterLink to="/categories" class="hover:text-indigo-200" active-class="font-semibold underline">Categorías</RouterLink>
      </div>
    </nav>

    <main class="max-w-6xl mx-auto px-4 py-8">
      <RouterView />
    </main>

    <AppToast />
  </div>
</template>