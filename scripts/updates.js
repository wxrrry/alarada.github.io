// Фильтрация обновлений
const filterButtons = document.querySelectorAll('.filter-btn');
const updateItems = document.querySelectorAll('.update-item');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Убираем активный класс со всех кнопок
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Добавляем активный класс к нажатой кнопке
        button.classList.add('active');
        
        const filter = button.getAttribute('data-filter');
        
        updateItems.forEach(item => {
            const itemStatus = item.getAttribute('data-status');
            
            if (filter === 'all' || itemStatus === filter) {
                item.style.display = 'block';
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'translateX(0)';
                }, 10);
            } else {
                item.style.opacity = '0';
                item.style.transform = 'translateX(-20px)';
                setTimeout(() => {
                    item.style.display = 'none';
                }, 300);
            }
        });
    });
});

// Плавное появление обновлений при загрузке
document.addEventListener('DOMContentLoaded', () => {
    updateItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-20px)';
        item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        
        setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'translateX(0)';
        }, index * 100);
    });
});


