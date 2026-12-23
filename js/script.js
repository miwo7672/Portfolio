document.oncontextmenu = function (e) {
    alert('Right - click is disabled on this website.');
    return false;
}


document.addEventListener("DOMContentLoaded", function () {

    const track = document.querySelector(".slide-track");
    const slides = document.querySelectorAll(".slide");

    const prevButton = document.querySelector(".slide-prev");
    const nextButton = document.querySelector(".slide-next");
    const dotsContainer = document.querySelector(".slide-dots");

    let currentIndex = 0;

    // 슬라이드가 없으면 종료
    if (slides.length === 0) {
        return;
    }

    // 페이지 점 생성
    slides.forEach(function (slide, index) {

        const dot = document.createElement("button");

        dot.classList.add("slide-dot");
        dot.type = "button";

        if (index === 0) {
            dot.classList.add("active");
        }

        dot.addEventListener("click", function () {
            currentIndex = index;
            updateSlide();
        });

        dotsContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll(".slide-dot");


    // 슬라이드 이동
    function updateSlide() {

        track.style.transform =
            `translateX(-${currentIndex * 100}%)`;

        // 현재 페이지 표시
        dots.forEach(function (dot, index) {

            if (index === currentIndex) {
                dot.classList.add("active");
            } else {
                dot.classList.remove("active");
            }

        });
    }


    // 다음 슬라이드
    nextButton.addEventListener("click", function () {

        currentIndex++;

        if (currentIndex >= slides.length) {
            currentIndex = 0;
        }

        updateSlide();
    });


    // 이전 슬라이드
    prevButton.addEventListener("click", function () {

        currentIndex--;

        if (currentIndex < 0) {
            currentIndex = slides.length - 1;
        }

        updateSlide();
    });


    // 모바일에서 좌우로 밀어서 이동
    let touchStartX = 0;
    let touchStartY = 0;

    track.addEventListener("touchstart", function (e) {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
    }, { passive: true });

    track.addEventListener("touchend", function (e) {

        const moveX = e.changedTouches[0].clientX - touchStartX;
        const moveY = e.changedTouches[0].clientY - touchStartY;

        // 짧게 움직였거나 위아래로 스크롤한 경우는 무시
        if (Math.abs(moveX) < 40 || Math.abs(moveX) < Math.abs(moveY)) {
            return;
        }

        (moveX < 0 ? nextButton : prevButton).click();
    });


    // 자동 슬라이드
    setInterval(function () {

        currentIndex++;

        if (currentIndex >= slides.length) {
            currentIndex = 0;
        }

        updateSlide();

    }, 5000);

});