// Animasi lingkaran berputar halus
document.querySelectorAll('.circle').forEach(circle => {
    circle.addEventListener('mouseover', () => {
        circle.style.transform = 'scale(1.2) rotate(10deg)';
        circle.style.transition = 'all 0.4s ease';
    });
    circle.addEventListener('mouseout', () => {
        circle.style.transform = 'scale(1) rotate(0deg)';
    });
});

// Tombol "Learn more" muncul animasi saat diklik
const btn = document.querySelector('.btn');
btn.addEventListener('click', () => {
    alert('Selamat datang di halaman Praktikum Web!');
});
