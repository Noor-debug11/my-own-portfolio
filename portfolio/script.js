  // Hamburger Menu Functionality
    const hamburgerBtn = document.querySelector('.hamburger-btn');
    const mobileNav = document.querySelector('.mobile-nav');
    const overlay = document.querySelector('.overlay');
    
    hamburgerBtn.addEventListener('click', () => {
      mobileNav.classList.toggle('active');
      document.body.classList.toggle('menu-open');
      
      // Change icon based on menu state
      if (mobileNav.classList.contains('active')) {
        hamburgerBtn.innerHTML = '<i class="fas fa-times"></i>';
      } else {
        hamburgerBtn.innerHTML = '<i class="fas fa-bars"></i>';
      }
    });
    
    overlay.addEventListener('click', () => {
      mobileNav.classList.remove('active');
      document.body.classList.remove('menu-open');
      hamburgerBtn.innerHTML = '<i class="fas fa-bars"></i>';
    });
    
    // Close menu when clicking on a link
    const navLinks = document.querySelectorAll('.mobile-nav a');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('active');
        document.body.classList.remove('menu-open');
        hamburgerBtn.innerHTML = '<i class="fas fa-bars"></i>';
      });
    });
    
    // Dark Mode Functionality (if not already in script.js)
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    
    themeToggle.addEventListener('change', () => {
      document.body.classList.toggle('dark-mode');
      
      // Save preference to localStorage
      const isDarkMode = document.body.classList.contains('dark-mode');
      localStorage.setItem('darkMode', isDarkMode);
      
      // Update icon
      themeIcon.textContent = isDarkMode ? '☀️' : '🌙';
    });
    
    // Check for saved dark mode preference
    if (localStorage.getItem('darkMode') === 'true') {
      document.body.classList.add('dark-mode');
      themeToggle.checked = true;
      themeIcon.textContent = '☀️';
    }





// Dark mode toggle
const toggle = document.getElementById("theme-toggle");
const body = document.body;
const icon = document.getElementById("theme-icon");

toggle.addEventListener("change", () => {
  body.classList.toggle("dark");

  if (body.classList.contains("dark")) {
    icon.textContent = "☀️"; // light mode icon
  } else {
    icon.textContent = "🌙"; // dark mode icon
  }
});

  const tabBtns = document.querySelectorAll(".tab-btn");
  const tabPanels = document.querySelectorAll(".tab-panel");

  tabBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      tabBtns.forEach(b => b.classList.remove("active"));
      tabPanels.forEach(p => p.classList.remove("active"));

      btn.classList.add("active");
      const target = document.getElementById(btn.dataset.tab);
      if (target) target.classList.add("active");
    });
  });


  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      document.querySelector('.filter-btn.active')?.classList.remove('active');
      button.classList.add('active');
      const filter = button.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        card.style.display = (filter === 'all' || filter === category) ? 'block' : 'none';
      });
    });
  });





//  // Character counter for message textarea
//         const messageTextarea = document.getElementById('message');
//         const charCount = document.querySelector('.char-count');
        
//         messageTextarea.addEventListener('input', function() {
//             const currentLength = this.value.length;
//             charCount.textContent = `${currentLength}/500`;
            
//             if (currentLength > 500) {
//                 charCount.style.color = 'red';
//             } else {
//                 charCount.style.color = '#777';
//             }
//         });


  const messageTextarea = document.getElementById('message');
  const charCount = document.querySelector('.char-count');

  messageTextarea.addEventListener('input', function () {
    const currentLength = this.value.length;
    charCount.textContent = `${currentLength}/500`;
    charCount.style.color = currentLength > 500 ? 'red' : '#777';
  });








document.addEventListener('DOMContentLoaded', function() {
            const sliderContainer = document.querySelector('.slider-container');
            const testimonials = document.querySelectorAll('.testimonial');
            const dots = document.querySelectorAll('.dot');
            const prevBtn = document.querySelector('.prev-btn');
            const nextBtn = document.querySelector('.next-btn');
            const currentSlideDisplay = document.querySelector('.current-slide');
            const totalSlidesDisplay = document.querySelector('.total-slides');
            
            let currentIndex = 0;
            const totalSlides = testimonials.length;
            
            // Set total slides display
            totalSlidesDisplay.textContent = totalSlides;
            
            // Update slider position
            function updateSlider() {
                sliderContainer.style.transform = `translateX(-${currentIndex * 100}%)`;
                
                // Update dots
                dots.forEach((dot, index) => {
                    dot.classList.toggle('active', index === currentIndex);
                });
                
                // Update counter
                currentSlideDisplay.textContent = currentIndex + 1;
            }
            
            // Next slide
            function nextSlide() {
                currentIndex = (currentIndex + 1) % totalSlides;
                updateSlider();
            }
            
            // Previous slide
            function prevSlide() {
                currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
                updateSlider();
            }
            
            // Dot navigation
            dots.forEach(dot => {
                dot.addEventListener('click', function() {
                    currentIndex = parseInt(this.getAttribute('data-index'));
                    updateSlider();
                });
            });
            
            // Button events
            nextBtn.addEventListener('click', nextSlide);
            prevBtn.addEventListener('click', prevSlide);
            
            // Auto slide (optional)
            let slideInterval = setInterval(nextSlide, 5000);
            
            // Pause on hover
            const slider = document.querySelector('.testimonial-slider');
            slider.addEventListener('mouseenter', () => {
                clearInterval(slideInterval);
            });
            
            slider.addEventListener('mouseleave', () => {
                slideInterval = setInterval(nextSlide, 5000);
            });
        });