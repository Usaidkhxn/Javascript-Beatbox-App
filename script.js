


//TODO: Create a key listener
//TODO: Connect keypress to play a beat
//TODO: Create database of beats
//TODO: Set the colors programatically


window.onload = () => {
    setButtons();
    
}


let beats = {
    "a": {
        beat: "assets/Piano 3.mp3",
        color: "#00fffe"
    },
    "s": {
        beat:"assets/Piano 2.mp3",
        color: "#00fffe"
    },
    "d":{
        beat: "assets/Piano 1.mp3",
        color: "#00fffe"
    },
    "f": {
        beat:"assets/Drum Stick.mp3",
        color: "#FF00FF"
    },
    "g": {
        beat:"assets/Drum Snare.mp3",
        color: "#FF00FF"
    },
    "h": {
        beat:"assets/PREL music.mp3",
        color: "#FF00FF"
    },
    "j": {
        beat:"assets/Cymbal.mp3",
        color: "#FF00FF"
    },
    "k": {
        beat:"assets/Musical corp.mp3",
        color: "#FFFFFF"
    },
    "l": {
        beat:"assets/Musical orchid.mp3",
        color: "#FFFFFF"
    }

}



const setButtons = () => {
   for(let beatKey in beats){
       let beat = beats[beatKey];
       let element = document.getElementById(beatKey);
       element.style.borderColor = beat.color;
       element.addEventListener("transitionend", ()=>{
           element.style.backgroundColor = "transparent";
           element.style.boxShadow = "none";
           console.log("transition done")
       })
   }
   
}

const onButtonPress = (buttonKey) => {
    let element = document.getElementById(buttonKey);
    element.style.backgroundColor = beats[buttonKey].color;
    element.style.boxShadow = `0px 0px 17px 0px ${beats[buttonKey].color}`


}



const playBeat = (buttonKey) => {
   let audioSrc = beats[buttonKey].beat;
   let audio = new Audio(audioSrc);
   audio.currentTime = 0;
   audio.play();
    
}
document.addEventListener('keydown',(event)=>{
    playBeat(event.key);
    onButtonPress(event.key);
})