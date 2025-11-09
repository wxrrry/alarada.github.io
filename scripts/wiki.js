// Управление разделами википедии
document.addEventListener('DOMContentLoaded', () => {
    const menuLinks = document.querySelectorAll('.wiki-menu-link');
    const sections = document.querySelectorAll('.wiki-section');
    
    // Функция для переключения разделов
    function showSection(sectionId) {
        // Скрываем все разделы
        sections.forEach(section => {
            section.classList.remove('active');
        });
        
        // Показываем выбранный раздел
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.classList.add('active');
            // Убираем scrollIntoView чтобы не было дергания страницы
        }
        
        // Обновляем активное состояние в меню
        menuLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-section') === sectionId) {
                link.classList.add('active');
            }
        });
    }
    
    // Обработчики кликов на пункты меню
    menuLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const sectionId = link.getAttribute('data-section');
            if (sectionId) {
                showSection(sectionId);
                
                // Обновляем URL без перезагрузки страницы
                history.pushState({ section: sectionId }, '', `#${sectionId}`);
            }
        });
    });
    
    // Обработка навигации по истории браузера
    window.addEventListener('popstate', (e) => {
        if (e.state && e.state.section) {
            showSection(e.state.section);
        } else {
            // Если нет состояния, проверяем hash в URL
            const hash = window.location.hash.substring(1);
            if (hash) {
                showSection(hash);
            } else {
                // По умолчанию показываем первый раздел
                showSection('start');
            }
        }
    });
    
    // Проверка hash при загрузке страницы
    const hash = window.location.hash.substring(1);
    if (hash && document.getElementById(hash)) {
        showSection(hash);
    } else {
        // По умолчанию показываем первый раздел
        showSection('start');
    }
    
    // Плавная прокрутка меню к активному пункту
    function scrollToActiveMenuItem() {
        const activeLink = document.querySelector('.wiki-menu-link.active');
        if (activeLink) {
            activeLink.scrollIntoView({ 
                behavior: 'smooth', 
                block: 'center',
                inline: 'nearest'
            });
        }
    }
    
    // Прокручиваем к активному пункту после небольшой задержки
    setTimeout(scrollToActiveMenuItem, 300);

    // Mobile menu toggle for wiki
    const wikiMenuToggle = document.getElementById('wikiMenuToggle');
    const wikiSidebar = document.getElementById('wikiSidebar');
    const wikiSidebarClose = document.getElementById('wikiSidebarClose');

    // Create overlay for mobile menu (only on mobile)
    let overlay = null;
    if (window.innerWidth <= 768) {
        overlay = document.createElement('div');
        overlay.className = 'wiki-overlay';
        overlay.style.cssText = `
            display: none;
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.2);
            z-index: 1001;
            backdrop-filter: none;
            -webkit-backdrop-filter: none;
            pointer-events: auto;
        `;
        document.body.appendChild(overlay);
    }

    if (wikiMenuToggle && wikiSidebar) {
        wikiMenuToggle.addEventListener('click', () => {
            wikiSidebar.classList.add('active');
            if (overlay) {
                // Wait for sidebar to open, then calculate its actual width
                setTimeout(() => {
                    const sidebarRect = wikiSidebar.getBoundingClientRect();
                    overlay.style.display = 'block';
                    overlay.style.left = `${sidebarRect.width}px`;
                    overlay.style.width = `calc(100% - ${sidebarRect.width}px)`;
                }, 10);
            }
            document.body.style.overflow = 'hidden';
        });
    }

    if (wikiSidebarClose && wikiSidebar) {
        wikiSidebarClose.addEventListener('click', () => {
            wikiSidebar.classList.remove('active');
            if (overlay) {
                overlay.style.display = 'none';
            }
            document.body.style.overflow = '';
        });
    }

    // Close sidebar when clicking overlay
    if (overlay) {
        overlay.addEventListener('click', () => {
            if (wikiSidebar) {
                wikiSidebar.classList.remove('active');
                overlay.style.display = 'none';
                document.body.style.overflow = '';
            }
        });
    }

    // Close sidebar when clicking outside on mobile
    if (wikiSidebar) {
        document.addEventListener('click', (e) => {
            if (window.innerWidth <= 768 && wikiSidebar.classList.contains('active')) {
                if (!wikiSidebar.contains(e.target) && !wikiMenuToggle.contains(e.target) && (!overlay || e.target !== overlay)) {
                    wikiSidebar.classList.remove('active');
                    if (overlay) {
                        overlay.style.display = 'none';
                    }
                    document.body.style.overflow = '';
                }
            }
        });
    }

    // Close sidebar when clicking menu item on mobile
    menuLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768 && wikiSidebar) {
                wikiSidebar.classList.remove('active');
                if (overlay) {
                    overlay.style.display = 'none';
                }
                document.body.style.overflow = '';
            }
        });
    });

    // Handle window resize - recreate overlay if needed
    window.addEventListener('resize', () => {
        if (window.innerWidth <= 768 && !overlay) {
            overlay = document.createElement('div');
            overlay.className = 'wiki-overlay';
            overlay.style.cssText = `
                display: none;
                position: fixed;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: rgba(0, 0, 0, 0.2);
                z-index: 1001;
                backdrop-filter: none;
                -webkit-backdrop-filter: none;
                pointer-events: auto;
            `;
            document.body.appendChild(overlay);
            
            overlay.addEventListener('click', () => {
                if (wikiSidebar) {
                    wikiSidebar.classList.remove('active');
                    overlay.style.display = 'none';
                    document.body.style.overflow = '';
                }
            });
        } else if (window.innerWidth > 768 && overlay) {
            // Remove overlay on desktop
            if (overlay.parentNode) {
                overlay.parentNode.removeChild(overlay);
            }
            overlay = null;
            if (wikiSidebar) {
                wikiSidebar.classList.remove('active');
            }
            document.body.style.overflow = '';
        }
    });
});

