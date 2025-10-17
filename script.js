const pages = document.querySelectorAll('.page');
let currentPage = 0;

function showPage(index) {
  pages.forEach((page, i) => {
    page.classList.remove('active');
    if (i === index) page.classList.add('active');
  });
}

document.getElementById('next').addEventListener('click', () => {
  if (currentPage < pages.length - 1) {
    currentPage++;
    showPage(currentPage);
  }
});

document.getElementById('prev').addEventListener('click', () => {
  if (currentPage > 0) {
    currentPage--;
    showPage(currentPage);
  }
});

showPage(currentPage);

// === Slide toggle detail ===
function toggleDetail(header) {
    const job = header.parentElement;
    const detail = job.querySelector('.job-detail');
    const isActive = job.classList.toggle('active');
    
    if (isActive) {
      detail.style.display = 'block';
    } else {
      detail.style.display = 'none';
    }
  }
  
 // === Popup modern ===
 function openProjectPopup(company) {
    const popup = document.getElementById('projectPopup');
    const text = document.getElementById('popupText');
    let content = '';
  
    // === Isi popup berdasarkan perusahaan ===
    if (company === 'mozaik') {
      content = `
        <h3>Project: Aplikasi Perpustakaan</h3>
        <p>Dibangun dengan <strong>Laravel</strong>. Fitur: manajemen buku, anggota, transaksi peminjaman, dan laporan otomatis.
        UI clean serta responsif di semua perangkat.</p>
      `;
    } else if (company === 'dailyinn') {
      content = `
        <h3>Project: Menu Digital Restoran</h3>
        <p>Aplikasi menu interaktif berbasis web untuk Hotel Daily Inn. Fitur: tampilan menu digital, pemesanan, dan integrasi room service.
        Dibuat dengan HTML, CSS, dan PHP.</p>
      `;
    } else if (company === 'cchub') {
      content = `
        <h3>Project: POS Restoran & Bright Schools</h3>
        <ul>
          <li><strong>POS Restoran</strong> – Vue.js. Fitur: display menu, cart, catatan pesanan, metode pembayaran, cetak struk.</li>
          <li><strong>Bright Schools</strong> – Yii Framework. Fitur: manajemen siswa, invoice, pembayaran, laporan admin otomatis.</li>
        </ul>
      `;
    }
  
    text.innerHTML = content;
    popup.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  
    // === Scroll otomatis ke atas supaya popup langsung terlihat ===
    setTimeout(() => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    }, 100); // delay dikit biar popup udah muncul baru scroll
  }
  
  
  function closeProjectPopup() {
    const popup = document.getElementById('projectPopup');
    popup.style.display = 'none';
    document.body.style.overflow = 'auto';
  }
  



  // === Skill popup ===
  const skillsList = [
    { key: 'html', name: 'HTML', desc: 'Bahasa standar untuk membuat struktur halaman web.', anim: 'animate-fadeUp' },
    { key: 'css', name: 'CSS', desc: 'Memberi gaya visual pada halaman web.', anim: 'animate-zoomIn' },
    { key: 'js', name: 'JavaScript', desc: 'Membuat website interaktif dan dinamis.', anim: 'animate-rotateIn' },
    { key: 'php', name: 'PHP', desc: 'Bahasa backend untuk server dan logika data.', anim: 'animate-slideRight' },
    { key: 'mysql', name: 'MySQL', desc: 'Database populer untuk penyimpanan data.', anim: 'animate-bounceIn' },
    { key: 'laravel', name: 'Laravel', desc: 'Framework PHP modern berbasis MVC.', anim: 'animate-flipIn' },
    { key: 'yii', name: 'Yii Framework', desc: 'Framework PHP cepat dan efisien untuk enterprise.', anim: 'animate-slideRight' },
    { key: 'vue', name: 'Vue.js', desc: 'Framework JavaScript untuk UI reaktif.', anim: 'animate-zoomIn' },
    { key: 'qa', name: 'Quality Assurance', desc: 'Menjamin kualitas software melalui testing.', anim: 'animate-bounceIn' },
    { key: 'jaringan', name: 'Jaringan', desc: 'Mengelola dan memperbaiki sistem jaringan.', anim: 'animate-fadeUp' },
    { key: 'komputer', name: 'Jaringan Komputer', desc: 'Memahami koneksi antar perangkat.', anim: 'animate-rotateIn' },
  ];
  
  let currentSkillIndex = 0;
  
  function showSkillInfo(skillKey) {
    const popup = document.getElementById('skillPopup');
    const info = document.getElementById('skillInfo');
    const dialog = document.getElementById('skillDialog');
  
    // Temukan index skill
    currentSkillIndex = skillsList.findIndex(s => s.key === skillKey);
    const skill = skillsList[currentSkillIndex];
  
    // Isi konten popup
    info.innerHTML = `
      <h3>${skill.name}</h3>
      <p>${skill.desc}</p>
    `;
  
    popup.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  
    // Reset animasi agar bisa diulang
    dialog.className = 'popup-dialog';
    void dialog.offsetWidth;
    dialog.classList.add(skill.anim);
  
    // Scroll ke atas agar popup terlihat
    window.scrollTo({ top: 0, behavior: 'smooth' });
  
    updateSkillNavButtons();
  }
  
  function updateSkillNavButtons() {
    document.getElementById('prevSkill').disabled = currentSkillIndex === 0;
    document.getElementById('nextSkill').disabled = currentSkillIndex === skillsList.length - 1;
  }
  
  function showNextSkill() {
    if (currentSkillIndex < skillsList.length - 1) {
      showSkillInfo(skillsList[currentSkillIndex + 1].key);
    }
  }
  
  function showPrevSkill() {
    if (currentSkillIndex > 0) {
      showSkillInfo(skillsList[currentSkillIndex - 1].key);
    }
  }
  
  function closeSkillPopup() {
    document.getElementById('skillPopup').style.display = 'none';
    document.body.style.overflow = 'auto';
  }
  
  // Event tombol navigasi
  document.getElementById('nextSkill').addEventListener('click', showNextSkill);
  document.getElementById('prevSkill').addEventListener('click', showPrevSkill);
  

  function toggleOrgDetail(header) {
    const item = header.parentElement;
  
    // Tutup semua yang lain (biar hanya satu terbuka)
    document.querySelectorAll('.org-item').forEach(org => {
      if (org !== item) org.classList.remove('active');
    });
  
    // Toggle yang diklik
    item.classList.toggle('active');
  }
  

// Burung random ulang terus agar posisinya beda
setInterval(() => {
  document.querySelectorAll('.bird').forEach(b => {
    b.style.top = `${Math.random() * 120 + 40}px`;
  });
}, 12000);

  
  
  