
const timeline=document.getElementById("timeline");

const letter = document.getElementById("letter");

const cake = document.getElementById("cake");

const timelineBtn=document.getElementById("timelineBtn");

const letterBtn=document.getElementById("letterBtn");

const cakeBtn = document.getElementById("cakeBtn");

const night = document.getElementById("night");

const foreverBtn = document.getElementById("foreverBtn");

const moonContent = document.getElementById("moonContent");

const finalMessage = document.getElementById("finalMessage");

timelineBtn.onclick=()=>{

gallery.classList.remove("active");

timeline.classList.add("active");

window.scrollTo(0,0);

};


letterBtn.onclick = () => {

    gallery.classList.remove("active");
    timeline.classList.remove("active");

    letter.classList.add("active");

};

cakeBtn.onclick = () => {
    
    letter.classList.remove("active");
    
    cake.classList.add("active");
    
};

foreverBtn.onclick = () => {

    foreverBtn.style.display = "none";

    document.querySelector(".nightTitle").style.display = "none";
    document.querySelector(".nightText").style.display = "none";

    // Move moon upward
    const moon = document.querySelector(".moon");
    moon.style.transition = "1.5s";
    moon.style.transform = "translateY(-380px) scale(0.45)";

    const finalMessage = document.createElement("div");
    finalMessage.id = "finalMessage";

    finalMessage.innerHTML = `
        <h1>No matter where life takes us...</h1>

        <p>You will always be my favorite notification ❤️</p>

        <h3>Made with ❤️</h3>

        <h3>Especially for Thara<br>By Nandu 🦀🫂</h3>
    `;

    setTimeout(() => {
        document.querySelector(".moon").style.display = "none";

        night.appendChild(finalMessage);
    }, 700);

};
const gallery = document.getElementById("gallery");
const pages = document.querySelectorAll(".page");

const intro = document.getElementById("intro");
const login = document.getElementById("login");
const ready = document.getElementById("ready");
const hero = document.getElementById("hero");

const introText = document.getElementById("introText");

const continueBtn = document.getElementById("continueBtn");

const loginBtn = document.getElementById("loginBtn");

const yesBtn = document.getElementById("yesBtn");

const noBtn = document.getElementById("noBtn");

const music = document.getElementById("bgMusic");

const error = document.getElementById("error");

const username = document.getElementById("username");

const password = document.getElementById("password");

const journeyBtn = document.getElementById("journeyBtn");

const cursorGlow = document.getElementById("cursorGlow");



// --------------------------------
// INTRO MESSAGES
// --------------------------------

const messages = [

"Every love story...",

"is beautiful.",

"But ours...",

"is unforgettable.",

"Because you came to Coimbatore just to surprise me ❤️",

"Happy 22nd Birthday Thara ❤️"

];

let index = 0;



function showMessage(){

introText.innerHTML = messages[index];

introText.style.opacity = "0";

setTimeout(()=>{

introText.style.transition="1s";

introText.style.opacity="1";

},100);

setTimeout(()=>{

introText.style.opacity="0";

index++;

if(index<messages.length){

setTimeout(showMessage,800);

}else{

continueBtn.style.display="inline-block";

}

},2800);

}

showMessage();



// --------------------------------
// CONTINUE
// --------------------------------

continueBtn.onclick=()=>{

music.play();

intro.classList.remove("active");

login.classList.add("active");

}



// --------------------------------
// LOGIN
// --------------------------------

loginBtn.onclick=()=>{

let name=username.value.trim().toLowerCase();

let pass=password.value.trim();

if(

(name=="thara" || name=="tharankini")

&&

(pass=="01012025" || pass=="5jan2025")

){

login.classList.remove("active");

ready.classList.add("active");

}else{

error.innerHTML="Oops ❤️ Try Again";

}

}



// --------------------------------
// NO BUTTON ESCAPES
// --------------------------------

noBtn.addEventListener("mouseover",()=>{

let x=Math.random()*500-250;

let y=Math.random()*300-150;

noBtn.style.transform=`translate(${x}px,${y}px)`;

});



// --------------------------------
// YES BUTTON
// --------------------------------

yesBtn.onclick=()=>{

ready.classList.remove("active");

hero.classList.add("active");

}



// --------------------------------
// HERO BUTTON
// --------------------------------

journeyBtn.onclick = () => {

    hero.classList.remove("active");

    gallery.classList.add("active");

    gallery.scrollTop = 0;
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}





// --------------------------------
// CURSOR GLOW
// --------------------------------

document.addEventListener("mousemove",(e)=>{

cursorGlow.style.left=e.clientX+"px";

cursorGlow.style.top=e.clientY+"px";

});
// ===============================
// Timeline Animation
// ===============================

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{threshold:0.2});

document.querySelectorAll(".timelineItem").forEach(item=>{

    observer.observe(item);

});
// ===============================
// MICROPHONE BLOW CANDLE
// ===============================

const startMicBtn = document.getElementById("startMicBtn");
const flame = document.getElementById("flame");
const confetti = document.getElementById("confetti");
const balloons = document.getElementById("balloons");
const sparkles = document.getElementById("sparkles");
const birthdayWish = document.getElementById("birthdayWish");

let blown = false;
function createConfetti(){

    const colors = [
        "#ff4d6d",
        "#ffd93d",
        "#6bcB77",
        "#4d96ff",
        "#ffffff",
        "#ff9ff3"
    ];

    for(let i=0;i<150;i++){

        const piece=document.createElement("div");

        piece.className="confetti";

        piece.style.left=Math.random()*100+"vw";

        piece.style.background=
        colors[Math.floor(Math.random()*colors.length)];

        piece.style.animationDelay=Math.random()*2+"s";

        piece.style.transform=
        `rotate(${Math.random()*360}deg)`;

        confetti.appendChild(piece);

    }

}
function createBalloons(){

    const colors=[
        "#ff4d6d",
        "#4d96ff",
        "#6bcB77",
        "#ffd93d",
        "#ff9ff3",
        "#ffffff"
    ];

    for(let i=0;i<20;i++){

        const balloon=document.createElement("div");

        balloon.className="balloon";

        balloon.style.left=Math.random()*100+"vw";

        balloon.style.background=
        colors[Math.floor(Math.random()*colors.length)];

        balloon.style.animationDelay=Math.random()*3+"s";

        balloons.appendChild(balloon);

    }

}
function createSparkles(){

    for(let i=0;i<90;i++){

        const star=document.createElement("div");

        star.className="sparkle";

        star.style.left=Math.random()*100+"vw";

        star.style.top=Math.random()*100+"vh";

        star.style.animationDelay=Math.random()*2+"s";

        sparkles.appendChild(star);

    }

}

startMicBtn.onclick = async () => {

    // Don't start microphone again
    if (blown) {
        return;
    }

    startMicBtn.innerText = "🎤 Listening... Blow now!";

    try {

        const stream = await navigator.mediaDevices.getUserMedia({
            audio: true
        });

        const audioContext = new AudioContext();

        const analyser = audioContext.createAnalyser();

        const microphone = audioContext.createMediaStreamSource(stream);

        microphone.connect(analyser);

        analyser.fftSize = 256;

        const dataArray = new Uint8Array(analyser.frequencyBinCount);

        function detectBlow() {

            analyser.getByteFrequencyData(dataArray);

            let volume = dataArray.reduce((a, b) => a + b) / dataArray.length;

            if(volume > 45){

                    flame.style.display = "none";

                    createConfetti();
                    createBalloons();
                    createSparkles();

                    birthdayWish.style.opacity = "1";

                    startMicBtn.style.display = "none";

                    stream.getTracks().forEach(track => track.stop());

                    return;
                }
            requestAnimationFrame(detectBlow);
        }

        setTimeout(() => {
    detectBlow();
}, 1500);   
setTimeout(()=>{
    birthdayWish.style.display = "none"; 

    balloons.innerHTML = "";

    cake.classList.remove("active");

    night.classList.add("active");

},10000);// Wait 1.5 seconds before listening

    } catch (err) {

        alert("Please allow microphone access ❤️");

    }

};


