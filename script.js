function moveNoButton() {
    const noBtn = document.getElementById('noBtn');
    
    // سکرین کی چوڑائی اور اونچائی کے حساب سے رینڈم پوزیشن
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth - 50);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight - 50);
    
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
    noBtn.style.position = "fixed"; // تاکہ وہ کارڈ سے باہر بھی جا سکے
}

function sayLoveYou() {
    // پرانا کارڈ غائب کریں
    document.getElementById('proposal-card').style.display = 'none';
    
    // کامیابی والی سکرین دکھائیں
    const success = document.getElementById('success-screen');
    success.classList.remove('hidden');
    
    // خوشی میں دلوں کی بارش
    for(let i=0; i<30; i++) {
        createHeart();
    }
}

function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart-rain');
    heart.innerHTML = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = Math.random() * 2 + 3 + "s";
    heart.style.position = "fixed";
    heart.style.top = "-20px";
    heart.style.fontSize = "20px";
    
    document.body.appendChild(heart);
    
    // بارش کی اینیمیشن
    heart.animate([
        { transform: 'translateY(0)' },
        { transform: 'translateY(100vh)' }
    ], {
        duration: Math.random() * 3000 + 2000,
        iterations: 1
    });

    setTimeout(() => { heart.remove(); }, 5000);
}
