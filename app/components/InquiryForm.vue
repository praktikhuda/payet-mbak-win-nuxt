<script setup>
import { contactInfo, createWaLink } from "~/configs/menus";
const base = useRuntimeConfig().public.apiBase;
const categories = ["Kebaya Pengantin", "Gaun Pesta", "Kebaya Wisuda", "Aksesori", "Kemitraan Butik", "Lainnya"];
const form = reactive({ name: "", phone: "", category: categories[0], message: "", website: "" });
const state = ref("idle"); // idle | loading | success | error
const errorMsg = ref("");

async function submit() {
  if (state.value === "loading") return;
  state.value = "loading";
  errorMsg.value = "";
  try {
    const res = await fetch(`${base}/inquiry`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    if (res.status === 429) throw new Error("Terlalu banyak permintaan. Coba lagi beberapa menit lagi.");
    if (!res.ok) {
      const j = await res.json().catch(() => ({}));
      throw new Error(j.error || "Gagal mengirim. Coba lagi atau hubungi lewat WhatsApp.");
    }
    state.value = "success";
  } catch (e) {
    errorMsg.value = e instanceof TypeError ? "Server tidak dapat dihubungi. Silakan hubungi lewat WhatsApp." : e.message;
    state.value = "error";
  }
}
</script>

<template>
  <UiCard>
    <h3 class="text-lg font-bold">Kirim Permintaan Konsultasi</h3>
    <div v-if="state === 'success'" role="status" class="rounded-xl bg-base-200 border border-base-300 p-4">
      <p class="font-semibold">Terima kasih, permintaan Anda sudah kami terima.</p>
      <p class="text-sm text-base-content/70">Mbak Win akan menghubungi Anda. Untuk respons lebih cepat, chat langsung lewat WhatsApp.</p>
    </div>
    <form v-else class="grid gap-3" novalidate @submit.prevent="submit">
      <label class="form-control">
        <span class="text-sm font-medium">Nama</span>
        <input v-model="form.name" required minlength="2" maxlength="80" autocomplete="name" class="input input-bordered w-full" />
      </label>
      <label class="form-control">
        <span class="text-sm font-medium">Nomor WhatsApp</span>
        <input v-model="form.phone" required type="tel" inputmode="tel" autocomplete="tel" placeholder="08xxxxxxxxxx" class="input input-bordered w-full" />
      </label>
      <label class="form-control">
        <span class="text-sm font-medium">Jenis busana</span>
        <select v-model="form.category" class="select select-bordered w-full">
          <option v-for="c in categories" :key="c" :value="c">{{ c }}</option>
        </select>
      </label>
      <label class="form-control">
        <span class="text-sm font-medium">Pesan</span>
        <textarea v-model="form.message" required minlength="5" maxlength="1000" rows="4" class="textarea textarea-bordered w-full"></textarea>
      </label>
      <!-- honeypot: disembunyikan dari pengguna, bot biasanya mengisinya -->
      <div class="absolute -left-[9999px]" aria-hidden="true">
        <label>Website <input v-model="form.website" tabindex="-1" autocomplete="off" /></label>
      </div>
      <p v-if="state === 'error'" role="alert" class="text-sm text-error">{{ errorMsg }}</p>
      <div class="flex flex-wrap gap-3">
        <button type="submit" class="btn btn-primary border-none rounded-full" :disabled="state === 'loading'">
          <span v-if="state === 'loading'" class="loading loading-spinner loading-sm"></span>
          {{ state === "loading" ? "Mengirim..." : "Kirim Permintaan" }}
        </button>
        <a :href="createWaLink()" target="_blank" rel="noopener" class="btn btn-secondary border-none rounded-full shadow-sm hover:brightness-95 transition-all">Atau chat WhatsApp</a>
      </div>
    </form>
  </UiCard>
</template>
