let cube = document.querySelector('.cube')
let rect = document.querySelectorAll('.rect')
let sc = document.querySelector('.score')
let isJumping = false
let i = 0
let x = 0
let sci = 0
function ti() {
    sc.textContent="Score:" + String(sci)
    sci++
    for(let y = 0;y<2;y++){
    const styles = getComputedStyle(rect[y]);
    let l = styles.left
    let r = parseFloat(l)
    if (r < 400){
        rect[y].style.left = "730px"
    }
    else{
    rect[y].style.left = (r - 1) + 'px';
    }
    if ((i == 0 && r <= 430) || (i <= 10 && r <= 420 && r >= 410)){
        sci = 0
    }
    }
}
const intervalId = setInterval(ti, 10);
function pix(a){
    const styles = getComputedStyle(cube);
    let c = styles.marginTop
    let r = parseFloat(c)
    cube.style.marginTop = (r - a) + 'px';
}

function next() {
    if (i < 100) {
        if (i < 50){
        pix(1);
        }
        else{
            pix(-1)
        }
        i++;
        setTimeout(next, 10); // Каждый следующий через 10мс после предыдущего
    }
    else{
        i = 0
    }
}
function jump(){
   if (isJumping) return // Если уже прыгаем - игнорируем
    i = 0
    isJumping = true
    next()
    setTimeout(() => {
        isJumping = false; // Разблокируем через секунду
    }, 1000);
}

document.addEventListener('click', jump)


