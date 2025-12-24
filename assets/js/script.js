    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.getElementById('navMenu');

    mobileMenuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('nav a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });

    // Scroll Animation
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Animate skill bars when visible
                if (entry.target.id === 'skills') {
                    const skillBars = entry.target.querySelectorAll('.skill-progress');
                    skillBars.forEach(bar => {
                        const width = bar.getAttribute('data-width');
                        setTimeout(() => {
                            bar.style.width = width;
                        }, 200);
                    });
                }
            }
        });
    }, observerOptions);

    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });

    // Exercise 1: Color Changer
    const colorBox = document.getElementById('colorBox');
    colorBox.addEventListener('click', () => {
        const randomColor = '#' + Math.floor(Math.random()*16777215).toString(16);
        colorBox.style.background = randomColor;
    });

    // Exercise 2: Counter
    let counter = 0;
    const counterDisplay = document.getElementById('counterDisplay');
    const incrementBtn = document.getElementById('incrementBtn');
    const decrementBtn = document.getElementById('decrementBtn');
    const resetBtn = document.getElementById('resetBtn');

    incrementBtn.addEventListener('click', () => {
        counter++;
        counterDisplay.textContent = counter;
    });

    decrementBtn.addEventListener('click', () => {
        counter--;
        counterDisplay.textContent = counter;
    });

    resetBtn.addEventListener('click', () => {
        counter = 0;
        counterDisplay.textContent = counter;
    });

    // Exercise 3: Text Transformer
    const textInput = document.getElementById('textInput');
    const outputText = document.getElementById('outputText');

    textInput.addEventListener('input', (e) => {
        const text = e.target.value;
        outputText.textContent = text.toUpperCase().split('').reverse().join('');
    });

    // Exercise 4: Todo List
    const todoInput = document.getElementById('todoInput');
    const addTodoBtn = document.getElementById('addTodoBtn');
    const todoList = document.getElementById('todoList');

    addTodoBtn.addEventListener('click', () => {
        if (todoInput.value.trim() !== '') {
            const li = document.createElement('li');
            li.style.cssText = 'padding: 0.5rem; background: var(--bg-dark); margin-top: 0.5rem; border-radius: 5px; display: flex; justify-content: space-between; align-items: center;';
            li.innerHTML = `
                <span>${todoInput.value}</span>
                <button style="background: #ff4757; border: none; color: white; padding: 0.3rem 0.8rem; border-radius: 5px; cursor: pointer;" onclick="this.parentElement.remove()">✕</button>
            `;
            todoList.appendChild(li);
            todoInput.value = '';
        }
    });

    todoInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTodoBtn.click();
        }
    });

    // Exercise 5: Gallery Hover Effects
    document.querySelectorAll('.gallery-item').forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.2) rotate(5deg)';
        });
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) rotate(0deg)';
        });
    });

    // Exercise 6: Accordion
    document.querySelectorAll('.accordion-header').forEach(header => {
        header.addEventListener('click', function() {
            const content = this.nextElementSibling;
            const isOpen = content.style.maxHeight;
            
            // Close all accordions
            document.querySelectorAll('.accordion-content').forEach(item => {
                item.style.maxHeight = null;
            });
            
            // Toggle current accordion
            if (!isOpen) {
                content.style.maxHeight = content.scrollHeight + 'px';
                this.textContent = this.textContent.replace('▼', '▲');
            } else {
                this.textContent = this.textContent.replace('▲', '▼');
            }
        });
    });

    // Contact Form
    const contactForm = document.getElementById('contactForm');
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you for your message! I will get back to you soon.');
        contactForm.reset();
    });

    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add parallax effect to hero background
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const heroSection = document.getElementById('hero');
        if (heroSection) {
            heroSection.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });
    function loadComponent(id, file) {
  fetch(file)
    .then(res => res.text())
    .then(data => {
      document.getElementById(id).innerHTML = data;
    });
}

loadComponent("header", "components/header.html");
loadComponent("footer", "components/footer.html");


    // Active navigation link on scroll
    window.addEventListener('scroll', () => {
        const sections = document.querySelectorAll('section[id]');
        const scrollY = window.pageYOffset;

        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector(`nav a[href="#${sectionId}"]`);

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLink?.classList.add('active');
            } else {
                navLink?.classList.remove('active');
            }
    // Load Header dan Footer
async function loadComponents() {
  try {
    // Load Header
    const headerResponse = await fetch('includes/header.html');
    const headerHTML = await headerResponse.text();
    document.getElementById('header').innerHTML = headerHTML;

    // Load Footer
    const footerResponse = await fetch('includes/footer.html');
    const footerHTML = await footerResponse.text();
    document.getElementById('footer').innerHTML = footerHTML;

    // Initialize setelah load
    initMobileMenu();
    highlightActivePage();
    initContactForm();
  } catch (error) {
    console.error('Error loading components:', error);
  }
}

// Mobile Menu Toggle
function initMobileMenu() {
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const navMenu = document.getElementById('navMenu');

  if (mobileMenuBtn && navMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      navMenu.classList.toggle('active');
    });

    // Close menu saat link diklik
    navMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
      });
    });
  }
}

// Highlight halaman aktif di navigasi
function highlightActivePage() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('nav a');

  navLinks.forEach(link => {
    if (link.getAttribute('href') === currentPage) {
      link.classList.add('active');
    }
  });
}

// Contact Form Handler (opsional)
function initContactForm() {
  const contactForm = document.getElementById('contactForm');
  
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Form submitted! (Add your logic here)');
      // Di sini tambahkan logic untuk kirim email/API
    });
  }
}

// Jalankan saat halaman dimuat
document.addEventListener('DOMContentLoaded', loadComponents);
        });
    });