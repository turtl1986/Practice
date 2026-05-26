const span=document.querySelector('#counter_span');
const button=document.querySelector('#counter');

function createCounter(){
    let count=0

    return function(){

        ++count
        span.innerText=count;
        return count
    }
}

const fn = createCounter()

button.addEventListener('click', fn)