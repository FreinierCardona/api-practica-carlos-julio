// page/js_view/utils.js

function clearTable(table){
    table.innerHTML = "";
}

function loadTable(table, data){
    var register = document.createElement("tr");

    
    const relevantFields = [data.id, data.title, data.price];

    relevantFields.forEach(element => {
        const cell = document.createElement("td");
        cell.className = "py-3 px-4"; // Clases de espaciado
        // Si el elemento no existe, ponemos un guión para que no se vea feo
        cell.innerText = element !== undefined && element !== null ? element : "-";
        register.appendChild(cell);
    });

    table.appendChild(register);
}

function loadData(table, registers){
    clearTable(table);

    if(Array.isArray(registers)){
        registers.forEach(register => {
            loadTable(table, register);
        });
    } else {
        if(registers.id){ // Verificar que no sea un objeto vacío o error
            loadTable(table, registers);
        }
    }
}