import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'dashboard', component: () => import('../views/DashboardView.vue') },
    { path: '/products', name: 'products', component: () => import('../views/ProductListView.vue') },
    { path: '/products/create', name: 'product-create', component: () => import('../views/ProductFormView.vue') },
    { path: '/products/:id/edit', name: 'product-edit', component: () => import('../views/ProductFormView.vue') },
    { path: '/categories', name: 'categories', component: () => import('../views/CategoryListView.vue') },
  ],
})

export default router