<script setup>
import { onMounted, reactive, ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useProductStore } from '../stores/productStore'
import { useCategoryStore } from '../stores/categoryStore'
import { validateProduct } from '../utils/validators'

const route = useRoute()
const router = useRouter()
const productStore = useProductStore()
const categoryStore = useCategoryStore()

const isEdit = computed(() => Boolean(route.params.id))
const errors = ref({})
const loadingData = ref(false)

const form = reactive({
  name: '',
  description: '',
  price: '',
  stock: '',
  category_id: '',
})

onMounted(async () => {
  categoryStore.fetchCategories()

  if (isEdit.value) {
    loadingData.value = true
    try {
      const product = await productStore.getProduct(route.params.id)
      form.name = product.name
      form.description = product.description ?? ''
      form.price = product.price
      form.stock = product.stock
      form.category_id = product.category_id
    } finally {
      loadingData.value = false
    }
  }
})

async function handleSubmit() {
  // Validación en frontend antes de enviar
  errors.value = validateProduct(form)
  if (Object.keys(errors.value).length) return

  const payload = {
    name: form.name.trim(),
    description: form.description.trim() || null,
    price: Number(form.price),
    stock: Number(form.stock),
    category_id: Number(form.category_id),
  }

  const ok = isEdit.value
    ? await productStore.updateProduct(route.params.id, payload)
    : await productStore.createProduct(payload)

  if (ok) router.push('/products')
}
</script>

<template>
  <div class="max-w-xl mx-auto">
    <h1 class="text-2xl font-bold text-gray-800 mb-6">
      {{ isEdit ? 'Editar Producto' : 'Nuevo Producto' }}
    </h1>

    <div v-if="loadingData" class="text-gray-500">Cargando producto...</div>

    <form v-else @submit.prevent="handleSubmit" class="bg-white rounded-xl shadow p-6 space-y-4">
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Nombre *</label>
        <input
          v-model="form.name"
          type="text"
          class="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          :class="errors.name ? 'border-red-400' : 'border-gray-300'"
          placeholder="Camiseta Overskull"
        />
        <p v-if="errors.name" class="text-red-500 text-xs mt-1">{{ errors.name }}</p>
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Descripción</label>
        <textarea
          v-model="form.description"
          rows="3"
          class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          placeholder="Camiseta negra edición limitada"
        ></textarea>
      </div>

      <div class="grid grid-cols-2 gap-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Precio (S/) *</label>
          <input
            v-model="form.price"
            type="number"
            step="0.01"
            class="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            :class="errors.price ? 'border-red-400' : 'border-gray-300'"
            placeholder="89.90"
          />
          <p v-if="errors.price" class="text-red-500 text-xs mt-1">{{ errors.price }}</p>
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Stock *</label>
          <input
            v-model="form.stock"
            type="number"
            class="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            :class="errors.stock ? 'border-red-400' : 'border-gray-300'"
            placeholder="50"
          />
          <p v-if="errors.stock" class="text-red-500 text-xs mt-1">{{ errors.stock }}</p>
        </div>
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Categoría *</label>
        <select
          v-model="form.category_id"
          class="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
          :class="errors.category_id ? 'border-red-400' : 'border-gray-300'"
        >
          <option value="" disabled>Selecciona una categoría</option>
          <option v-for="cat in categoryStore.categories" :key="cat.id" :value="cat.id">
            {{ cat.name }}
          </option>
        </select>
        <p v-if="errors.category_id" class="text-red-500 text-xs mt-1">{{ errors.category_id }}</p>
      </div>

      <div class="flex gap-3 pt-2">
        <button
          type="submit"
          :disabled="productStore.loading"
          class="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white px-5 py-2 rounded-lg font-medium"
        >
          {{ productStore.loading ? 'Guardando...' : (isEdit ? 'Actualizar' : 'Crear') }}
        </button>
        <RouterLink to="/products" class="px-5 py-2 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-50">
          Cancelar
        </RouterLink>
      </div>
    </form>
  </div>
</template>