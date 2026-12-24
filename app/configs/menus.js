// Sumber tunggal navigasi & kontak. Navbar/Footer hanya melakukan looping data ini.
export const publicMenus = [
  { title: "Beranda", path: "/" },
  { title: "Layanan", path: "/layanan" },
  { title: "Portofolio", path: "/portofolio" },
  { title: "Cara Pesan", path: "/cara-pesan" },
  { title: "Tentang Kami", path: "/tentang" },
];

export const contactInfo = {
  brand: "Payet Mbak Win",
  whatsappNumber: "628232828555",
  phoneDisplay: "0823 2828 555",
  city: "Sleman, D.I. Yogyakarta", // placeholder, konfirmasi ke pemilik
  operationalHours: "Senin – Sabtu (09.00 – 17.00 WIB)",
  instagram: "payetmbakwin",
  tiktok: "payetmbakwin",
  defaultWaMessage:
    "Halo Mbak Win, saya melihat website Anda dan ingin konsultasi pemasangan payet untuk [Kebaya Pengantin / Gaun Pesta / Lainnya]...",
};

export const createWaLink = (message = "") => {
  const text = message || contactInfo.defaultWaMessage;
  return `https://wa.me/${contactInfo.whatsappNumber}?text=${encodeURIComponent(text)}`;
};
