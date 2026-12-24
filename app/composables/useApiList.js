// Ambil daftar dari API Go di sisi klien. Situs tetap statis: HTML ter-prerender memakai data fallback,
// lalu diganti data API bila respons sukses dan tidak kosong. Jika API mati, tampilan tidak berubah.
export function useApiList(path, fallback) {
  const base = useRuntimeConfig().public.apiBase;
  const items = ref(fallback);
  const fromApi = ref(false);
  onMounted(async () => {
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 5000);
      const res = await fetch(`${base}${path}`, { signal: ctrl.signal, headers: { Accept: "application/json" } });
      clearTimeout(timer);
      if (!res.ok) return;
      const json = await res.json();
      if (Array.isArray(json?.data) && json.data.length) {
        items.value = json.data;
        fromApi.value = true;
      }
    } catch {
      /* API tidak tersedia: pakai fallback */
    }
  });
  return { items, fromApi };
}
