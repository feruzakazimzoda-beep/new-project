document.addEventListener('DOMContentLoaded', () => {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const menuCards = document.querySelectorAll('.menu-card');

    // Filter funksiyasi
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Aktiv klassni almashtirish
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const category = button.getAttribute('data-category');

            // Cardlarni saralash animatsiyasi bilan
            menuCards.forEach(card => {
                card.style.opacity = '0';
                card.style.transform = 'scale(0.8)';
                
                setTimeout(() => {
                    if (category === 'all' || card.getAttribute('data-category') === category) {
                        card.style.display = 'block';
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'scale(1)';
                        }, 50);
                    } else {
                        card.style.display = 'none';
                    }
                }, 300);
            });
        });
    });

    // Tugma bosilganda "Savat" raqamini oshirish (Interaktivlik uchun)
    const cartBadge = document.querySelector('.badge');
    let count = 0;

    menuCards.forEach(card => {
        card.addEventListener('click', () => {
            count++;
            cartBadge.innerText = count;
            cartBadge.style.transform = 'scale(1.5)';
            setTimeout(() => cartBadge.style.transform = 'scale(1)', 200);
        });
    });
});