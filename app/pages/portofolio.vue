<script setup>
definePageMeta({ layout: "public" });
usePageSeo({
  title: "Portofolio Payet Kebaya dan Gaun Pesta",
  description: "Galeri karya payet: kebaya pengantin, gaun pesta, wisuda, dan detail manik makro, lengkap dengan perbandingan sebelum-sesudah.",
  jsonLd: [breadcrumbLd("Portofolio", "/portofolio")],
});
</script>

<template>
  <div>
    <section class="mx-auto max-w-6xl px-4 py-12">
      <SectionHeading as="h1" eyebrow="Portofolio" title="Galeri Karya & Ketelitian Jahitan" sub="Detail makro yang membuktikan kerapian, simpul kuat, dan ketelatenan tangan." />
      <div class="mt-8"><GalleryGrid /></div>
    </section>
    <section class="mx-auto max-w-6xl px-4 pb-12">
      <SectionHeading title="Sebelum & Sesudah" />
      <div class="mt-6 max-w-3xl"><BeforeAfterSlider /></div>
    </section>
    <section class="mx-auto max-w-6xl px-4 pb-12"><UndersideProof /></section>
    <CtaFinal />
  </div>
</template>
