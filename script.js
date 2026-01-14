document.addEventListener("DOMContentLoaded", function () {
    const links = document.querySelectorAll(".menu a");

    links.forEach(link => {
        link.addEventListener("click", function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute("href"));
            target.scrollIntoView({ behavior: "smooth" });
        });
    });
});

const palabras = ["MATE","LENGUA","HISTORIA","CIENCIA","ARTE"];
const gridSize = 10;
const sopaContainer = document.getElementById("sopa-container");
const palabrasList = document.getElementById("palabras-list");
const palabrasEncontradasDiv = document.getElementById("palabras-encontradas");
const mensajeFinal = document.getElementById("mensaje-final");

palabrasList.textContent = palabras.join(", ");

let grid = Array.from({length:gridSize}, ()=> Array(gridSize).fill(""));
let palabrasCeldas = [];

// Colocar palabras horizontalmente en filas distintas
palabras.forEach((palabra,row)=>{
  let coords = [];
  for(let i=0;i<palabra.length;i++){
    grid[row][i] = palabra[i];
    coords.push({r:row, c:i});
  }
  palabrasCeldas.push({palabra, coords, encontrada:false});
});

// Rellenar vacíos con letras aleatorias
const letras = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
for(let r=0;r<gridSize;r++){
  for(let c=0;c<gridSize;c++){
    if(grid[r][c]==="") grid[r][c] = letras[Math.floor(Math.random()*letras.length)];
  }
}

// Crear divs de la sopa de letras
for(let r=0;r<gridSize;r++){
  for(let c=0;c<gridSize;c++){
    const cell = document.createElement("div");
    cell.textContent = grid[r][c];
    cell.dataset.row = r;
    cell.dataset.col = c;
    sopaContainer.appendChild(cell);
  }
}

let seleccion = [];

// Manejo de clic en letras
sopaContainer.addEventListener("click", e=>{
  if(e.target.tagName==="DIV" && !e.target.classList.contains("correct")){
    if(seleccion.includes(e.target)){
      e.target.classList.remove("selected");
      seleccion = seleccion.filter(c=>c!==e.target);
    } else {
      e.target.classList.add("selected");
      seleccion.push(e.target);
    }
    checkSelection();
  }
});

function checkSelection(){
  const selCoords = seleccion.map(c=>({r:parseInt(c.dataset.row), c:parseInt(c.dataset.col)}));
  palabrasCeldas.forEach(p=>{
    if(!p.encontrada && selCoords.length === p.coords.length){
      const match = p.coords.every((coord,i)=>coord.r===selCoords[i].r && coord.c===selCoords[i].c);
      const matchRev = p.coords.every((coord,i)=>coord.r===selCoords[selCoords.length-1-i].r && coord.c===selCoords[selCoords.length-1-i].c);
      if(match || matchRev){
        p.encontrada = true;
        seleccion.forEach(c=>c.classList.add("correct")); // Se marca de verde permanente
        const btn = document.createElement("button");
        btn.textContent = p.palabra;
        palabrasEncontradasDiv.appendChild(btn);
        seleccion = [];
      }
    }
  });

  // Mostrar mensaje final si todas las palabras están encontradas
  if(palabrasCeldas.every(p=>p.encontrada)){
    mensajeFinal.textContent="¡Felicitaciones, completaste la sopa de letras!";
  }
}



