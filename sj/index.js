
$(document).ready(function() {
	portfolioSlide();
	var $body = $("body");
	if($body.outerWidth() > 1024){
		mainWheel();
		setHeight();
	}	
});



// 포트폴리오 슬라이드
function portfolioSlide(){
	var slide = new Swiper('.portfolio_list', {
		slidesPerView: 1,
		spaceBetween: '2%', //breakpoints 안에서는 % 사용불가(px로 처리됨)
		watchSlidesVisibility: true,
		navigation: {
			prevEl: '.portfolio_list .swiper-button-prev',
			nextEl: '.portfolio_list .swiper-button-next'
		},
		breakpoints: {
			581: { //index.css 580px 분기와 동일
				slidesPerView: 3
			}
		},
		a11y: {
			prevSlideMessage: '이전 포트폴리오',
			nextSlideMessage: '다음 포트폴리오',
			firstSlideMessage: '첫번째 포트폴리오입니다',
			lastSlideMessage: '마지막 포트폴리오입니다'
		}
	});

	// 키보드(Tab)로 화면 밖 슬라이드에 포커스가 가면 해당 슬라이드로 이동
	$('.portfolio_list').on('focusin', 'li', function(){
		if(!$(this).hasClass('swiper-slide-visible')){
			slide.slideTo($(this).index());
		}
	}).on('scroll', function(){
		this.scrollLeft = 0;
	});
}


// 메인높이값세팅
function setHeight(){
	var wH = $(window).innerHeight();
	$(".idx_content").css("height",wH);
}


//index 장면전환(원본 63빌딩)
function mainWheel(){
	var brand = $('.index');
	var wrap = $(brand).find('ul.idx_content');
	var depth1 = $(brand).find('ul.idx_content > li');
	var total = $(depth1).size()-1;
	var idx;
	var spd = 950;
	var eft = 'easeInOutQuint';
	var idxWrap = $('#wrap');
	var headerSet = $('#header');
	

	// setting
	idx = 0;
	depth1.eq(0).css('top','0')
	// depth1.eq(0).find('.cont').css('top','0')
	depth1.each(function(index){
		$(this).css('zIndex',''+(total-index)+'')
	})

	// WORK 목록 스크롤 중에는 장면전환 막기 (목록의 맨 위/아래에서 다시 휠하면 장면전환)
	var listTime = 0;
	$('.work_list dl').on('wheel', function(event){
		var deltaY = event.originalEvent.deltaY;
		var max = this.scrollHeight - this.clientHeight;
		var canScroll = deltaY > 0 ? this.scrollTop < max - 1 : this.scrollTop > 0;
		var now = new Date().getTime();

		if(max > 0 && (canScroll || now - listTime < 300)){
			listTime = now;
			event.stopPropagation();
		}
	});

	fullPage();
	function fullPage(){//mousewheel
		var wheeling = true;
		$(".idx_content").on('wheel',function(event){
			var wheelCk = 0;
			if(event.originalEvent.deltaY > 0){ //마우스휠의 스크롤여부 확인
				wheelCk = -1 //마우스휠을 아래로할 경우 -1
			}else{
				wheelCk = 1 // 마우스휠이 0보다 위면(즉,마이너스) 1
			}

			if(depth1.is(":animated")){
				return false; //함수가 종료되고 값(false)를 호출한 곳으로 돌려줌
			}else{
				var pidx = idx;
				if(wheelCk >= 0){ //0보다 크거나 같다 = 마우스휠을 안움직이거나 더 위로 할 경우
					if($(idxWrap).hasClass('scroll')){
						if($(window).scrollTop() == 0 ){ //스크롤의 현재위치가 0과 같다면
							$(idxWrap).removeClass('scroll')
						}
						wheeling = false;

						setTimeout(function() {
							wheeling = true;
						},100); //0.1초만에 트루로 다시바꿈
					}else{
						if (wheeling == true) {
							sectionUp();
						}
					}
				}else{ // 마우스휠이 아래로 내려올 경우 = -1일때
					sectionDown();
					if(pidx == 3){
						$(idxWrap).addClass('scroll');
					}
				}
			}
			depth1.eq(idx).addClass('active').siblings('li').removeClass('active');
			$('.ind span').eq(idx).siblings('span').removeClass('active') //롤링아이콘
			$('.ind span').eq(idx).addClass('active')

		})
	}

	function sectionUp(){//mousewheel UP
		var preIdx = idx;
		if(idx <= 0){
			idx = 0;
			return false;
		}else{
			idx--;
		}
		$(depth1).eq(preIdx).stop(true,false).animate({'top':'60%'},spd,eft);
		$(depth1).eq(idx).stop(true,false).animate({'top':'0%'},spd,eft);
		$(depth1).eq(idx).find('.section_wrap').stop(true,false).animate({'top':'0%'},spd,eft);
		headerSet.css("display", "block");
	}

	function sectionDown(){//mousewheel DOWN
		var preIdx = idx;
		if(idx >= total){
			idx = total;
			return false;
		}else{
			idx++;
		}
		$(depth1).eq(preIdx).stop(true,false).animate({'top':'-100%'},spd,eft);
		$(depth1).eq(preIdx).find('.section_wrap').stop(true,false).animate({'top':'60%'},spd,eft);
		$(depth1).eq(idx).stop(true,false).animate({'top':'0%'},spd,eft);
		headerSet.css("display", "none");
	}

	clickNav();
	function clickNav(){ //인디게이터 클릭 애니메이션
		$(".ind").on("click", "span", function(e) {
			var preIdx = idx;
			idx = $(this).index();

			var $this = $(this),
				 section = $(".idx_content > li");

			$this.addClass("active").siblings().removeClass("active");

			if(preIdx > idx){//Up
				$(".idx_content > li:gt("+idx+")").stop(true,false).animate({'top':'60%'},spd,eft);
				section.eq(idx).addClass('active').stop(true,false).animate({'top':'0%'},spd,eft).siblings().removeClass("active");
				section.eq(idx).find('.section_wrap').stop(true,false).animate({'top':'0%'},spd,eft);
				$("#wrap").removeClass("scroll");
				console.log('up');
			}else{//Down
				$(".idx_content > li:lt("+idx+")").stop(true,false).animate({'top':'-100%'},spd,eft);
				$(".idx_content > li:lt("+idx+")").find('.cont').stop(true,false).animate({'top':'60%'},spd,eft);
				section.eq(idx).addClass('active').stop(true,false).animate({'top':'0%'},spd,eft).siblings().removeClass("active");
				section.eq(idx).find('.section_wrap').stop(true,false).animate({'top':'0%'},spd,eft);
				console.log('down');
			}
		});
	}
}

