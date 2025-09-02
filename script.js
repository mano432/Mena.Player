const playlist = [
  {
    title: "Acoustic Breeze",
    url: "https://www.bensound.com/bensound-music/bensound-acousticbreeze.mp3"
  },
  {
    title: "Creative Minds",
    url: "https://www.bensound.com/bensound-music/bensound-creativeminds.mp3"
  },
  {
    title: "Sunny",
    url: "https://www.bensound.com/bensound-music/bensound-sunny.mp3"
  },
  {
    title: "Ukulele",
    url: "https://www.bensound.com/bensound-music/bensound-ukulele.mp3"
  }
];

let currentSong = 0;

const audio = document.getElementById('audio');
const currentSongElem = document.getElementById('current-song');
const playBtn = document.getElementById('play');
const pauseBtn = document.getElementById('pause');
const nextBtn = document.getElementById('next');
const prevBtn = document.getElementById('prev');
const playlistElem = document.getElementById('playlist');

// Render playlist
function renderPlaylist() {
  playlistElem.innerHTML = '';
  playlist.forEach((song, idx) => {
    const li = document.createElement('li');
    li.textContent = song.title;
    li.className = (idx === currentSong) ? 'active' : '';
    li.onclick = () => {
      loadSong(idx);
      playSong();
    };
    playlistElem.appendChild(li);
  });
}

// Load song into audio element
function loadSong(index) {
  currentSong = index;
  audio.src = playlist[currentSong].url;
  currentSongElem.textContent = playlist[currentSong].title;
  renderPlaylist();
}

// Play controls
function playSong() {
  audio.play();
}
function pauseSong() {
  audio.pause();
}
function nextSong() {
  currentSong = (currentSong + 1) % playlist.length;
  loadSong(currentSong);
  playSong();
}
function prevSong() {
  currentSong = (currentSong - 1 + playlist.length) % playlist.length;
  loadSong(currentSong);
  playSong();
}

// Event listeners
playBtn.onclick = playSong;
pauseBtn.onclick = pauseSong;
nextBtn.onclick = nextSong;
prevBtn.onclick = prevSong;

// Play next song automatically
audio.onended = nextSong;

// Initialize
loadSong(currentSong);
