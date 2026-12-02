import {createRouter, createWebHistory} from 'vue-router'

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/',
            name: 'Admin',
            component: () => import('../pages/AdminPage.vue'),
            props: true,
            children: [
                {
                    path: '',
                    name: 'Home',
                    component: () => import('../pages/admin/HomePage.vue'),
                },
                {
                    path: 'alert',
                    name: 'Alert',
                    component: () => import('../pages/admin/AlertPage.vue'),
                },
                {
                    path: 'node',
                    name: 'Node',
                    component: () => import('../pages/admin/NodePage.vue'),
                },
                {
                    path: 'network',
                    name: 'Network',
                    component: () => import('../pages/admin/NetworkPage.vue'),
                },
                {
                    path: 'virtual',
                    name: 'Virtual',
                    component: () => import('../pages/admin/VirtualPage.vue'),
                },
                {
                    path: 'user',
                    name: 'User',
                    component: () => import('../pages/admin/UserManagementPage.vue'),
                }
            ]
        },
        {
            path: '/auth',
            name: 'Login',
            component: () => import('../layouts/AuthLayout.vue'),
            children: [
                {path: 'login', component: () => import('../pages/LoginPage.vue')}
            ]
        }
    ],
})

router.afterEach(async (to, from, next) => {

})

export default router
