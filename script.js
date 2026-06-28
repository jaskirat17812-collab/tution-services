// ===========================
// STRATOS TUTORS JAVASCRIPT
// ===========================

// MOBILE MENU

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if(menuBtn){
    menuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });
}

// DARK / LIGHT MODE

const themeBtn = document.getElementById("themeBtn");

if(themeBtn){

    themeBtn.addEventListener("click", () => {

        document.body.classList.toggle("light-mode");

        if(document.body.classList.contains("light-mode")){
            localStorage.setItem("theme","light");
            themeBtn.innerHTML =
            '<i class="fas fa-sun"></i>';
        }
        else{
            localStorage.setItem("theme","dark");
            themeBtn.innerHTML =
            '<i class="fas fa-moon"></i>';
        }

    });

}

// LOAD SAVED THEME

window.addEventListener("load", () => {

    const savedTheme =
    localStorage.getItem("theme");

    if(savedTheme === "light"){

        document.body.classList.add("light-mode");

        if(themeBtn){
            themeBtn.innerHTML =
            '<i class="fas fa-sun"></i>';
        }

    }

});

// COUNTER ANIMATION

const counters =
document.querySelectorAll(".count");

const runCounter = () => {

    counters.forEach(counter => {

        const target =
        +counter.getAttribute("data-target");

        const updateCounter = () => {

            const count =
            +counter.innerText;

            const increment =
            target / 100;

            if(count < target){

                counter.innerText =
                Math.ceil(count + increment);

                setTimeout(updateCounter,20);

            }
            else{

                counter.innerText =
                target + "+";

            }

        };

        updateCounter();

    });

};

// START COUNTERS WHEN VISIBLE

const counterSection =
document.querySelector(".count");

if(counterSection){

    const counterObserver =
    new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if(entry.isIntersecting){

                runCounter();

                counterObserver.disconnect();

            }

        });

    });

    counterObserver.observe(counterSection);

}

// SCROLL REVEAL

const fadeElements =
document.querySelectorAll(".fade");

const reveal = () => {

    fadeElements.forEach(el => {

        const top =
        el.getBoundingClientRect().top;

        const trigger =
        window.innerHeight - 100;

        if(top < trigger){

            el.classList.add("show");

        }

    });

};

window.addEventListener("scroll", reveal);
window.addEventListener("load", reveal);

// SCROLL TO TOP

const scrollBtn =
document.getElementById("scrollTop");

window.addEventListener("scroll", () => {

    if(window.scrollY > 300){

        scrollBtn.style.display = "block";

    }
    else{

        scrollBtn.style.display = "none";

    }

});

if(scrollBtn){

    scrollBtn.addEventListener("click", () => {

        window.scrollTo({
            top:0,
            behavior:"smooth"
        });

    });

}

// NAVBAR SHADOW

const navbar =
document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if(window.scrollY > 50){

        navbar.style.boxShadow =
        "0 10px 30px rgba(0,0,0,.25)";

    }
    else{

        navbar.style.boxShadow =
        "none";

    }

});

// AUTO TESTIMONIAL SLIDER

const testimonials = [

{
text:"Grades improved from 72% to 91% in just 4 months. Outstanding teaching support.",
name:"Aarav Sharma"
},

{
text:"Excellent teaching methods and personal attention. Highly recommended.",
name:"Priya Verma"
},

{
text:"My daughter gained confidence in Mathematics and Science.",
name:"Rohit Gupta"
}

];

const testimonial =
document.querySelector(".testimonial");

let currentTestimonial = 0;

if(testimonial){

    setInterval(() => {

        currentTestimonial++;

        if(currentTestimonial >= testimonials.length){

            currentTestimonial = 0;

        }

        testimonial.innerHTML = `

        <div class="stars">
        ★★★★★
        </div>

        <p>
        "${testimonials[currentTestimonial].text}"
        </p>

        <h4>
        - ${testimonials[currentTestimonial].name}
        </h4>

        `;

    },5000);

}

// PAGE FADE EFFECT

document.addEventListener("DOMContentLoaded", () => {

    document.body.style.opacity = "0";

    setTimeout(() => {

        document.body.style.transition =
        "opacity .6s";

        document.body.style.opacity = "1";

    },100);

});

// CONTACT FORM

const form =
document.querySelector("form");

if(form){

    form.addEventListener("submit",(e)=>{

        e.preventDefault();

        alert(
        "Thank you! Your inquiry has been submitted successfully."
        );

        form.reset();

    });

}