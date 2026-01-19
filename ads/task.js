const cases = document.querySelectorAll('.rotator__case');
let currentIndex = 0; // Начни отслеживать позицию с нуля

setInterval(() => {
    cases[currentIndex].classList.remove('rotator__case_active');
    currentIndex++;
    if (currentIndex === cases.length) {
        currentIndex = 0;
    }
    
    cases[currentIndex].classList.add('rotator__case_active');
    
    
}, 1000);