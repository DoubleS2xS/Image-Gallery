let fullImgBox = document.querySelector(".full-img");
let fullImg = document.querySelector(".open-img");

function openImg(pic){
    fullImg.src = pic;
    fullImgBox.style.display = "flex";
}

function closeImg(){
    fullImgBox.style.display = "none";
}
