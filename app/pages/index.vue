<script setup>
definePageMeta({ layout: "public" });
usePageSeo({
  title: "Jasa Payet & Manik Tangan Berstandar Butik",
  description: "Jasa payet tangan untuk kebaya pengantin, gaun pesta, dan kebaya wisuda. Simpul kuat rapi luar-dalam, kirim kain dari seluruh Indonesia.",
  jsonLd: [localBusinessLd()],
});
</script>

<template>
  <div>
    <HeroSection />
    <TrustBar />
    <section class="mx-auto max-w-6xl px-4 pt-16">
      <SectionHeading title="Layanan Pengerjaan Payet" sub="Disesuaikan dengan karakter bahan, kebutuhan acara, dan selera personal Anda." />
      <div class="mt-8"><ServiceCards compact /></div>
    </section>
    <section class="mx-auto max-w-6xl px-4 pt-16">
      <SectionHeading title="Galeri Karya Pilihan" sub="Detail makro yang membuktikan kerapian dan ketelatenan tangan." />
      <GalleryGrid :limit="6" :show-filter="false" />
      <NuxtLink to="/portofolio" class="btn btn-secondary border-none rounded-full shadow-sm hover:brightness-95 transition-all mt-6">Lihat Semua Karya</NuxtLink>
    </section>
    <section class="mx-auto max-w-6xl px-4 pt-16"><AboutBlock /></section>
    <section class="mx-auto max-w-6xl px-4 pt-16">
      <SectionHeading title="Cara Pemesanan" />
      <div class="mt-8"><OrderSteps /></div>
    </section>
    <section class="mx-auto max-w-6xl px-4 pt-16">
      <SectionHeading title="Kata Mereka" />
      <div class="mt-8"><TestimonialList /></div>
    </section>
    <section class="mx-auto max-w-2xl px-4 pt-16"><InquiryForm /></section>
    <div class="pt-16"><CtaFinal /></div>
  </div>
</template>
