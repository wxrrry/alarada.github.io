// Фильтрация товаров по категориям
const categoryButtons = document.querySelectorAll('.category-btn-redesigned, .category-btn');
const shopItems = document.querySelectorAll('.shop-item-redesigned, .shop-item');

categoryButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Убираем активный класс со всех кнопок
        categoryButtons.forEach(btn => btn.classList.remove('active'));
        // Добавляем активный класс к нажатой кнопке
        button.classList.add('active');
        
        const category = button.getAttribute('data-category');
        
        shopItems.forEach(item => {
            const itemCategory = item.getAttribute('data-category');
            
            if (category === 'all' || itemCategory === category) {
                item.style.display = 'flex';
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'scale(1)';
                }, 10);
            } else {
                item.style.opacity = '0';
                item.style.transform = 'scale(0.8)';
                setTimeout(() => {
                    item.style.display = 'none';
                }, 300);
            }
        });
    });
});

// Обработка покупки
const buyButtons = document.querySelectorAll('.buy-btn-redesigned, .buy-btn');

buyButtons.forEach(button => {
    button.addEventListener('click', () => {
        const shopItem = button.closest('.shop-item-redesigned, .shop-item');
        const itemName = shopItem.querySelector('.item-title-redesigned, h3').textContent;
        const itemPrice = shopItem.querySelector('.item-price-redesigned, .item-price').textContent;
        
        // Здесь должна быть реальная логика покупки
        // Для демонстрации показываем уведомление
        if (confirm(`Вы уверены, что хотите купить "${itemName}" за ${itemPrice}?`)) {
            showNotification('Товар добавлен в корзину!', 'success');
        }
    });
});


