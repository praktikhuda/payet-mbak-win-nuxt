<script setup>
import fallback from "~/data/testimonials.json";
const { items } = useApiList("/testimonials", fallback);
const hasSample = computed(() => items.value.some((t) => t.is_sample));
</script>

<template>
  <div>
    <ul class="grid gap-6 md:grid-cols-3">
      <li v-for="t in items" :key="t.id">
        <UiCard class="h-full">
          <blockquote class="text-sm leading-relaxed text-base-content/80">“{{ t.quote }}”</blockquote>
          <p class="mt-2 font-bold text-sm">{{ t.name }}<span v-if="t.location">, {{ t.location }}</span></p>
          <p class="text-xs text-base-content/60">{{ t.role }}</p>
        </UiCard>
      </li>
    </ul>
    <p v-if="hasSample" class="mt-3 text-xs text-base-content/60">Testimoni di atas adalah contoh sementara dan akan diganti ulasan klien asli.</p>
  </div>
</template>
