document.addEventListener('DOMContentLoaded', function () {

    const items = document.querySelectorAll('.dropdown-hover-items');
    const contents = document.querySelectorAll('.hover-content');

    items.forEach(item => {

        item.addEventListener('mouseenter', function () {

            contents.forEach(content => {
                content.classList.remove('active');
            });

            const targetId = this.getAttribute('data-target');
            const targetContent = document.getElementById(targetId);

            if (targetContent) {
                targetContent.classList.add('active');
            }

        });

    });

});

/*----------------------  carousel course-category  ----------------------*/
const swiper = new Swiper(".mySwiper", {
    slidesPerView: 2.5,
    spaceBetween: 15,
    grabCursor: true,

    navigation: {
        nextEl: ".swiper-btn-next",
        prevEl: ".swiper-btn-prev",
    },

    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },

breakpoints: {
    768: {
        slidesPerView: 4,
        spaceBetween: 15,
    },
    992: {
        slidesPerView: 5,
        spaceBetween: 15,
    },
     1200: {
        slidesPerView: 6,
        spaceBetween: 15,
    }
}
});

//   --------------- new courses ---------------

const newswiper = new Swiper(".NewCourses", {
    slidesPerView: 1.5,
    spaceBetween: 15,
    grabCursor: true,

    navigation: {
        nextEl: ".swiper-btn-next-new-courses",
        prevEl: ".swiper-btn-prev-new-courses",
    },

    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },

    breakpoints: {
        768: {
            slidesPerView: 2.5,
            spaceBetween: 15,
        },
         1200: {
            slidesPerView: 4,
            spaceBetween: 20,
        }
    }
});

//   --------------- Most Popular Courses ---------------

const MostPopularCourses = new Swiper(".MostPopularCourses", {
    slidesPerView: 1.5,
    spaceBetween: 15,
    grabCursor: true,

    navigation: {
        nextEl: ".swiper-btn-next-MostPopularCourses",
        prevEl: ".swiper-btn-prev-MostPopularCourses",
    },

    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },

      breakpoints: {
        768: {
            slidesPerView: 2.5,
            spaceBetween: 15,
        },
         1200: {
            slidesPerView: 4,
            spaceBetween: 20,
        }
    }
});

const Comments = new Swiper(".comments", {
    slidesPerView: 1,
    spaceBetween: 15,
    grabCursor: true,

    navigation: {
        nextEl: ".swiper-btn-next",
        prevEl: ".swiper-btn-prev",
    },

    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },

breakpoints: {
    768: {
        slidesPerView: 2,
        spaceBetween: 15,
    },
    992: {
        slidesPerView: 3,
        spaceBetween: 15,
    }
}
});

const infoBox = document.querySelector('.info-box');
const infoToggle = document.getElementById('infoToggle');

infoToggle.addEventListener('click', function () {

    infoBox.classList.toggle('expanded');

    const isExpanded = infoBox.classList.contains('expanded');

    infoToggle.textContent = isExpanded ? '−' : '+';

    infoToggle.setAttribute('aria-expanded', isExpanded);

});
