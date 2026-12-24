<script setup>
import { orderSteps } from "~/data/content";
</script>

<template>
  <ol class="grid gap-6 md:grid-cols-2">
    <li v-for="(s, n) in orderSteps" :key="s.title">
      <UiCard>
        <span class="inline-flex size-9 items-center justify-center rounded-full bg-secondary text-secondary-content font-bold">{{ n + 1 }}</span>
        <h3 class="font-bold">{{ s.title }}</h3>
        <p class="text-sm text-base-content/70">{{ s.text }}</p>
      </UiCard>
    </li>
  </ol>
</template>
