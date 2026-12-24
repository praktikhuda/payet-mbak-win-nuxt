<script setup>
defineProps({ title: String, sub: String, eyebrow: String, as: { type: String, default: "h2" } });
</script>

<template>
  <div class="max-w-2xl">
    <p v-if="eyebrow" class="text-xs font-semibold tracking-widest uppercase text-base-content/60">{{ eyebrow }}</p>
    <component :is="as" class="mt-2 text-2xl md:text-3xl font-bold tracking-tight">{{ title }}</component>
    <span class="block mt-3 h-0.5 w-12 bg-accent" aria-hidden="true"></span>
    <p v-if="sub" class="mt-3 text-base-content/70">{{ sub }}</p>
  </div>
</template>
