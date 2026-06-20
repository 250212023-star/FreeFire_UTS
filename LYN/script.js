// ── NAVIGASI HALAMAN ──
function showPage(id) {
  document.querySelectorAll('.page').forEach(function(p) { p.classList.remove('active'); });
  document.getElementById('page-' + id).classList.add('active');

  document.querySelectorAll('nav a').forEach(function(a) { a.classList.remove('active'); });
  var el = document.getElementById('nav-' + id);
  if (el) el.classList.add('active');

  document.getElementById('nav').classList.remove('open');
  window.scrollTo(0, 0);
}

// ── HAMBURGER ──
document.getElementById('hamburger').addEventListener('click', function () {
  document.getElementById('nav').classList.toggle('open');
});

// ── MODAL DATA ──
var chars = {
  adam:  { name:'ADAM',      role:'Assault', emoji:'img/',    desc:'Karakter starter Free Fire yang seimbang. Cocok untuk pemula yang baru belajar bermain.',    skill:'Tough Guy',      skillDesc:'Meningkatkan pertahanan saat HP rendah. Passive skill yang selalu aktif.' },
  kelly: { name:'KELLY',     role:'Speed',   emoji:'img', desc:'Atlet lari yang memilih jalan pejuang. Kecepatan adalah senjata utamanya.',                  skill:'Sprint',         skillDesc:'Meningkatkan kecepatan lari hingga 6% saat awal sprint. Berguna untuk rotasi cepat.' },
  moco:  { name:'MOCO',      role:'Intel',   emoji:'img', desc:'Hacker misterius yang mampu melacak pergerakan musuh menggunakan teknologi canggih.',          skill:'Hacker Eye',     skillDesc:'Musuh yang ditembak akan ditandai dan terlihat oleh seluruh tim selama 2 detik.' },
  alok:  { name:'DJ ALOK',   role:'Support', emoji:'img',    desc:'DJ internasional yang membawa musik ke medan perang. Karakter terkuat untuk mode tim.',       skill:'Drop the Beat',  skillDesc:'Menciptakan aura radius 5m: HP +5/detik & kecepatan +15% selama 5 detik.' },
  sonia:{ name:'SONIA',      role:'Support', emoji:'img',    desc:'Penyanyi pemberani yang turun langsung ke medan perang demi membela kebenaran.',              skill:'Rhythm',         skillDesc:'Memulihkan EP (energy point) sebesar 10 poin untuk diri sendiri dan rekan tim di sekitar setiap beberapa detik.' },
  chrono:{ name:'CHRONO',    role:'Assault', emoji:'img',    desc:'Superhero dari masa depan dengan kemampuan manipulasi waktu dan energi.',                     skill:'Time Turner',    skillDesc:'Membuat forcefield yang memblokir 600 damage. Kamu bisa menyerang dari dalam.' }
};

function openModal(id) {
  var c = chars[id];
  if (!c) return;
  document.getElementById('modalBody').innerHTML =
    '<h2>' + c.emoji + ' ' + c.name + '</h2>' +
    '<span class="char-role role-' + c.role.toLowerCase() + '">' + c.role + '</span>' +
    '<p>' + c.desc + '</p>' +
    '<div class="skill-box"><strong>🎯 SKILL: ' + c.skill + '</strong><span>' + c.skillDesc + '</span></div>';
  document.getElementById('modalOverlay').classList.add('open');
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
}

document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') closeModal();
});

// ── FORM VALIDASI ──
function kirimForm(e) {
  e.preventDefault();
  var nama  = document.getElementById('nama').value.trim();
  var email = document.getElementById('email').value.trim();
  var pesan = document.getElementById('pesan').value.trim();
  var valid = true;

  document.getElementById('errNama').textContent  = '';
  document.getElementById('errEmail').textContent = '';
  document.getElementById('errPesan').textContent = '';

  if (nama.length < 3) {
    document.getElementById('errNama').textContent = 'Nickname minimal 3 karakter.';
    valid = false;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    document.getElementById('errEmail').textContent = 'Email tidak valid.';
    valid = false;
  }
  if (pesan.length < 5) {
    document.getElementById('errPesan').textContent = 'Pesan minimal 5 karakter.';
    valid = false;
  }

  if (valid) {
    document.getElementById('formKontak').reset();
    document.getElementById('sukses').style.display = 'block';
    window.scrollTo(0, 0);
  }
}