$(document).ready(function() {


    // scroll hide and show

    $('.navbar-nav li a').on('click', function() {
        $('.navbar-collapse').collapse('hide');
    });

    $(".navbar-toggler").click(function() {
        $("body").toggleClass("no-scroll");
    });

    $(".header-menu ul li a").click(function() {
        $("body").removeClass("no-scroll");
    });


    // top nav header scroll active class add start

    $(window).scroll(function() {
        var scroll = $(window).scrollTop();
        if (scroll > 0) {
            $(".header-main").addClass("active");
        } else {
            $(".header-main").removeClass("active");
        }
    });
    // top nav header scroll active class add end


    // scroll to add class js end

    // function onScroll(event) {
    //     var scrollPos = $(document).scrollTop();
    //     $('#menu-center li.nav-item a.scrollTosection').each(function() {
    //         var currLink = $(this);
    //         var refElement = $(currLink.attr("href"));
            
    //         //console.table(refElement.position().top, scrollPos, refElement.position().top + refElement.height(), scrollPos);

    //         if (refElement.position().top - 50 <= scrollPos && refElement.position().top + refElement.height() > scrollPos) {
    //             $('#menu-center li.nav-item a.scrollTosection').removeClass("active");
    //             currLink.addClass("active");
    //         } else {
    //             currLink.removeClass("active");
    //         }
    //     });
    // }

    // $(document).on("scroll", onScroll);

    //smoothscroll
    $('a[href^="#"]').on('click', function(e) {
        e.preventDefault();
        $(document).off("scroll");

        $('a').each(function() {
            $(this).removeClass('active');
        })
        $(this).addClass('active');

        var target = this.hash,
            menu = target;
        $target = $(target);
        $('html, body').stop().animate({
            'scrollTop': $target.offset().top - 50
        }, 500, 'swing', function() {
            //window.location.hash = target;
            $(document).on("scroll", onScroll);
        });
    });

        var userAgent = navigator.userAgent.toLowerCase();
        var isAndroid = userAgent.indexOf("android") > -1;
        var isIOS = /iphone|ipad|ipod/.test(userAgent);

        // Check if store buttons exist before modifying them
        if ($("#google-play").length || $("#app-store").length) {
            if (isAndroid) {
                $("#google-play").show();
            } else if (isIOS) {
                $("#app-store").show();
            }
        }


        
document.addEventListener("DOMContentLoaded", function() {
    var userAgent = navigator.userAgent || navigator.vendor || window.opera;
    var isAndroid = /android/i.test(userAgent);
    var isIOS = /iPad|iPhone|iPod/.test(userAgent) ||
        (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

    // Ensure elements exist before modifying them
    var googlePlayBtn = document.getElementById("google-play");
    var appStoreBtn = document.getElementById("app-store");

    if (isAndroid && googlePlayBtn) {
        googlePlayBtn.style.display = "inline-block";
    } else if (isIOS && appStoreBtn) {
        appStoreBtn.style.display = "inline-block";
    }
});


    $(document).on('click', '.click-flip-btn', function(e) {
        e.preventDefault();

        var parentBox = $(this).closest('.ms-box');
        parentBox.toggleClass('active');
    });



});


$(window).on('load',function(){
    setTimeout(function(){ 
    $('.page-loader').fadeOut('slow');
    });
});







var audio_song = document.getElementById("audio_song");
var audio_songBtn = document.getElementById("audio_song-btn");

function playPause(song, btn) {
   if (song.paused) {
      song.play();
      btn.classList.add("playing");
   } else {
      song.pause();
      btn.classList.remove("playing");
   }
}

// Reset button when audio ends
audio_song.addEventListener("ended", function () {
   audio_songBtn.classList.remove("playing");
});

audio_songBtn.addEventListener("click", function () {
   playPause(audio_song, audio_songBtn);
});




