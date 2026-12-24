<script setup>
definePageMeta({ layout: "public" });
usePageSeo({
  title: "Layanan Jasa Payet Kebaya, Gaun Pesta, dan Butik",
  description: "Layanan payet tangan: busana pernikahan, kebaya wisuda, aksesori, dan kemitraan butik. Pengerjaan manual rapi luar-dalam.",
  jsonLd: [breadcrumbLd("Layanan", "/layanan")],
});
</script>

<template>
  <div>
    <section class="mx-auto max-w-6xl px-4 py-12">
      <SectionHeading as="h1" eyebrow="Layanan" title="Layanan Pengerjaan Payet" sub="Disesuaikan dengan karakter bahan, kebutuhan acara, dan selera personal Anda." />
      <div class="mt-8"><ServiceCards /></div>
    </section>
    <CtaFinal />
  </div>
</template>
