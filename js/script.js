document.addEventListener('DOMContentLoaded', function () {

  // ---- Active Nav Page ----
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(function (link) {
    var href = link.getAttribute('href');
    if (href === currentPage) {
      link.closest('li')?.classList.add('active-nav');
    }
  });

  // ---- Navbar scroll effect ----
  var navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
  }

  // ---- Mobile menu toggle ----
  var menuBtn = document.getElementById('menu-btn');
  var mobileMenu = document.getElementById('mobile-menu');
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', function () {
      mobileMenu.classList.toggle('hidden');
      var icon = menuBtn.querySelector('i');
      if (icon) {
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times');
      }
    });
  }

  // ---- Mobile dropdown toggles ----
  document.querySelectorAll('.dropdown-toggle').forEach(function (toggle) {
    toggle.addEventListener('click', function (e) {
      if (window.innerWidth < 768) {
        e.preventDefault();
        var parent = this.closest('.group');
        var menu = parent ? parent.querySelector('.dropdown-menu') : null;
        if (menu) {
          menu.classList.toggle('open');
          var icon = this.querySelector('.dropdown-arrow');
          if (icon) {
            icon.classList.toggle('rotate-180');
          }
        }
      }
    });
  });

  // ---- Back to top button ----
  var backToTop = document.getElementById('back-to-top');
  if (backToTop) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 400) {
        backToTop.classList.add('show');
      } else {
        backToTop.classList.remove('show');
      }
    });
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ---- Smooth scroll for anchor links ----
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;
      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        var offset = 80;
        var targetPos = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: targetPos, behavior: 'smooth' });
      }
    });
  });

  // ---- Contact form validation ----
  var contactForm = document.getElementById('contact-form');
  if (contactForm) {
    var formInputs = contactForm.querySelectorAll('.form-input');
    formInputs.forEach(function (input) {
      input.addEventListener('blur', function () {
        validateField(this);
      });
      input.addEventListener('input', function () {
        if (this.classList.contains('error')) {
          validateField(this);
        }
      });
    });

    contactForm.addEventListener('submit', function (e) {
      var isValid = true;
      formInputs.forEach(function (input) {
        if (!validateField(input)) {
          isValid = false;
        }
      });
      if (!isValid) {
        e.preventDefault();
        var firstError = contactForm.querySelector('.form-input.error');
        if (firstError) firstError.focus();
      }
    });
  }

  function validateField(input) {
    var errorEl = input.parentElement.querySelector('.error-message');
    if (!errorEl) return true;
    var value = input.value.trim();
    var isValid = true;

    if (input.hasAttribute('required') && !value) {
      errorEl.textContent = 'Field ini wajib diisi';
      errorEl.style.display = 'block';
      input.classList.add('error');
      isValid = false;
    } else if (input.type === 'email' && value && !isValidEmail(value)) {
      errorEl.textContent = 'Format email tidak valid';
      errorEl.style.display = 'block';
      input.classList.add('error');
      isValid = false;
    } else if (input.type === 'tel' && value && !isValidPhone(value)) {
      errorEl.textContent = 'Format nomor telepon tidak valid';
      errorEl.style.display = 'block';
      input.classList.add('error');
      isValid = false;
    } else {
      errorEl.style.display = 'none';
      input.classList.remove('error');
    }
    return isValid;
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function isValidPhone(phone) {
    return /^[\d\s\-\+\(\)]{8,20}$/.test(phone);
  }

  // ---- Image lazy loading ----
  var lazyImages = document.querySelectorAll('img[data-src]');
  if ('IntersectionObserver' in window) {
    var imgObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var img = entry.target;
          img.src = img.getAttribute('data-src');
          img.removeAttribute('data-src');
          imgObserver.unobserve(img);
        }
      });
    });
    lazyImages.forEach(function (img) {
      imgObserver.observe(img);
    });
  } else {
    lazyImages.forEach(function (img) {
      img.src = img.getAttribute('data-src');
      img.removeAttribute('data-src');
    });
  }

  // ---- AOS initialization ----
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 600,
      once: true,
      offset: 50,
    });
  }

  // ---- Form submission success message ----
  var urlParams = new URLSearchParams(window.location.search);
  if (urlParams.get('form') === 'success') {
    var successMsg = document.getElementById('form-success');
    if (successMsg) {
      successMsg.classList.remove('hidden');
      successMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(function () {
        successMsg.classList.add('hidden');
      }, 5000);
    }
  }

});
