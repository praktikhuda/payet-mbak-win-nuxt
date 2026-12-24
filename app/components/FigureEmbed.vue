<script setup>
// Figur isometrik statis (public/figures/*.html) dalam kartu seragam UiCard, dimuat via <iframe>.
defineProps({
  src: { type: String, required: true },
  title: { type: String, required: true },
  caption: { type: String, default: "" },
  ratio: { type: String, default: "600 / 560" },
});

const frame = ref(null);
const height = ref(0);

const fit = () => {
  const h = frame.value?.contentDocument?.querySelector(".iso-figure")?.getBoundingClientRect().height;
  if (h) height.value = Math.ceil(h);
};

onMounted(() => window.addEventListener("resize", fit));
onBeforeUnmount(() => window.removeEventListener("resize", fit));
</script>

<template>
  <figure>
    <UiCard>
      <iframe
        ref="frame"
        :src="src"
        :title="title"
        loading="lazy"
        class="block w-full bg-base-100 border-0"
        :style="height ? { height: height + 'px' } : { aspectRatio: ratio }"
        @load="fit"
      />
    </UiCard>
    <figcaption v-if="caption" class="mt-3 text-sm text-base-content/60">{{ caption }}</figcaption>
  </figure>
</template>
