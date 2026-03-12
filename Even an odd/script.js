const even_num_container = document.querySelector(".even .nums");
const odd_num_container = document.querySelector(".odd .nums");

const save_even_btn = document.querySelector(".even button");
const save_odd_btn = document.querySelector(".odd button");

const toast = document.querySelector(".msg");

let savedEvens = [];
let savedOdds = [];

save_even_btn.addEventListener("click", saveEvenNums);
save_odd_btn.addEventListener("click", saveOddNums);

for (let i = 0; i <= 100; i++) {
    const p = document.createElement("p");
    p.textContent = `${i}`;

    if (i % 2 === 0) {
        even_num_container.appendChild(p);
        savedEvens.push(i);
    } else {
        odd_num_container.appendChild(p);
        savedOdds.push(i);
    }
}

function saveEvenNums() {
    localStorage.setItem('allEvens', JSON.stringify(savedEvens));
    const p = document.createElement("p");
    p.textContent = `Successfully saved the list of the Even Numbers`;

    toast.appendChild(p);
    p.classList.add("even_num");
    toast.style.display = "block";
    

    setTimeout(() => {
        toast.style.display = "none";
        toast.innerHTML = "";
    }, 5000);
}

function saveOddNums() {
    localStorage.setItem('allOdds', JSON.stringify(savedOdds));

    const p = document.createElement("p");
    p.textContent = `Successfully saved the list of the Odd Numbers`;

    toast.appendChild(p);
    p.classList.add("odd_num");
    toast.style.display = "block";

    setTimeout(() => {
        toast.style.display = "none";
        toast.innerHTML = "";
    }, 5000);
}