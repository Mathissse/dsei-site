function compteur(id, fin, vitesse){

    let nombre = 0;

    let interval = setInterval(() => {

        nombre++;

        document.getElementById(id).textContent = nombre;

        if(nombre >= fin){

            clearInterval(interval);

        }

    }, vitesse);

}

compteur("agents",2,20);

compteur("departements",1,120);

compteur("operations",0,8);
const observer = new IntersectionObserver((entries)=>{

    entries.forEach((entry)=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

});

const hiddenElements = document.querySelectorAll(".hidden");

hiddenElements.forEach((el)=>observer.observe(el));
const light = document.getElementById("cursor-light");

document.addEventListener("mousemove",(e)=>{

    light.style.left = e.clientX + "px";

    light.style.top = e.clientY + "px";

});
const modal = document.getElementById("personnelModal");

const open = document.getElementById("openPersonnel");

const close = document.getElementById("closePersonnel");

open.onclick = function(e){

    e.preventDefault();

    modal.style.display = "block";

}

close.onclick = function(){

    modal.style.display = "none";

}

window.onclick = function(event){

    if(event.target == modal){

        modal.style.display = "none";

    }

}
tsParticles.load("tsparticles", {
  background: {
    color: "#000000"
  },
  fpsLimit: 60,
  particles: {
    number: {
      value: 180,
      density: {
        enable: true,
        area: 900
      }
    },
    color: {
      value: "#ffffff"
    },
    shape: {
      type: "circle"
    },
    opacity: {
      value: 0.7
    },
    size: {
      value: {
        min: 1,
        max: 3
      }
    },
    move: {
      enable: true,
      speed: 0.6,
      direction: "none",
      random: true,
      straight: false,
      outModes: {
        default: "out"
      }
    },
    links: {
      enable: false
    }
  },
  interactivity: {
    events: {
      onHover: {
        enable: true,
        mode: "grab"
      }
    },
    modes: {
      grab: {
        distance: 150,
        links: {
          opacity: 0.4
        }
      }
    }
  },
  detectRetina: true
});