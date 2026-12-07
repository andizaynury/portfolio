// Interface text and social icons live here. Profile, contact, skills, experience and education are in profile.json (editable in /admin).
import profile from './profile.json';
export type Lang = 'en' | 'id';
const icons: Record<string, string> = {
  "GitHub": "<path d=\"M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4M9 18c-4.51 2-5-2-7-2\"/>",
  "Instagram": "<rect x=\"2\" y=\"2\" width=\"20\" height=\"20\" rx=\"5\"/><path d=\"M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37ZM17.5 6.5h.01\"/>",
  "LinkedIn": "<path d=\"M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z\"/><rect x=\"2\" y=\"9\" width=\"4\" height=\"12\"/><circle cx=\"4\" cy=\"4\" r=\"2\"/>",
  "Facebook": "<path d=\"M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3Z\"/>",
  "YouTube": "<path d=\"M2.5 17a24 24 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.6 49.6 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24 24 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.6 49.6 0 0 1-16.2 0A2 2 0 0 1 2.5 17ZM10 15l5-3-5-3Z\"/>",
  "Email": "<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><path d=\"m3.5 7 8.5 6 8.5-6\"/>"
};
export const site = {
  ...profile.site,
  cv: '/cv.pdf',
  // Free key from https://web3forms.com (enter your email, they send the key). Delivers direct messages to your inbox.
  web3formsKey: '9d7294d4-5ade-4d12-97ba-435ae7b28efe',
  socials: profile.socials.map((s: any) => ({ ...s, icon: icons[s.name] ?? '' }))
};
// [name, official site, simple-icons slug (optional)]
export const skills = profile.skills.map((g: any) => ({ g: g.group, items: g.items.map((i: any) => [i.name, i.url, i.icon || undefined]) }));
export const ui: Record<Lang, any> = {
  en: { nav:[['About','/#about'],['Skills','/#skills'],['Work','/#work'],['Experience','/#experience'],['Achievements','/#achievements'],['Blog','/blog'],['Contact','/#contact']], hire:'Hire me', cv:'CV', view:'View online', download:'Download PDF', seeWork:'See my work', copy:'copy', copied:'copied',
    aboutTitle:'Exploring technology, building solutions.', more:'Read more', less:'Show less', skills:'Skills', hint:'Open official site', work:'Selected work', all:'All',
    cats:{web:'Web Development',mobile:'Mobile Development',data:'Data Analysis',ml:'Machine Learning & AI'}, empty:'No projects in this category yet.', case:'Case study', exp:'Experience', edu:'Education',
    contact:'Have text to understand or a site to ship?', write:'Write to', navigate:'Navigate', find:'Find me online', back:'← All projects', next:'Next project', results:'Results', overview:'Overview', problem:'The problem', how:'How it works',
    challenges:'Challenges', learned:'What I learned', built:'Built with', repo:'Source code', demo:'Live demo', paper:'Read paper', sample:'Example content. Replace this entry in src/data/site.ts with your real project data.',
    role:'Role', duration:'Duration', team:'Team', status:'Status', menu:'Menu', top:'Back to top', foot:'Built with Astro.', open:'Building · Learning · Collaborating', same:'// same time as you', ahead:'ahead', behind:'behind', hu:'h', mu:'m', sw:'Bahasa Indonesia', swShort:'ID', photo:'Portrait of',
    ach:'Achievements', achSub:'Certificates, awards, and publications.', types:{cert:'Certificates',award:'Awards',pub:'Publications'}, verify:'Verify', credId:'ID', sampleTag:'Sample',
    kind:'Kind words', kindSub:'What the people I have worked with say.', figures:'Figures', close:'Close', zoom:'View larger',
    blog:'Writing', blogSub:'Short notes on NLP, data, and building for the web.', latest:'Latest notes', allPosts:'All posts', minRead:'min read', backBlog:'← All posts', onPage:'On this page', share:'Share', copyLink:'Copy link', prevPost:'Older post', nextPost:'Newer post', samplePost:'Sample post. Replace it with your own writing.', noPosts:'No posts yet.',
    yourEmail:'Your email (so I can reply)', sendVia:'Send via', mDirect:'Send directly', mDirectHint:'Lands in my inbox, no email app needed', mApp:'Default email app', mAppHint:'Opens the app set on your device',
    msgRequired:'Please write a message first.', mailRequired:'Add a valid email so I can reply.', sending:'Sending…', sent:'Sent! Thank you, I will reply soon.',
    noKey:'Direct sending is not set up yet. Pick another option from the arrow menu.', fail:'Could not send. Please try another option from the arrow menu.', opened:'Opened in your mail service. Press send there to finish.',
    aboutLabels:['Who I am','Analyzing','Building','Growing & Collaborating'],
    cloudHint:'Hover a chip to highlight its cluster.', cloudRaw:'Raw text', cloudCl:'Patterns',
    contactSub:'Pick a topic, write a short note, and send it straight to my inbox or open it in your own mail service.',
    reply:'Usually replies within 1–2 days', topic:'What is this about?', topics:['Research collaboration','Internship','Web project','Just saying hi'],
    yourName:'Your name', message:'Message', msgPh:'Tell me a little about what you have in mind...', send:'Send', copyMsg:'Copy message',
    note:'Direct send lands in my inbox. The mail options open a draft you can review before sending.', },
  id: { nav:[['Tentang','/id/#about'],['Skill','/id/#skills'],['Karya','/id/#work'],['Pengalaman','/id/#experience'],['Pencapaian','/id/#achievements'],['Blog','/id/blog'],['Kontak','/id/#contact']], hire:'Rekrut saya', cv:'CV', view:'Lihat online', download:'Unduh PDF', seeWork:'Lihat karya', copy:'salin', copied:'tersalin',
    aboutTitle:'Exploring technology, building solutions.', more:'Selengkapnya', less:'Ringkas', skills:'Skill', hint:'Buka situs resmi', work:'Karya pilihan', all:'Semua',
    cats:{web:'Pengembangan Web',mobile:'Pengembangan Mobile',data:'Analisis Data',ml:'Machine Learning & AI'}, empty:'Belum ada proyek di kategori ini.', case:'Studi kasus', exp:'Pengalaman', edu:'Pendidikan',
    contact:'Punya teks untuk dipahami atau situs untuk dirilis?', write:'Tulis ke', navigate:'Navigasi', find:'Temukan saya', back:'← Semua proyek', next:'Proyek berikutnya', results:'Hasil', overview:'Ringkasan', problem:'Masalahnya', how:'Cara kerjanya',
    challenges:'Tantangan', learned:'Yang saya pelajari', built:'Dibangun dengan', repo:'Kode sumber', demo:'Demo langsung', paper:'Baca paper', sample:'Konten contoh. Ganti entri ini di src/data/site.ts dengan data proyek aslimu.',
    role:'Peran', duration:'Durasi', team:'Tim', status:'Status', menu:'Menu', top:'Kembali ke atas', foot:'Dibuat dengan Astro.', open:'Terbuka untuk kolaborasi', same:'// sama dengan waktumu', ahead:'lebih cepat', behind:'lebih lambat', hu:'j', mu:'m', sw:'English', swShort:'EN', photo:'Foto',
    ach:'Pencapaian', achSub:'Sertifikat, penghargaan, dan publikasi.', types:{cert:'Sertifikat',award:'Penghargaan',pub:'Publikasi'}, verify:'Verifikasi', credId:'ID', sampleTag:'Contoh',
    kind:'Kata mereka', kindSub:'Kata orang-orang yang pernah bekerja bersama saya.', figures:'Gambar', close:'Tutup', zoom:'Perbesar',
    blog:'Tulisan', blogSub:'Catatan singkat tentang NLP, data, dan membangun untuk web.', latest:'Catatan terbaru', allPosts:'Semua tulisan', minRead:'menit baca', backBlog:'← Semua tulisan', onPage:'Di halaman ini', share:'Bagikan', copyLink:'Salin tautan', prevPost:'Tulisan lebih lama', nextPost:'Tulisan lebih baru', samplePost:'Tulisan contoh. Ganti dengan tulisan Anda sendiri.', noPosts:'Belum ada tulisan.',
    yourEmail:'Email Anda (agar saya bisa membalas)', sendVia:'Kirim lewat', mDirect:'Kirim langsung', mDirectHint:'Masuk ke inbox saya, tanpa aplikasi email', mApp:'Aplikasi email bawaan', mAppHint:'Membuka aplikasi yang diatur di perangkat Anda',
    msgRequired:'Tulis pesan terlebih dahulu.', mailRequired:'Isi email yang valid agar saya bisa membalas.', sending:'Mengirim…', sent:'Terkirim! Terima kasih, saya akan segera membalas.',
    noKey:'Kirim langsung belum diatur. Pilih opsi lain dari menu panah.', fail:'Gagal mengirim. Coba opsi lain dari menu panah.', opened:'Dibuka di layanan email Anda. Tekan kirim di sana untuk menyelesaikan.',
    aboutLabels:['Siapa saya','Menganalisis','Membangun','Terus berkembang & berkolaborasi'],
    cloudHint:'Arahkan kursor ke chip untuk menyorot klasternya.', cloudRaw:'Teks mentah', cloudCl:'Pola',
    contactSub:'Pilih topik, tulis catatan singkat, lalu kirim langsung ke inbox saya atau buka di layanan email Anda sendiri.',
    reply:'Biasanya membalas dalam 1–2 hari', topic:'Tentang apa?', topics:['Kolaborasi riset','Magang','Proyek web','Sekadar menyapa'],
    yourName:'Nama Anda', message:'Pesan', msgPh:'Ceritakan sedikit apa yang Anda pikirkan...', send:'Kirim', copyMsg:'Salin pesan',
    note:'Kirim langsung masuk ke inbox saya. Opsi email membuka draf yang bisa Anda tinjau dulu sebelum dikirim.', }
};
export const content: Record<Lang, any> = { en: profile.en, id: profile.id };
