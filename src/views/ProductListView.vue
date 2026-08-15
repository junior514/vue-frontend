<script setup>
import { onMounted, ref } from 'vue'
import { useProductStore } from '../stores/productStore'
import AppSpinner from '../components/ui/AppSpinner.vue'

const store = useProductStore()
const confirmId = ref(null)

onMounted(() => {
  store.fetchProducts()
})

async function handleDelete(id) {
  await store.deleteProduct(id)
  confirmId.value = null
}
</script>

<template>
  <div>
    <div class="flex items-center justify-between mb-6">
      <h1 class="text-2xl font-bold text-gray-800">Productos</h1>
      <RouterLink
        to="/products/create"
        class="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium"
      >
        + Nuevo Producto
      </RouterLink>
    </div>

    <!-- Estado: cargando -->
    <AppSpinner v-if="store.loading" />

    <!-- Estado: error -->
    <div v-else-if="store.error" class="bg-red-100 border border-red-300 text-red-700 px-4 py-3 rounded-lg">
      {{ store.error }}
    </div>

    <!-- Estado: éxito -->
    <div v-else-if="store.products.length" class="bg-white rounded-xl shadow overflow-hidden">
      <table class="w-full text-sm">
        <thead class="bg-gray-50 text-gray-600 text-left">
          <tr>
            <th class="px-4 py-3">Nombre</th>
            <th class="px-4 py-3">Categoría</th>
            <th class="px-4 py-3">Precio</th>
            <th class="px-4 py-3">Stock</th>
            <th class="px-4 py-3 text-right">Acciones</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-100">
          <tr v-for="product in store.products" :key="product.id" class="hover:bg-gray-50">
            <td class="px-4 py-3 font-medium text-gray-800">{{ product.name }}</td>
            <td class="px-4 py-3 text-gray-500">{{ product.category?.name ?? '—' }}</td>
            <td class="px-4 py-3">S/ {{ product.price.toFixed(2) }}</td>
            <td class="px-4 py-3">
              <span
                class="px-2 py-1 rounded-full text-xs font-medium"
                :class="product.stock > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'"
              >
                {{ product.stock }}
              </span>
            </td>
            <td class="px-4 py-3 text-right space-x-2">
              <RouterLink
                :to="`/products/${product.id}/edit`"
                class="text-indigo-600 hover:text-indigo-800 font-medium"
              >
                Editar
              </RouterLink>
              <button
                v-if="confirmId !== product.id"
                @click="confirmId = product.id"
                class="text-red-500 hover:text-red-700 font-medium"
              >
                Eliminar
              </button>
              <template v-else>
                <button @click="handleDelete(product.id)" class="text-white bg-red-600 px-2 py-1 rounded text-xs">
                  Confirmar
                </button>
                <button @click="confirmId = null" class="text-gray-500 text-xs">Cancelar</button>
              </template>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Estado: vacío -->
    <p v-else class="text-gray-500 text-center py-12">No hay productos registrados.</p>
  </div>
</template>