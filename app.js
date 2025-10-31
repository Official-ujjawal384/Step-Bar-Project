let circle = document.querySelectorAll(".circle");
let leftarow = document.querySelector("#leftarow");
let rightarow = document.querySelector("#rightarow");
let btn = document.querySelector(".btn");
let line = document.querySelectorAll(".line");


let curactive = 0;

rightarow.addEventListener("click", function () {

    if (curactive < circle.length) {
        circle[curactive].style.border = "4px solid green";
        circle[curactive].innerHTML = '<i class="fa-solid fa-check"></i>';
        if (curactive > 0) {
            line[curactive - 1].style.backgroundColor = "red";
        }
        curactive++;
    } else {
        console.log("All steps completed");
    }
});
leftarow.addEventListener("click", function () {
    if (curactive > 0) {
        curactive--;

        circle[curactive].style.border = "3px solid gray";
        circle[curactive].innerHTML = '<i class="fa-solid fa-xmark"></i>';// back to number

        if (curactive < line.length) {
            line[curactive].style.backgroundColor = "white";
        }
    }
});
