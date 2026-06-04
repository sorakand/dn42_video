import {createRouter, createWebHistory} from 'vue-router'
import AuthCallbackView from '@/views/AuthCallbackView.vue'
import HomeView from '@/views/HomeView.vue'
import ProfileView from '@/views/ProfileView.vue'
import {useSignStore} from '@/stores/sign'

const router = createRouter({
    history: createWebHistory(),
    routes: [
        {
            path: '/',
            name: 'home',
            component: HomeView,
        },
        {
            path: '/callback',
            name: 'auth-callback',
            component: AuthCallbackView,
        },
        {
            path: '/center',
            name: 'center',
            component: ProfileView,
            meta: {
                requiresAuth: true,
            },
        },
        {
            path: '/:pathMatch(.*)*',
            redirect: '/',
        },
    ],
})

router.beforeEach((to) => {
    const sign = useSignStore()

    if (to.meta.requiresAuth && !sign.isSignedIn) {
        return {
            name: 'home',
        }
    }

    if (to.name === 'home' && sign.isSignedIn) {
        return {
            name: 'center',
        }
    }

    return true
})

export default router
