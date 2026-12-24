<script setup>
import gallery from "~/data/gallery.json";
const ba = gallery.beforeAfter;
const pos = ref(50);
</script>

<template>
  <figure>
    <div class="relative overflow-hidden rounded-2xl border border-base-300 bg-base-100 select-none">
      <img :src="ba.after" :alt="ba.altAfter" width="900" height="700" loading="lazy" class="block w-full h-auto" />
      <img :src="ba.before" :alt="ba.altBefore" width="900" height="700" loading="lazy" class="absolute inset-0 w-full h-full object-cover" :style="{ clipPath: `inset(0 ${100 - pos}% 0 0)` }" />
      <span class="absolute top-0 bottom-0 w-0.5 bg-accent" :style="{ left: pos + '%' }" aria-hidden="true"></span>
      <span class="badge badge-neutral absolute top-3 left-3">Sebelum</span>
      <span class="badge badge-neutral absolute top-3 right-3">Sesudah</span>
    </div>
    <label class="block mt-3 text-sm text-base-content/70" for="ba-range">Geser untuk membandingkan</label>
    <input id="ba-range" v-model.number="pos" type="range" min="0" max="100" class="range range-xs w-full" aria-label="Posisi pembanding sebelum dan sesudah" />
  </figure>
</template>
