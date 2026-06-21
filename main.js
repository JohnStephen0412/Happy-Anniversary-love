// Force the script to instantly register its functions so the HTML can see them immediately
(function initializeAnniversaryEngine() {

    // Global tracking states
    window.currentSlideIndex = 1;
    window.currentVerseIndex = 1;
    let slideTimer;
    const autoCycleSpeed = 5000;

    // 1. LIVE TIMER DATING ENGINE (Target: June 21st, 2025 at 1:00:00 PM)
    const relationshipStartTimestamp = new Date(2025, 5, 21, 13, 0, 0);

    window.streamTimeMetrics = function() {
        const currentTime = new Date();
        const timeDelta = currentTime - relationshipStartTimestamp;

        const dEl = document.getElementById("metric-days");
        const hEl = document.getElementById("metric-hours");
        const mEl = document.getElementById("metric-mins");
        const sEl = document.getElementById("metric-secs");

        if (!dEl || !hEl || !mEl || !sEl) return;

        if (timeDelta < 0) {
            dEl.textContent = "00"; hEl.textContent = "00"; mEl.textContent = "00"; sEl.textContent = "00";
            return;
        }

        const totalDays = Math.floor(timeDelta / (1000 * 60 * 60 * 24));
        const trailingHours = Math.floor((timeDelta % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const trailingMins = Math.floor((timeDelta % (1000 * 60 * 60)) / (1000 * 60));
        const trailingSecs = Math.floor((timeDelta % (1000 * 60)) / 1000);

        dEl.textContent = String(totalDays).padStart(2, '0');
        hEl.textContent = String(trailingHours).padStart(2, '0');
        mEl.textContent = String(trailingMins).padStart(2, '0');
        sEl.textContent = String(trailingSecs).padStart(2, '0');
    };

    // 2. AUDIO PLAYBACK CONTROLLER ENGINE
    window.playSong = function(element) {
        const player = document.getElementById("global-audio-player");
        const trackRows = document.getElementsByClassName("track-row");
        if (!player) return;

        const targetSrc = element.getAttribute("data-src");

        for (let row of trackRows) {
            row.classList.remove("playing");
        }

        if (player.src.includes(targetSrc) && !player.paused) {
            player.pause();
        } else {
            player.src = targetSrc;
            player.play().catch(error => {
                console.log("Audio playback click handling check passed.", error);
            });
            element.classList.add("playing");
        }
    };

    // 3. IMAGE SLIDESHOW LOGIC
    window.showSelectedSlide = function(index) {
        const slides = document.getElementsByClassName("main-slide");
        const dots = document.getElementsByClassName("dot");

        if (slides.length === 0) return;

        if (index > slides.length) { window.currentSlideIndex = 1; }
        if (index < 1) { window.currentSlideIndex = slides.length; }

        for (let i = 0; i < slides.length; i++) {
            slides[i].classList.remove("active-slide");
        }
        for (let i = 0; i < dots.length; i++) {
            if (dots[i]) dots[i].classList.remove("active-dot");
        }

        slides[window.currentSlideIndex - 1].classList.add("active-slide");
        if (dots[window.currentSlideIndex - 1]) dots[window.currentSlideIndex - 1].classList.add("active-dot");
    };

    window.changeSlide = function(direction) {
        window.showSelectedSlide(window.currentSlideIndex += direction);
        window.resetSlideTimer();
    };

    window.setSlide = function(index) {
        window.showSelectedSlide(window.currentSlideIndex = index);
        window.resetSlideTimer();
    };

    window.resetSlideTimer = function() {
        clearInterval(slideTimer);
        slideTimer = setInterval(() => {
            window.currentSlideIndex++;
            window.showSelectedSlide(window.currentSlideIndex);
        }, autoCycleSpeed);
    };

    // 4. BIBLE VERSE SLIDER LOGIC
    window.showSelectedVerse = function(index) {
        const verses = document.getElementsByClassName("verse-slide");
        if (verses.length === 0) return;

        if (index > verses.length) { window.currentVerseIndex = 1; }
        if (index < 1) { window.currentVerseIndex = verses.length; }

        for (let i = 0; i < verses.length; i++) {
            verses[i].classList.remove("active-verse");
        }

        verses[window.currentVerseIndex - 1].classList.add("active-verse");
    };

    window.changeVerse = function(direction) {
        window.showSelectedVerse(window.currentVerseIndex += direction);
    };

    // --- SELF STARTING LOOPS ---
    // Make sure DOM elements exist before first render tick execution
    document.addEventListener("DOMContentLoaded", () => {
        setInterval(window.streamTimeMetrics, 1000);
        window.streamTimeMetrics();
        window.resetSlideTimer();
    });

})();