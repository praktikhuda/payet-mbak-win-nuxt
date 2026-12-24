<script setup>
import { publicMenus, contactInfo } from "~/configs/menus";
</script>

<template>
  <footer class="bg-neutral text-neutral-content mt-16">
    <div class="mx-auto max-w-6xl px-4 py-12 grid gap-8 md:grid-cols-3">
      <div>
        <img src="/images/brand/logo-lockup-cream.png" :alt="contactInfo.brand" width="500" height="136" loading="lazy" class="h-12 w-auto" />
        <p class="mt-2 text-sm text-neutral-content/70">Jasa payet &amp; manik tangan berstandar butik.</p>
      </div>
      <ul class="space-y-2 text-sm">
        <li v-for="menu in publicMenus" :key="menu.path">
          <NuxtLink :to="menu.path" class="hover:underline">{{ menu.title }}</NuxtLink>
        </li>
      </ul>
      <div class="text-sm space-y-2 text-neutral-content/80">
        <p>{{ contactInfo.city }}</p>
        <p>{{ contactInfo.operationalHours }}</p>
        <p>Instagram: @{{ contactInfo.instagram }}</p>
        <p>TikTok: @{{ contactInfo.tiktok }}</p>
      </div>
    </div>
    <div class="border-t border-neutral-content/20 py-4 text-center text-xs text-neutral-content/60">
      © 2026 Payet Mbak Win. Hak Cipta Dilindungi.
    </div>
  </footer>
</template>
