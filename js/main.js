// 새로고침 시 이전 스크롤 위치 기억 및 복원
window.addEventListener("beforeunload", () => {
    sessionStorage.setItem("scrollPosition", window.scrollY);
});

window.addEventListener("load", () => {
    const scrollPosition = sessionStorage.getItem("scrollPosition");
    if (scrollPosition) {
        window.scrollTo(0, parseInt(scrollPosition));
        sessionStorage.removeItem("scrollPosition");
    }
});

// 페이지 로드 후 메인 인터랙션 실행
window.addEventListener("DOMContentLoaded", function(){
	let intro = document.querySelector(".intro");
	let cursor = document.querySelector(".cursor");
	let btnTop = document.getElementById("topbtn");

	const today = new Date().toISOString().split('T')[0];
	const lastIntroDate = localStorage.getItem("introShownDate");

	if (lastIntroDate === today) {
			if (intro) intro.remove();
			document.body.style.overflow = '';
	} else {
			localStorage.setItem("introShownDate", today);
			
			function scrolN() { document.body.style.overflow = 'hidden'; }
			function scrolY() { document.body.style.overflow = ''; }

			scrolN();
			gsap.to(intro, {
					opacity: 0,
					duration: .8,
					delay: .8,
					onComplete: function(){
							intro.remove();
							scrolY();
					}
			});
	}

	if (cursor) {
		document.body.addEventListener("mousemove", function(e){
			gsap.to(cursor, { 
				x: e.clientX, 
				y: e.clientY, 
				duration: 0.1, 
				ease: Power3.easeOut 
			});
		});
	}

	const contactLinks = document.querySelectorAll("#contact .link_icons li");
	contactLinks.forEach(item => {
		item.addEventListener("mouseenter", () => {
			cursor.classList.add("active");
		});
		item.addEventListener("mouseleave", () => {
			cursor.classList.remove("active");
		});
	});

	if (btnTop) {
		btnTop.addEventListener("mouseover", () => cursor.classList.add("active"));
		btnTop.addEventListener("mouseleave", () => cursor.classList.remove("active"));
		
		btnTop.addEventListener("click", e => {
			e.preventDefault();
			gsap.to(window, { scrollTo: 0, duration: 0.4 });
		});
	}

	const headerStrong = document.querySelectorAll("#project .content .flex-wrap .img-inner .img-wrap");
	headerStrong.forEach(el => {
		el.addEventListener("mouseenter", () => {
			cursor.classList.add("glass-hover");
		});
		el.addEventListener("mouseleave", () => {
			cursor.classList.remove("glass-hover");
		});
	});

	const thisYear = document.querySelector('.this-year');
	if (thisYear) {
		thisYear.textContent = new Date().getFullYear();
	}
});