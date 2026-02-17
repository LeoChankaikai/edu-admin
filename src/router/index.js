import { createRouter, createWebHistory } from 'vue-router'
import Layout from '../layout/Layout.vue'

const routes = [
    {
        path: '/',
        component: Layout,
        redirect: '/course',
        children: [
            {
                path: '/course',
                name: 'CourseManagement',
                component: () => import('../views/CourseManagement.vue'),
                meta: { title: '课程管理' }
            },
            {
                path: '/category',
                name: 'CategoryManagement',
                component: () => import('../views/CategoryManagement.vue'),
                meta: { title: '分类管理' }
            }
        ]
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router
