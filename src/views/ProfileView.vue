<script setup lang="ts">
import {computed, onMounted, ref} from 'vue'
import {useRouter} from 'vue-router'
import {useSignStore} from '@/stores/sign'

const sign = useSignStore()
const router = useRouter()

const embyServers = {
  dn42: {
    label: 'DN42',
    address: 'http://video.sorakand.dn42',
  },
  public: {
    label: '公网',
    address: 'https://video.emos.best',
  },
} as const

type EmbyServerNetwork = keyof typeof embyServers

const isRefreshing = ref(false)
const isPasswordDialogOpen = ref(false)
const isChangingPassword = ref(false)
const updatingSetting = ref<'showEmpty' | 'originalImage' | ''>('')
const activeServerNetwork = ref<EmbyServerNetwork>('dn42')
const copiedServerNetwork = ref<EmbyServerNetwork | ''>('')
const passwordInput = ref('')
const pageError = ref('')
const passwordError = ref('')
const passwordSuccess = ref('')

const fallbackAvatar = computed(() => sign.username.slice(0, 1).toUpperCase() || 'S')
const passwordText = computed(() => sign.user_password || '暂未设置')
const isPasswordTooLong = computed(() => passwordInput.value.length > 30)
const activeEmbyServer = computed(() => embyServers[activeServerNetwork.value])

onMounted(async () => {
  await refreshProfile()
})

async function refreshProfile() {
  if (!sign.user_token) {
    return
  }

  pageError.value = ''
  isRefreshing.value = true

  try {
    await sign.fetchUser()
  } catch (error) {
    pageError.value = error instanceof Error ? error.message : '获取用户信息失败'
  } finally {
    isRefreshing.value = false
  }
}

function openPasswordDialog() {
  passwordInput.value = sign.user_password || ''
  passwordError.value = ''
  passwordSuccess.value = ''
  isPasswordDialogOpen.value = true
}

function closePasswordDialog() {
  if (isChangingPassword.value) {
    return
  }

  isPasswordDialogOpen.value = false
}

function clearPasswordInput() {
  passwordInput.value = ''
  passwordError.value = ''
}

function selectServerNetwork(network: EmbyServerNetwork) {
  activeServerNetwork.value = network
}

async function copyServerAddress() {
  copiedServerNetwork.value = ''

  try {
    await navigator.clipboard.writeText(activeEmbyServer.value.address)
    copiedServerNetwork.value = activeServerNetwork.value

    window.setTimeout(() => {
      copiedServerNetwork.value = ''
    }, 1600)
  } catch (error) {
    pageError.value = '复制服务器地址失败，请手动复制'
  }
}

async function submitPassword() {
  passwordError.value = ''
  passwordSuccess.value = ''

  if (isPasswordTooLong.value) {
    passwordError.value = '密码最多 30 个字符'
    return
  }

  isChangingPassword.value = true

  try {
    await sign.changeEmbyPassword(passwordInput.value)
    passwordSuccess.value = '密码已更新'
    isPasswordDialogOpen.value = false
  } catch (error) {
    passwordError.value = error instanceof Error ? error.message : '修改密码失败'
  } finally {
    isChangingPassword.value = false
  }
}

async function toggleShowEmpty() {
  const nextValue = !sign.is_show_empty
  updatingSetting.value = 'showEmpty'
  pageError.value = ''

  try {
    await sign.updateShowEmpty(nextValue)
  } catch (error) {
    pageError.value = error instanceof Error ? error.message : '更新空媒体库显示设置失败'
  } finally {
    updatingSetting.value = ''
  }
}

async function toggleOriginalImage() {
  const nextValue = !sign.is_original_image
  updatingSetting.value = 'originalImage'
  pageError.value = ''

  try {
    await sign.updateOriginalImage(nextValue)
  } catch (error) {
    pageError.value = error instanceof Error ? error.message : '更新超清原画设置失败'
  } finally {
    updatingSetting.value = ''
  }
}

async function logout() {
  await sign.signOut()
  await router.replace({
    name: 'home',
  })
}
</script>

<template>
  <main class="min-h-screen overflow-hidden bg-[#06080f] text-white">
    <div
        class="fixed inset-0 bg-[radial-gradient(circle_at_18%_12%,rgba(34,211,238,0.2),transparent_28%),radial-gradient(circle_at_88%_4%,rgba(244,63,94,0.18),transparent_30%),radial-gradient(circle_at_50%_100%,rgba(132,204,22,0.12),transparent_34%)]"></div>
    <div
        class="fixed inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:64px_64px]"></div>

    <section class="relative z-10 mx-auto flex min-h-screen w-full max-w-6xl flex-col px-5 py-6 sm:px-8">
      <header class="flex items-center justify-between gap-4">
        <div>
          <p class="text-sm font-medium text-cyan-100/70">sorakand video</p>
          <h1 class="mt-1 text-3xl font-black sm:text-4xl">账户中心</h1>
        </div>
        <div class="flex items-center gap-3">
          <button
              class="rounded-lg border border-white/10 bg-white/10 px-4 py-2 text-sm font-bold text-white/80 transition hover:bg-white/15 disabled:cursor-wait disabled:opacity-60"
              type="button"
              :disabled="isRefreshing"
              @click="refreshProfile"
          >
            {{ isRefreshing ? '同步中' : '刷新' }}
          </button>
          <button
              class="rounded-lg border border-white/10 bg-white/10 px-4 py-2 text-sm font-bold text-white/80 transition hover:bg-white/15"
              type="button"
              @click="logout"
          >
            退出
          </button>
        </div>
      </header>

      <p v-if="pageError"
         class="mt-5 rounded-lg border border-rose-200/20 bg-rose-200/10 px-4 py-3 text-sm text-rose-100">
        {{ pageError }}
      </p>

      <div class="flex flex-1 flex-col gap-5 py-8">
        <section
            class="overflow-hidden rounded-lg border border-white/10 bg-white/10 shadow-[0_0_80px_rgba(34,211,238,0.16)] backdrop-blur-xl">
          <div class="grid gap-6 p-6 lg:grid-cols-[1fr_auto] lg:items-center lg:p-8">
            <div class="flex min-w-0 items-center gap-5">
              <img
                  v-if="sign.avatar"
                  :src="sign.avatar"
                  :alt="sign.username"
                  class="h-24 w-24 shrink-0 rounded-lg border border-white/15 object-cover"
              />
              <div v-else
                   class="grid h-24 w-24 shrink-0 place-items-center rounded-lg border border-cyan-200/20 bg-cyan-200/10 text-4xl font-black text-cyan-100">
                {{ fallbackAvatar }}
              </div>
              <div class="min-w-0">
                <p class="truncate text-3xl font-black sm:text-4xl">{{ sign.username || '未同步用户' }}</p>
                <p class="mt-2 max-w-xl text-sm leading-6 text-white/58">
                  已连接到 sorakand video。这里可以管理你的 Emby 登录信息和播放偏好。
                </p>
              </div>
            </div>
          </div>
        </section>

        <section class="grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
          <div class="space-y-5">
            <div class="rounded-lg border border-white/10 bg-white/10 p-5 backdrop-blur-xl">
              <div class="flex items-start justify-between gap-4">
                <div class="min-w-0">
                  <p class="text-sm font-bold text-white/50">Emby 服务器地址</p>
                  <p class="mt-2 text-sm leading-6 text-white/55">因兼容问题，暂只支持第三方客户端登录使用。</p>
                </div>
                <div class="grid shrink-0 grid-cols-2 rounded-lg border border-white/10 bg-black/20 p-1">
                  <button
                      class="rounded-md px-3 py-1.5 text-xs font-bold transition"
                      :class="activeServerNetwork === 'dn42' ? 'bg-cyan-200 text-slate-950 shadow-[0_0_20px_rgba(34,211,238,0.22)]' : 'text-white/58 hover:bg-white/10 hover:text-white'"
                      type="button"
                      @click="selectServerNetwork('dn42')"
                  >
                    DN42
                  </button>
                  <button
                      class="rounded-md px-3 py-1.5 text-xs font-bold transition"
                      :class="activeServerNetwork === 'public' ? 'bg-cyan-200 text-slate-950 shadow-[0_0_20px_rgba(34,211,238,0.22)]' : 'text-white/58 hover:bg-white/10 hover:text-white'"
                      type="button"
                      @click="selectServerNetwork('public')"
                  >
                    公网
                  </button>
                </div>
              </div>

              <button
                  class="mt-5 w-full rounded-lg border border-white/10 bg-black/20 p-4 text-left transition hover:border-cyan-100/30 hover:bg-cyan-200/10"
                  type="button"
                  @click="copyServerAddress"
              >
                <span class="flex items-center justify-between gap-4">
                  <span class="text-xs font-bold text-white/40">{{ activeEmbyServer.label }} 访问地址</span>
                  <span class="shrink-0 text-xs font-bold text-cyan-100/70">
                    {{ copiedServerNetwork === activeServerNetwork ? '已复制' : '点击复制' }}
                  </span>
                </span>
                <span class="mt-2 block break-all text-xl font-black text-cyan-100">{{ activeEmbyServer.address }}</span>
              </button>
            </div>

            <div class="rounded-lg border border-white/10 bg-white/10 p-5 backdrop-blur-xl">
              <p class="text-sm font-bold text-white/50">Emby 用户名</p>
              <p class="mt-3 break-all text-xl font-black">{{ sign.username || '未同步' }}</p>
            </div>

            <button
                class="w-full rounded-lg border border-cyan-200/20 bg-cyan-200/10 p-5 text-left shadow-[0_0_44px_rgba(34,211,238,0.12)] transition hover:border-cyan-100/40 hover:bg-cyan-200/15"
                type="button"
                @click="openPasswordDialog"
            >
              <span class="flex items-center justify-between gap-4">
                <span class="text-sm font-bold text-cyan-100/70">Emby 登录密码</span>
                <span
                    class="rounded-lg border border-cyan-100/20 bg-cyan-100/10 px-3 py-1 text-xs font-bold text-cyan-100">修改</span>
              </span>
              <span class="mt-3 block break-all text-xl font-black text-white">{{ passwordText }}</span>
            </button>
          </div>

          <div class="flex h-full flex-col rounded-lg border border-white/10 bg-white/10 p-5 backdrop-blur-xl">
            <div class="mb-5">
              <p class="text-sm font-bold text-white/50">播放偏好</p>
              <h2 class="mt-1 text-2xl font-black">媒体库与画质</h2>
            </div>

            <div class="grid flex-1 grid-rows-2">
              <button
                  class="grid min-h-28 w-full grid-cols-[minmax(0,1fr)_3.5rem] items-center gap-5 border-b border-white/10 py-5 text-left transition hover:text-cyan-100 disabled:cursor-wait disabled:opacity-70"
                  type="button"
                  :disabled="Boolean(updatingSetting)"
                  @click="toggleShowEmpty"
              >
                <span class="min-w-0">
                  <span class="block text-base font-black">是否显示空媒体资源</span>
                  <span class="mt-1 block text-sm leading-6 text-white/48">可以当个海报墙看呀</span>
                </span>
                <span
                    class="relative h-8 w-14 shrink-0 rounded-full border transition"
                    :class="sign.is_show_empty ? 'border-cyan-200/40 bg-cyan-200/30' : 'border-white/15 bg-black/30'"
                >
                  <span
                      class="absolute top-1 h-6 w-6 rounded-full bg-white transition"
                      :class="sign.is_show_empty ? 'left-7' : 'left-1'"
                  ></span>
                </span>
              </button>

              <button
                  class="grid min-h-28 w-full grid-cols-[minmax(0,1fr)_3.5rem] items-center gap-5 py-5 text-left transition hover:text-lime-100 disabled:cursor-wait disabled:opacity-70"
                  type="button"
                  :disabled="Boolean(updatingSetting)"
                  @click="toggleOriginalImage"
              >
                <span class="min-w-0">
                  <span class="block text-base font-black">是否开启超清原画</span>
                  <span class="mt-1 block text-sm leading-6 text-white/48">原来海报还可以这么清晰</span>
                </span>
                <span
                    class="relative h-8 w-14 shrink-0 rounded-full border transition"
                    :class="sign.is_original_image ? 'border-lime-200/40 bg-lime-200/30' : 'border-white/15 bg-black/30'"
                >
                  <span
                      class="absolute top-1 h-6 w-6 rounded-full bg-white transition"
                      :class="sign.is_original_image ? 'left-7' : 'left-1'"
                  ></span>
                </span>
              </button>
            </div>
          </div>

          <p v-if="passwordSuccess"
             class="rounded-lg border border-lime-200/20 bg-lime-200/10 px-4 py-3 text-sm text-lime-100">
            {{ passwordSuccess }}
          </p>
        </section>
      </div>
    </section>

    <div v-if="isPasswordDialogOpen"
         class="fixed inset-0 z-50 grid place-items-center bg-black/70 px-5 backdrop-blur-sm"
         @click.self="closePasswordDialog">
      <form
          class="w-full max-w-md rounded-lg border border-white/10 bg-[#101620] p-6 shadow-[0_0_80px_rgba(34,211,238,0.18)]"
          @submit.prevent="submitPassword">
        <div class="flex items-start justify-between gap-5">
          <div>
            <h2 class="text-2xl font-black">修改 Emby 密码</h2>
            <p class="mt-2 text-sm text-white/55">密码最多 30 个字符。</p>
          </div>
          <button
              class="rounded-lg border border-white/10 bg-white/10 px-3 py-2 text-sm font-bold text-white/70 transition hover:bg-white/15"
              type="button"
              @click="closePasswordDialog"
          >
            关闭
          </button>
        </div>

        <label class="mt-6 block">
          <span class="text-sm font-bold text-white/55">新密码</span>
          <span class="relative mt-2 block">
            <input
                v-model="passwordInput"
                class="h-12 w-full rounded-lg border border-white/10 bg-black/30 py-0 pl-4 pr-20 text-base font-bold text-white outline-none transition focus:border-cyan-200/60"
                maxlength="30"
                type="text"
                autocomplete="new-password"
            />
            <button
                v-if="passwordInput"
                class="absolute right-2 top-1/2 h-8 -translate-y-1/2 rounded-lg border border-white/10 bg-white/10 px-3 text-xs font-bold text-white/70 transition hover:bg-white/15 hover:text-white"
                type="button"
                @click="clearPasswordInput"
            >
              清空
            </button>
          </span>
        </label>

        <div class="mt-3 flex items-center justify-between text-sm">
          <span class="text-white/45">{{ passwordInput.length }}/30</span>
          <span v-if="isPasswordTooLong" class="text-rose-100">密码最多 30 个字符</span>
        </div>

        <p v-if="passwordError"
           class="mt-4 rounded-lg border border-rose-200/20 bg-rose-200/10 px-4 py-3 text-sm text-rose-100">
          {{ passwordError }}
        </p>

        <button
            class="mt-6 h-12 w-full rounded-lg bg-cyan-300 px-5 text-base font-black text-slate-950 shadow-[0_0_34px_rgba(34,211,238,0.32)] transition hover:bg-white disabled:cursor-wait disabled:opacity-70"
            type="submit"
            :disabled="isChangingPassword || isPasswordTooLong"
        >
          {{ isChangingPassword ? '提交中' : '确认修改' }}
        </button>
      </form>
    </div>
  </main>
</template>
