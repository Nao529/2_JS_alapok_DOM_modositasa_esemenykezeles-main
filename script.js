window.addEventListener("load", function () {
    elemekElerese1();
    elemekElerese2();
    elemekElerese3();
    elemekElerese4();
    esemenyKezeles1();
    esemenyKezeles2();
    esemenyKezeles4();
    sajat();
});

function elemekElerese1() {
    const elem1 = document.querySelectorAll("h2")[0];
    elem1.innerHTML;
    console.log(elem1.innerHTML);
}
function elemekElerese2() {
    const elem2 = document.querySelectorAll("#ide")[0];
    //const elem2 = document.getElementById("ide");
    elem2.innerHTML = `<p>Jó reggelt!</p>`;
}
function elemekElerese3() {
    const elem3 = document.querySelectorAll(".ide")[0];
    //const elem3 = document.getElementsByClassName("ide")[0];
    elem3.innerHTML = `<p>Jó reggelt!</p>`
}
function elemekElerese4() {
    const elem4 = document.querySelectorAll(".lista")[0];
    //const elem4 = document.getElementsByClassName("lista")[0];
    let szoveg = "<ul>";
    for (let i = 0; i < 5; i++) {
        let veletlen = Math.floor(Math.random() * 21 + 10);
        szoveg += `<li>${veletlen}</li>`;
    }
    szoveg += "</ul>";
    elem4.innerHTML = szoveg;
    elem4.classList.add("formazott");
}
function esemenyKezeles1() {
    const esElem1 = document.querySelectorAll(".lista")[0];
    esElem1.addEventListener("click", fveny);
    function fveny() {
        const kattintasUtanElem = document.querySelector(".kattintasutan");
        kattintasUtanElem.appendChild(esElem1);
    }
}
function esemenyKezeles2() {
    const feladatElem = document.querySelectorAll(".feladat")[0];
    feladatElem.innerHTML = `<button>OK!</button>`;
    const gomb = document.querySelectorAll(".feladat button")[0];
    gomb.addEventListener("click", fveny2);
    function fveny2() {
        feladatElem.innerHTML += `
        <div class="gato">
            <img src="el_gato_meme.jpg" alt="gato">
        </div>
    `;
        esemenyKezeles3();
    }
}
function esemenyKezeles3() {
    const kepElem = document.querySelector(".gato");
    kepElem.addEventListener("mouseover", fveny3);
    function fveny3() {
        kepElem.classList.remove("gato");
        kepElem.classList.add("kisgato");
    }
    kepElem.addEventListener("mouseout", fveny4);
    function fveny4() {
        kepElem.classList.add("gato");
        kepElem.classList.remove("kisgato");
    }
}
function esemenyKezeles4() {
    const taroloElem = document.querySelector(".tarolo");
    const elemek = taroloElem.querySelectorAll(".elem");
    const eredmenyElem = document.querySelector(".eredmeny");
    for (let i = 0; i < elemek.length; i++) {
        elemek[i].addEventListener("click", kattintKezeles);
    }
    function kattintKezeles(event) {
        eredmenyElem.innerHTML = event.target.innerHTML;
    }
}
