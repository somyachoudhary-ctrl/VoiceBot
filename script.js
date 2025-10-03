let btn= document.querySelector("#btn")
let content= document.querySelector("#content")
// let voice = document.querySelector("#voice")
function speak(text){
    let text_speak=new SpeechSynthesisUtterance(text)
    text_speak.rate=1
    text_speak.pitch=1
    text_speak.volume=1
    // text_speak.lang="hi-gb"
    window.speechSynthesis.speak(text_speak)
}
function wishMe(){
    let day= new Date()
    let hour = day.getHours()
    if(hours>=0 && hours<12) {
        speak("Good morning sir")
    }
    else if (hours>=12 && hours<16) {
        speak("Good afternoon sir")
    }
    else {
        speak("Good evening sir")
    }
}
window.addEventListener('load',()=>{
    wishMe()
})

let speechRecognition= window.speechRecognition || window.webkitSpeechRecognition
let recognition = new speechRecognition()
recognition.onresult=(event)=>{
let currentIndex=event.resultIndex
let transcript= event.results[currentIndex][0].transcript
content.innerText=transcript
takeCommand(transcript.toLowerCase())
}
btn.addEventListener("click",()=>{
    recognition.start()
    // btn.style.display="none"
    // Voice.style.display="block"
})

function takeCommand(message){
    // btn.style.display="flex"
    // voice.style.display="none"
    if(message.includes("hello") || message.includes("hey")){
        speak("hello sir , how can i help you?")
    }
    else if(message.includes("who are you")) {
        speak("i am virtual assistant, created by vaishno raj")
    }
    else if(message.includes("open youtube")){
        speak("opening youtube.....")
        window.open("https://www.youtube.com/")
    }
    else if(message.includes("open instagram")){
        speak("opening instagram")
        window.open("https://www.instagram.com/")
    }
    
    else if (message.includes("open facebook")){
        speak("opening facebook.....")
        window.open("https://www.facebook.com/")
    }
    else if (message.include("amrita")){
        speak("")
    }

}