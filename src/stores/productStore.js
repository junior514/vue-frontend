import { defineStore } from 'pinia'
import { ref } from 'vue'
import { productService } from '../services/productService'
import { useToastStore } from './toastStore'

export const useProductStore = defineStore('products', () => {
  const products = ref([])
  const loading = ref(false)
  const error = ref(null)

  const toast = useToastStore()

  async function fetchProducts() {
    loading.value = true
    error.value = null
    try {
      const { data } = await productService.getAll()
      products.value = data.data
    } catch (e) {
      error.value = 'No se pudieron cargar los productos'
    } finally {
      loading.value = false
    }
  }

  async function createProduct(payload) {
    loading.value = true
    try {
      const { data } = await productService.create(payload)
      toast.success(data.message)
      return true
    } catch (e) {
      return false
    } finally {
      loading.value = false
    }
  }

  async function updateProduct(id, payload) {
    loading.value = true
    try {
      const { data } = await productService.update(id, payload)
      toast.success(data.message)
      return true
    } catch (e) {
      return false
    } finally {
      loading.value = false
    }
  }

  async function deleteProduct(id) {
    loading.value = true
    try {
      const { data } = await productService.delete(id)
      toast.success(data.message)
      await fetchProducts()
      return true
    } catch (e) {
      return false
    } finally {
      loading.value = false
    }
  }

  async function getProduct(id) {
    const { data } = await productService.getById(id)
    return data.data
  }

  return { products, loading, error, fetchProducts, createProduct, updateProduct, deleteProduct, getProduct }
})