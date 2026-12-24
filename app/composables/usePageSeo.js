import { contactInfo } from "~/configs/menus";

// Satu pintu SEO per halaman: title, description, canonical absolut, OG/Twitter, dan JSON-LD opsional.
export function usePageSeo({ title, description, image = "/og-default.png", jsonLd = [] }) {
  const site = useRuntimeConfig().public.appUrl;
  const route = useRoute();
  const path = route.path === "/" ? "" : route.path.replace(/\/$/, "");
  const url = `${site}${path}`;
  const img = image.startsWith("http") ? image : `${site}${image}`;
  useSeoMeta({
    title, description,
    ogTitle: title, ogDescription: description, ogUrl: url, ogImage: img, ogType: "website",
    twitterCard: "summary_large_image", twitterTitle: title, twitterDescription: description, twitterImage: img,
    robots: "index, follow, max-image-preview:large",
  });
  useHead({
    link: [{ rel: "canonical", href: url }],
    script: jsonLd.map((o) => ({ type: "application/ld+json", innerHTML: JSON.stringify({ "@context": "https://schema.org", ...o }) })),
  });
}

export function localBusinessLd() {
  const site = useRuntimeConfig().public.appUrl;
  return {
    "@type": "LocalBusiness",
    "@id": `${site}/#business`,
    name: contactInfo.brand,
    url: site,
    image: `${site}/og-default.png`,
    telephone: `+${contactInfo.whatsappNumber}`,
    address: { "@type": "PostalAddress", addressLocality: "Sleman", addressRegion: "DI Yogyakarta", addressCountry: "ID" },
    openingHours: "Mo-Sa 09:00-17:00",
    sameAs: [`https://www.instagram.com/${contactInfo.instagram}`, `https://www.tiktok.com/@${contactInfo.tiktok}`],
  };
}

export function breadcrumbLd(name, path) {
  const site = useRuntimeConfig().public.appUrl;
  return {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Beranda", item: site },
      { "@type": "ListItem", position: 2, name: name, item: `${site}${path}` },
    ],
  };
}
