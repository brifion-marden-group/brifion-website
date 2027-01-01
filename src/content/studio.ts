// Konten halaman /studio. Semua karya di sini adalah karya orisinal Brifion, BUKAN proyek klien;
// jangan mengubah labelnya menjadi proyek klien. Sinopsis mengikuti deskripsi resmi di YouTube.
// Harga layanan animasi belum ditetapkan resmi, jadi sengaja tidak ditampilkan.

export interface StudioFilm {
  slug: string;
  title: string;
  youtubeId: string;
  duration: string;
  synopsis: string;
  alt: string;
}

export const studioFilms: readonly StudioFilm[] = [
  { slug: "gong", title: "GONG", youtubeId: "OEcK7kav5pI", duration: "1:17", synopsis: "Seekor domba besar menunjukkan sayang dengan menyeruduk. Sahabat kecilnya mencari sesuatu yang cukup kuat untuk menerimanya.", alt: "Domba bertanduk besar berhadapan dengan anak perempuan yang memegang gong di kebun teh." },
  { slug: "wrong-poncho", title: "WRONG PONCHO", youtubeId: "d4NkCZ-UrI8", duration: "1:17", synopsis: "Malam hujan, dua motor, dua ponco merah yang sama. Dua anak naik ke boncengan ayah yang salah.", alt: "Ayah berhelm membonceng anaknya naik motor pada malam hujan di kota." },
  { slug: "big-breath", title: "BIG BREATH", youtubeId: "WWbKbmdH0EQ", duration: "1:16", synopsis: "Seorang balita jatuh lalu menarik napas panjang, dan seisi ruangan ikut tersedot. Kakaknya harus membuatnya tertawa.", alt: "Dua kakak beradik duduk di karpet ruang keluarga dengan mainan di sekitarnya." },
  { slug: "everyone-stands-still", title: "EVERYONE STANDS STILL", youtubeId: "eI1lr3AEvsw", duration: "1:26", synopsis: "Rara memakai kruk dan tidak bisa mengejar kereta sahabatnya. Ia melukis dirinya berjalan, papan demi papan, di tepi rel.", alt: "Anak perempuan bermantel merah dengan kruk memegang palu di padang rumput." },
  { slug: "last-delivery-east", title: "LAST DELIVERY EAST", youtubeId: "yfIVpFbqsZo", duration: "1:23", synopsis: "Tukang pos dan anjing desa bermusuhan bertahun-tahun, sampai surat terakhir ditujukan ke rumah si anjing.", alt: "Tukang pos berseragam biru dan seekor anjing di balik pagar pada hari bersalju." },
  { slug: "forte", title: "FORTE", youtubeId: "lCzAPl7vLn4", duration: "1:17", synopsis: "Sembilan tahun ia memukul plafon karena piano tetangga di atas. Suatu malam pukul tujuh, tidak ada suara.", alt: "Pria berpiama tersenyum sambil mengangkat sapu ke plafon, diiringi not musik." },
  { slug: "wolf-side", title: "WOLF SIDE", youtubeId: "2sQpsZxBPzA", duration: "1:20", synopsis: "Seorang anak dua kali berbohong soal serigala. Kali ketiga serigalanya nyata, dan tidak ada yang datang.", alt: "Anak laki-laki berteriak serigala di tepi pagar padang rumput." },
  { slug: "no-dog-has-ever-died", title: "NO DOG HAS EVER DIED", youtubeId: "OvtJHTNzLkU", duration: "1:24", synopsis: "Ia menceritakan film kepada suaminya yang tunanetra, dan dalam versinya tidak pernah ada yang mati.", alt: "Pasangan lansia duduk di sofa pada malam hari dengan anjing tidur di depannya." },
];

export const behindTheScenes = { title: "ALL CAPS", href: "https://youtu.be/_naWu8gIOiI" } as const;

export const explainerClips = [
  { slug: "cara-kerja-drone", title: "Cara kerja drone", note: "Penjelasan mesin, bahasa Indonesia", alt: "Animasi piksel drone merah terbang di atas sawah." },
  { slug: "how-a-watch-keeps-time", title: "Di dalam jam saku", note: "Potongan mekanisme roda gigi", alt: "Animasi piksel roda gigi di dalam jam saku." },
  { slug: "buffett-snowball", title: "Bola salju Buffett", note: "Angka dan data jadi cerita", alt: "Animasi piksel bola salju berisi uang dan pabrik." },
  { slug: "oyen-popcorn", title: "Oyen: Popcorn", note: "Karakter untuk media sosial", alt: "Animasi piksel kucing oranye di mesin popcorn." },
] as const;

export const cinematicClips = [
  { slug: "black-hole", title: "Jatuh ke lubang hitam", alt: "Astronaut melayang di depan lubang hitam yang menyala." },
  { slug: "hurricane-galaxy", title: "Badai berbentuk galaksi", alt: "Pusaran badai putih dilihat dari atas laut biru." },
  { slug: "everything-is-connected", title: "Semua terhubung", alt: "Akar pohon menyala di dalam tanah saat matahari terbenam." },
] as const;

export const studioServices = [
  { title: "Video induksi K3 dan SOP", body: "Menjelaskan aturan area kerja, APD, dan jalur evakuasi kepada karyawan baru, tamu, dan kontraktor.", points: ["Naskah mengikuti SOP perusahaan Anda", "Isi diperiksa dan disetujui tim HSE Anda", "Teks layar dan narasi bahasa Indonesia"] },
  { title: "Penjelasan produk dan mesin", body: "Menunjukkan bagian dalam produk dan cara kerjanya, termasuk yang sulit direkam kamera.", points: ["Potongan bagian dalam dan label komponen", "Untuk presentasi, pameran, dan website", "Versi Indonesia atau Inggris"] },
  { title: "Iklan dan konten vertikal", body: "Video pendek untuk Reels, TikTok, dan Shorts dengan pembuka yang langsung masuk ke inti.", points: ["Format 9:16, 1:1, atau 16:9", "Karakter khas untuk merek Anda", "Musik dan efek suara"] },
  { title: "Film pendek merek", body: "Cerita satu sampai dua menit untuk kampanye, peluncuran, atau profil perusahaan.", points: ["Cerita dan karakter orisinal", "Storyboard disetujui sebelum produksi", "Hasil akhir MP4 Full HD"] },
] as const;

export const studioSteps = [
  { title: "Brief", body: "Kami sepakati tujuan, penonton, durasi, dan tempat video akan diputar." },
  { title: "Naskah dan storyboard", body: "Anda memeriksa kata dan urutan gambar sebelum produksi dimulai." },
  { title: "Produksi bertahap", body: "Anda melihat potongan awal lebih dulu, lalu kami lanjutkan sampai utuh." },
  { title: "Revisi dan serah terima", body: "Perbaikan sesuai kesepakatan, lalu file akhir siap tayang diserahkan." },
] as const;

export const studioWaMessage = "Halo Brifion, saya sudah melihat halaman Studio Animasi dan ingin membahas pembuatan video untuk perusahaan kami.";
