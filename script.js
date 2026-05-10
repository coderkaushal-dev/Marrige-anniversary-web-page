const _sysToken = "JWMgRGV2ZWxvcGVkIGJ5IENvZGVyIEthdXNoYWwgfCBodHRwczovL2NvZGVya2F1c2hhbC5uZXRsaWZ5LmFwcA==";
console.log(atob(_sysToken), "color:#d4af37; font-weight:bold; background:#111; padding:10px; border-radius:5px; border: 1px solid #d4af37;");

const urlParams = new URLSearchParams(window.location.search);
const secretData = urlParams.get('data');

if (secretData) {
    document.getElementById('form-screen').classList.remove('active');
    document.getElementById('animation-screen').classList.add('active');
    document.getElementById('share-btn-container').style.display = 'none';

    const decodedInfo = JSON.parse(decodeURIComponent(atob(secretData)));
    setup1MinuteExperience(decodedInfo.n, decodedInfo.y, decodedInfo.m);
}

function generateLink() {
    const names = document.getElementById('names').value;
    const years = document.getElementById('years').value;
    const msg = document.getElementById('msg').value;

    if(!names || !years) return alert("Please naam aur saal darj karein!");

    const myData = { n: names, y: years, m: msg };
    const encodedString = btoa(encodeURIComponent(JSON.stringify(myData)));

    const newUrl = window.location.protocol + "//" + window.location.host + window.location.pathname + '?data=' + encodedString;
    window.history.pushState({path:newUrl}, '', newUrl);

    document.getElementById('form-screen').classList.remove('active');
    document.getElementById('animation-screen').classList.add('active');
    
    setup1MinuteExperience(names, years, msg);
}

function copyToClipboard() {
    const link = window.location.href;
    const shareText = `Ek pyara sa surprise aapke liye! Tap karke open karein ✨:\n\n${link}\n\n(Coded by Coder Kaushal)`;
    navigator.clipboard.writeText(shareText);
    document.getElementById('copyBtn').innerText = "✅ Link Copied!";
}

function setup1MinuteExperience(names, years, msg) {
    startGoldenParticles();

    document.getElementById('startMagicBtn').addEventListener('click', () => {
        let audio = document.getElementById('bgMusic');
        audio.volume = 0.6;
        audio.play().catch(e => console.log("Audio block ho gaya"));
        
        document.getElementById('phase1').classList.remove('active');
        document.getElementById('particleCanvas').classList.add('canvas-bright');

        // Cinematic Text (Universal)
        document.getElementById('phase-text').classList.add('active');
        const storyText = document.getElementById('story-text');
        
        setTimeout(() => { storyText.innerText = "Kuch rishte dil se jude hote hain..."; storyText.classList.add('show'); }, 1000);
        setTimeout(() => { storyText.classList.remove('show'); }, 4500);
        
        setTimeout(() => { storyText.innerText = "Aur waqt ke sath wo aur bhi gehre ho jate hain..."; storyText.classList.add('show'); }, 5500);
        setTimeout(() => { storyText.classList.remove('show'); }, 9000);

        setTimeout(() => {
            document.getElementById('phase-text').classList.remove('active');
            startHeartMiniGame(names, years, msg);
        }, 10000);
    }, { once: true });
}

function startHeartMiniGame(names, years, msg) {
    const gamePhase = document.getElementById('phase-interactive');
    gamePhase.classList.add('active');
    
    const totalHearts = 15;
    let collected = 0;
    // Sweet Words Updated to be 100% Universal
    const sweetWords = ["Sneh", "Vishwas", "Dosti", "Samman", "Khushi", "Dhairya", "Saath", "Prem", "Yaadein", "Muskurahat", "Himmat", "Bharosa", "Prerna", "Zindagi", "Hamesha"];
    
    let spawnInterval = setInterval(() => {
        if (collected >= totalHearts) {
            clearInterval(spawnInterval);
            return;
        }

        let heart = document.createElement('div');
        heart.innerText = '❤️';
        heart.className = 'clickable-heart';
        heart.style.left = Math.random() * 75 + 10 + 'vw';
        heart.style.animationDuration = (Math.random() * 3 + 4) + 's';
        
        heart.addEventListener('touchstart', (e) => handleTap(e, heart));
        heart.addEventListener('mousedown', (e) => handleTap(e, heart));

        gamePhase.appendChild(heart);
        setTimeout(() => { if(heart.parentElement) heart.remove(); }, 7000);
    }, 1200); 

    function handleTap(e, heartElement) {
        e.preventDefault(); 
        if(heartElement.style.opacity === '0') return;
        
        heartElement.style.opacity = '0'; 
        collected++;
        
        document.getElementById('heart-counter').innerText = `${collected} / ${totalHearts} Hearts`;
        document.getElementById('progress-fill').style.width = `${(collected/totalHearts)*100}%`;

        createFloatingWord(e.clientX || e.touches[0].clientX, e.clientY || e.touches[0].clientY, sweetWords[collected-1]);

        setTimeout(() => heartElement.remove(), 100);

        if(collected === totalHearts) {
            clearInterval(spawnInterval);
            setTimeout(() => {
                gamePhase.classList.remove('active');
                playFinalSequence(names, years, msg);
            }, 1500);
        }
    }
}

function createFloatingWord(x, y, word) {
    let text = document.createElement('div');
    text.className = 'floating-word';
    text.innerText = word;
    text.style.left = (x - 30) + 'px';
    text.style.top = (y - 30) + 'px';
    document.body.appendChild(text);
    setTimeout(() => text.remove(), 1000);
}

function playFinalSequence(names, years, msg) {
    document.getElementById('phase-text').classList.add('active');
    const storyText = document.getElementById('story-text');
    
    setTimeout(() => { storyText.innerText = "Inhi pyari yaadon se saje..."; storyText.classList.add('show'); }, 500);
    setTimeout(() => { storyText.classList.remove('show'); }, 4000);
    
    setTimeout(() => { storyText.innerText = `Aapke ${years} khoobsurat saal!`; storyText.style.color = "#d4af37"; storyText.classList.add('show'); }, 5000);
    setTimeout(() => { storyText.classList.remove('show'); }, 8500);

    setTimeout(() => {
        document.getElementById('phase-text').classList.remove('active');
        document.getElementById('phase-reveal').classList.add('active');
        
        document.getElementById('display-names').innerText = names;
        document.getElementById('display-years').innerText = `${years} Golden Years Together`;
        document.getElementById('display-msg').innerText = `"${msg}"`;
        
        document.getElementById('particleCanvas').style.opacity = '0';
    }, 9500);
}

function startGoldenParticles() {
    const canvas = document.getElementById('particleCanvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let particles = [];
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2.5 + 0.5;
            this.speedX = (Math.random() * 1) - 0.5;
            this.speedY = (Math.random() * 1) - 0.5;
            this.color = Math.random() > 0.3 ? 'rgba(212, 175, 55, 0.6)' : 'rgba(200, 50, 50, 0.4)';
        }
        update() {
            this.x += this.speedX; this.y += this.speedY;
            if(this.x > canvas.width) this.x = 0; else if(this.x < 0) this.x = canvas.width;
            if(this.y > canvas.height) this.y = 0; else if(this.y < 0) this.y = canvas.height;
        }
        draw() {
            ctx.fillStyle = this.color;
            ctx.beginPath(); ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.shadowBlur = 8; ctx.shadowColor = this.color; ctx.fill();
        }
    }
    for (let i = 0; i < 80; i++) particles.push(new Particle());

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => { p.update(); p.draw(); });
        requestAnimationFrame(animate);
    }
    animate();
    window.addEventListener('resize', () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; });
}