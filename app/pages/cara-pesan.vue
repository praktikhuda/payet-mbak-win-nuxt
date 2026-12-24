<script setup>
definePageMeta({ layout: "public" });
usePageSeo({
  title: "Cara Pesan Jasa Payet",
  description: "Empat langkah pesan jasa payet: konsultasi, kirim kain, pengerjaan dengan update progres, lalu pengiriman kembali.",
  jsonLd: [breadcrumbLd("Cara Pesan", "/cara-pesan")],
});
</script>

<template>
  <div>
    <section class="mx-auto max-w-6xl px-4 py-12">
      <SectionHeading as="h1" eyebrow="Cara Pesan" title="Cara Pemesanan" sub="Dari konsultasi sampai busana kembali ke tangan Anda." />
      <div class="mt-8"><OrderSteps /></div>
    </section>
    <section class="mx-auto max-w-2xl px-4 pb-12"><InquiryForm /></section>
    <CtaFinal />
  </div>
</template>
