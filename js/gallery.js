const photos = document.querySelectorAll(".photo img");

const viewer = document.getElementById("photoViewer");

const viewerImage = document.getElementById("viewerImage");

const viewerCaption = document.getElementById("viewerCaption");

const closeViewer = document.getElementById("closeViewer");

const prevPhoto = document.getElementById("prevPhoto");

const nextPhoto = document.getElementById("nextPhoto");

const captions = [

"❤️ Every beautiful story has a beginning... and this was the moment ours began. My favorite first picture together.",

"😊 One cute selfie, a thousand unforgettable memories. Your smile still makes my heart skip a beat.",

"😂 Seeing you laugh is my favorite sound in the world. I hope I can keep making you smile forever.",

"🌹 Every date with you feels like the best day of my life. Time always flies when I'm with you.",

"🚆 The day you came all the way to Coimbatore just to surprise me... I'll treasure that memory forever. It was one of the happiest days of my life.",

"✨ Your smile has a magical way of making all my worries disappear. Keep smiling, my love.",

"💚 Out of all our photos, this one will always have a special place in my heart. One of my absolute favorites.",

"🥹 A random little moment... but somehow it became one of my favorite memories with you.",

"🌍 Every journey becomes beautiful when you're beside me. I can't wait to travel through life with you.",

"🪞 A photo which makes me fall for you again and again.",

"🤝 Holding your hand is where I feel the safest. I never want to let go.",

"🤣 Life is so much more fun because of your silly moments. Thank you for filling my days with laughter.",

"🌅 Watching a sunset is beautiful... but watching it with you makes it unforgettable.",

"🎉 Every festival feels brighter because you're in my life. Thank you for making every celebration special.",

"❤️ Another one of my favorite pictures... because every picture with you becomes my favorite eventually.",

"🌸 Sometimes it's not the big moments that matter... it's these little memories that stay in our hearts forever.",

"💖 No matter how many new memories we make, every recent moment only makes me fall in love with you even more.",

"🎂 Happy 22nd Birthday, My Love ❤️ Thank you for choosing me, loving me, and making my life the happiest it has ever been. Here's to creating thousands more beautiful memories together. I love you, Thara."

];

let current = 0;

function showPhoto(index){

current=index;

viewer.style.display="flex";

viewerImage.src=photos[index].src;

viewerCaption.textContent=captions[index];

}

photos.forEach((photo,index)=>{

photo.onclick=()=>{

showPhoto(index);

}

});

closeViewer.onclick=()=>{

viewer.style.display="none";

}

nextPhoto.onclick=()=>{

current++;

if(current>=photos.length){

current=0;

}

showPhoto(current);

}

prevPhoto.onclick=()=>{

current--;

if(current<0){

current=photos.length-1;

}

showPhoto(current);

}