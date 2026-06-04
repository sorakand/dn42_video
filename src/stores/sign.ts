import {computed, ref} from 'vue'
import {defineStore} from 'pinia'

type UserProfile = {
    username: string
    avatar: string | null
    password: string | null
    is_show_empty: boolean
    is_original_image: boolean
}

export const useSignStore = defineStore(
    'sign',
    () => {
        const username = ref('')
        const avatar = ref<string | null>(null)
        const user_token = ref('')
        const user_password = ref<string | null>(null)
        const is_show_empty = ref(true)
        const is_original_image = ref(false)

        const isSignedIn = computed(() => Boolean(user_token.value))

        function setToken(token: string) {
            user_token.value = token
        }

        function setProfile(profile: UserProfile) {
            username.value = profile.username
            avatar.value = profile.avatar
            user_password.value = profile.password
            is_show_empty.value = profile.is_show_empty
            is_original_image.value = profile.is_original_image
        }

        async function fetchUser() {
            const {default: api} = await import('@/utils/ky')
            const profile = await api.get('api/user').json<UserProfile>()
            setProfile(profile)
            return profile
        }

        async function signOut() {
            username.value = ''
            avatar.value = null
            user_token.value = ''
            user_password.value = null
            is_show_empty.value = true
            is_original_image.value = false
        }

        async function changeEmbyPassword(password: string) {
            const {default: api} = await import('@/utils/ky')
            await api.put('api/user/passwordReset', {
                searchParams: {
                    password,
                },
            })
            user_password.value = password
        }

        async function updateShowEmpty(value: boolean) {
            const {default: api} = await import('@/utils/ky')
            await api.put('api/user/showEmpty', {
                json: {
                    is_show_empty: value,
                },
            })
            is_show_empty.value = value
        }

        async function updateOriginalImage(value: boolean) {
            const {default: api} = await import('@/utils/ky')
            await api.put('api/user/originalImage', {
                json: {
                    is_original_image: value,
                },
            })
            is_original_image.value = value
        }

        return {
            username,
            avatar,
            user_token,
            user_password,
            is_show_empty,
            is_original_image,
            isSignedIn,
            setToken,
            setProfile,
            fetchUser,
            signOut,
            changeEmbyPassword,
            updateShowEmpty,
            updateOriginalImage,
        }
    },
    {
        persist: true,
    },
)

export default useSignStore
