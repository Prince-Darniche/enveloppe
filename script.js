const pages = document.querySelectorAll(".page");

const envelope = document.querySelector(".envelope");
const yesBtn = document.getElementById("yes");
const noBtn = document.getElementById("no");
const confirmBtn = document.getElementById("confirm");

const music = document.getElementById("music");
const toggleMusic = document.getElementById("toggleMusic");

function showPage(id){

    pages.forEach(page=>{
        page.classList.remove("active");
    });

    document.getElementById(id).classList.add("active");

}

async function startMusic(){

    try{

        music.volume=0;

        await music.play();

        toggleMusic.textContent="🔊";
        toggleMusic.classList.add("playing");

        let volume=0;

        const fade=setInterval(()=>{

            volume+=0.05;

            if(volume>=0.4){

                volume=0.4;
                clearInterval(fade);

            }

            music.volume=volume;

        },200);

    }catch(e){

        console.log(e);

    }

}

toggleMusic.addEventListener("click",()=>{

    if(music.paused){

        startMusic();

    }else{

        music.pause();

        toggleMusic.textContent="🎵";
        toggleMusic.classList.remove("playing");

    }

});

envelope.addEventListener("click",()=>{

    envelope.classList.add("open");

    if(music.paused){
        startMusic();
    }

    setTimeout(()=>{

        showPage("question");

    },1800);

});

yesBtn.addEventListener("click",()=>{

    showPage("planning");

});

noBtn.addEventListener("mouseover",()=>{

    const x=Math.random()*(window.innerWidth-150);
    const y=Math.random()*(window.innerHeight-70);

    noBtn.style.position="fixed";
    noBtn.style.left=x+"px";
    noBtn.style.top=y+"px";

});

confirmBtn.addEventListener("click",()=>{

    showPage("success");

    launchHearts();

});

function launchHearts(){

    for(let i=0;i<70;i++){

        const heart=document.createElement("div");

        heart.innerHTML="❤";

        heart.style.position="fixed";
        heart.style.left=Math.random()*100+"vw";
        heart.style.top="-40px";
        heart.style.fontSize=(18+Math.random()*30)+"px";
        heart.style.pointerEvents="none";
        heart.style.zIndex="9999";
        heart.style.transition="transform 4s linear, opacity 4s";

        document.body.appendChild(heart);

        setTimeout(()=>{

            heart.style.transform=`translateY(${window.innerHeight+120}px) rotate(${Math.random()*720}deg)`;

            heart.style.opacity="0";

        },100);

        setTimeout(()=>{

            heart.remove();

        },4200);

    }

}