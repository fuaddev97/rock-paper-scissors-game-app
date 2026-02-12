const user = document.querySelector(".user");
const cpu = document.querySelector(".cpu");
const rock = document.querySelector(".rock");
const paper = document.querySelector(".paper");
const scissors = document.querySelector(".scissors");
const statusQ = document.querySelector(".status");
const userFist = document.querySelector(".user-fist");
const cpuFist = document.querySelector(".cpu-fist");

const cpuChoice = () => {
    random = Math.floor(Math.random() * 3) + 1;
    return random;
}



// rock.addEventListener("click", () => {
//     user.innerHTML = `<i class="fa-regular fa-hand-back-fist"></i>`;
//     cpu.innerHTML = `<i class="fa-regular fa-hand-back-fist"></i>`;
//     userFist.style.display = "none";
//     cpuFist.style.display = "none"; 
//     cpuChoice();
//     window.requestAnimationFrame(() => {
 
//         user.classList.add('user-on-click');
//         cpu.classList.add('cpu-on-click');
//         statusQ.innerText = "Wait...";
//         rock.style.pointerEvents = "none";
//         paper.style.pointerEvents = "none";
//         scissors.style.pointerEvents = "none";
//     });
//     user.classList.remove("user-on-click");
//     cpu.classList.remove("cpu-on-click");
//     setTimeout( () => {
//     if (random === 1) {
//        userFist.innerText = "Rock";
//        cpuFist.innerText = "Rock";
//        statusQ.innerText = "Draw!";
//        userFist.style.display = "block";
//        cpuFist.style.display = "block"; 
//        rock.style.pointerEvents = "auto";
//        paper.style.pointerEvents = "auto";
//        scissors.style.pointerEvents = "auto";
//     } else if (random === 2) {
//         cpu.innerHTML = `<i class="fa-regular fa-hand"></i>`;
//         userFist.innerText = "Rock";
//         cpuFist.innerText = "Paper";
//         statusQ.innerText = "cpu won!";
//         userFist.style.display = "block";
//         cpuFist.style.display = "block";
//         rock.style.pointerEvents = "auto";
//         paper.style.pointerEvents = "auto";
//         scissors.style.pointerEvents = "auto";
//     } else if (random === 3 )  {
//        cpu.innerHTML = `<i class="fa-regular fa-hand-scissors"></i>`;
//        userFist.innerText = "Rock";
//        cpuFist.innerText = "Scissors";
//        statusQ.innerText = "user won!";
//        userFist.style.display = "block";
//        cpuFist.style.display = "block"; 
//        rock.style.pointerEvents = "auto";
//        paper.style.pointerEvents = "auto";
//        scissors.style.pointerEvents = "auto";
//     }
// }, 2000);
// });

// paper.addEventListener("click", () => {
//     user.innerHTML = `<i class="fa-regular fa-hand-back-fist"></i>`;
//     cpu.innerHTML = `<i class="fa-regular fa-hand-back-fist"></i>`;
//     userFist.style.display = "none";
//     cpuFist.style.display = "none"; 
//     cpuChoice();
//     window.requestAnimationFrame(() => {
//         user.classList.add('user-on-click');
//         cpu.classList.add('cpu-on-click');
//         statusQ.innerText = "Wait...";
//         rock.style.pointerEvents = "none";
//         paper.style.pointerEvents = "none";
//         scissors.style.pointerEvents = "none";
//     });
//     user.classList.remove("user-on-click");
//     cpu.classList.remove("cpu-on-click");
//     setTimeout( () => {
//     if (random === 1) {
//        user.innerHTML = `<i class="fa-regular fa-hand"></i>`;
//        userFist.innerText = "Paper";
//        cpuFist.innerText = "Rock";
//        statusQ.innerText = "user won!";
//        userFist.style.display = "block";
//        cpuFist.style.display = "block"; 
//        rock.style.pointerEvents = "auto";
//        paper.style.pointerEvents = "auto";
//        scissors.style.pointerEvents = "auto";
//     } else if (random === 2) {
//         user.innerHTML = `<i class="fa-regular fa-hand"></i>`;
//         cpu.innerHTML = `<i class="fa-regular fa-hand"></i>`;
//         userFist.innerText = "Paper";
//         cpuFist.innerText = "Paper";
//         statusQ.innerText = "Draw!";
//         userFist.style.display = "block";
//         cpuFist.style.display = "block";
//         rock.style.pointerEvents = "auto";
//         paper.style.pointerEvents = "auto";
//         scissors.style.pointerEvents = "auto";
//     } else if (random === 3 )  {
//        user.innerHTML = `<i class="fa-regular fa-hand"></i>`;
//        cpu.innerHTML = `<i class="fa-regular fa-hand-scissors"></i>`;
//        userFist.innerText = "Paper";
//        cpuFist.innerText = "Scissors";
//        statusQ.innerText = "cpu won!";
//        userFist.style.display = "block";
//        cpuFist.style.display = "block"; 
//        rock.style.pointerEvents = "auto";
//        paper.style.pointerEvents = "auto";
//        scissors.style.pointerEvents = "auto";
//     }
// }, 2000);
// });

// scissors.addEventListener("click", () => {
//     user.innerHTML = `<i class="fa-regular fa-hand-back-fist"></i>`;
//     cpu.innerHTML = `<i class="fa-regular fa-hand-back-fist"></i>`;
//     userFist.style.display = "none";
//     cpuFist.style.display = "none"; 
//     cpuChoice();
//     window.requestAnimationFrame(() => {
//         user.classList.add('user-on-click');
//         cpu.classList.add('cpu-on-click');
//         statusQ.innerText = "Wait...";
//         rock.style.pointerEvents = "none";
//         paper.style.pointerEvents = "none";
//         scissors.style.pointerEvents = "none";
//     });
//     user.classList.remove("user-on-click");
//     cpu.classList.remove("cpu-on-click");
//     setTimeout( () => {
//     if (random === 1) {
//        user.innerHTML = `<i class="fa-regular fa-hand-scissors"></i>`;
//        userFist.innerText = "Scissors";
//        cpuFist.innerText = "Rock";
//        statusQ.innerText = "cpu won!";
//        userFist.style.display = "block";
//        cpuFist.style.display = "block"; 
//        rock.style.pointerEvents = "auto";
//        paper.style.pointerEvents = "auto";
//        scissors.style.pointerEvents = "auto";
//     } else if (random === 2) {
//         user.innerHTML = `<i class="fa-regular fa-hand-scissors"></i>`;
//         cpu.innerHTML = `<i class="fa-regular fa-hand"></i>`;
//         userFist.innerText = "Scissors";
//         cpuFist.innerText = "Paper";
//         statusQ.innerText = "user won!";
//         userFist.style.display = "block";
//         cpuFist.style.display = "block";
//         rock.style.pointerEvents = "auto";
//         paper.style.pointerEvents = "auto";
//         scissors.style.pointerEvents = "auto";
//     } else if (random === 3 )  {
//        user.innerHTML = `<i class="fa-regular fa-hand-scissors"></i>`;
//        cpu.innerHTML = `<i class="fa-regular fa-hand-scissors"></i>`;
//        userFist.innerText = "Scissors";
//        cpuFist.innerText = "Scissors";
//        statusQ.innerText = "Draw!";
//        userFist.style.display = "block";
//        cpuFist.style.display = "block"; 
//        rock.style.pointerEvents = "auto";
//        paper.style.pointerEvents = "auto";
//        scissors.style.pointerEvents = "auto";
//     }
// }, 2000);
// });