// ===== Theme Toggle =====
const themeToggle = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('theme') || 'light';
document.documentElement.setAttribute('data-theme', savedTheme);

themeToggle.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
});

// ===== Mobile Nav Toggle =====
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

navToggle.addEventListener('click', () => {
  navToggle.classList.toggle('active');
  navMenu.classList.toggle('active');
});

document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navToggle.classList.remove('active');
    navMenu.classList.remove('active');
  });
});

// ===== Active Nav Link on Scroll =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function setActiveLink() {
  let current = '';
  sections.forEach(section => {
    const top = section.offsetTop - 150;
    if (window.scrollY >= top) {
      current = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
}
window.addEventListener('scroll', setActiveLink);

// ===== Back to Top =====
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  backToTop.classList.toggle('show', window.scrollY > 400);
});
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== Counter Animation with Easing =====
function animateCounterEased(el) {
  const target = +el.getAttribute('data-target');
  const duration = 2000;
  const startTime = performance.now();
  function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }
  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const easedProgress = easeOutCubic(progress);
    const current = Math.round(easedProgress * target);
    el.textContent = current;
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = target;
  }
  requestAnimationFrame(update);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.stat-number').forEach(c => animateCounterEased(c));
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const statsSectionEl = document.querySelector('.stats');
if (statsSectionEl) counterObserver.observe(statsSectionEl);

// ===== Scroll Reveal =====
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ===== Hero Particles =====
const particlesContainer = document.getElementById('heroParticles');
if (particlesContainer) {
  for (let i = 0; i < 30; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
    particle.style.animationDelay = (Math.random() * 10) + 's';
    particle.style.width = particle.style.height = (Math.random() * 4 + 3) + 'px';
    particlesContainer.appendChild(particle);
  }
}

// ===== 3D Tilt Effect on Property Cards =====
document.querySelectorAll('[data-tilt]').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (y - centerY) / 20;
    const rotateY = (centerX - x) / 20;
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
  });
});

// ===== KPR Calculator =====
const kprModal = document.getElementById('kprModal');
const kprModalClose = document.getElementById('kprModalClose');
const kprPrice = document.getElementById('kprPrice');
const kprDpRange = document.getElementById('kprDpRange');
const kprDpLabel = document.getElementById('kprDpLabel');
const kprTenorRange = document.getElementById('kprTenorRange');
const kprTenorLabel = document.getElementById('kprTenorLabel');
const kprBungaRange = document.getElementById('kprBungaRange');
const kprBungaLabel = document.getElementById('kprBungaLabel');
const kprMonthly = document.getElementById('kprMonthly');
const kprLoanTotal = document.getElementById('kprLoanTotal');
const kprTotalInterest = document.getElementById('kprTotalInterest');
const kprTotalPayment = document.getElementById('kprTotalPayment');

function formatRupiah(num) {
  return 'Rp ' + Math.round(num).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

function parseRupiah(str) {
  return parseInt(str.replace(/[^\d]/g, '')) || 0;
}

function calculateKPR() {
  const price = parseRupiah(kprPrice.value);
  const dpPercent = parseInt(kprDpRange.value);
  const tenorYears = parseInt(kprTenorRange.value);
  const bungaPercent = parseFloat(kprBungaRange.value);

  const dp = price * dpPercent / 100;
  const loan = price - dp;
  const months = tenorYears * 12;
  const monthlyRate = bungaPercent / 100 / 12;
  const installment = loan * (monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
  const totalPayment = installment * months;
  const totalInterest = totalPayment - loan;

  kprDpLabel.textContent = dpPercent + '%';
  kprTenorLabel.textContent = tenorYears + ' Thn';
  kprBungaLabel.textContent = bungaPercent + '%';
  kprMonthly.textContent = formatRupiah(installment);
  kprLoanTotal.textContent = formatRupiah(loan);
  kprTotalInterest.textContent = formatRupiah(totalInterest);
  kprTotalPayment.textContent = formatRupiah(totalPayment);
}

kprDpRange.addEventListener('input', calculateKPR);
kprTenorRange.addEventListener('input', calculateKPR);
kprBungaRange.addEventListener('input', calculateKPR);

kprPrice.addEventListener('input', calculateKPR);

document.querySelectorAll('.kpr-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const price = btn.getAttribute('data-price');
    if (price) {
      kprPrice.value = formatRupiah(parseInt(price));
    }
    kprModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    setTimeout(calculateKPR, 100);
  });
});

function closeKprModal() {
  kprModal.classList.remove('active');
  document.body.style.overflow = '';
}

kprModalClose.addEventListener('click', closeKprModal);
kprModal.addEventListener('click', (e) => {
  if (e.target === kprModal) closeKprModal();
});

// ===== Lightbox =====
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
let currentGalleryIndex = 0;
const galleryItems = document.querySelectorAll('.gallery-item');

function openLightbox(index) {
  currentGalleryIndex = index;
  const img = galleryItems[index].querySelector('img');
  lightboxImg.src = img.src;
  lightboxImg.alt = img.alt;
  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden';
}

galleryItems.forEach((item, i) => {
  item.addEventListener('click', () => openLightbox(i));
});

document.querySelector('.lightbox-close').addEventListener('click', () => {
  lightbox.classList.remove('active');
  document.body.style.overflow = '';
});

document.querySelector('.lightbox-prev').addEventListener('click', () => {
  currentGalleryIndex = (currentGalleryIndex - 1 + galleryItems.length) % galleryItems.length;
  const img = galleryItems[currentGalleryIndex].querySelector('img');
  lightboxImg.src = img.src;
});

document.querySelector('.lightbox-next').addEventListener('click', () => {
  currentGalleryIndex = (currentGalleryIndex + 1) % galleryItems.length;
  const img = galleryItems[currentGalleryIndex].querySelector('img');
  lightboxImg.src = img.src;
});

lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }
});

document.addEventListener('keydown', (e) => {
  if (lightbox.classList.contains('active')) {
    if (e.key === 'Escape') { lightbox.classList.remove('active'); document.body.style.overflow = ''; }
    if (e.key === 'ArrowLeft') document.querySelector('.lightbox-prev').click();
    if (e.key === 'ArrowRight') document.querySelector('.lightbox-next').click();
  }
  if (videoModal.classList.contains('active') && e.key === 'Escape') closeVideoModal();
});

// ===== Video Tour =====
const videoModal = document.getElementById('videoModal');
const videoPlayer = document.getElementById('videoPlayer');

function openVideoModal() {
  videoModal.classList.add('active');
  document.body.style.overflow = 'hidden';
  videoPlayer.currentTime = 0;
  videoPlayer.play().catch(() => {});
}

function closeVideoModal() {
  videoModal.classList.remove('active');
  videoPlayer.pause();
  document.body.style.overflow = '';
}

document.getElementById('videoTourBtn')?.addEventListener('click', openVideoModal);
document.getElementById('videoModalClose')?.addEventListener('click', closeVideoModal);
videoModal?.addEventListener('click', (e) => {
  if (e.target === videoModal) closeVideoModal();
});

// ===== Testimonials Carousel =====
const testimonialTrack = document.getElementById('testimonialTrack');
const testimonialDots = document.querySelectorAll('.testimonial-dot');
let currentTestimonial = 0;

testimonialDots.forEach((dot, i) => {
  dot.addEventListener('click', () => {
    currentTestimonial = i;
    updateTestimonial();
  });
});

function updateTestimonial() {
  testimonialTrack.style.transform = `translateX(-${currentTestimonial * 100}%)`;
  testimonialDots.forEach((d, i) => d.classList.toggle('active', i === currentTestimonial));
}

// Auto-rotate testimonials
setInterval(() => {
  currentTestimonial = (currentTestimonial + 1) % testimonialDots.length;
  updateTestimonial();
}, 5000);

// ===== Contact Form =====
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const inputs = contactForm.querySelectorAll('input, textarea');
    const name = inputs[0].value;
    const email = inputs[1].value;
    const phone = inputs[2].value;
    const subject = inputs[3].value;
    const message = inputs[4].value;

    const text = `Halo Griya Purnama Indah,\n\nNama: ${name}\nEmail: ${email}\nTelepon: ${phone || '-'}\nSubjek: ${subject || '-'}\nPesan: ${message}\n\nDikirim dari website Griya Purnama Indah.`;

    const waUrl = `https://wa.me/6281223456789?text=${encodeURIComponent(text)}`;
    window.open(waUrl, '_blank');

    const btn = contactForm.querySelector('button[type="submit"]');
    btn.innerHTML = 'Terkirim! <i class="fas fa-check-circle"></i>';
    btn.style.background = '#2ecc71';
    setTimeout(() => {
      btn.innerHTML = 'Kirim Pesan <i class="fas fa-paper-plane"></i>';
      btn.style.background = '';
      contactForm.reset();
    }, 2000);
  });
}

// ===== Chatbot =====
const chatbot = document.getElementById('chatbot');
const chatbotBtn = document.getElementById('chatbotBtn');
const chatbotMsg = document.getElementById('chatbotMsg');
const chatbotInput = document.getElementById('chatbotInput');
const chatbotSend = document.getElementById('chatbotSend');

// ===== Chatbot Knowledge Base =====
function getUnitNames() { return Object.keys(propertyData); }

function getFacilitiesList() {
  const cards = document.querySelectorAll('.facility-card h3');
  return Array.from(cards).map(c => c.textContent);
}

function getUnitDetail(unit) {
  const d = propertyData[unit];
  if (!d) return null;
  const specs = d.specs.map(s => s.label).join(', ');
  return `${d.name}\n💵 Harga: ${d.price} (${d.emi})\n📐 Ukuran: ${specs}\n📝 ${d.desc}\n⭐ Fitur: ${d.features.join(', ')}`;
}

function getAllUnitsSummary() {
  return getUnitNames().map((name, i) => {
    const d = propertyData[name];
    return `${i+1}. <strong>${d.name}</strong> — ${d.price} (${d.emi})\n   📐 ${d.specs.map(s => s.label).join(' · ')}`;
  }).join('\n\n');
}

const chatbotIntents = [
  {
    id: 'greeting',
    keywords: ['halo', 'hai', 'hi', 'siang', 'pagi', 'malam', 'hallo', 'helo', 'hey', 'selamat'],
    reply: () => 'Halo! 👋 Ada yang bisa saya bantu mengenai <strong>Griya Purnama Indah</strong>? Saya bisa kasih info tentang unit, harga, fasilitas, lokasi, promo, dan lainnya!'
  },
  {
    id: 'thanks',
    keywords: ['terima kasih', 'makasih', 'thanks', 'thank', 'trims', 'thx'],
    reply: () => 'Sama-sama! 😊 Senang bisa membantu. Kalau ada pertanyaan lain, bilang aja ya. Salam hangat dari <strong>Griya Purnama Indah</strong>! 🏠'
  },
  {
    id: 'price_all',
    keywords: ['harga', 'price', 'biaya', 'berapa', 'mahal', 'murah', 'cost', 'price', 'dijual'],
    reply: () => `Berikut harga unit kami:\n\n${getAllUnitsSummary()}\n\nCicilan mulai Rp 2,7jt/bln. Ada promo DP 0% untuk Tipe Klasik! 🎉`
  },
  {
    id: 'location',
    keywords: ['lokasi', 'alamat', 'dimana', 'letak', 'posisi', 'daerah', 'cimahi'],
    reply: () => '📍 <strong>Griya Purnama Indah</strong>\nJl. Raya Cimahi No. 45, Kel. Citeureup\nKec. Cimahi Utara, Kota Cimahi, Jawa Barat 40512\n\n🏙️ Strategis dekat pusat kota, akses tol, sekolah, rumah sakit, dan pusat perbelanjaan.'
  },
  {
    id: 'facilities',
    keywords: ['fasilitas', 'facility', 'fitur', 'apa aja', 'fasilitasnya', 'lengkap'],
    reply: () => `Fasilitas lengkap untuk keluarga:\n🏊 Kolam Renang (dewasa & anak)\n🌳 Taman Hijau & Jogging Track\n🛡️ Keamanan 24 Jam + CCTV\n🕌 Mushola\n🚗 Area Parkir Luas\n🏋️ Fitness Center\n🏪 Mini Market\n🎠 Playground\n\nSemua fasilitas bisa dinikmati oleh penghuni!`
  },
  {
    id: 'bedroom',
    keywords: ['kamar', 'bedroom', 'kamar mandi', 'bathroom', 'kamar tidur', 'kt', 'km', 'ruangan'],
    reply: () => `Detail kamar per unit:\n• <strong>Tipe Modern:</strong> 3 KT + 2 KM (6×10m)\n• <strong>Tipe Klasik:</strong> 2 KT + 1 KM (5×8m)\n• <strong>Tipe Luxury:</strong> 4 KT + 3 KM (8×12m)\n\nSemua unit punya konsep open space yang fungsional!`
  },
  {
    id: 'booking',
    keywords: ['booking', 'pesan', 'beli', 'kpr', 'dp', 'angsuran', 'cicil', 'kredit', 'bayar'],
    reply: () => '🏦 <strong>Informasi Pembayaran & KPR</strong>\n\n✅ DP mulai 10%\n✅ Tenor hingga 30 tahun\n✅ Bunga mulai 6% per tahun\n✅ Bisa KPR Bank\n✅ Proses mudah & cepat\n\n💡 Gunakan fitur <strong>Simulasi KPR</strong> di tiap unit untuk hitung cicilan!\n\nHubungi <strong>(022) 1234-5678</strong> untuk info lebih detail.'
  },
  {
    id: 'size',
    keywords: ['luas', 'tanah', 'bangunan', 'ukuran', 'size', 'dimensi', 'meter'],
    reply: () => `Ukuran masing-masing unit:\n\n• <strong>Tipe Modern:</strong> 6×10m (LT 60m², LB 45m²)\n• <strong>Tipe Klasik:</strong> 5×8m (LT 40m², LB 30m²)\n• <strong>Tipe Luxury:</strong> 8×12m (LT 96m², LB 72m²)\n\nAda taman di setiap unit! 🏡`
  },
  {
    id: 'promo',
    keywords: ['promo', 'diskon', 'discount', 'hadiah', 'gratis', 'special', 'promosi'],
    reply: () => '🎉 <strong>Promo Spesial Bulan Ini!</strong>\n\n✅ Gratis biaya notaris & AJB\n✅ Free AC 2 unit (Tipe Modern & Luxury)\n✅ DP 0% untuk Tipe Klasik\n✅ Free biaya balik nama\n\n📅 Promo terbatas! Segera booking sebelum kehabisan!'
  },
  {
    id: 'modern',
    keywords: ['modern', 'tipe modern', 'unit modern'],
    reply: () => getUnitDetail('Tipe Modern') + '\n\n🔥 <strong>Best Seller!</strong> Cocok untuk keluarga muda.\nKlik tombol Detail di card unit untuk info lengkap!'
  },
  {
    id: 'klasik',
    keywords: ['klasik', 'tipe klasik', 'unit klasik'],
    reply: () => getUnitDetail('Tipe Klasik') + '\n\n🏡 Hunian hangat dengan sentuhan klasik yang elegan.\nKlik tombol Detail di card unit untuk info lengkap!'
  },
  {
    id: 'luxury',
    keywords: ['luxury', 'lux', 'mewah', 'tipe luxury', 'unit luxury', 'premium'],
    reply: () => getUnitDetail('Tipe Luxury') + '\n\n💎 Unit eksklusif dengan kolam renang pribadi!\nKlik tombol Detail di card unit untuk info lengkap!'
  },
  {
    id: 'compare',
    keywords: ['banding', 'perbedaan', 'bedanya', 'recommend', 'rekomendasi', 'saran', 'pilih', 'recommended'],
    reply: () => `💡 <strong>Saran Kami:</strong>\n\n• 🔹 <strong>Tipe Modern</strong> (Rp 450jt) — Cocok untuk keluarga muda, 3 KT, best seller!\n• 🔹 <strong>Tipe Klasik</strong> (Rp 380jt) — Paling ekonomis, cocok untuk pasangan baru\n• 🔹 <strong>Tipe Luxury</strong> (Rp 650jt) — Untuk yang menginginkan kemewahan maksimal\n\nKami siap bantu Anda survey langsung ke lokasi! 😊`
  },
  {
    id: 'kontak',
    keywords: ['kontak', 'telepon', 'phone', 'wa', 'whatsapp', 'email', 'hubungi', 'call'],
    reply: () => '📞 <strong>Hubungi Kami</strong>\n\n📱 Telepon: (022) 1234-5678\n💬 WhatsApp: 0812-2345-6789\n📧 Email: info@griyapurnama.id\n\n📍 Kantor: Jl. Raya Cimahi No. 45, Cimahi\n🕐 Senin-Sabtu: 08.00-17.00 WIB'
  },
  {
    id: 'survey',
    keywords: ['survey', 'tour', 'lihat', 'datang', 'kunjungi', 'lokasi langsung', 'jalan-jalan'],
    reply: () => 'Silakan booking jadwal kunjungan di form <strong>Booking</strong> di website kami! 😊\n\n✅ Gratis konsultasi properti\n✅ Tour keliling perumahan\n✅ Doorprize menarik\n\nAtau hubungi kami langsung di <strong>(022) 1234-5678</strong>!'
  },
  {
    id: 'security',
    keywords: ['aman', 'keamanan', 'security', 'cctv', 'satpam', 'safe', 'security'],
    reply: () => '🛡️ <strong>Sistem Keamanan 24 Jam</strong>\n\n✅ CCTV di seluruh area kompleks\n✅ Petugas security 24 jam\n✅ Gerbang satu pintu (one gate system)\n✅ Akses kartu untuk penghuni\n✅ Patroli rutin setiap malam\n\nKenyamanan & keamanan keluarga adalah prioritas kami!'
  },
  {
    id: 'environment',
    keywords: ['asri', 'hijau', 'taman', 'lingkungan', 'sejuk', 'pohon', 'alami', 'green'],
    reply: () => '🌳 <strong>Lingkungan Asri & Hijau</strong>\n\n✅ Dikelilingi taman-taman hijau\n✅ Jogging track yang rindang\n✅ Area bermain anak\n✅ Konsep ramah lingkungan\n✅ Udara sejuk & nyaman\n\nTempat yang sempurna untuk tumbuh kembang anak! 🌿'
  },
  {
    id: 'certificate',
    keywords: ['sertifikat', 'shm', 'legal', 'ijazah', 'surat', 'status', 'hak milik'],
    reply: () => '📜 <strong>Kelegalahan</strong>\n\n✅ Sertifikat Hak Milik (SHM)\n✅ IMB resmi\n✅ Bebas sengketa\n✅ Proses akad cepat & aman\n✅ Bantuan notaris dari kami\n\nSemua unit legal dan aman untuk dihuni!'
  },
  {
    id: 'gallery',
    keywords: ['galeri', 'gallery', 'foto', 'gambar', 'photo', 'video', 'tour virtual'],
    reply: () => '📸 Lihat galeri foto dan video tour perumahan di bagian <strong>Galeri</strong> website kami!\n\nAda koleksi foto unit, lingkungan, fasilitas, dan video tour lengkap. Yuk dicek! 🏠'
  },
  {
    id: 'testimonial',
    keywords: ['testimoni', 'testimonial', 'review', 'ulasan', 'kata orang', 'pengalaman'],
    reply: () => '💬 <strong>Testimoni Penghuni</strong>\n\n⭐ Budi Santoso (Tipe Modern):\n"Lingkungannya sangat asri dan nyaman. Akses ke kota juga mudah!"\n\n⭐ Siti Rahmawati (Tipe Klasik):\n"Keamanan 24 jam bikin tenang. Fasilitas lengkap!"\n\n⭐ Andi Prasetyo (Tipe Luxury):\n"Tipe Luxury luar biasa! Kolam renang pribadi dan taman luas."\n\nCek testimoni lengkap di website kami! 😊'
  },
  {
    id: 'price_modern',
    keywords: ['modern', 'harga modern', 'modern berapa', 'tipe modern harga'],
    reply: () => `💵 <strong>Tipe Modern:</strong> Rp 450 Juta\nCicilan mulai Rp 3,2jt/bln\n\n📐 6×10m | 3 KT | 2 KM | Parkir 1 Mobil\n🔥 <strong>Best Seller!</strong>`
  },
  {
    id: 'price_klasik',
    keywords: ['klasik', 'harga klasik', 'klasik berapa', 'tipe klasik harga'],
    reply: () => `💵 <strong>Tipe Klasik:</strong> Rp 380 Juta\nCicilan mulai Rp 2,7jt/bln\n\n📐 5×8m | 2 KT | 1 KM | Parkir 1 Mobil\n🏡 Paling ekonomis!`
  },
  {
    id: 'price_luxury',
    keywords: ['luxury', 'harga luxury', 'luxury berapa', 'mewah harga'],
    reply: () => `💵 <strong>Tipe Luxury:</strong> Rp 650 Juta\nCicilan mulai Rp 4,6jt/bln\n\n📐 8×12m | 4 KT | 3 KM | Parkir 2 Mobil\n💎 Unit premium dengan kolam renang pribadi!`
  }
];

function getBotReply(userMsg) {
  const msg = userMsg.toLowerCase().trim();
  if (!msg) return 'Silakan ketik pertanyaan Anda! 😊';

  let bestScore = 0;
  let bestIntent = null;

  for (const intent of chatbotIntents) {
    let score = 0;
    for (const kw of intent.keywords) {
      if (msg.includes(kw)) {
        score += kw.length / msg.length;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestIntent = intent;
    }
  }

  if (bestIntent && bestScore > 0.05) {
    return bestIntent.reply();
  }

  return 'Maaf, saya belum paham pertanyaan itu. 😅 Coba tanya dengan kata kunci seperti:\n\n🏠 <strong>Harga unit</strong>\n📍 <strong>Lokasi & alamat</strong>\n🏊 <strong>Fasilitas</strong>\n💰 <strong>Promo & diskon</strong>\n📞 <strong>Kontak</strong>\n📐 <strong>Ukuran & spesifikasi</strong>\n\nAtau hubungi <strong>(022) 1234-5678</strong> langsung!';
}

function addMessage(text, sender) {
  const div = document.createElement('div');
  div.className = `msg ${sender}`;
  div.innerHTML = `<p>${text.replace(/\n/g, '<br>')}</p>`;
  chatbotMsg.appendChild(div);
  chatbotMsg.scrollTop = chatbotMsg.scrollHeight;
}

function showTyping() {
  const div = document.createElement('div');
  div.className = 'typing-indicator';
  div.id = 'typingIndicator';
  for (let i = 0; i < 3; i++) {
    const dot = document.createElement('span');
    dot.className = 'typing-dot';
    div.appendChild(dot);
  }
  chatbotMsg.appendChild(div);
  chatbotMsg.scrollTop = chatbotMsg.scrollHeight;
}

function hideTyping() {
  const el = document.getElementById('typingIndicator');
  if (el) el.remove();
}

function handleSend() {
  const text = chatbotInput.value.trim();
  if (!text) return;
  addMessage(text, 'user');
  chatbotInput.value = '';
  showTyping();
  setTimeout(() => {
    hideTyping();
    const reply = getBotReply(text);
    addMessage(reply, 'bot');
  }, 1200);
}

if (chatbot && chatbotBtn) {
  chatbotBtn.addEventListener('click', () => chatbot.classList.toggle('active'));
}

if (chatbotSend && chatbotInput) {
  chatbotSend.addEventListener('click', handleSend);
  chatbotInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') handleSend();
  });
}

// Quick reply suggestions
const quickReplies = ['Harga unit', 'Fasilitas', 'Promo', 'Lokasi', 'Rekomendasi unit'];
function addQuickReplies() {
  const container = document.createElement('div');
  container.className = 'quick-replies';
  container.style.cssText = 'display:flex;gap:6px;flex-wrap:wrap;padding:0 14px 10px;';
  quickReplies.forEach(text => {
    const btn = document.createElement('button');
    btn.textContent = text;
    btn.style.cssText = 'padding:6px 12px;border-radius:50px;border:1px solid var(--border);background:var(--bg-card);color:var(--text);font-size:0.78rem;cursor:pointer;transition:all 0.2s;';
    btn.addEventListener('click', () => {
      chatbotInput.value = text;
      handleSend();
    });
    btn.addEventListener('mouseenter', () => {
      btn.style.background = 'var(--gradient)';
      btn.style.color = '#fff';
      btn.style.borderColor = 'transparent';
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.background = 'var(--bg-card)';
      btn.style.color = 'var(--text)';
      btn.style.borderColor = 'var(--border)';
    });
    container.appendChild(btn);
  });
  const inputWrap = document.querySelector('.chatbot-input');
  if (inputWrap) inputWrap.parentNode.insertBefore(container, inputWrap);
}
addQuickReplies();

// ===== Detail Modal =====
const propertyData = {
  'Tipe Modern': {
    name: 'Tipe Modern',
    price: 'Rp 450 Juta',
    emi: 'Mulai Rp 3,2jt/bln',
    image: 'img/house-1.jpg',
    desc: 'Desain minimalis modern dengan taman depan belakang. Cocok untuk keluarga muda yang menginginkan hunian stylish dengan budget terjangkau.',
    specs: [ { icon: 'fa-ruler-combined', label: '6 x 10 m' }, { icon: 'fa-bed', label: '3 Kamar Tidur' }, { icon: 'fa-bath', label: '2 Kamar Mandi' }, { icon: 'fa-car', label: 'Parkir 1 Mobil' }, { icon: 'fa-layer-group', label: 'Luas Tanah 60m²' }, { icon: 'fa-building', label: 'Luas Bangunan 45m²' } ],
    features: ['Taman depan & belakang', 'Listrik 2200 Watt', 'Air PAM', 'Sertifikat SHM', 'Konsep open space', 'Kitchen set modern'],
    badge: 'Best Seller'
  },
  'Tipe Klasik': {
    name: 'Tipe Klasik',
    price: 'Rp 380 Juta',
    emi: 'Mulai Rp 2,7jt/bln',
    image: 'img/house-2.jpg',
    desc: 'Hunian hangat dengan sentuhan klasik yang elegan. Pilihan tepat untuk keluarga yang mengutamakan kenyamanan dan nilai estetika.',
    specs: [ { icon: 'fa-ruler-combined', label: '5 x 8 m' }, { icon: 'fa-bed', label: '2 Kamar Tidur' }, { icon: 'fa-bath', label: '1 Kamar Mandi' }, { icon: 'fa-car', label: 'Parkir 1 Mobil' }, { icon: 'fa-layer-group', label: 'Luas Tanah 40m²' }, { icon: 'fa-building', label: 'Luas Bangunan 30m²' } ],
    features: ['Desain klasik modern', 'Listrik 1300 Watt', 'Air PAM', 'Sertifikat SHM', 'Taman minimalis', 'Interior hangat'],
    badge: null
  },
  'Tipe Luxury': {
    name: 'Tipe Luxury',
    price: 'Rp 650 Juta',
    emi: 'Mulai Rp 4,6jt/bln',
    image: 'img/house-3.jpg',
    desc: 'Unit eksklusif dengan kolam renang pribadi & taman luas. Dirancang untuk keluarga yang mendambakan kemewahan dan privasi maksimal.',
    specs: [ { icon: 'fa-ruler-combined', label: '8 x 12 m' }, { icon: 'fa-bed', label: '4 Kamar Tidur' }, { icon: 'fa-bath', label: '3 Kamar Mandi' }, { icon: 'fa-car', label: 'Parkir 2 Mobil' }, { icon: 'fa-layer-group', label: 'Luas Tanah 96m²' }, { icon: 'fa-building', label: 'Luas Bangunan 72m²' } ],
    features: ['Kolam renang pribadi', 'Taman luas', 'Listrik 3500 Watt', 'Air PAM', 'Sertifikat SHM', 'Garasi 2 mobil', 'Rooftop', 'Smart home system'],
    badge: 'Premium'
  }
};

const detailModal = document.getElementById('detailModal');
const detailModalClose = document.getElementById('detailModalClose');
const detailModalBody = document.getElementById('detailModalBody');

function openDetailModal(unitName) {
  const data = propertyData[unitName];
  if (!data) return;

  detailModalBody.innerHTML = `
    <div class="detail-modal-img">
      <img src="${data.image}" alt="${data.name}">
    </div>
    <div class="detail-modal-info">
      <h3>${data.name}</h3>
      <div class="detail-modal-price">${data.price}</div>
      <div class="detail-modal-emi">${data.emi}</div>
      <p class="detail-modal-desc">${data.desc}</p>
      <div class="detail-specs">
        ${data.specs.map(s => `<div class="detail-spec-item"><i class="fas ${s.icon}"></i>${s.label}</div>`).join('')}
      </div>
      <div class="detail-features">
        <h4><i class="fas fa-check-circle" style="color:#2ecc71;margin-right:6px"></i>Fitur Unggulan</h4>
        <ul>
          ${data.features.map(f => `<li><i class="fas fa-check"></i>${f}</li>`).join('')}
        </ul>
      </div>
      <div class="detail-actions">
        <button class="btn btn-primary btn-sm booking-from-detail" data-unit="${data.name}">
          <i class="fas fa-calendar-check"></i> Booking Sekarang
        </button>
        <button class="btn btn-outline btn-sm kpr-from-detail" data-unit="${data.name}">
          <i class="fas fa-calculator"></i> Simulasi KPR
        </button>
      </div>
    </div>
  `;

  detailModal.classList.add('active');
  document.body.style.overflow = 'hidden';

  detailModalBody.querySelector('.booking-from-detail').addEventListener('click', () => {
    closeDetailModal();
    const bookingSection = document.getElementById('booking');
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: 'smooth' });
      const unitSelect = document.getElementById('bookingUnit');
      if (unitSelect) unitSelect.value = data.name;
      const nameInput = document.getElementById('bookingName');
      setTimeout(() => { if (nameInput) nameInput.focus(); }, 600);
    }
  });

  detailModalBody.querySelector('.kpr-from-detail').addEventListener('click', () => {
    closeDetailModal();
    const prices = { 'Tipe Modern': 450000000, 'Tipe Klasik': 380000000, 'Tipe Luxury': 650000000 };
    const price = prices[data.name];
    if (price) {
      kprPrice.value = formatRupiah(price);
      setTimeout(calculateKPR, 100);
    }
    kprModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  });
}

function closeDetailModal() {
  detailModal.classList.remove('active');
  document.body.style.overflow = '';
}

detailModalClose.addEventListener('click', closeDetailModal);
detailModal.addEventListener('click', (e) => {
  if (e.target === detailModal) closeDetailModal();
});

document.querySelectorAll('.detail-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const unit = btn.getAttribute('data-unit');
    openDetailModal(unit);
  });
});

// ===== Booking Management =====
function getBookings() {
  try {
    return JSON.parse(localStorage.getItem('propertyBookings')) || [];
  } catch { return []; }
}

function saveBookings(bookings) {
  localStorage.setItem('propertyBookings', JSON.stringify(bookings));
}

function generateBookingCode() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let code = 'BP-';
  for (let i = 0; i < 6; i++) code += chars.charAt(Math.floor(Math.random() * chars.length));
  return code;
}

function addBooking(data) {
  const bookings = getBookings();
  const booking = {
    code: generateBookingCode(),
    name: data.name,
    phone: data.phone,
    email: data.email || '-',
    unit: data.unit,
    date: data.date,
    time: data.time,
    visitors: data.visitors,
    status: 'pending',
    createdAt: new Date().toISOString()
  };
  bookings.unshift(booking);
  saveBookings(bookings);

  const confirmModal = document.getElementById('bookingConfirmModal');
  const detailCard = document.getElementById('bookingDetailCard');
  if (confirmModal && detailCard) {
    detailCard.innerHTML = `
      <div class="detail-row"><span class="detail-label">Kode Booking</span><span class="booking-code">${booking.code}</span></div>
      <div class="detail-row"><span class="detail-label">Nama</span><span class="detail-value">${booking.name}</span></div>
      <div class="detail-row"><span class="detail-label">Telepon</span><span class="detail-value">${booking.phone}</span></div>
      <div class="detail-row"><span class="detail-label">Unit</span><span class="detail-value">${booking.unit}</span></div>
      <div class="detail-row"><span class="detail-label">Tanggal</span><span class="detail-value">${new Date(booking.date).toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span></div>
      <div class="detail-row"><span class="detail-label">Waktu</span><span class="detail-value">${booking.time}</span></div>
      <div class="detail-row"><span class="detail-label">Status</span><span class="booking-list-status status-pending">Menunggu Konfirmasi</span></div>
    `;
    confirmModal.classList.add('active');
    document.getElementById('bookingForm').reset();
  }
  return booking;
}

const bookingForm = document.getElementById('bookingForm');
if (bookingForm) {
  const dateInput = document.getElementById('bookingDate');
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split('T')[0];
  if (dateInput) {
    dateInput.setAttribute('min', minDate);
    dateInput.value = minDate;
  }
  const submitBtn = bookingForm.querySelector('button[type="submit"]');
  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('bookingName').value.trim();
    const phone = document.getElementById('bookingPhone').value.trim();
    const email = document.getElementById('bookingEmail').value.trim();
    const unit = document.getElementById('bookingUnit').value;
    const date = document.getElementById('bookingDate').value;
    const time = document.getElementById('bookingTime').value;
    const visitors = document.getElementById('bookingVisitors').value;

    if (!name || !phone || !unit || !date) return;

    addBooking({ name, phone, email, unit, date, time, visitors });

    const waText = `Halo Griya Purnama Indah,\n\nSaya ingin menjadwalkan kunjungan:\n\nNama: ${name}\nTelepon: ${phone}\nEmail: ${email}\nUnit: ${unit}\nTanggal: ${date}\nWaktu: ${time}\nJumlah Orang: ${visitors}\n\nKode Booking: - (baru dibuat)\n\nDikirim dari website Griya Purnama Indah.`;
    window.open(`https://wa.me/6281223456789?text=${encodeURIComponent(waText)}`, '_blank');

    submitBtn.innerHTML = 'Terkirim! <i class="fas fa-check-circle"></i>';
    submitBtn.style.background = '#2ecc71';
    setTimeout(() => {
      submitBtn.innerHTML = 'Jadwalkan Kunjungan';
      submitBtn.style.background = '';
    }, 2000);
  });
}

// Booking Confirm Modal Close
const bookingConfirmModal = document.getElementById('bookingConfirmModal');
document.getElementById('bookingConfirmClose')?.addEventListener('click', () => {
  bookingConfirmModal.classList.remove('active');
  document.body.style.overflow = '';
});
document.getElementById('bookingCloseBtn')?.addEventListener('click', () => {
  bookingConfirmModal.classList.remove('active');
  document.body.style.overflow = '';
});
bookingConfirmModal?.addEventListener('click', (e) => {
  if (e.target === bookingConfirmModal) {
    bookingConfirmModal.classList.remove('active');
    document.body.style.overflow = '';
  }
});

// ===== Booking List Modal =====
const bookingListModal = document.getElementById('bookingListModal');
document.getElementById('viewBookingsBtn')?.addEventListener('click', () => {
  renderBookingList();
  bookingListModal.classList.add('active');
  document.body.style.overflow = 'hidden';
});

document.getElementById('bookingListClose')?.addEventListener('click', () => {
  bookingListModal.classList.remove('active');
  document.body.style.overflow = '';
});
bookingListModal?.addEventListener('click', (e) => {
  if (e.target === bookingListModal) {
    bookingListModal.classList.remove('active');
    document.body.style.overflow = '';
  }
});

function renderBookingList() {
  const body = document.getElementById('bookingListBody');
  const bookings = getBookings();

  if (bookings.length === 0) {
    body.innerHTML = `<div class="booking-list-empty"><i class="fas fa-calendar-times"></i><p>Belum ada booking.</p><p style="font-size:0.85rem;margin-top:4px">Jadwalkan kunjungan Anda sekarang!</p></div>`;
    return;
  }

  body.innerHTML = bookings.map((b, i) => `
    <div class="booking-list-item">
      <div class="booking-list-icon"><i class="fas fa-home"></i></div>
      <div class="booking-list-info">
        <h4>${b.unit} <span class="booking-code">${b.code}</span></h4>
        <p>${new Date(b.date).toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })} | ${b.time} | ${b.name}</p>
      </div>
      <span class="booking-list-status ${b.status === 'confirmed' ? 'status-confirmed' : 'status-pending'}">${b.status === 'confirmed' ? 'Dikonfirmasi' : 'Menunggu'}</span>
      <button class="booking-list-delete" data-index="${i}" title="Hapus booking"><i class="fas fa-trash"></i></button>
    </div>
  `).join('');

  body.querySelectorAll('.booking-list-delete').forEach(btn => {
    btn.addEventListener('click', () => {
      const index = parseInt(btn.getAttribute('data-index'));
      const bookings = getBookings();
      bookings.splice(index, 1);
      saveBookings(bookings);
      renderBookingList();
    });
  });
}

// ===== Smooth Scroll =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});

// ===== Scroll Progress Bar =====
const progressBar = document.createElement('div');
progressBar.className = 'scroll-progress';
document.body.prepend(progressBar);

window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = (scrollTop / docHeight) * 100;
  progressBar.style.width = progress + '%';
});

// ===== Navbar Scroll Effect =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ===== Staggered Reveal with Delays =====
const staggerObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      const delay = entry.target.dataset.revealDelay || 0;
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, parseInt(delay) * 100);
      staggerObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale').forEach(el => staggerObserver.observe(el));

// ===== Typing Effect for Hero Subtitle =====
function typeWriter(element, text, speed = 40) {
  let i = 0;
  element.textContent = '';
  function type() {
    if (i < text.length) {
      element.textContent += text.charAt(i);
      i++;
      setTimeout(type, speed + Math.random() * 30);
    }
  }
  type();
}

const heroSubtitle = document.querySelector('.hero-content .hero-subtitle');
const heroSubtitleText = heroSubtitle?.textContent?.trim();
if (heroSubtitle && heroSubtitleText) {
  heroSubtitle.innerHTML = '<span class="typing-text"></span><span class="typing-cursor"></span>';
  const typingTextEl = heroSubtitle.querySelector('.typing-text');
  setTimeout(() => typeWriter(typingTextEl, heroSubtitleText), 600);
}

// ===== Mouse Parallax on Hero =====
const hero = document.querySelector('.hero');
if (hero) {
  hero.addEventListener('mousemove', (e) => {
    const { left, top, width, height } = hero.getBoundingClientRect();
    const x = (e.clientX - left) / width - 0.5;
    const y = (e.clientY - top) / height - 0.5;
    const content = hero.querySelector('.hero-content');
    if (content) {
      content.style.transform = `translate(${x * 20}px, ${y * 20}px)`;
    }
  });
  hero.addEventListener('mouseleave', () => {
    const content = hero.querySelector('.hero-content');
    if (content) {
      content.style.transform = 'translate(0, 0)';
      content.style.transition = 'transform 0.5s ease';
      setTimeout(() => { content.style.transition = ''; }, 500);
    }
  });
}

// ===== Ripple Effect on Buttons =====
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('click', function (e) {
    const rect = this.getBoundingClientRect();
    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    const size = Math.max(rect.width, rect.height);
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
    ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
});

// ===== Smooth Section Transitions =====
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.05 });

document.querySelectorAll('.section').forEach(section => {
  section.style.opacity = '0';
  section.style.transform = 'translateY(20px)';
  section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  sectionObserver.observe(section);
});

// ===== Loading Animation on Page Load =====
document.addEventListener('DOMContentLoaded', () => {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.5s ease';
  setTimeout(() => {
    document.body.style.opacity = '1';
  }, 100);
});
