<script setup>
import { onMounted, reactive, ref } from 'vue'
import { useCategoryStore } from '../stores/categoryStore'
import { validateCategory } from '../utils/validators'
import AppSpinner from '../components/ui/AppSpinner.vue'

const store = useCategoryStore()
const errors = ref({})
const confirmId = ref(null)

const form = reactive({ name: '', description: '' })

onMounted(() => {
  store.fetchCategories()
})

async function handleSubmit() {
  errors.value = validateCategory(form)
  if (Object.keys(errors.value).length) return

  const ok = await store.createCategory({
    name: form.name.trim(),
    description: form.description.trim() || null,
  })

  if (ok) {
    form.name = ''
    form.description = ''
  }
}

async function handleDelete(id) {
  await store.deleteCategory(id)
  confirmId.value = null
}
</script>

<template>
  <div class="grid md:grid-cols-3 gap-6">
    <!-- Formulario de nueva categoría -->
    <div class="md:col-span-1">
      <h1 class="text-2xl font-bold text-gray-800 mb-4">Categorías</h1>
      <form @submit.prevent="handleSubmit" class="bg-white rounded-xl shadow p-5 space-y-3">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Nombre *</label>
          <input
            v-model="form.name"
            type="text"
            class="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            :class="errors.name ? 'border-red-400' : 'border-gray-300'"
            placeholder="Camisetas"
          />
          <p v-if="errors.name" class="text-red-500 text-xs mt-1">{{ errors.name }}</p>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Descripción</label>
          <input
            v-model="form.description"
            type="text"
            class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="Descripción breve"
          />
        </div>
        <button
          type="submit"
          :disabled="store.loading"
          class="w-full bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white py-2 rounded-lg text-sm font-medium"
        >
          {{ store.loading ? 'Guardando...' : 'Agregar Categoría' }}
        </button>
      </form>
    </div>

    <!-- Listado -->
    <div class="md:col-span-2">
      <AppSpinner v-if="store.loading && !store.categories.length" />

      <div v-else-if="store.error" class="bg-red-100 border border-red-300 text-red-700 px-4 py-3 rounded-lg">
        {{ store.error }}
      </div>

      <div v-else class="bg-white rounded-xl shadow divide-y divide-gray-100">
        <div
          v-for="cat in store.categories"
          :key="cat.id"
          class="flex items-center justify-between px-5 py-4"
        >
          <div>
            <p class="font-medium text-gray-800">{{ cat.name }}</p>
            <p class="text-sm text-gray-500">{{ cat.description ?? 'Sin descripción' }}</p>
          </div>
          <div class="flex items-center gap-3">
            <span class="text-xs bg-indigo-100 text-indigo-700 px-2 py-1 rounded-full">
              {{ cat.products_count ?? 0 }} productos
            </span>
            <button
              v-if="confirmId !== cat.id"
              @click="confirmId = cat.id"
              class="text-red-500 hover:text-red-700 text-sm font-medium"
            >
              Eliminar
            </button>
            <template v-else>
              <button @click="handleDelete(cat.id)" class="text-white bg-red-600 px-2 py-1 rounded text-xs">
                Confirmar
              </button>
              <button @click="confirmId = null" class="text-gray-500 text-xs">Cancelar</button>
            </template>
          </div>
        </div>
        <p v-if="!store.categories.length" class="text-gray-500 text-center py-10">
          No hay categorías registradas.
        </p>
      </div>
    </div>
  </div>
</template>