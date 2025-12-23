export default function HomePage() {
  const nama = "Yuniar Nariswari F.";
  const perkenalan =
    "Halo! Halo! Saya seorang pengembang web yang pernah bekerja di kantor sebagai Programmer PHP (CodeIgniter, Laravel) dan Android Developer. Saat ini saya sedang mengerjakan beberapa proyek freelance dan proyek portofolio berbasis Next.js untuk melamar pekerjaan.";
  const hobby = [
    "DIY & Crafting — scrapbooking, dekorasi aesthetic",
    "Desain ringan — pembuatan materi di Canva",
    "Eco-trip — traveling ke Kebun Raya Bogor dan Puncak Megamendung",
  ];

  return (
    <div style={{ maxWidth: "600px", margin: "0 auto" }}>
      <h1 style={{ textAlign: "center", color: "#ff6600" }}>Biografi</h1>

      <h2>Nama</h2>
      <p>{nama}</p>

      <h2>Frontend Developer • Matraman, Jakarta Timur</h2>
      <p>{perkenalan}</p>

      <h2>Hobby</h2>
      <ul>
        {hobby.map((h, idx) => (
          <li key={idx}>{h}</li>
        ))}
      </ul>
    </div>
  );
}
