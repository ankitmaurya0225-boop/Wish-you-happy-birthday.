const text = [

"ACCESSING GLOBAL DATABASE...\n",

"████░░░░░░░░ 99%\n",

"Searching Earth...\n",

"Searching Happiness...\n",

"Searching Smiles...\n",

"Searching Special People...\n",

"\n",

"TARGET FOUND\n",

"\n",

"NAME : PREETI\n",

"STATUS : Birthday Detected 🎂\n",

"\n",

"MISSION READY...\n"

];

const typing=document.getElementById("typing");
const portal = document.getElementById("portal");

let line=0;

function typeLine(){

if(line<text.length){

typing.innerHTML+=text[line];

line++;

setTimeout(typeLine,700);

}

else{

document.getElementById("startBtn").style.display="inline-block";

}

}

typeLine();


document.getElementById("startBtn").onclick = function () {

    const loading = document.getElementById("loading-screen");

    loading.style.transition = "opacity 1.5s ease";

    loading.style.opacity = "0";

    setTimeout(() => {

        loading.style.display = "none";

        document.getElementById("game").style.display = "block";

        const bgMusic = document.getElementById("bgMusic");

bgMusic.volume = 0.35;

bgMusic.muted = false;

bgMusic.currentTime = 0;

bgMusic.play()
.then(() => {
    console.log("✅ Music Started");
})
.catch(err => {
    console.error("❌ Music Error:", err);
});

        createStars();

        showGuide("Welcome Agent.<br><br>Your mission is to collect all birthday memories hidden in this magical world.<br><br>Good Luck ❤️");

    }, 1500);

};


function createStars(){

for(let i=0;i<180;i++){

let s=document.createElement("div");

s.className="star";

s.style.left=Math.random()*100+"vw";

s.style.top=Math.random()*80+"vh";

s.style.animationDuration=(Math.random()*3+1)+"s";

document.getElementById("game").appendChild(s);

}

}
// ================= PLAYER MOVEMENT =================

const player=document.getElementById("player");

let x=100;
let y=170;
let joyX = 0;
let joyY = 0;

document.addEventListener("keydown",function(e){

const speed=15;

if(e.key=="ArrowLeft" || e.key=="a"){

x-=speed;

}

if(e.key=="ArrowRight" || e.key=="d"){

x+=speed;

}

if(e.key=="ArrowUp" || e.key=="w"){

y+=speed;

}

if(e.key=="ArrowDown" || e.key=="s"){

y-=speed;

}

player.style.left=x+"px";

player.style.bottom=y+"px";

});
// ================= ITEM COLLECTION =================

let collected = 0;

const popup = document.getElementById("popup");
const counter = document.getElementById("counter");

const items = [

{

id:"gift",

message:"🎁 Gift Collected!"

},

{

id:"flower1",

message:"🌸 Flower Collected!"

},

{

id:"cake",

message:"🎂 Cake Collected!"

},

{

id:"heart",

message:"❤️ Heart Collected!"

},

{

id:"star",

message:"⭐ Star Collected!"

}

];
const memories = [

"🎁 Every surprise in this world is small compared to your smile.",

"🌸 Every flower reminds me of your kindness and beauty.",

"🎂 A birthday comes once a year, but someone as special as you is one in a lifetime.",

"❤️ Some feelings are too beautiful to be explained with words.",

"⭐ No matter how dark the night is, you'll always be the brightest star."

];

function showPopup(text){

popup.innerHTML=text;

popup.style.display="block";

setTimeout(()=>{

popup.style.display="none";

},1200);

}


function collectItems() {

    items.forEach(item => {

        const obj = document.getElementById(item.id);

        if (!obj) return;

        const playerRect = player.getBoundingClientRect();
        const objRect = obj.getBoundingClientRect();

        const hit =
            playerRect.left < objRect.right &&
            playerRect.right > objRect.left &&
            playerRect.top < objRect.bottom &&
            playerRect.bottom > objRect.top;

        if (hit && obj.style.display != "none") {

            obj.style.display = "none";

            collected++;
            missionGuide();

            counter.innerHTML = "Items : " + collected + " / 5";

            showPopup(
    item.message +
    "<br><br><span style='font-size:18px;color:#ffe066'>" +
    memories[collected - 1] +
    "</span>"
);

            if (collected == 5) {

                portal.style.display = "block";

portal.classList.add("portalMagic");

showPopup("✨ Magical Portal Activated!");

showGuide("🌀 A mysterious portal has appeared.<br><br>Enter it to continue your mission.");

                setTimeout(() => {
                    showPopup("🎉 Mission Completed!");
                }, 1200);

            }

        }

    });

}

setInterval(collectItems,100);
// ================= PORTAL COLLISION =================

function portalCollision(){

if(portal.style.display=="none") return;

const playerRect=player.getBoundingClientRect();

const portalRect=portal.getBoundingClientRect();

const hit=

playerRect.left<portalRect.right&&

playerRect.right>portalRect.left&&

playerRect.top<portalRect.bottom&&

playerRect.bottom>portalRect.top;

if(hit){

level2();

}

}

setInterval(portalCollision,100);
// ================= LEVEL 2 =================

function level2(){

document.body.style.transition="2s";

document.body.style.opacity="0";

setTimeout(()=>{

document.body.style.opacity="1";

document.querySelector(".ground").style.background="#2b8d47";

document.body.style.background="#f7d9ff";

document.getElementById("typing").innerHTML="";

showPopup("🌸 Welcome To Memory Garden 🌸");
showGuide("📦 Final Mission<br><br>Find the treasure chest hidden in the Memory Garden.");

portal.style.display="none";
portal.classList.remove("portalMagic");
createFlowers();
setInterval(createHeart,1200);
treasure.style.display = "block";

},2000);

}
function createFlowers(){

for(let i=0;i<40;i++){

let f=document.createElement("div");

f.innerHTML="🌸";

f.style.position="absolute";

f.style.left=Math.random()*window.innerWidth+"px";

f.style.bottom=(170+Math.random()*300)+"px";

f.style.fontSize=(20+Math.random()*20)+"px";
f.style.pointerEvents = "none";
document.getElementById("game").appendChild(f);

}

}
function shootingStar(){

const star=document.createElement("div");

star.className="shootingStar";

star.style.left=Math.random()*window.innerWidth+"px";

star.style.top=Math.random()*250+"px";

document.getElementById("game").appendChild(star);

setTimeout(()=>{

star.remove();

},1200);

}

setInterval(shootingStar,3500);
// ================= AI GUIDE =================

const guide = document.getElementById("guide");
const guideText = document.getElementById("guideText");

function showGuide(message){

guide.style.display = "block";

guideText.innerHTML = message;

setTimeout(()=>{

guide.style.display = "none";

},4000);

}
function missionGuide() {

    if (collected == 1) {

        showGuide("🎁 Excellent Agent!<br><br>One birthday memory recovered.");

    }

    if (collected == 3) {

        showGuide("🌸 Great Progress!<br><br>Only two memories remain.");

    }

    if (collected == 5) {

        showGuide("🌀 Portal Activated!<br><br>Proceed to the Memory Garden.");

    }

}
// ================= BIRTHDAY LETTER =================

const treasure = document.getElementById("treasure");
const letter = document.getElementById("letter");
const birthdayText = document.getElementById("birthdayText");
const bgMusic = document.getElementById("bgMusic");

const message = `Dear Preeti,

Today is your special day. 🎂

I hope this year brings you happiness,
success and countless beautiful memories.

Keep smiling because your smile
makes the world brighter.
Specially gadhe ko (yani mujhe😂)

Happy Birthday! ❤️✨

— From your love`;
function typeLetter(text){

    birthdayText.innerHTML = "";

    let i = 0;

    let timer = setInterval(() => {

        birthdayText.innerHTML += text.charAt(i);

        i++;

        if(i >= text.length){

            clearInterval(timer);

        }

    },35);

}

treasure.onclick = function () {

    letter.style.display = "flex";

    document.getElementById("envelope").style.display = "block";

    document.querySelector(".letter-box").style.display = "none";

};

document.getElementById("closeLetter").onclick=function(){

letter.style.display="none";

canvas.style.display="block";

let i=0;

let interval=setInterval(()=>{

firework();

i++;

if(i==12){

clearInterval(interval);

canvas.style.display="none";
setTimeout(() => {

    document.getElementById("endingScreen").style.display = "flex";

}, 5000);

}

},500);

};
const envelope=document.getElementById("envelope");

envelope.onclick = function(){

    envelope.classList.add("open");

    setTimeout(()=>{

        envelope.style.display="none";

        document.querySelector(".letter-box").style.display="block";

        typeLetter(message);

    },1000);

};
const canvas=document.getElementById("fireworks");

const ctx=canvas.getContext("2d");

canvas.width=window.innerWidth;

canvas.height=window.innerHeight;

function firework(){

for(let i=0;i<80;i++){

ctx.beginPath();

ctx.arc(

Math.random()*canvas.width,

Math.random()*canvas.height,

Math.random()*3,

0,

Math.PI*2

);

ctx.fillStyle=`hsl(${Math.random()*360},100%,60%)`;

ctx.fill();

}

setTimeout(()=>{

ctx.clearRect(0,0,canvas.width,canvas.height);

},400);

}
document.getElementById("restartGame").onclick=function(){

location.reload();

};

function createHeart(){

    const heart=document.createElement("div");

    heart.className="floatingHeart";

    heart.innerHTML=Math.random()>.5 ? "❤️" : "💖";

    heart.style.left=Math.random()*window.innerWidth+"px";

    heart.style.bottom="-40px";

    heart.style.animationDuration=(5+Math.random()*5)+"s";

    document.getElementById("game").appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },10000);

}
// ================= MOBILE JOYSTICK =================
window.addEventListener("load", function () {
const joystickBase = document.getElementById("joystickBase");
const joystickStick = document.getElementById("joystickStick");
console.log("Base =", joystickBase);
console.log("Stick =", joystickStick);
let joystickActive = false;
const maxDistance = 35;

joystickBase.addEventListener("pointerdown", (e) => {
    joystickActive = true;
    joystickBase.setPointerCapture(e.pointerId);
});

joystickBase.addEventListener("pointermove", (e) => {

    if (!joystickActive) return;

    const rect = joystickBase.getBoundingClientRect();

    let dx = e.clientX - (rect.left + rect.width / 2);
    let dy = e.clientY - (rect.top + rect.height / 2);

    const distance = Math.sqrt(dx * dx + dy * dy);

    if (distance > maxDistance) {

        dx = dx / distance * maxDistance;
        dy = dy / distance * maxDistance;
        console.log("dx:", dx, "dy:", dy);

    }

    joystickStick.style.left = (35 + dx) + "px";
    joystickStick.style.top = (35 + dy) + "px";

    joyX = dx / maxDistance;
    joyY = dy / maxDistance;

});

function resetJoystick() {

    joystickActive = false;

    joyX = 0;
    joyY = 0;

    joystickStick.style.left = "35px";
    joystickStick.style.top = "35px";

}

joystickBase.addEventListener("pointerup", resetJoystick);
joystickBase.addEventListener("pointercancel", resetJoystick);

function joystickMove() {

    x += joyX * 5;
    y -= joyY * 5;

    player.style.left = x + "px";
    player.style.bottom = y + "px";

    requestAnimationFrame(joystickMove);

}

joystickMove();
});