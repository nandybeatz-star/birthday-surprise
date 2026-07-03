// =========================
// LETTER SCRIPT
// =========================



const letterText = document.getElementById("letterText");
const nextPageBtn = document.getElementById("nextPageBtn");

// -------------------------
// LETTER MESSAGES
// -------------------------

const message1 = `Happy 22nd Birthday, Sri kutty 👑🎂❤️
Pa Pona Birthday Miss Aagiruchu ana intha vaati unnaku call panni wish pannavan.
Nee na ennaku romba pudikum pa 🥹.
Unna enna thavira yaarachum unna eduthupangalo nu bayam pa.
Athaan apa apa unna torture pandra 😅.
Unna ennala share pannika mudiyathu pa Nee ennaku mattum thaan.
Unna paathutey irukanum Unkooda pesitey irukanum nu thonum.
Evlo sanda podurano avlovum feel pannuvan Miss pannuvan.
Kammi panna try pandran pa 🫠.
Na evlo vena azhalam ana nee azhutha ennala thaangika mudiyathu 🥺.
So intha birthday ku nee azhave koodathu ❤️`;

const message2 = `Unkooda villayadanu nu aasa pa.
Ana athu pannave sanda vanthuruthu.
Enna aanalum unna vida maaten pa 🫂.
Summa thaan set aagathu apdinu solluvan.
Nee illama na enna pannuvan sollu.
Nalla padipom Vaazhkaila munneruvom.
After 5 years...Namma dealing pota maari...
Kalyanam pannikalam 💍🥹❤️
Ennaku unmela 100% nambikkai iruku.
Aana Un Parents mela illa unna ethachum solli maathiruvangalo
nu bayam pa but Hope iruku intha universe mela.
Eppaiyum happy ha iru.
Intha Nanda ha maranthudatha ❤️ even veetuku poita apram
Happy Birthday once again my pondatti💋🫶🏻👩🏻‍❤️‍💋‍👨🏻.
I Love You Forever ❤️

— Your Nandu 🦀`;

// -------------------------
// VARIABLES
// -------------------------

let currentMessage = message1;
let letterIndex = 0;

// -------------------------
// OPEN LETTER
// -------------------------

letterBtn.addEventListener("click", () => {

    letterText.innerHTML = "";

    nextPageBtn.style.display = "none";

    currentMessage = message1;

    letterIndex = 0;

    setTimeout(typeWriter,300);

});

// -------------------------
// TYPEWRITER
// -------------------------

function typeWriter() {

    if (letterIndex < currentMessage.length) {

        letterText.innerHTML += currentMessage.charAt(letterIndex);

        letterIndex++;

        setTimeout(typeWriter, 30);

    } else {

        if (currentMessage === message1) {

            nextPageBtn.style.display = "inline-block";

        }

    }

}

// -------------------------
// NEXT PAGE
// -------------------------

nextPageBtn.onclick = () => {

    letterText.innerHTML = "";

    nextPageBtn.style.display = "none";

    currentMessage = message2;

    letterIndex = 0;

    typeWriter();

    setTimeout(() => {

    document.getElementById("cakeBtn").style.display = "inline-block";

}, currentMessage.length * 30 + 500);

};