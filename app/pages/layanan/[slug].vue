<script setup>
import { services } from "~/data/content";
import { createWaLink } from "~/configs/menus";
definePageMeta({ layout: "public" });
const route = useRoute();
const service = services.find((s) => s.slug === route.params.slug);
if (!service) throw createError({ statusCode: 404, statusMessage: "Layanan tidak ditemukan", fatal: true });
const site = useRuntimeConfig().public.appUrl;
usePageSeo({
  title: service.title,
  description: `${service.short} ${service.target}`,
  jsonLd: [
    { "@type": "Service", name: service.title, description: service.description, serviceType: service.keyword, areaServed: "ID", provider: { "@id": `${site}/#business` } },
    { "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Beranda", item: `${site}/` },
      { "@type": "ListItem", position: 2, name: "Layanan", item: `${site}/layanan` },
      { "@type": "ListItem", position: 3, name: service.title, item: `${site}/layanan/${service.slug}` },
    ] },
  ],
});
const waMsg = `Halo Mbak Win, saya ingin konsultasi: ${service.title}.`;
</script>

<template>
  <div>
    <article class="mx-auto max-w-4xl px-4 py-12">
      <NuxtLink to="/layanan" class="text-sm text-base-content/70 hover:underline">← Semua layanan</NuxtLink>
      <h1 class="mt-3 text-3xl md:text-4xl font-bold tracking-tight">{{ service.title }}</h1>
      <img :src="service.image" :alt="service.title" width="800" height="800" class="mt-6 w-full max-h-96 object-cover rounded-2xl border border-base-300" />
      <p class="mt-6 text-base-content/80 leading-relaxed">{{ service.description }}</p>
      <UiCard class="mt-6"><p><span class="font-semibold">Cocok untuk:</span> {{ service.target }}</p></UiCard>
      <a :href="createWaLink(waMsg)" target="_blank" rel="noopener" class="btn btn-primary border-none rounded-full mt-6">Konsultasi via WhatsApp</a>
    </article>
    <CtaFinal />
  </div>
</template>
