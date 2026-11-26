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
let papier = document.getElementById("tampon")
console.log(papier)
papier.addEventListener("click",()=>{
    papier.material="src:assets/dessins_merlons/merlon_vague.png"
    console.log(papier.material)
    papier.color = ""
    console.log(papier.color)
    // papier.reimport()
})