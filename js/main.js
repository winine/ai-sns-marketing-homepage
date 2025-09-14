// AI SNS 마케팅 홍보 페이지 - 메인 JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // 스크롤 애니메이션 초기화
    initScrollAnimations();
    
    // 스무스 스크롤 네비게이션 초기화
    initSmoothScroll();
    
    // 폼 제출 처리 초기화
    initContactForm();
    
    // 통계 카운터 애니메이션 초기화
    initCounterAnimation();
    
    // 호버 효과 초기화
    initHoverEffects();
});

// 스크롤 애니메이션 함수
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // 통계 카운터 애니메이션 트리거
                if (entry.target.classList.contains('about-stats')) {
                    animateCounters();
                }
            }
        });
    }, observerOptions);

    // 애니메이션 대상 요소들 관찰
    const animatedElements = document.querySelectorAll('.service-card, .feature-item, .case-card, .about-stats');
    animatedElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
}

// 스무스 스크롤 네비게이션
function initSmoothScroll() {
    // 모든 내부 링크에 스무스 스크롤 적용
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80; // 헤더 높이 고려
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// 폼 제출 처리
function initContactForm() {
    const form = document.querySelector('.contact-form');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // 폼 데이터 수집
            const formData = new FormData(form);
            const data = {
                company: form.querySelector('input[type="text"]').value,
                email: form.querySelector('input[type="email"]').value,
                phone: form.querySelector('input[type="tel"]').value,
                message: form.querySelector('textarea').value
            };
            
            // 간단한 유효성 검사
            if (validateForm(data)) {
                // 성공 메시지 표시
                showSuccessMessage();
                form.reset();
            }
        });
    }
}

// 폼 유효성 검사
function validateForm(data) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[0-9-+\s()]+$/;
    
    if (!data.company.trim()) {
        showErrorMessage('회사명을 입력해주세요.');
        return false;
    }
    
    if (!data.email.trim() || !emailRegex.test(data.email)) {
        showErrorMessage('올바른 이메일 주소를 입력해주세요.');
        return false;
    }
    
    if (!data.phone.trim() || !phoneRegex.test(data.phone)) {
        showErrorMessage('올바른 연락처를 입력해주세요.');
        return false;
    }
    
    return true;
}

// 성공 메시지 표시
function showSuccessMessage() {
    const message = document.createElement('div');
    message.className = 'success-message';
    message.innerHTML = `
        <div style="
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(45deg, #28a745, #20c997);
            color: white;
            padding: 1rem 2rem;
            border-radius: 10px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.2);
            z-index: 1000;
            animation: slideInRight 0.5s ease;
        ">
            ✅ 상담 신청이 완료되었습니다! 곧 연락드리겠습니다.
        </div>
    `;
    
    document.body.appendChild(message);
    
    // 3초 후 메시지 제거
    setTimeout(() => {
        message.remove();
    }, 3000);
}

// 에러 메시지 표시
function showErrorMessage(text) {
    const message = document.createElement('div');
    message.className = 'error-message';
    message.innerHTML = `
        <div style="
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(45deg, #dc3545, #fd7e14);
            color: white;
            padding: 1rem 2rem;
            border-radius: 10px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.2);
            z-index: 1000;
            animation: slideInRight 0.5s ease;
        ">
            ⚠️ ${text}
        </div>
    `;
    
    document.body.appendChild(message);
    
    // 3초 후 메시지 제거
    setTimeout(() => {
        message.remove();
    }, 3000);
}

// 통계 카운터 애니메이션
function initCounterAnimation() {
    const counters = document.querySelectorAll('.stat-number');
    
    counters.forEach(counter => {
        const target = parseInt(counter.textContent.replace(/\D/g, ''));
        const suffix = counter.textContent.replace(/\d/g, '');
        
        counter.textContent = '0' + suffix;
        
        counter.animate = function() {
            let current = 0;
            const increment = target / 50;
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    counter.textContent = target + suffix;
                    clearInterval(timer);
                } else {
                    counter.textContent = Math.floor(current) + suffix;
                }
            }, 30);
        };
    });
}

// 카운터 애니메이션 실행
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    counters.forEach(counter => {
        if (counter.animate) {
            counter.animate();
        }
    });
}

// 호버 효과 초기화
function initHoverEffects() {
    // 카드 호버 효과
    const cards = document.querySelectorAll('.service-card, .case-card, .feature-item');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // 버튼 호버 효과
    const buttons = document.querySelectorAll('.btn-primary');
    
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.05)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// 스크롤 진행률 표시
function initScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: linear-gradient(90deg, #a60f37, #f222bb, #5550f2);
        z-index: 1000;
        transition: width 0.1s ease;
    `;
    
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset;
        const docHeight = document.body.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        
        progressBar.style.width = scrollPercent + '%';
    });
}

// 페이지 로드 시 스크롤 진행률 초기화
initScrollProgress();

// CSS 애니메이션을 위한 스타일 추가
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    .success-message, .error-message {
        animation: slideInRight 0.5s ease;
    }
`;
document.head.appendChild(style);

// 성능 최적화: 디바운스 함수
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// 스크롤 이벤트 최적화
const optimizedScrollHandler = debounce(function() {
    // 스크롤 관련 추가 기능들
}, 10);

window.addEventListener('scroll', optimizedScrollHandler);

// 접근성 개선: 키보드 네비게이션
document.addEventListener('keydown', function(e) {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-navigation');
    }
});

document.addEventListener('mousedown', function() {
    document.body.classList.remove('keyboard-navigation');
});

// 로딩 완료 후 초기화
window.addEventListener('load', function() {
    // 모든 리소스 로드 완료 후 실행할 코드
    console.log('AI SNS 마케팅 페이지가 완전히 로드되었습니다.');
});



