<script setup>
import gallery from "~/data/gallery.json";
const props = defineProps({ limit: Number, showFilter: { type: Boolean, default: true } });
const { items } = useApiList("/gallery", gallery.items);
const active = ref("semua");
const shown = computed(() => {
  const list = active.value === "semua" ? items.value : items.value.filter((i) => i.kategori === active.value);
  return props.limit ? list.slice(0, props.limit) : list;
});
</script>

<template>
  <div>
    <div v-if="showFilter" class="flex flex-wrap gap-2" role="group" aria-label="Filter galeri">
      <button
        v-for="c in gallery.categories" :key="c.value" type="button"
        class="btn btn-sm rounded-full shadow-sm transition-all" :class="active === c.value ? 'btn-primary' : 'btn-secondary text-secondary-content hover:brightness-95'"
        :aria-pressed="active === c.value" @click="active = c.value"
      >{{ c.label }}</button>
    </div>
    <ul class="mt-6 grid gap-4 grid-cols-2 md:grid-cols-3">
      <li v-for="i in shown" :key="i.id" class="card bg-base-100 border border-base-200/80 shadow-sm rounded-2xl overflow-hidden">
        <img :src="i.image" :alt="i.alt" width="800" height="800" loading="lazy" class="w-full aspect-square object-cover" />
        <p class="p-3 text-sm font-medium">{{ i.title }}</p>
      </li>
    </ul>
    <p v-if="!shown.length" class="mt-6 text-base-content/60">Belum ada karya pada kategori ini.</p>
  </div>
</template>
