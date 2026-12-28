let tarea = document.querySelector("#estado-tarea");
let boton = document.querySelector("#boton");
let completada = false;

boton.addEventListener("click", function() {
    completada = !completada;
    if (completada) {
        tarea.textContent = "Completada";
    
    } else {
        tarea.textContent = "Pendiente";
    }
       tarea.classList.toggle("tarea-completada", completada);
});