const arr = [];

new Promise((resolve) => {
    setTimeout(() => {
        const random = Math.floor(Math.random() * 5) + 1;
        arr.push(`1: ${random}`);
        console.log(1)
        resolve();
    }, 3000);
})
.then(() => {
    return new Promise((resolve) => {
        setTimeout(() => {
            const random = Math.floor(Math.random() * 5) + 6;
            arr.push(`2: ${random}`);
            console.log(2)
            resolve();
        }, 2000);
    });
})
.then(() => {
    return new Promise((resolve) => {
        setTimeout(() => {
            const random = Math.floor(Math.random() * 5) + 11;
            arr.push(`3: ${random}`);
            console.log(3)
            resolve();
        }, 1000);
    });
})
.then(() => {
    return new Promise((resolve) => {
        setTimeout(() => {
            const ol = document.createElement("ol");

            arr.forEach(item => {
                const li = document.createElement("li");
                li.textContent = item;
                ol.appendChild(li);
            });

            document.body.appendChild(ol);
            resolve();
        }, 2000);
    });
});