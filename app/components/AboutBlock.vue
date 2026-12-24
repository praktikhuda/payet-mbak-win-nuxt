<script setup>
import { about } from "~/data/content";
defineProps({ asH1: { type: Boolean, default: false } });
</script>

<template>
  <div class="grid gap-10 md:grid-cols-2 items-center">
    <img :src="about.image" :alt="about.imageAlt" width="800" height="1000" loading="lazy" class="w-full max-w-sm mx-auto h-auto rounded-2xl border border-base-300" />
    <div>
      <SectionHeading :as="asH1 ? 'h1' : 'h2'" :title="about.title" />
      <blockquote class="mt-5 border-l-4 border-accent pl-4 italic text-base-content/80">“{{ about.quote }}”</blockquote>
      <p v-for="(p, n) in about.paragraphs" :key="n" class="mt-4 text-base-content/70 leading-relaxed">{{ p }}</p>
    </div>
  </div>
</template>
