let inputProgress = document.querySelector("#input-progress");
let song = document.querySelector("#song");
let play = document.querySelector(".play");
let songNameDisplay = document.querySelector("#songName");
const albumArt = document.querySelector(".album-cover");

const playlist = [
    "songs/Alec Benjamin - Let Me Down Slowly.mp3",
    "songs/Ed Sheeran - Perfect.mp3",
    "songs/Imagine Dragons - Believer.mp3",
    "songs/MILLIONAIRE SONG.mp3",
    "songs/Modern Talking - Cheri Cheri Lady.mp3",
    "songs/Otilia - Bilionera.mp3",
    "songs/ROSÉ & Bruno Mars - APT..mp3"
];
let currentSongIndex = 0;


function updateSong() {
    song.src = playlist[currentSongIndex];
    songNameDisplay.textContent = playlist[currentSongIndex]
        .split("/")
        .pop()
        .replace(".mp3", ""); // remove folder path & .mp3 for clean display
}


song.onloadedmetadata = function () {
    inputProgress.max = song.duration;
    inputProgress.value = song.currentTime;

}
//function for play and pause and albumart animation changer 
function playPause() {
    if (song.paused) {
        song.play();
        play.textContent = "⏸"; // Change to pause icon
        albumArt.style.animationPlayState = "running";
    } else {
        song.pause();
        play.textContent = "▶"; // Change to play icon
        albumArt.style.animationPlayState = "paused";
    }
}
//for the song progress bar 
if (song.play()) {
    setInterval(() => {
        inputProgress.value = song.currentTime;
    }, 300);
}
//for song change
inputProgress.onchange = function () {
    song.play();
    song.currentTime = inputProgress.value;
    play.textContent = "⏸";

}
//next song
function nextSong() {
    currentSongIndex = (currentSongIndex + 1) % playlist.length;
    song.src = playlist[currentSongIndex];
    song.play();
    play.textContent = "⏸";
    updateSong();
    playPause();
}
//previous song
function prevSong() {
    currentSongIndex = (currentSongIndex - 1 + playlist.length) % playlist.length;
    song.src = playlist[currentSongIndex];
    song.play();
    play.textContent = "⏸";
    updateSong();
    playPause();
}

updateSong();