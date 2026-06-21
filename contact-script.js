// Music Playlist Array
const playlist = [
  { title: 'Chicago', duration: 3 },
  { title: 'Billie Jean', duration: 3 },
  { title: 'Kal Ho Naa Ho', duration: 3 }
];

let currentTrackIndex = 0;
let isPlaying = false;
let audioPlayer = document.getElementById('audioPlayer');
let playBtn = document.getElementById('playBtn');
let pauseBtn = document.getElementById('pauseBtn');
let currentTrackDisplay = document.getElementById('currentTrack');

// Play button functionality
playBtn.addEventListener('click', function() {
  isPlaying = true;
  playBtn.style.opacity = '0.6';
  pauseBtn.style.opacity = '1';
  playNextTrack();
});

// Pause button functionality
pauseBtn.addEventListener('click', function() {
  isPlaying = false;
  pauseBtn.style.opacity = '0.6';
  playBtn.style.opacity = '1';
  clearTimeout(trackTimeout);
});

// Variable to store timeout ID
let trackTimeout;

// Play next track function
function playNextTrack() {
  if (!isPlaying) return;

  // Update display
  currentTrackDisplay.textContent = playlist[currentTrackIndex].title;

  // Simulate playing the track
  console.log(`Now playing: ${playlist[currentTrackIndex].title}`);

  // Wait for track duration (3 seconds) plus 5-second pause
  trackTimeout = setTimeout(function() {
    currentTrackIndex++;

    // Auto-repeat: loop back to first track
    if (currentTrackIndex >= playlist.length) {
      currentTrackIndex = 0;
    }

    // Continue playing if still playing
    if (isPlaying) {
      playNextTrack();
    }
  }, (playlist[currentTrackIndex].duration * 1000) + 5000);
}

// Initialize button states
playBtn.style.opacity = '1';
pauseBtn.style.opacity = '0.6';