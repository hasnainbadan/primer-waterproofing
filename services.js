/*==============================
PRIMER WATERPROOFING
script.js
===============================*/

// Mobile Menu
const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector("nav");

if (menuBtn) {

    menuBtn.addEventListener("click", () => {

        nav.classList.toggle("active");
        menuBtn.classList.toggle("active");

    });

}

// Sticky Header

window.addEventListener("scroll", () => {

    const header = document.querySelector("header");

    if(window.scrollY > 50){

        header.classList.add("sticky");

    }
    else{

        header.classList.remove("sticky");

    }

});

// Smooth Scroll

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e){

        e.preventDefault();

        const target=document.querySelector(this.getAttribute("href"));

        if(target){

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});

// Reveal Animation

const revealElements = document.querySelectorAll(
".card,.icon-box,.dealer-box,.expert-content,.hero-text,.hero-image"
);

function reveal(){

    revealElements.forEach((element)=>{

        const windowHeight=window.innerHeight;

        const revealTop=element.getBoundingClientRect().top;

        const revealPoint=120;

        if(revealTop<windowHeight-revealPoint){

            element.classList.add("show");

        }

    });

}

window.addEventListener("scroll",reveal);
window.addEventListener("load",reveal);

// Active Navbar

const sections=document.querySelectorAll("section");
const navLinks=document.querySelectorAll("nav ul li a");

window.addEventListener("scroll",()=>{

    let current="";

    sections.forEach(section=>{

        const sectionTop=section.offsetTop-120;

        const sectionHeight=section.clientHeight;

        if(scrollY>=sectionTop){

            current=section.getAttribute("id");

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href")==="#"+current){

            link.classList.add("active");

        }

    });

});

// Counter Animation

const counters=document.querySelectorAll(".stats h1");

let counted=false;

window.addEventListener("scroll",()=>{

    const stats=document.querySelector(".stats");

    if(!stats) return;

    const trigger=stats.offsetTop-500;

    if(window.scrollY>trigger && !counted){

        counted=true;

        counters.forEach(counter=>{

            const target=parseInt(counter.innerText);

            let count=0;

            const speed=target/120;

            const update=()=>{

                if(count<target){

                    count+=speed;

                    counter.innerText=Math.ceil(count)+"+";

                    requestAnimationFrame(update);

                }else{

                    counter.innerText=target+"+";

                }

            }

            update();

        });

    }

});

// Image Hover Effect

document.querySelectorAll(".card img").forEach(img=>{

    img.addEventListener("mouseenter",()=>{

        img.style.transform="scale(1.08)";

        img.style.transition=".4s";

    });

    img.addEventListener("mouseleave",()=>{

        img.style.transform="scale(1)";

    });

});

// Button Ripple Effect

document.querySelectorAll(".btn").forEach(button=>{

button.addEventListener("click",function(e){

const circle=document.createElement("span");

const x=e.clientX-this.offsetLeft;

const y=e.clientY-this.offsetTop;

circle.style.left=x+"px";
circle.style.top=y+"px";

circle.classList.add("ripple");

this.appendChild(circle);

setTimeout(()=>{

circle.remove();

},600);

});

});

console.log("Primer Waterproofing Website Loaded Successfully.");