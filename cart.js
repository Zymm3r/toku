// ===== TOKU SHOP — SHARED PRODUCT DATA & CART LOGIC =====
window.TOKU_PRODUCTS = [
  {
    id: 0, name: "DX Kuuga Belt", series: "Kamen Rider Kuuga",
    price: 3200,
    desc: "เข็มขัดแปลงร่างของกูก้า มาพร้อมเสียงและไฟสวยงาม",
    img: "images/kuuga.png",
    badge: "ขายดี"
  },
  {
    id: 1, name: "DX Agito Belt", series: "Kamen Rider Agito",
    price: 3400,
    desc: "เข็มขัดอาจิโตะ ครบทุก Form พร้อมไฟ LED",
    img: "images/agito.png", badge: ""
  },
  {
    id: 2, name: "DX V-Buckle", series: "Kamen Rider Ryuki",
    price: 2800,
    desc: "บัคเกิ้ลรูปตัว V พร้อมสล็อตใส่ Advent Card",
    img: "images/ryuki.png", badge: ""
  },
  {
    id: 3, name: "DX Faiz Driver", series: "Kamen Rider 555",
    price: 3600,
    desc: "ไดรเวอร์ Φ's มาพร้อม Phone/Blaster พร้อมเสียง",
    img: "images/faiz.png", badge: "ขายดี"
  },
  {
    id: 4, name: "DX Blade Rouzer", series: "Kamen Rider Blade",
    price: 3100,
    desc: "เราเซอร์สไตล์การ์ดพร้อมฟังก์ชัน Slot-in",
    img: "images/blade.png", badge: ""
  },
  {
    id: 5, name: "DX Hibiki Belt", series: "Kamen Rider Hibiki",
    price: 2900,
    desc: "เข็มขัดสไตล์โอนิ มาพร้อมเสียงกลองขนาดย่อ",
    img: "images/hibiki.png", badge: ""
  },
  {
    id: 6, name: "DX Kabuto Zecter", series: "Kamen Rider Kabuto",
    price: 3300,
    desc: "Zecter รูปแมลงด้วง CLOCK UP SYSTEM",
    img: "images/kabuto.png", badge: ""
  },
  {
    id: 7, name: "DX Den-O Belt", series: "Kamen Rider Den-O",
    price: 3500,
    desc: "เข็มขัดเดนโอ พร้อมฟอร์ม Sword/Rod/Axe/Gun",
    img: "images/deno.png", badge: "ขายดี"
  },
  {
    id: 8, name: "DX Kiva Belt", series: "Kamen Rider Kiva",
    price: 3200,
    desc: "เข็มขัดคิวะ มาพร้อม Kiva Fuestile และ Kivat",
    img: "images/kiva.png", badge: ""
  },
  {
    id: 9, name: "DX Decade Driver", series: "Kamen Rider Decade",
    price: 3700,
    desc: "ไดรเวอร์ทศวรรษ พร้อม Card อ่านได้ทุกยุค",
    img: "images/decade.png", badge: ""
  },
  {
    id: 10, name: "DX Double Driver", series: "Kamen Rider W",
    price: 4200,
    desc: "ไดรเวอร์คู่ CycloneJoker พร้อม Gaia Memory",
    img: "images/double.png", badge: "HOT"
  },
  {
    id: 11, name: "DX OOO Driver", series: "Kamen Rider OOO",
    price: 3900,
    desc: "ไดรเวอร์ OOO พร้อมชุด TaToBa Core Medal",
    img: "images/ooo.png", badge: ""
  },
  {
    id: 12, name: "DX Fourze Driver", series: "Kamen Rider Fourze",
    price: 3800,
    desc: "ไดรเวอร์ Fourze พร้อม AstroSwitch ครบ 4 ช่อง",
    img: "images/fourze.png", badge: ""
  },
  {
    id: 13, name: "DX Wizard Driver", series: "Kamen Rider Wizard",
    price: 3600,
    desc: "ไดรเวอร์วิซาร์ด มาพร้อม Wizard Ring",
    img: "images/wizard.png", badge: ""
  },
  {
    id: 14, name: "DX Sengoku Driver", series: "Kamen Rider Gaim",
    price: 4500,
    desc: "ไดรเวอร์เซ็นโกกุ พร้อมชุด Lockseed",
    img: "images/gaim.png", badge: "HOT"
  },
  {
    id: 15, name: "DX Drive Driver", series: "Kamen Rider Drive",
    price: 4000,
    desc: "ไดรเวอร์ Drive พร้อม Shift Car ชุด Type Speed",
    img: "images/drive.png", badge: ""
  },
  {
    id: 16, name: "DX Ghost Driver", series: "Kamen Rider Ghost",
    price: 3700,
    desc: "ไดรเวอร์ Ghost พร้อม Ore Eyecon",
    img: "images/ghost.png", badge: ""
  },
  {
    id: 17, name: "DX Gamer Driver", series: "Kamen Rider Ex-Aid",
    price: 4300,
    desc: "ไดรเวอร์ Gamer พร้อม Mighty Action X Gashat",
    img: "images/exaid.png", badge: "HOT"
  },
  {
    id: 18, name: "DX Build Driver", series: "Kamen Rider Build",
    price: 4600,
    desc: "ไดรเวอร์ Build พร้อม RabbitTank Fullbottle คู่",
    img: "images/build.png", badge: "ใหม่"
  },
  {
    id: 19, name: "DX Ziku Driver", series: "Kamen Rider Zi-O",
    price: 4800,
    desc: "ไดรเวอร์ Zi-O พร้อม Zi-O & Geiz Ridewatch",
    img: "images/ziO.png", badge: "ใหม่"
  },
  {
    id: 20, name: "!DX ZEZTZ DRIVER!", series: "Kamen Rider ZEZTZ",
    price: 4800,
    desc: "ไดรเวอร์ ZEZTZ พร้อม Capsem",
    img: "images/ZEZTZ.png", badge: "ใหม่"
  }
];

// ===== CART FUNCTIONS =====
function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem('toku-cart') || '[]');
  const total = cart.reduce((s, i) => s + i.qty, 0);
  document.querySelectorAll('#nav-cart-count').forEach(el => {
    el.textContent = total;
    el.style.display = total > 0 ? 'flex' : 'none';
  });
}

function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2800);
}

document.addEventListener('DOMContentLoaded', updateCartCount);