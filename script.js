// 等待页面完全加载
document.addEventListener('DOMContentLoaded', function() {
    // 添加技能进度条动画
    const skillBars = document.querySelectorAll('.skill-progress');
    
    // 设置初始宽度为0
    skillBars.forEach(bar => {
        const targetWidth = bar.style.width;
        bar.style.width = '0';
        
        // 使用setTimeout让动画在页面加载后开始
        setTimeout(() => {
            bar.style.width = targetWidth;
        }, 300);
    });
    
    // 添加照片悬停效果
    const profilePhoto = document.querySelector('.profile-photo img');
    if (profilePhoto) {
        profilePhoto.addEventListener('mouseover', function() {
            this.style.transform = 'scale(1.1) rotate(5deg)';
        });
        
        profilePhoto.addEventListener('mouseout', function() {
            this.style.transform = 'scale(1)';
        });
    }
    
    // 添加爱好卡片点击效果
    const hobbyItems = document.querySelectorAll('.hobby-item');
    hobbyItems.forEach(item => {
        item.addEventListener('click', function() {
            // 移除其他卡片的活跃状态
            hobbyItems.forEach(i => i.classList.remove('active'));
            
            // 添加当前卡片的活跃状态
            this.classList.add('active');
            
            // 添加脉冲动画
            this.style.animation = 'pulse 0.5s';
            setTimeout(() => {
                this.style.animation = '';
            }, 500);
        });
    });
    
    // 添加联系方式项目点击效果
    const contactItems = document.querySelectorAll('.contact-item');
    contactItems.forEach(item => {
        item.addEventListener('click', function() {
            // 添加点击反馈
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 200);
        });
    });
    
    // 添加页面滚动动画
    const sections = document.querySelectorAll('.section');
    
    // 检查元素是否在视口中（修复版本）
    function isInViewport(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top < (window.innerHeight || document.documentElement.clientHeight) &&
            rect.bottom > 0
        );
    }
    
    // 滚动时检查并添加动画
    function checkScroll() {
        sections.forEach(section => {
            if (isInViewport(section)) {
                section.classList.add('visible');
            }
        });
    }
    
    // 初始检查
    checkScroll();
    
    // 滚动时检查
    window.addEventListener('scroll', checkScroll);
    
    // 添加页脚年份自动更新
    const yearSpan = document.querySelector('.footer span.year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
    
    // 添加打字机效果
    const title = document.querySelector('.title');
    if (title) {
        const text = title.textContent;
        title.textContent = '';
        let i = 0;
        
        function typeWriter() {
            if (i < text.length) {
                title.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            }
        }
        
        setTimeout(typeWriter, 1000);
    }
});

// 添加脉冲动画
document.head.insertAdjacentHTML('beforeend', `
<style>
@keyframes pulse {
    0% { transform: scale(1); }
    50% { transform: scale(1.05); }
    100% { transform: scale(1); }
}

.hobby-item.active {
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
    transform: translateY(-10px);
}

.section.visible {
    opacity: 1;
    transform: translateY(0);
}

.section {
    opacity: 1;
    transform: translateY(0);
    transition: opacity 0.6s ease, transform 0.6s ease;
}

.section.animate-in:not(.visible) {
    opacity: 0;
    transform: translateY(30px);
}
</style>
`);