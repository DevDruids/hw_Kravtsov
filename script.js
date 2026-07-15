function asyncGenerate(operation, min, max, delay) {
    return new Promise(resolve => {
        setTimeout(() => {
            const random = Math.floor(Math.random() * (max - min + 1)) + min;
            resolve(`${operation}: ${random}`);
        }, delay);
    });
}

async function go() {
    const arr = [];

    arr.push(await asyncGenerate(1, 1, 5, 3000));
    arr.push(await asyncGenerate(2, 6, 10, 2000));
    arr.push(await asyncGenerate(3, 11, 15, 1000));

    const ol = document.createElement("ol");

    arr.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item;
        ol.appendChild(li);
    });

    setTimeout(() => {
        document.body.appendChild(ol);
    }, 2000);
}

go();