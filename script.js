document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Scroll 3D Reveal Observer
    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal-3d').forEach(el => scrollObserver.observe(el));

    // 2. Advanced 3D Mouse Parallax Tilt
    document.querySelectorAll('.tilt-card').forEach(el => {
        el.addEventListener('mousemove', e => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left, y = e.clientY - rect.top;
            const centerX = rect.width / 2, centerY = rect.height / 2;
            const rotateX = ((y - centerY) / centerY) * -10; 
            const rotateY = ((x - centerX) / centerX) * 10;
            el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });
        el.addEventListener('mouseleave', () => {
            el.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
            el.style.transition = 'transform 0.5s ease-out';
            setTimeout(() => { el.style.transition = 'transform 0.1s ease-out'; }, 500);
        });
    });

    // 3. Dynamic Services Modal Logic
    const modal = document.getElementById('service-modal');
    if (modal) {
        const modalTitle = document.getElementById('modal-title');
        const modalImg = document.getElementById('modal-img');
        const modalDesc = document.getElementById('modal-desc');
        const closeBtns = document.querySelectorAll('.close-modal');

        // Open Modal
        document.querySelectorAll('.learn-more-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                modalTitle.textContent = btn.getAttribute('data-title');
                modalDesc.innerHTML = btn.getAttribute('data-details');
                modalImg.src = btn.getAttribute('data-img');
                
                modal.classList.remove('invisible', 'opacity-0');
                modal.classList.add('active', 'opacity-100', 'visible');
            });
        });

        // Close Modal
        const closeModal = () => {
            modal.classList.remove('active', 'opacity-100', 'visible');
            modal.classList.add('invisible', 'opacity-0');
        };

        closeBtns.forEach(btn => btn.addEventListener('click', closeModal));
        modal.addEventListener('click', (e) => { if(e.target === modal) closeModal(); });
    }

    // 4. Mobile Menu Toggle
    const btn = document.getElementById('mobile-menu-btn');
    const menu = document.getElementById('mobile-menu');
    if (btn && menu) btn.addEventListener('click', () => menu.classList.toggle('hidden'));
});