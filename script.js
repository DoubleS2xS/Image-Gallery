let fullImgBox = document.querySelector(".full-img");
let fullImg = document.querySelector(".open-img");

function openImg(pic){
    fullImg.src = pic;
    fullImgBox.style.display = "flex";
}

function closeImg(){
    fullImgBox.style.display = "none";
}

fullImgBox.addEventListener("click", function (e) {
    if (e.target === fullImgBox || e.target.classList.contains("close")) {
        closeImg();
    }
});

document.addEventListener("keydown", function(e){
    if (e.key === "Escape") {
        closeImg();
    }
});
