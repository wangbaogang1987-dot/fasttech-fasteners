document.addEventListener('DOMContentLoaded', function() {
    // 产品分类筛选功能
    const categoryItems = document.querySelectorAll('.category-list li');
    const productCards = document.querySelectorAll('.product-card');

    categoryItems.forEach(item => {
        item.addEventListener('click', function() {
            // 移除所有激活状态
            categoryItems.forEach(li => li.classList.remove('active'));
            // 添加当前激活状态
            this.classList.add('active');

            const category = this.getAttribute('data-category');

            // 筛选产品
            productCards.forEach(card => {
                if (category === 'all') {
                    card.style.display = 'block';
                } else {
                    if (card.getAttribute('data-category') === category) {
                        card.style.display = 'block';
                    } else {
                        card.style.display = 'none';
                    }
                }
            });
        });
    });

    // 导航栏滚动效果
    const navbar = document.querySelector('.navbar');
    const heroSection = document.querySelector('#hero');

    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        }
    });

    // 移动端菜单切换
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    hamburger.addEventListener('click', function() {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('toggle');
    });

    // 平滑滚动到指定区域
    const navAnchor = document.querySelectorAll('.nav-links a');
    navAnchor.forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 70;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }

            // 关闭移动端菜单
            navLinks.classList.remove('active');
            hamburger.classList.remove('toggle');
        });
    });

    // Hero按钮点击事件
    const heroButtons = document.querySelectorAll('.hero-buttons button');
    heroButtons[0].addEventListener('click', function() {
        document.querySelector('#products').scrollIntoView({ behavior: 'smooth' });
    });

    heroButtons[1].addEventListener('click', function() {
        document.querySelector('#about').scrollIntoView({ behavior: 'smooth' });
    });

    // 查看详情按钮
    const viewDetailsButtons = document.querySelectorAll('.view-details');
    viewDetailsButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productCard = this.parentElement;
            const productName = productCard.querySelector('h4').textContent;
            alert(`您正在查看: ${productName}\n\n如需了解更多详情，请联系我们的销售团队。\n电话: 400-888-8888`);
        });
    });

    // 数字动画效果
    const statNumbers = document.querySelectorAll('.stat-number');
    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statNumber = entry.target;
                const targetValue = statNumber.textContent;
                
                if (targetValue.includes('+')) {
                    const num = parseInt(targetValue);
                    animateNumber(statNumber, num);
                } else if (targetValue === 'ISO') {
                    statNumber.style.opacity = '1';
                }
                
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    statNumbers.forEach(num => observer.observe(num));

    function animateNumber(element, target) {
        let current = 0;
        const increment = target / 50;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target + '+';
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current) + '+';
            }
        }, 30);
    }

    // 添加滚动动画类
    const animateOnScroll = document.querySelectorAll('.product-card, .stat-card');
    
    const animateObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                animateObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    animateOnScroll.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        animateObserver.observe(el);
    });
});