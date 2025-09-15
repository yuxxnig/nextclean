$(document).ready(function () {


    $('header').load('include/header.html', function () {
        // === 모바일 메뉴 토글 ===
        $('.hamburger').click(function () {
            $(this).toggleClass('on');
            $('.mo_nav').fadeToggle().toggleClass('on');

            bodyNoScroll();

        });



        // === 모바일 메뉴에 PC 메뉴 복사 ===
        let pcNav = $('.pc_nav').html();
        $('.mo_nav').html(pcNav);

        // === PC 메뉴 호버 이벤트 ===
        $('.pc_nav li').mouseenter(function () {
            $(this).find('.lnb').fadeIn(100);
        });

        $('.pc_nav li').mouseleave(function () {
            $(this).find('.lnb').fadeOut(100);
        });

        $('.pc_nav').mouseenter(function () {
            $('.pc_nav_bg').stop().fadeIn(100);
        });

        $('.pc_nav').mouseleave(function () {
            $('.pc_nav_bg').stop().fadeOut(500);
        });


        $('.mo_nav .gnb > li > a').click(function () {
            $('.mo_nav .gnb .lnb').slideUp();
            $(this).siblings('.lnb').stop().slideToggle();

            return false
        })

    })


    function bodyNoScroll() {
        if ($('.hamburger').hasClass('on')) {
            $('body').css({ height: '100vh', overflow: 'hidden' });
        } else {
            $('body').css({ height: '', overflow: '' });
        };
    };



    let liNum = 0;
    let sLength = $('.smallimg li').length;  // smallimg 갯수
    let rolling;

    // === 초기 화면 설정 ===
    setBigImage(0);
    startRolling();

    // === 작은 이미지 호버 이벤트 ===
    $('.smallimg li').mouseenter(function () {
        liNum = $(this).index();
        setBigImage(liNum);
        stopRolling();
    });

    $('.smallimg li').mouseleave(function () {
        startRolling();
    });

    // === 자동 롤링 시작 ===
    function startRolling() {
        stopRolling();
        rolling = setInterval(rollingImg, 2000);
    }

    // === 자동 롤링 중지 ===
    function stopRolling() {
        clearInterval(rolling);
    }

    // === 롤링 이미지 변경 ===
    function rollingImg() {
        liNum++;
        if (liNum >= sLength) liNum = 0;
        setBigImage(liNum);
    }

    // === 큰 이미지 & 텍스트 변경 ===
    function setBigImage(index) {
        let $target = $('.smallimg li').eq(index);
        let sImg = $target.find('img').attr('src');
        let sText = $target.find('.title').text();

        $('.bigimg img').attr('src', sImg);
        $('.bigimg .title').text(sText);
        $target.addClass('on').siblings().removeClass('on');
    }

    // === 말줄임 처리 (리뷰 내용) ===
    $('#section3 .review_box .textbox span').each(function () {
        let dot = 60; // 최대 글자 수
        let text = $(this).text().trim();

        if (text.length > dot) {
            let realText = text.substring(0, dot);
            $(this).text(realText + '...');
        }
    });

    // === 스크롤 이벤트 ===
    $(window).scroll(function () {
        let scrT = $(window).scrollTop();
        let winH = $(window).height();


        if ($('#hero').length >= 1) {
            let sec1Top = $('#section1').offset().top;
            let sec2Top = $('#section2').offset().top;
            let sec3Top = $('#section3').offset().top;


            // hero 영역
            if (scrT > 0) {
                $('#hero').addClass('on');
            } else {
                $('#hero').removeClass('on');
            }

            // section1 이미지박스
            if (scrT > sec1Top - 400) {
                $('#section1 .imgbox').addClass('on');
            } else {
                $('#section1 .imgbox').removeClass('on');
            }

            // section2 이미지박스
            if (scrT > sec2Top - winH / 2) {
                $('#section2 .imgbox').addClass('on');
            } else {
                $('#section2 .imgbox').removeClass('on');
            }

            // section3 리뷰박스
            if (scrT > sec3Top - winH / 2) {
                $('#section3 .review_box').addClass('on');
            } else {
                $('#section3 .review_box').removeClass('on');
            }
        }
    });

    // === 반응형 이름 위치 변경 ===
    $(window).resize(function () {
        let winW = $(window).width();
        if (winW < 880) {
            $('#section3 .name').each(function () {
                $(this).appendTo($(this).siblings('.textbox'))
            })
        } else {
            $('#section3 .name').each(function () {
                $(this).appendTo($(this).parents('.review_box'))
            });

            $('.mo_nav').removeClass('on').hide();
            $('.mo_nav .gnb .lnb').slideUp();
            $('.hamburger').removeClass('on');
            bodyNoScroll()
        }
    }).resize(); // 로딩 시 1회 실행

});


const pwInput = document.querySelector('.pw_box input');
const eye = document.querySelector('.fa-eye');
const eyeSlash = document.querySelector('.fa-eye-slash');

document.querySelector('.icon_box').addEventListener('click', () => {
  if (pwInput.type === 'password') {
    pwInput.type = 'text';
    eye.style.display = 'none';
    eyeSlash.style.display = 'block';
  } else {
    pwInput.type = 'password';
    eye.style.display = 'block';
    eyeSlash.style.display = 'none';
  }
});


