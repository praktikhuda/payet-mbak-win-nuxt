<script setup>
import { publicMenus, contactInfo, createWaLink } from "~/configs/menus";
const open = ref(false);
const route = useRoute();
watch(() => route.path, () => (open.value = false));
const isActive = (p) => (p === "/" ? route.path === "/" : route.path.startsWith(p));
</script>

<template>
  <header class="sticky top-0 z-40 bg-base-200/90 backdrop-blur border-b border-base-300">
    <nav class="mx-auto max-w-6xl flex items-center justify-between px-4 h-16" aria-label="Navigasi utama">
      <NuxtLink to="/" :aria-label="contactInfo.brand" class="flex items-center">
        <img src="/images/brand/logo-lockup.png" :alt="contactInfo.brand" width="500" height="136" class="h-10 w-auto" />
      </NuxtLink>
      <ul class="hidden lg:flex items-center gap-1">
        <li v-for="menu in publicMenus" :key="menu.path">
          <NuxtLink
            :to="menu.path"
            class="px-3 py-2 rounded-full text-sm font-medium hover:bg-base-100"
            :class="isActive(menu.path) ? 'bg-base-100 border border-base-300 font-bold' : 'text-base-content/70'"
          >{{ menu.title }}</NuxtLink>
        </li>
      </ul>
      <a :href="createWaLink()" target="_blank" rel="noopener" class="hidden lg:inline-flex btn btn-primary border-none btn-sm rounded-full">Konsultasi WhatsApp</a>
      <button class="lg:hidden btn btn-ghost border-none btn-sm" :aria-expanded="open" aria-controls="menu-mobile" @click="open = !open">
        {{ open ? "Tutup" : "Menu" }}
      </button>
    </nav>
    <div v-show="open" id="menu-mobile" class="lg:hidden border-t border-base-300 bg-base-100 px-4 py-3">
      <ul class="flex flex-col gap-1">
        <li v-for="menu in publicMenus" :key="menu.path">
          <NuxtLink :to="menu.path" class="block px-3 py-2 rounded-xl" :class="isActive(menu.path) ? 'bg-base-200 font-bold' : ''">{{ menu.title }}</NuxtLink>
        </li>
      </ul>
      <a :href="createWaLink()" target="_blank" rel="noopener" class="btn btn-primary border-none btn-block rounded-full mt-3">Konsultasi WhatsApp</a>
    </div>
  </header>
</template>
