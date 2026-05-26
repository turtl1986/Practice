const debounce = (fn, delay = 1000) => {
    let timer;

    return function () {
        clearTimeout(timer);
        timer = setTimeout(fn, delay);
    };
};

const input = document.querySelector("#input");

const debouncedHandler = debounce(() => console.log(input.value), 1000);

input.addEventListener("input", debouncedHandler);