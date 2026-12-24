<script setup>
import { services } from "~/data/content";
defineProps({ compact: Boolean });
</script>

<template>
  <div class="grid gap-6 sm:grid-cols-2">
    <UiCard v-for="s in services" :key="s.slug">
      <img :src="s.image" :alt="s.title" width="800" height="800" loading="lazy" class="w-full h-48 object-cover rounded-xl border border-base-200" />
      <h3 class="mt-3 text-lg font-bold">{{ s.title }}</h3>
      <p class="text-sm text-base-content/70">{{ compact ? s.short : s.description }}</p>
      <p v-if="!compact" class="text-sm"><span class="font-semibold">Cocok untuk:</span> {{ s.target }}</p>
      <div class="card-actions mt-2">
        <NuxtLink :to="`/layanan/${s.slug}`" class="btn btn-secondary border-none btn-sm rounded-full shadow-sm hover:brightness-95 transition-all">Selengkapnya</NuxtLink>
      </div>
    </UiCard>
  </div>
</template>
