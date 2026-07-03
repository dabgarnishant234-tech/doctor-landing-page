document.addEventListener('DOMContentLoaded', () => {
    
    // Scroll 3D Reveal
    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal-3d').forEach(el => scrollObserver.observe(el));

    // Dynamic Services Modal Logic
    const modal = document.getElementById('service-modal');
    if (modal) {
        const modalTitle = document.getElementById('modal-title');
        const modalImg = document.getElementById('modal-img');
        const modalDesc = document.getElementById('modal-desc');
        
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

        const closeModal = () => {
            modal.classList.remove('active', 'opacity-100', 'visible');
            modal.classList.add('invisible', 'opacity-0');
        };

        document.querySelectorAll('.close-modal').forEach(btn => btn.addEventListener('click', closeModal));
        modal.addEventListener('click', (e) => { if(e.target === modal) closeModal(); });
    }

    // Mobile Menu Toggle Logic (This powers the three horizontal lines)
    const btn = document.getElementById('mobile-menu-btn');
    const menu = document.getElementById('mobile-menu');
    if (btn && menu) btn.addEventListener('click', () => menu.classList.toggle('hidden'));
});