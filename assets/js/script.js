const valor = document.querySelector('#display').value

function insetToDisplay(data) {
    document.querySelector('#display').value += data
}

document.querySelector('.clear').addEventListener('click', function(){
    document.querySelector('#display').value =''
})
document.querySelector('.delete').addEventListener('click', function() {
    let delDisp = document.querySelector('#display').value;
    
    if (delDisp.length <= 1) {
        document.getElementById("display").value = "";
    } else {
        document.getElementById("display").value = delDisp.slice(0, -1);
    }
});

function calcular() {
    try {
        display.value = eval(display.value);
    } catch (e) {
        display.value = alert('ERROR');
        display.value = "";
    }
}