<script setup>
import gallery from "~/data/gallery.json";
const u = gallery.underside;
</script>

<template>
  <figure class="grid gap-6 md:grid-cols-2 items-center">
    <img :src="u.image" :alt="u.alt" width="900" height="700" loading="lazy" class="w-full h-auto rounded-2xl border border-base-300" />
    <figcaption>
      <h3 class="text-xl font-bold">Bukti Kerapian Dalam</h3>
      <p class="mt-2 text-base-content/70">{{ u.caption }}</p>
    </figcaption>
  </figure>
</template>
