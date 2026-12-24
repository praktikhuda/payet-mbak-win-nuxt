<script setup>
definePageMeta({ layout: "public" });
usePageSeo({
  title: "Tentang Mbak Win, Perajin Payet Tangan",
  description: "Kenali Mbak Win, perajin payet tangan yang mengerjakan setiap busana dengan sabar, kuat, rapi luar-dalam, dan nyaman dikenakan.",
  jsonLd: [breadcrumbLd("Tentang", "/tentang")],
});
</script>

<template>
  <div>
    <section class="mx-auto max-w-6xl px-4 py-12"><AboutBlock as-h1 /></section>
    <section class="mx-auto max-w-6xl px-4 pb-12">
      <SectionHeading title="Kata Mereka" />
      <div class="mt-8"><TestimonialList /></div>
    </section>
    <CtaFinal />
  </div>
</template>
