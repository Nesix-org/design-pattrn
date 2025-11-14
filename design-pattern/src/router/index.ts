import BranchingComponent from '@/pages/2-branching-component.vue'
import SlotsAndTemplateProps from '@/pages/3-slots-and-template-props.vue'
import FormComponentPattern from '@/pages/4-form-component-pattern.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', component: BranchingComponent },
    { path: '/slots-and-template-props', component: SlotsAndTemplateProps },
    { path: '/form-component-pattern', component: FormComponentPattern },
  ],
})

// Global error handler for navigation
router.onError((error) => {
  console.error('Router error:', error)
  // You could also show a toast notification here
})

export default router
