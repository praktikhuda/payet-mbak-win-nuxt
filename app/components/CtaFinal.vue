<script setup>
import { ctaFinal } from "~/data/content";
import { createWaLink } from "~/configs/menus";
</script>

<template>
  <section class="mx-auto max-w-6xl px-4">
    <div class="rounded-2xl bg-neutral text-neutral-content p-8 md:p-12 text-center">
      <h2 class="text-2xl md:text-3xl font-bold">{{ ctaFinal.headline }}</h2>
      <p class="mt-3 max-w-xl mx-auto text-neutral-content/80">{{ ctaFinal.text }}</p>
      <a :href="createWaLink()" target="_blank" rel="noopener" class="btn btn-secondary border-none rounded-full mt-6">{{ ctaFinal.button }}</a>
    </div>
  </section>
</template>
