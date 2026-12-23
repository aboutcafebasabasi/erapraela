// ============================================
// MUSIC CONTROL - VINYL PLAYER
// ============================================
const bgMusic = document.getElementById("bgMusic");
const playBtn = document.getElementById("playBtn");
const trackName = document.getElementById("trackName");
const vinyl = document.getElementById("vinyl");
const progressBar = document.getElementById("progressBar");

// ✅ Path TANPA SPASI (ini penyebab bug musik tidak jalan)
const playlist = [
    { src: "assets/music/kitausahakanrumahitu.mp3", title: "Kita Usahakan Rumah Itu" },
    { src: "assets/music/aboutyou.mp3", title: "About You 5314" },
    { src: "assets/music/suratcinta.mp3", title: "Surat Cinta Untuk Marsela Saputri" },
    { src: "assets/music/imissyou.mp3", title: "IM MISS YOU 5314" },
    { src: "assets/music/akumilikmu.mp3", title: "Aku Milikmu" },
    { src: "assets/music/bilangilopyu.mp3", title: "Bilang I Love You" }
];

let currentTrackIndex = 0;
let isPlaying = false;

// Load track
function loadTrack(index) {
    if (index < 0 || index >= playlist.length) {
        currentTrackIndex = 0;
    } else {
        currentTrackIndex = index;
    }
    const track = playlist[currentTrackIndex];
    bgMusic.src = track.src;
    bgMusic.load();
    trackName.textContent = track.title;
    if (progressBar) progressBar.style.width = "0%";
}

// Play track
function playTrack(index) {
    loadTrack(index);
    bgMusic.play()
        .then(() => {
            isPlaying = true;
            updatePlayButton();
            vinyl.classList.add('spinning');
        })
        .catch(error => {
            console.error("Error memutar musik:", error);
            isPlaying = false;
            updatePlayButton();
        });
}

// Next track
function nextTrack() {
    const nextIndex = currentTrackIndex + 1;
    playTrack(nextIndex < playlist.length ? nextIndex : 0);
}

// Previous track
function prevTrack() {
    const prevIndex = currentTrackIndex - 1;
    playTrack(prevIndex >= 0 ? prevIndex : playlist.length - 1);
}

// Toggle play/pause
function toggleMusic() {
    if (isPlaying) {
        bgMusic.pause();
        isPlaying = false;
        vinyl.classList.remove('spinning');
    } else {
        if (!bgMusic.src || bgMusic.src === window.location.href) {
            playTrack(0);
            return;
        }
        bgMusic.play()
            .then(() => {
                isPlaying = true;
                vinyl.classList.add('spinning');
            })
            .catch(() => {
                isPlaying = false;
            });
    }
    updatePlayButton();
}

// Update play button icon
function updatePlayButton() {
    playBtn.innerHTML = isPlaying
        ? '<i class="fas fa-pause"></i>'
        : '<i class="fas fa-play"></i>';
}

// ✅ Progress bar update
bgMusic.addEventListener('timeupdate', () => {
    if (bgMusic.duration && progressBar) {
        const percent = (bgMusic.currentTime / bgMusic.duration) * 100;
        progressBar.style.width = percent + "%";
    }
});

// Auto next when song ends
bgMusic.addEventListener('ended', () => {
    console.log("Lagu selesai, memutar lagu berikutnya...");
    nextTrack();
});

// Initialize first track
if (playlist.length > 0) {
    loadTrack(0);
}

// ============================================
// HAMBURGER MENU
// ============================================
function toggleMenu() {
    const navLinks = document.querySelector('.nav-links');
    const burger = document.querySelector('.burger');
    navLinks.classList.toggle('active');
    burger.classList.toggle('toggle');
}

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        document.querySelector('.nav-links').classList.remove('active');
        document.querySelector('.burger').classList.remove('toggle');
    });
});

// ============================================
// PHOTO GALLERY MODAL
// ============================================
const photoModal = document.getElementById("fullGalleryModal");

function openFullGallery() {
    photoModal.style.display = "block";
    document.body.style.overflow = "hidden";
}

function closeFullGallery() {
    photoModal.style.display = "none";
    document.body.style.overflow = "auto";
}

// ============================================
// VIDEO GALLERY FUNCTIONS
// ============================================
const videoModal = document.getElementById("videoGalleryModal");
const videoPlayerModal = document.getElementById("videoPlayerModal");
const mainVideoPlayer = document.getElementById("mainVideoPlayer");
const videoPlayerTitle = document.getElementById("videoPlayerTitle");

// Preview video play on hover
const previewVideo = document.querySelector('.video-thumbnail-video video');
if (previewVideo) {
    const previewCard = document.querySelector('.video-preview-card');
    previewCard.addEventListener('mouseenter', () => previewVideo.play().catch(() => {}));
    previewCard.addEventListener('mouseleave', () => {
        previewVideo.pause();
        previewVideo.currentTime = 0;
    });
}

// Thumbnail videos play on hover
document.querySelectorAll('.video-thumb-video').forEach(thumb => {
    const video = thumb.querySelector('video');
    if (video) {
        thumb.addEventListener('mouseenter', () => video.play().catch(() => {}));
        thumb.addEventListener('mouseleave', () => {
            video.pause();
            video.currentTime = 0;
        });
    }
});

function openVideoGallery() {
    videoModal.style.display = "block";
    document.body.style.overflow = "hidden";
}

function closeVideoGallery() {
    videoModal.style.display = "none";
    document.body.style.overflow = "auto";
    mainVideoPlayer.pause();
    mainVideoPlayer.src = "";
    document.querySelectorAll('.video-thumb-video video').forEach(v => {
        v.pause();
        v.currentTime = 0;
    });
}

function playVideo(videoSrc, title) {
    videoModal.style.display = "none";
    videoPlayerModal.style.display = "block";
    mainVideoPlayer.src = videoSrc;
    videoPlayerTitle.textContent = title || 'Our Special Video';
    mainVideoPlayer.play().catch(() => {});
}

function closeVideoPlayer() {
    videoPlayerModal.style.display = "none";
    mainVideoPlayer.pause();
    mainVideoPlayer.src = "";
    document.body.style.overflow = "auto";
    videoModal.style.display = "block";
}

// Close modals when clicking outside
window.onclick = function(event) {
    if (event.target == photoModal) closeFullGallery();
    if (event.target == videoModal) closeVideoGallery();
    if (event.target == videoPlayerModal) closeVideoPlayer();
}

// ============================================
// NAVBAR SCROLL EFFECT
// ============================================
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ============================================
// SMOOTH SCROLL
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// ============================================
// LOADING SCREEN
// ============================================
window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('romanticLoader').classList.add('hidden');
    }, 2000);
});
