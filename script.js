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
document.querySelector('a-scene').addEventListener('loaded', main)
function main(){
    let encre = false
    const LONGUEUR =4
    const HAUTEUR = 2
    let papier = document.getElementById("papier")
    const h_papier = 0.39
    const w_papier = 0.5
    console.log(papier)

    for(let i=0; i<LONGUEUR; i++){
        for(let j=0; j<HAUTEUR;j++){
            const w_cell = w_papier/LONGUEUR
            const h_cell = h_papier/HAUTEUR
            let new_img = document.createElement("a-image")
            new_img.setAttribute("width", w_cell)
            new_img.setAttribute("height", w_cell)
            new_img.addEventListener("click",()=>{
                new_img.setAttribute("material","src:assets/dessins_merlons/merlon_personnalise.png")
                console.log(new_img.getAttribute("position"))
            })
            new_img.setAttribute("position", `${-w_papier / 2 + w_cell / 2 + i * w_cell} ${-h_papier / 2 + h_cell / 2 + j * h_cell-0.03} 0.02`)
            new_img.setAttribute("material","src:assets/dessins_merlons/merlon_vide.png")
            papier.appendChild(new_img)
        }
    }
    // papier.addEventListener("click",()=>{
    //     papier.setAttribute("material","src:assets/dessins_merlons/merlon_vague.png")  
    //     console.log("CLICK")
    // })
}