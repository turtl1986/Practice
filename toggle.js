const button = document.querySelector('#button');

function toggle() {
    let toggle = true

    return function (){
        toggle = !toggle
        button.innerHTML = toggle
        return toggle
    }
}

button.addEventListener('click', toggle())