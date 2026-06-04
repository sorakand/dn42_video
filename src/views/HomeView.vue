<script setup lang="ts">
function login() {
  window.location.href = `/api/sign?state=dn42`
}
</script>

<template>
  <main class="relative min-h-screen overflow-hidden bg-[#05070d] text-white">
    <div
        class="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(34,211,238,0.3),transparent_30%),radial-gradient(circle_at_82%_18%,rgba(244,63,94,0.24),transparent_28%),radial-gradient(circle_at_52%_86%,rgba(132,204,22,0.18),transparent_30%)]"></div>
    <div
        class="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(circle_at_center,black,transparent_78%)]"></div>
    <div
        class="absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-300/15 shadow-[0_0_130px_rgba(34,211,238,0.24)]"></div>
    <div
        class="absolute left-[12%] top-[18%] h-2 w-2 rounded-full bg-cyan-200 shadow-[0_0_32px_8px_rgba(103,232,249,0.55)]"></div>
    <div
        class="absolute right-[18%] top-[28%] h-2 w-2 rounded-full bg-rose-200 shadow-[0_0_28px_7px_rgba(251,113,133,0.5)]"></div>
    <div
        class="absolute bottom-[22%] left-[28%] h-2 w-2 rounded-full bg-lime-200 shadow-[0_0_26px_7px_rgba(190,242,100,0.45)]"></div>

    <section class="relative z-10 mx-auto flex min-h-screen w-full max-w-7xl flex-col px-5 py-6 sm:px-8 lg:px-10">
      <nav class="flex items-center justify-between text-sm text-white/70">
        <div class="flex items-center gap-3">
          <div
              class="grid h-9 w-9 place-items-center rounded-lg border border-white/15 bg-white/10 shadow-[0_0_24px_rgba(34,211,238,0.25)]">
            <span class="text-sm font-black text-cyan-100">S</span>
          </div>
          <span class="font-medium tracking-wide">DN42 / SORAKAND</span>
        </div>

        <a
            class="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-bold text-cyan-100 transition hover:border-cyan-100/30 hover:bg-cyan-100/10"
            href="https://sorakand.dn42/"
        >
          主页
        </a>
      </nav>

      <div class="grid flex-1 items-center gap-10 py-10 lg:grid-cols-[1.05fr_0.95fr]">
        <div class="max-w-3xl">
          <p class="mb-5 inline-flex rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm font-medium text-cyan-100 shadow-[0_0_28px_rgba(34,211,238,0.12)]">
            基于 emos 的公益视频站
          </p>
          <h1 class="text-5xl font-black leading-[0.96] tracking-normal text-white sm:text-7xl lg:text-8xl">
            欢迎来到
            <span class="block bg-gradient-to-r from-cyan-200 via-white to-rose-200 bg-clip-text text-transparent">sorakand 的 video 站</span>
          </h1>
          <p class="mt-7 max-w-2xl text-lg leading-8 text-white/68 sm:text-xl">
            点击登录即可开始。授权完成将自动进入个人中心。
          </p>

          <div class="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <button
                class="group relative inline-flex h-14 items-center justify-center overflow-hidden rounded-lg bg-cyan-300 px-8 text-base font-black text-slate-950 shadow-[0_0_38px_rgba(34,211,238,0.42)] transition hover:-translate-y-0.5 hover:bg-white focus:outline-none focus:ring-4 focus:ring-cyan-200/35"
                type="button"
                @click="login"
            >
              <span
                  class="absolute inset-y-0 -left-1/2 w-1/2 skew-x-[-24deg] bg-white/70 opacity-0 blur-sm transition duration-700 group-hover:left-[125%] group-hover:opacity-100"></span>
              <span class="relative">点击登录</span>
            </button>
          </div>
        </div>

        <div class="relative mx-auto aspect-square w-full max-w-[31rem]">
          <div class="absolute inset-4 rounded-full border border-white/10"></div>
          <div class="absolute inset-12 rounded-full border border-cyan-300/20"></div>
          <div class="absolute inset-24 rounded-full border border-rose-300/20"></div>
          <div
              class="absolute inset-0 animate-[spin_18s_linear_infinite] rounded-full border border-transparent border-t-cyan-200/80 border-r-cyan-200/20"></div>
          <div
              class="absolute inset-10 animate-[spin_24s_linear_infinite_reverse] rounded-full border border-transparent border-b-rose-200/70 border-l-rose-200/20"></div>
          <div
              class="absolute inset-1/2 grid h-40 w-40 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-2xl border border-white/15 bg-white/10 shadow-[0_0_80px_rgba(34,211,238,0.32)] backdrop-blur-xl">
            <div class="text-center">
              <div class="text-4xl font-black text-white">EMOS</div>
              <div class="mt-2 text-xs uppercase tracking-[0.28em] text-cyan-100/70">携手共建的公益服</div>
            </div>
          </div>
          <div
              class="absolute left-4 top-24 rounded-lg border border-white/10 bg-black/30 px-4 py-3 text-sm text-white/70 backdrop-blur">
            <span class="block font-bold text-cyan-100">OAuth</span>
            通过 soby 一键授权登陆
          </div>
          <div
              class="absolute bottom-20 right-2 rounded-lg border border-white/10 bg-black/30 px-4 py-3 text-sm text-white/70 backdrop-blur">
            <span class="block font-bold text-lime-100">EMYA</span>
            兼容 EMBY 的服务端
          </div>
        </div>
      </div>
    </section>
  </main>
</template>
