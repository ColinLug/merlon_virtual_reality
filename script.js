// var dirname = './assets/dessins_merlons';
// const SCENE = document.getElementById("principale")
// const files = await fetch(dirname)
// console.log(files)
// for(let i = 0; i < )
// readdir(dirname, function (err, files) {
//   if (err) {
//     console.error("Could not list the directory.", err);
//     exit(1);
//   }

//   files.forEach(function (file, index) {
//     let nv_img = document.createElement("a-plane")

//     SCENE.appendChild(nv_img)
//   });
// });

let encre = false
const LONGUEUR =4
const HAUTEUR = 2
let papier = document.getElementById("papier")
const h_papier = 0.39
const w_papier = 0.5
console.log(papier)
const tampon = document.getElementById("tampon_entier")
const camera = document.querySelector("a-camera")
const repos = { x: 0.25, y: -0.3, z: -0.32 }
let enCours = false

for(let i=0; i<LONGUEUR; i++){
    for(let j=0; j<HAUTEUR;j++){
        const w_cell = w_papier/LONGUEUR
        const h_cell = h_papier/HAUTEUR
        let new_img = document.createElement("a-image")
        new_img.setAttribute("width", w_cell)
        new_img.setAttribute("height", w_cell)
        new_img.addEventListener("click",()=>{
            if(encre){
                animationTampon(new_img, () => {
                    new_img.setAttribute("material","src:assets/dessins_merlons/merlon_personnalise.png")
                    new_img.setAttribute("sound", "src:url(sounds/freesound_community-traditional-stamp-44189.mp3); autoplay:true; volume:2")
                    document.getElementById("encre").setAttribute("animation","property: components.material.material.color; type: color; to: rgba(174, 40, 215, 0.8); dur: 2500; dir: alternate; loop: true")
                    document.getElementById("encre").removeAttribute("color")
                    encre = false
                })
                console.log(new_img.getAttribute("position"))
            }
        })
        new_img.setAttribute("position", `${-w_papier / 2 + w_cell / 2 + i * w_cell} ${-h_papier / 2 + h_cell / 2 + j * h_cell-0.03} 0.02`)
        new_img.setAttribute("material","src:assets/dessins_merlons/merlon_vide.png")
        papier.appendChild(new_img)
    }
}

document.getElementById("encrier").addEventListener("click", ()=>{
    animationTampon(document.getElementById("encrier"), ()=>{
        encre=true
        document.getElementById("encre").setAttribute("sound", "src:url(sounds/freesound_community-paint-1-35893.mp3); autoplay:true; volume:1")
        document.getElementById("encre").removeAttribute("sound")
        document.getElementById("encre").removeAttribute("animation")
        document.getElementById("encre").setAttribute("color", "rgba(70, 50, 93, 0.8)")
    })
})

function animationTampon(cible, aLImpact){
    if(enCours) return
    enCours = true
    const monde = new AFRAME.THREE.Vector3()
    cible.object3D.getWorldPosition(monde)
    const pitchx = camera.object3D.rotation.x * 180 / Math.PI
    const pitchz = camera.object3D.rotation.y * 180 / Math.PI
    const rotCible = `${-90 - pitchx} 0 ${0-pitchz}`

    const local = camera.object3D.worldToLocal(monde.clone())
    const to = `${local.x-0.1} ${local.y} ${local.z}`
    const from = `${repos.x} ${repos.y} ${repos.z}`

    tampon.setAttribute("animation__aller",
        `property: position; from: ${from}; to: ${to}; dur: 400; easing: easeInQuad`)
    tampon.setAttribute("animation__rot_aller",
        `property: rotation; from: 0 0 0; to: ${rotCible}; dur: 400; easing: easeInQuad`)


    tampon.addEventListener("animationcomplete__aller", () => {
        aLImpact()
        tampon.setAttribute("animation__retour",
            `property: position; from: ${to}; to: ${from}; dur: 500; easing: easeOutQuad`)
        tampon.setAttribute("animation__rot_retour",
            `property: rotation; from: ${rotCible}; to: 0 0 0; dur: 500; easing: easeOutQuad`)

        tampon.addEventListener("animationcomplete__retour", () => {
            enCours = false
        }, { once: true })
    }, { once: true })
}