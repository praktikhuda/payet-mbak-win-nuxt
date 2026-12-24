<script setup>
const props = defineProps({ error: { type: Object, required: true } });
const is404 = computed(() => props.error?.statusCode === 404);
const title = computed(() => (is404.value ? "Halaman Tidak Ditemukan" : "Terjadi Kendala"));
useHead({ title: title.value, meta: [{ name: "robots", content: "noindex" }] });
const kembali = () => clearError({ redirect: "/" });
</script>

<template>
  <NuxtLayout name="public">
    <section class="mx-auto max-w-2xl px-4 py-20">
      <UiCard>
        <div class="text-center py-6">
          <p class="text-primary text-5xl font-bold">{{ error.statusCode || 500 }}</p>
          <h1 class="mt-3 text-2xl font-semibold">{{ title }}</h1>
          <p class="mt-2 text-base-content/60">
            {{ is404 ? "Halaman yang kamu cari tidak ada atau sudah dipindahkan." : "Coba muat ulang halaman sebentar lagi." }}
          </p>
          <button type="button" class="btn btn-primary border-none mt-6" @click="kembali">Kembali ke Beranda</button>
        </div>
      </UiCard>
    </section>
  </NuxtLayout>
</template>
