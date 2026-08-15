import { defineStore } from 'pinia'
import { ref } from 'vue'
import { categoryService } from '../services/categoryService'
import { useToastStore } from './toastStore'

export const useCategoryStore = defineStore('categories', () => {
  const categories = ref([])
  const loading = ref(false)
  const error = ref(null)

  const toast = useToastStore()

  async function fetchCategories() {
    loading.value = true
    error.value = null
    try {
      const { data } = await categoryService.getAll()
      categories.value = data.data
    } catch (e) {
      error.value = 'No se pudieron cargar las categorías'
    } finally {
      loading.value = false
    }
  }

  async function createCategory(payload) {
    loading.value = true
    try {
      const { data } = await categoryService.create(payload)
      toast.success(data.message)
      await fetchCategories()
      return true
    } catch (e) {
      return false
    } finally {
      loading.value = false
    }
  }

  async function deleteCategory(id) {
    loading.value = true
    try {
      const { data } = await categoryService.delete(id)
      toast.success(data.message)
      await fetchCategories()
      return true
    } catch (e) {
      return false
    } finally {
      loading.value = false
    }
  }

  return { categories, loading, error, fetchCategories, createCategory, deleteCategory }
})