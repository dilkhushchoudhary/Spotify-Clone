let currentSong = new Audio();
let play = document.getElementById("play");
let previous = document.getElementById("previous");
let next = document.getElementById("next");
let songs = [];
function secondsToMinutesSeconds(seconds) {
    if (isNaN(seconds) || seconds < 0) {
        return "00:00";
    }
    const minutes = Math.floor(seconds / 60);
    const rem = Math.floor(seconds % 60);
    const formattedminutes = String(minutes).padStart(2, '0');
    const formattedseconds = String(rem).padStart(2, '0');
    return `${formattedminutes}:${formattedseconds}`;
};

const playMusic = (track, pause = false) => {
    if (track) {
        currentSong.src = track;
        document.querySelector(".songinfo").innerHTML = decodeURIComponent(track.split("/").pop());
        document.querySelector(".songtime").innerHTML = "00:00 / 00:00";
    }
    if (!pause) {
        currentSong.play();
    }
}

async function getSongs(folder) {
    let songs = [];

    let a = await fetch(`/${folder}/`);
    let result = await a.text();
    let div = document.createElement("div");
    div.innerHTML = result;
    let links = div.getElementsByTagName("a");

    for (const element of links) {
        let url = new URL(element.getAttribute("href"),a.url)
       
        if (url.pathname.endsWith(".mp3")) {
            songs.push(url.href);
        }
    }

    return songs;

}

async function loadPlaylists(folder,autoplay = true){
     songs = await getSongs(folder);

    let songUL = document.querySelector(".songList ul");
    songUL.innerHTML = "";
    for (const song of songs) {
        let songName = decodeURIComponent(
            song.split("/").pop()
        );
        let li = document.createElement("li");
        li.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" color="currentColor" fill="none" stroke="currentColor" stroke-width="1.5">
    <circle cx="6.5" cy="18.5" r="3.5"></circle>
    <circle cx="18" cy="16" r="3"></circle>
    <path d="M10 18.5L10 7C10 6.07655 10 5.61483 10.2635 5.32794C10.5269 5.04106 11.0175 4.9992 11.9986 4.91549C16.022 4.57222 18.909 3.26005 20.3553 2.40978C20.6508 2.236 20.7986 2.14912 20.8993 2.20672C21 2.26432 21 2.4315 21 2.76587V16" stroke-linecap="round" stroke-linejoin="round"></path>
    <path d="M10 10C15.8667 10 19.7778 7.66667 21 7" stroke-linecap="round" stroke-linejoin="round"></path>
</svg>
        <div class="info"></div>
        <button class="playnow">Play <img class="invert" src="img/playbutton.svg"></button>
`;
        li.querySelector(".info").textContent = songName;
        li.querySelector(".playnow").addEventListener("click", () => {
            playMusic(song);
        })
        songUL.append(li)
    }


    if (songs.length > 0) {
        playMusic(songs[0], !autoplay);
    }
    else{
        currentSong.pause();
        currentSong.removeAttribute("src");
        currentSong.load();
        document.querySelector(".songinfo").textContent = "No songs available";
    }
}
async function displayAlbums() {
    let a = await fetch("/songs/");
    let response = await a.text();
    let div = document.createElement("div");
    div.innerHTML = response;
    let anchors = div.getElementsByTagName("a");
    let cardContainer = document.querySelector(".cardcontainer");
    cardContainer.innerHTML = "";
    for( const e of anchors){
        let url  = new URL(e.getAttribute("href"),a.url);
        if(!url.pathname.startsWith("/songs/")){
            continue;
        }
        let folder = url.pathname.replace("/songs/","").replace(/\/$/,"");
        if(!folder || folder.includes("/") || folder.includes(".")){
            continue;
        }
        let albumResponse = await fetch(`/songs/${folder}/info.json`);
        if(!albumResponse.ok) continue;
        let  response = await albumResponse.json();
        let card = document.createElement("div");
        card.className = "card";
        card.dataset.folder = `songs/${folder}`;
        card.innerHTML = `
            <div class="cover">
                <img src="${response.cover}" alt="Album cover">

                <div class="play">
                    <svg width="24" height="24" viewBox="0 0 24 24">
                        <path d="M8 5L20 12L8 19Z" fill="black"/>
                    </svg>
                </div>
            </div>

            <h2></h2>
            <p></p>
        `;
        card.querySelector("h2").textContent = response.title;
        card.querySelector("p").textContent = response.description;
        card.addEventListener("click", async  () =>{
            await loadPlaylists(card.dataset.folder);
        })
        cardContainer.appendChild(card);
    }   
   
}
async function main() {
    await loadPlaylists("songs/chill",false);

   

    await displayAlbums();
     
    play.addEventListener("click", () => {
        if (currentSong.paused) {
            playMusic();
        }
        else {
            currentSong.pause();
        }
    });
    currentSong.addEventListener("play", () => {
        play.src = "img/pause.svg";
    })
    currentSong.addEventListener("pause", () => {
        play.src = "img/playbutton.svg";
    })

    currentSong.addEventListener("ended", () => {
        play.src = "img/playbutton.svg";
    })
    currentSong.addEventListener("timeupdate", () => {
        document.querySelector(".songtime").innerHTML = `${secondsToMinutesSeconds(currentSong.currentTime)}/${secondsToMinutesSeconds(currentSong.duration)}`
        document.querySelector(".circle").style.left = (currentSong.currentTime / currentSong.duration) * 100 + "%";
    })
    document.querySelector(".seekbar").addEventListener("click", e => {
        if(!Number.isFinite(currentSong.duration)) return;
        let rect = e.currentTarget.getBoundingClientRect();
        let percent = ((e.clientX - rect.left) / rect.width) * 100;
        document.querySelector(".circle").style.left = percent + "%";
        currentSong.currentTime = ((currentSong.duration) * percent) / 100;
    })
    document.querySelector(".hamburger").addEventListener("click", () => {
        document.querySelector(".left").style.left = "0";
    })
    document.querySelector(".close").addEventListener("click", () => {
        document.querySelector(".left").style.left = "-100" + "%";
    })
    previous.addEventListener("click", () => {
        let index = songs.indexOf(currentSong.src);
        if( index-1 >=0 ){
            playMusic(songs[index-1]);
        }
    });
    next.addEventListener("click", () => {
        let index = songs.indexOf(currentSong.src);
        if( index+1 < songs.length){
            playMusic(songs[index+1]);
        }
    });
    document.querySelector(".volume input").addEventListener("input",(e) =>{
        currentSong.volume  = parseInt(e.target.value)/100;
        if( currentSong.volume > 0){
            document.querySelector(".volume img").src = "img/volume.svg"
        }
        else{
            document.querySelector(".volume img").src = "img/mute.svg";
        }
    })
    
}
main();