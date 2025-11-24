let musics = [
    {
        name: "Morroe",
        cover: "imgs/Morror.png",
        audio: new Audio("./musics/Haamim_Morror.mp3")

    },
    {
        name: "ManBayadMiraftam",
        cover: "imgs/ManBayadMiraftam.png",
        audio: new Audio("./musics/chavoshi_Manbayadmiraftam.mp3")

    }

]

let range = document.querySelector('#music-time')
let playBtn = document.querySelector('#play-btn')
let nextBtn = document.querySelector('#next-btn')
let preBtn = document.querySelector('#pre-btn')
let musicsCover = document.querySelector('#music-cover')
let musicsName = document.querySelector('#music-name')

let currentMusic = 0;
let audio = musics[currentMusic].audio

musicsCover.src = musics[currentMusic].cover
musicsName.innerText = musics[currentMusic].name

audio.addEventListener("loadedmetadata", () => {
    range.max = audio.duration
})

audio.addEventListener("timeupdate", () => {
    range.value = audio.currentTime
})

range.addEventListener("input", () => {
    audio.currentTime = range.value
})

playBtn.addEventListener("click", () => {
    if (audio.paused) {
        audio.play()
        playBtn.classList.remove('fa-play')
        playBtn.classList.add('fa-pause')
        musicsCover.style.animationPlayState = 'running'
    } else {
        audio.pause()
        playBtn.classList.remove('fa-pause')
        playBtn.classList.add('fa-play')
        musicsCover.style.animationPlayState = 'paused'
    }
})
nextBtn.addEventListener("click", () => {
    changeMusic("next")

})
preBtn.addEventListener("click", () => {
    changeMusic("next")


})
function changeMusic(state) {
    audio.pause()
    range.value = 0
    playBtn.classList.replace("fa-pause", "fa-play")
    musicsCover.style.animationPlayState = "paused"
    audio.currentTime = 0

    if (state === "next") {
        if (currentMusic === musics.length - 1)
            currentMusic = 0
        else
            currentMusic += 1
    } else {
        if (currentMusic === 0)
            currentMusic = musics.length - 1
        else
            currentMusic -= 1
    }

    audio = musics[currentMusic].audio
    musicsCover.src = musics[currentMusic].cover
    musicsName.innerText = musics[currentMusic].name

    audio.play() 
    playBtn.classList.replace("fa-play", "fa-pause")
    musicsCover.style.animationPlayState = "running"

    audio.addEventListener("timeupdate", () => {
    range.value = audio.currentTime
})
}
