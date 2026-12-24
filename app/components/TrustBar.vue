<script setup>
import { highlights } from "~/data/content";
</script>

<template>
  <section class="border-y border-base-300 bg-base-100" aria-label="Keunggulan layanan">
    <ul class="mx-auto max-w-6xl px-4 py-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      <li v-for="h in highlights" :key="h.title">
        <span class="block h-0.5 w-8 bg-accent mb-3" aria-hidden="true"></span>
        <h3 class="font-bold">{{ h.title }}</h3>
        <p class="mt-1 text-sm text-base-content/70">{{ h.text }}</p>
      </li>
    </ul>
  </section>
</template>
