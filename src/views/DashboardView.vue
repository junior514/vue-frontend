<script setup>
import { onMounted, computed } from 'vue'
import { useProductStore } from '../stores/productStore'
import { useCategoryStore } from '../stores/categoryStore'
import AppSpinner from '../components/ui/AppSpinner.vue'

const productStore = useProductStore()
const categoryStore = useCategoryStore()

onMounted(() => {
  productStore.fetchProducts()
  categoryStore.fetchCategories()
})

const totalStock = computed(() =>
  productStore.products.reduce((sum, p) => sum + p.stock, 0)
)

const inventoryValue = computed(() =>
  productStore.products.reduce((sum, p) => sum + p.price * p.stock, 0)
)
</script>

<template>
  <div>
    <h1 class="text-2xl font-bold text-gray-800 mb-6">Dashboard</h1>

    <AppSpinner v-if="productStore.loading || categoryStore.loading" />

    <div v-else class="grid md:grid-cols-4 gap-4">
      <div class="bg-white rounded-xl shadow p-5">
        <p class="text-sm text-gray-500">Productos</p>
        <p class="text-3xl font-bold text-indigo-600">{{ productStore.products.length }}</p>
      </div>
      <div class="bg-white rounded-xl shadow p-5">
        <p class="text-sm text-gray-500">Categorías</p>
        <p class="text-3xl font-bold text-indigo-600">{{ categoryStore.categories.length }}</p>
      </div>
      <div class="bg-white rounded-xl shadow p-5">
        <p class="text-sm text-gray-500">Stock total</p>
        <p class="text-3xl font-bold text-indigo-600">{{ totalStock }}</p>
      </div>
      <div class="bg-white rounded-xl shadow p-5">
        <p class="text-sm text-gray-500">Valor inventario</p>
        <p class="text-3xl font-bold text-indigo-600">S/ {{ inventoryValue.toFixed(2) }}</p>
      </div>
    </div>

    <div class="mt-8 grid md:grid-cols-2 gap-4">
      <RouterLink
        to="/products/create"
        class="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl p-6 text-center font-medium"
      >
        + Crear nuevo producto
      </RouterLink>
      <RouterLink
        to="/categories"
        class="bg-white hover:bg-gray-50 border border-gray-200 text-gray-700 rounded-xl p-6 text-center font-medium"
      >
        Gestionar categorías
      </RouterLink>
    </div>
  </div>
</template>