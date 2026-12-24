import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

// Keep the established single-page editorial composition; section routes make
// navigation addressable without changing the layout or requiring server rewrites.
export const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', name: 'home', component: HomeView, meta: { section: 'home' } },
    { path: '/members', name: 'members', component: HomeView, meta: { section: 'members' } },
    { path: '/collection', name: 'collection', component: HomeView, meta: { section: 'collection' } },
    { path: '/gallery', name: 'gallery', component: HomeView, meta: { section: 'gallery' } },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition
    const section = String(to.meta.section ?? 'home')
    if (section === 'home') return { top: 0, behavior: 'smooth' }
    return { el: `#${section}`, top: 0, behavior: 'smooth' }
  },
})
