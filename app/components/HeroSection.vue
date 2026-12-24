<script setup>
import { hero } from "~/data/content";
import { createWaLink } from "~/configs/menus";
</script>

<template>
  <section class="mx-auto max-w-6xl px-4 py-12 md:py-20 grid gap-10 md:grid-cols-2 items-center">
    <div>
      <span class="badge bg-secondary text-secondary-content border-none px-3 py-1 font-medium">{{ hero.badge }}</span>
      <h1 class="mt-5 text-3xl md:text-5xl font-bold leading-tight tracking-tight">{{ hero.headline }}</h1>
      <p class="mt-5 text-base-content/70 leading-relaxed">{{ hero.sub }}</p>
      <div class="mt-8 flex flex-wrap gap-3">
        <a :href="createWaLink()" target="_blank" rel="noopener" class="btn btn-primary border-none rounded-full shadow-sm hover:shadow-md transition-all">Konsultasi Desain Gratis</a>
        <NuxtLink to="/portofolio" class="btn btn-secondary border-none rounded-full shadow-sm hover:brightness-95 transition-all">Lihat Galeri Karya ↓</NuxtLink>
      </div>
    </div>
    <img :src="hero.image" :alt="hero.imageAlt" width="1200" height="800" fetchpriority="high" class="w-full h-auto rounded-2xl border border-base-300 shadow-sm" />
  </section>
</template>
