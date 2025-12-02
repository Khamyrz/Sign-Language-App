document.addEventListener('deviceready', onDeviceReady, false);

function onDeviceReady() {
    console.log('Running cordova-' + cordova.platformId);
    initializeApp();
}

// Initialize when running in browser for testing
if (!window.cordova) {
    document.addEventListener('DOMContentLoaded', initializeApp, false);
}

function initializeApp() {
    // Category switching
    const alphabetBtn = document.getElementById('alphabet-btn');
    const phrasesBtn = document.getElementById('phrases-btn');
    const alphabetSection = document.getElementById('alphabet-section');
    const phrasesSection = document.getElementById('phrases-section');
    
    alphabetBtn.addEventListener('click', function() {
        alphabetBtn.classList.add('active');
        phrasesBtn.classList.remove('active');
        alphabetSection.classList.add('active');
        phrasesSection.classList.remove('active');
    });
    
    phrasesBtn.addEventListener('click', function() {
        phrasesBtn.classList.add('active');
        alphabetBtn.classList.remove('active');
        phrasesSection.classList.add('active');
        alphabetSection.classList.remove('active');
    });
    
    // Letter buttons functionality
    const letterButtons = document.querySelectorAll('.letter-btn');
    letterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const letter = this.getAttribute('data-letter');
            openSignModal(letter, 'alphabet');
        });
    });
    
    // Phrase buttons functionality
    const phraseButtons = document.querySelectorAll('.phrase-btn');
    phraseButtons.forEach(button => {
        button.addEventListener('click', function() {
            const phrase = this.getAttribute('data-phrase');
            const phraseText = this.textContent;
            openSignModal(phraseText, 'phrase', phrase);
        });
    });
    
    // Modal functionality
    const signModal = document.getElementById('sign-modal');
    const videoModal = document.getElementById('video-modal');
    const closeBtn = document.querySelector('.close-btn');
    const closeVideoBtn = document.querySelector('.close-video-btn');
    const tutorialBtn = document.getElementById('tutorial-btn');
    
    closeBtn.addEventListener('click', function() {
        signModal.style.display = 'none';
    });
    
    closeVideoBtn.addEventListener('click', function() {
        videoModal.style.display = 'none';
        const video = document.getElementById('tutorial-video');
        video.pause();
    });
    
    tutorialBtn.addEventListener('click', function() {
        const currentSign = tutorialBtn.getAttribute('data-sign');
        const currentType = tutorialBtn.getAttribute('data-type');
        const currentId = tutorialBtn.getAttribute('data-id');
        openVideoModal(currentSign, currentType, currentId);
    });
    
    // Close modal when clicking outside of it
    window.addEventListener('click', function(event) {
        if (event.target === signModal) {
            signModal.style.display = 'none';
        }
        if (event.target === videoModal) {
            videoModal.style.display = 'none';
            const video = document.getElementById('tutorial-video');
            video.pause();
        }
    });
    
    // Handle back button (Android)
    document.addEventListener('backbutton', function() {
        if (videoModal.style.display === 'block') {
            videoModal.style.display = 'none';
            const video = document.getElementById('tutorial-video');
            video.pause();
            return;
        }
        
        if (signModal.style.display === 'block') {
            signModal.style.display = 'none';
            return;
        }
        
        if (phrasesSection.classList.contains('active')) {
            alphabetBtn.click();
            return;
        }
        
        navigator.app.exitApp();
    }, false);
}

// Open sign modal
function openSignModal(sign, type, id = null) {
    const signModal = document.getElementById('sign-modal');
    const modalTitle = document.getElementById('modal-title');
    const signImage = document.getElementById('sign-image');
    const tutorialBtn = document.getElementById('tutorial-btn');
    
    modalTitle.textContent = sign;
    
    // Set the appropriate image based on type and sign
    if (type === 'alphabet') {
        signImage.src = `img/alphabet/${sign.toLowerCase()}.png`;
        tutorialBtn.setAttribute('data-sign', sign);
        tutorialBtn.setAttribute('data-type', 'alphabet');
        tutorialBtn.setAttribute('data-id', sign.toLowerCase());
    } else {
        signImage.src = `img/phrases/${id}.png`;
        tutorialBtn.setAttribute('data-sign', sign);
        tutorialBtn.setAttribute('data-type', 'phrase');
        tutorialBtn.setAttribute('data-id', id);
    }
    
    signModal.style.display = 'block';
}

// Open video modal
// Open video modal
function openVideoModal(sign, type, id) {
    const videoModal = document.getElementById('video-modal');
    const videoTitle = document.getElementById('video-title');
    const tutorialVideo = document.getElementById('tutorial-video');
    
    videoTitle.textContent = `${sign} Tutorial`;
    
    // Set the appropriate video source based on type and id
    if (type === 'alphabet') {
        tutorialVideo.src = `video/alphabet/${id}.mp4`;
    } else {
        tutorialVideo.src = `video/phrases/${id}.mp4`;
    }
    
    tutorialVideo.load();
    tutorialVideo.play(); // Autoplay the video
    videoModal.style.display = 'block';
}

// Data structure for sign language content
const signLanguageData = {
    alphabet: {
        a: { image: 'img/alphabet/a.png', video: 'video/alphabet/a.mp4' },
        b: { image: 'img/alphabet/b.png', video: 'video/alphabet/b.mp4' },
        c: { image: 'img/alphabet/c.png', video: 'video/alphabet/c.mp4' },
        d: { image: 'img/alphabet/d.png', video: 'video/alphabet/d.mp4' },
        e: { image: 'img/alphabet/e.png', video: 'video/alphabet/e.mp4' },
        f: { image: 'img/alphabet/f.png', video: 'video/alphabet/f.mp4' },
        g: { image: 'img/alphabet/g.png', video: 'video/alphabet/g.mp4' },
        h: { image: 'img/alphabet/h.png', video: 'video/alphabet/h.mp4' },
        i: { image: 'img/alphabet/i.png', video: 'video/alphabet/i.mp4' },
        j: { image: 'img/alphabet/j.png', video: 'video/alphabet/j.mp4' },
        k: { image: 'img/alphabet/k.png', video: 'video/alphabet/k.mp4' },
        l: { image: 'img/alphabet/l.png', video: 'video/alphabet/l.mp4' },
        m: { image: 'img/alphabet/m.png', video: 'video/alphabet/m.mp4' },
        n: { image: 'img/alphabet/n.png', video: 'video/alphabet/n.mp4' },
        o: { image: 'img/alphabet/o.png', video: 'video/alphabet/o.mp4' },
        p: { image: 'img/alphabet/p.png', video: 'video/alphabet/p.mp4' },
        q: { image: 'img/alphabet/q.png', video: 'video/alphabet/q.mp4' },
        r: { image: 'img/alphabet/r.png', video: 'video/alphabet/r.mp4' },
        s: { image: 'img/alphabet/s.png', video: 'video/alphabet/s.mp4' },
        t: { image: 'img/alphabet/t.png', video: 'video/alphabet/t.mp4' },
        u: { image: 'img/alphabet/u.png', video: 'video/alphabet/u.mp4' },
        v: { image: 'img/alphabet/v.png', video: 'video/alphabet/v.mp4' },
        w: { image: 'img/alphabet/w.png', video: 'video/alphabet/w.mp4' },
        x: { image: 'img/alphabet/x.png', video: 'video/alphabet/x.mp4' },
        y: { image: 'img/alphabet/y.png', video: 'video/alphabet/y.mp4' },
        z: { image: 'img/alphabet/z.png', video: 'video/alphabet/z.mp4' }
    },
    phrases: {
        'hello': { image: 'img/phrases/hello.png', video: 'video/phrases/hello.mp4' },
        'how-are-you': { image: 'img/phrases/how-are-you.png', video: 'video/phrases/how-are-you.mp4' },
        'what-is-your-name': { image: 'img/phrases/what-is-your-name.png', video: 'video/phrases/what-is-your-name.mp4' },
        'my-name-is': { image: 'img/phrases/my-name-is.png', video: 'video/phrases/my-name-is.mp4' },
        'thank-you': { image: 'img/phrases/thank-you.png', video: 'video/phrases/thank-you.mp4' },
        'how-old-are-you': { image: 'img/phrases/how-old-are-you.png', video: 'video/phrases/how-old-are-you.mp4' },
        'nice-to-meet-you': { image: 'img/phrases/nice-to-meet-you.png', video: 'video/phrases/nice-to-meet-you.mp4' },
        'please': { image: 'img/phrases/please.png', video: 'video/phrases/please.mp4' },
        'sorry': { image: 'img/phrases/sorry.png', video: 'video/phrases/sorry.mp4' },
        'yes': { image: 'img/phrases/yes.png', video: 'video/phrases/yes.mp4' },
        'no': { image: 'img/phrases/no.png', video: 'video/phrases/no.mp4' },
        'help': { image: 'img/phrases/help.png', video: 'video/phrases/help.mp4' }
    }
};