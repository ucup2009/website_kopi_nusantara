/***********************
     Data jenis kopi (array)
     setiap object: id, name, origin, img, desc, tasting (array)
    ***********************/
    const types = [
      {
        id: 0,
        name: "Kopi Arabika Gayo",
        origin: "Aceh (Gayo)",
        img: "arabika.jpg",
        desc: "Arabika Gayo terkenal dengan aroma floral, keasaman yang lembut, dan aftertaste yang bersih. Tanaman tumbuh di ketinggian tinggi sehingga menghasilkan karakter kompleks.",
        tasting: ["Fruity", "Floral", "Balanced Acidity"]
      },
      {
        id: 1,
        name: "Kopi Robusta Lampung",
        origin: "Lampung",
        img: "assets/kopirobusta.jpg",
        desc: "Robusta Lampung memiliki body tebal dan rasa yang lebih pahit dibanding Arabika. Sering digunakan untuk campuran espresso dan kopi instan.",
        tasting: ["Bold", "Chocolate Notes", "Full Body"]
      },
      {
        id: 2,
        name: "Kopi Toraja",
        origin: "Sulawesi Selatan (Toraja)",
        img: "assets/kopitoraja.jpg",
        desc: "Kopi Toraja terkenal dengan rasa earthy, kompleks, dan seringkali memiliki aroma spicy. Dipanen dari perkebunan di daerah pegunungan.",
        tasting: ["Earthy", "Spicy", "Complex"]
      },
      {
        id: 3,
        name: "Kopi Kintamani",
        origin: "Bali (Kintamani)",
        img: "assets/kopibali.jfif",
        desc: "Kintamani cenderung memiliki profil rasa yang bright, dengan catatan buah atau citrus ringan. Umumnya dipanen di dataran tinggi Bali.",
        tasting: ["Citrusy", "Bright", "Clean"]
      },
      {
        id: 4,
        name: "Kopi Flores Bajawa",
        origin: "Flores (Bajawa)",
        img: "assets/kopiflores.jpg",
        desc: "Flores Bajawa sering menunjukkan profil nutty dan chocolaty, dengan sentuhan fruity di aftertaste. Cocok untuk penggemar rasa manis alami.",
        tasting: ["Nutty", "Chocolaty", "Fruity Finish"]
      },
      {
        id: 5,
        name: "Kopi Papua (Wamena)",
        origin: "Papua (Wamena)",
        img: "assets/kopipapua.jpg",
        desc: "Kopi Papua menawarkan aroma manis alami dan profil rasa yang ringan hingga medium, dengan sedikit keasaman yang menyegarkan.",
        tasting: ["Sweet", "Light Acidity", "Smooth"]
      }
    ];

    /***********************
     Render types grid
    ***********************/
    const typesGrid = document.getElementById('typesGrid');
    types.forEach(t => {
      const card = document.createElement('article');
      card.className = 'type-card';
      card.setAttribute('tabindex', '0');
      card.innerHTML = `
        <img src="${t.img}" alt="${t.name}" loading="lazy" />
        <div class="tc">
          <h3>${t.name}</h3>
          <p>${t.origin}</p>
        </div>
      `;
      // click opens modal with this data
      card.querySelector('img').addEventListener('click', () => openModal(t.id));
      card.addEventListener('keydown', e => { if(e.key === 'Enter') openModal(t.id) });
      typesGrid.appendChild(card);
    });

    /***********************
     Render gallery images
    ***********************/
    const galleryImgs = [
      "galeri/1.jpg",
      "galeri/2.jpg",
      "galeri/3.jpg",
      "galeri/4.jpg",
      "galeri/5.jpg",
      "galeri/7.jpg",
      "galeri/6.jpg"
    ];
    const galleryGrid = document.getElementById('galleryGrid');
    galleryImgs.forEach(src => {
      const img = document.createElement('img');
      img.src = src;
      img.loading = 'lazy';
      img.alt = 'Galeri Kopi Nusantara';
      img.addEventListener('click', ()=> showLightbox(src));
      galleryGrid.appendChild(img);
    });

    /***********************
     Modal functions
    ***********************/
    const overlayModal = document.getElementById('overlayModal');
    function openModal(id){
      const obj = types.find(t => t.id === id);
      if(!obj) return;
      document.getElementById('modalImg').src = obj.img;
      document.getElementById('modalTitle').innerText = obj.name;
      document.getElementById('modalOrigin').innerText = 'Asal: ' + obj.origin;
      document.getElementById('modalDesc').innerText = obj.desc;
      const tags = document.getElementById('modalTags');
      tags.innerHTML = '';
      obj.tasting.forEach(tag => {
        const span = document.createElement('span');
        span.style.padding = '8px 10px';
        span.style.borderRadius = '999px';
        span.style.fontWeight = '700';
        span.style.background = 'linear-gradient(90deg, rgba(200,169,126,0.12), rgba(200,169,126,0.06))';
        span.style.color = 'var(--muted)';
        span.style.fontSize = '13px';
        span.innerText = tag;
        tags.appendChild(span);
      });
      overlayModal.style.display = 'flex';
      overlayModal.setAttribute('aria-hidden','false');
      // trap focus (basic)
      document.querySelector('.modal-close').focus();
    }
    function closeModal(){
      overlayModal.style.display = 'none';
      overlayModal.setAttribute('aria-hidden','true');
    }

    // close modal when clicking outside modal content
    overlayModal.addEventListener('click', (e)=>{
      if(e.target === overlayModal) closeModal();
    });

    /***********************
     Lightbox
    ***********************/
    const overlayLightbox = document.getElementById('overlayLightbox');
    function showLightbox(src){
      document.getElementById('lightboxImg').src = src;
      overlayLightbox.style.display = 'flex';
    }
    function closeLightbox(){
      overlayLightbox.style.display = 'none';
    }
    overlayLightbox.addEventListener('click', (e)=>{
      if(e.target === overlayLightbox) closeLightbox();
    });

    /***********************
     Contact form
    ***********************/
    const contactForm = document.getElementById('contactForm');
    contactForm.addEventListener('submit', function(e){
      e.preventDefault();
      // simple validation
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();
      if(!name || !email || !message){
        alert('Mohon isi semua field sebelum mengirim.');
        return;
      }
      // show success (could send to server via fetch)
      alert('Terima kasih, pesan Anda telah terkirim. Kami akan menghubungi Anda segera.');
      contactForm.reset();
    });

    /***********************
     Small: smooth scroll for internal links
    ***********************/
    document.querySelectorAll('a[href^="#"]').forEach(a=>{
      a.addEventListener('click', function(e){
        const href = this.getAttribute('href');
        if(href === '#' || href === '') return;
        e.preventDefault();
        const el = document.querySelector(href);
        if(!el) return;
        el.scrollIntoView({behavior:'smooth', block:'start'});
      });
    });

    /***********************
     Accessibility: close modal with ESC
    ***********************/
    document.addEventListener('keydown', (e)=>{
      if(e.key === 'Escape'){
        closeModal();
        closeLightbox();
      }
    });