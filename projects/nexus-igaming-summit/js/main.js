let flagNeedArrowTop = false;
$(document).ready(function() {
  
  $("#sicx-option-choice").on("click", function() {
    $(this).parent(".sicx-languages").toggleClass("sicx-active");
  });

  $(document).click(function(e) {
    if ($(e.target).closest("#sicx-option-choice").length) {
      return;
    }
    if ($(e.target).closest(".sicx-ml-auto ").length) {
      return;
    }
    $(".sicx-languages").removeClass("sicx-active");
    $(".sicx-overlap").removeClass("sicx-open");
    $('#sicx-menu-toggle').removeClass('sicx-active sicx-open');

    e.stopPropagation();
  });


   var $page = $('html, body');
  $('.sicx-ancor').click(function () {
    const headerOffset = window.innerWidth <= 768 ? 50 : 80;
    $page.animate({
      scrollTop: $($.attr(this, 'href')).offset().top - headerOffset
    }, 600);

    return false;
  });
 
  $("#sicx-goUp").on("click", function() {
    $("html, body").stop().animate({ scrollTop: 0 }, 500, "swing");
  });

  /*Menu*/
  $("#sicx-menu-toggle").on("click", function(k) {
    $("#sicx-hamburger").toggleClass("sicx-active sicx-open");
    $(".sicx-overlap").toggleClass("sicx-open");
  });
  /*Menu end*/

  // scrolling marquee
  // const $marqueeContent = $('.sicx-marqueeContent');
  //   $marqueeContent.append($marqueeContent.html());

  //   let pos = 0;
  //   const speed = 1; 

  //   function animateMarquee() {
  //       pos -= speed;
  //       if(Math.abs(pos) >= $marqueeContent.width() / 2) {
  //           pos = 0;
  //       }
  //       $marqueeContent.css('transform', `translateX(${pos}px)`);
  //       requestAnimationFrame(animateMarquee);
  //   }
  //   animateMarquee();

  
// slider

 var eventSwiper = new Swiper('.sicx-eventSwiper', {
        slidesPerView: 1,
        loop: true,
        autoplay: {
            delay: 4500,
            disableOnInteraction: false
        },
        pagination: {
            el: '.sicx-eventPagination',
            clickable: true
        }
    });

    // Banner slider
    if (document.querySelector('.sicx-bannerSwiper')) {
        var bannerSwiper = new Swiper('.sicx-bannerSwiper', {
            slidesPerView: 1,
            loop: true,
            // autoplay: {
            //     delay: 4500,
            //     disableOnInteraction: false
            // },
            pagination: {
                el: '.sicx-bannerPagination',
                clickable: true
            }
        });
    }


    //Form START
    const $form = $("#sicx-signupForm");

    // Check whether the form exists on this page
    if ($form.length > 0) {
        const $firstName = $("#sicx-firstName");
        const $email = $("#sicx-email");
        const $company = $("#sicx-company");
        const $consent = $("#sicx-consent");

        const $firstNameError = $("#sicx-firstNameError");
        const $emailError = $("#sicx-emailError");
        const $formMessage = $("#sicx-formMessage");

        function validateEmail(value) {
          return /\S+@\S+\.\S+/.test(value);
        }

        $form.on("submit", function (e) {
          e.preventDefault();

          let ok = true;

          $firstNameError.hide();
          $emailError.hide();
          $formMessage.hide();

          if ($firstName.val().trim() === "") {
            $firstNameError.text("Please enter first name").show();
            ok = false;
          }

          const emailValue = $email.val().trim();

          if (emailValue === "") {
            $emailError.text("Please enter email").show();
            ok = false;
          } else if (!validateEmail(emailValue)) {
            $emailError.text("Please enter a valid email address").show();
            ok = false;
          }

          if (!ok) return;

          // Preview form only; no data is sent.
          $formMessage.text("Thanks! This preview form does not send data.").show();

          // Reset the form
          $form[0].reset();
        });
    }
    //END Form

    //FAQ
    if ($('.sicx-faq-question').length > 0) {
        $('.sicx-faq-question').on('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            const $faqItem = $(this).closest('.sicx-faq-item');
            const $faqAnswer = $(this).next('.sicx-faq-answer');
            const isActive = $faqItem.hasClass('sicx-active');
            
            // Close other items in the same category
            const $category = $faqItem.closest('.sicx-faq-category');
            $category.find('.sicx-faq-item').not($faqItem).removeClass('sicx-active');
            $category.find('.sicx-faq-question').not(this).removeClass('sicx-active');
            
            // Toggle current item
            if (isActive) {
                $faqItem.removeClass('sicx-active');
                $(this).removeClass('sicx-active');
            } else {
                $faqItem.addClass('sicx-active');
                $(this).addClass('sicx-active');
            }
        });
    }
    //END FAQ


    // start popup
$('.sicx-btnPopup1').on('click', function () {
    $('.sicx-popup1').addClass('sicx-active');
    $('body').css('overflow', 'hidden');
});

$('.sicx-btnPopup2').on('click', function () {
    $('.sicx-popup2').addClass('sicx-active');
    $('body').css('overflow', 'hidden');
});

$('.sicx-btnPopup3').on('click', function () {
    $('.sicx-popup3').addClass('sicx-active');
    $('body').css('overflow', 'hidden');
});

$('.sicx-btnPopup4').on('click', function () {
    $('.sicx-popup4').addClass('sicx-active');
    $('body').css('overflow', 'hidden');
});

$('.sicx-btnPopup5').on('click', function () {
    $('.sicx-popup5').addClass('sicx-active');
    $('body').css('overflow', 'hidden');
});

$('.sicx-popupClose').on('click', function () {
    $(this).closest('.sicx-popupOverlay').removeClass('sicx-active');
    $('body').css('overflow', '');
});

$('.sicx-popupWrap').on('click', function (e) {
    if ($(e.target).is('.sicx-popupWrap')) {
        $(this).closest('.sicx-popupOverlay').removeClass('sicx-active');
        $('body').css('overflow', '');
    }
});
    // end popup



// map start
$(function () {
  var panZoomInstance;
  var isDesktop = $(window).width() >= 1024;

  if (typeof svgPanZoom === "function" && isDesktop) {
    try {
      panZoomInstance = svgPanZoom("#sicx-mapSVG", {
        zoomEnabled: true,
        panEnabled: true,
        controlIconsEnabled: true,
        fit: true,
        center: true,
        minZoom: 0.8,
        maxZoom: 2,
      });
    } catch (e) {}
  }

  var standsData = {
    "sicx-s1": { area: "8 m²", status: "free" },
    "sicx-s2": { area: "8 m²", status: "free" },
    "sicx-s3": { area: "8 m²", status: "free" },
    "sicx-s4": { area: "8 m²", status: "free" },
    "sicx-s5": { area: "8 m²", status: "free" },
    "sicx-s6": { area: "4 m²", status: "free" },
    "sicx-s7": { area: "4 m²", status: "free" },
    "sicx-s8": { area: "4 m²", status: "free" },
    "sicx-s9": { area: "8 m²", status: "reserved" },
    "sicx-s10": { area: "8 m²", status: "free" },
    "sicx-s11": { area: "8 m²", status: "free" },
    "sicx-s12": { area: "8 m²", status: "free" },
    "sicx-s13": { area: "8 m²", status: "free" },
    "sicx-s14": { area: "8 m²", status: "free" },
    "sicx-s15": { area: "4 m²", status: "free" },
    "sicx-s16": { area: "4 m²", status: "free" },
    "sicx-s17": { area: "4 m²", status: "reserved" },
    "sicx-s18": { area: "4 m²", status: "free" },
    "sicx-s19": { area: "4 m²", status: "free" },
    "sicx-s20": { area: "4 m²", status: "free" },
    "sicx-s21": { area: "12 m²", status: "free" },
    "sicx-s22": { area: "12 m²", status: "free" },
    "sicx-s23": { area: "12 m²", status: "reserved" },
    "sicx-s24": { area: "12 m²", status: "free" },
    "sicx-s25": { area: "12 m²", status: "paid" },
    "sicx-s26": { area: "12 m²", status: "free" },
    "sicx-s27": { area: "12 m²", status: "reserved" },
    "sicx-s28": { area: "12 m²", status: "free" },
    "sicx-s29": { area: "12 m²", status: "reserved" },
    "sicx-s30": { area: "12 m²", status: "free" },
    "sicx-s31": { area: "40 m²", status: "reserved" },
    "sicx-s32": { area: "12 m²", status: "free" },

    "sicx-e1": { area: "36 m²", status: "free", type: "event" },
    "sicx-e2": { area: "36 m²", status: "free", type: "event" },
    "sicx-e3": { area: "36 m²", status: "reserved", type: "event" },
    "sicx-e4": { area: "36 m²", status: "reserved", type: "event" },
    "sicx-e5": { area: "36 m²", status: "free", type: "event" },
    "sicx-e6": { area: "36 m²", status: "free", type: "event" },
    "sicx-e7": { area: "36 m²", status: "free", type: "event" },
    "sicx-e8": { area: "36 m²", status: "free", type: "event" },
  };

  var $tooltip = $("#sicx-tooltip");
  var $tooltipTitle = $("#sicx-tooltipTitle");
  var $tooltipStatus = $("#sicx-tooltipStatus");
  var $tooltipBtnWrap = $("#sicx-tooltipBtnWrap");

  var currentHoverId = null;

  function showTooltipAt(x, y) {
    $tooltip.css({ top: y + 14, left: x + 14 }).fadeIn(120);
  }

  function hideTooltip() {
    $tooltip.hide();
    $tooltipBtnWrap.empty();
    $tooltip.removeClass("sicx-tooltip-reserved sicx-tooltip-paid sicx-tooltip-free");
    currentHoverId = null;
  }

  var $standPopup = $(".sicx-popup6");
  var $standWrap = $standPopup.find(".sicx-popupWrapp");
  var $standName = $standPopup.find("#sicx-popupName");
  var $standArea = $standPopup.find("#sicx-popupArea");

  function openStandPopup(standId) {
    if (!standId) return;
    var key = standId.toLowerCase();
    var data = standsData[key] || {};

    $standName.text(standId.replace(/^sicx-/i, "").toUpperCase());
    $standArea.text(data.area || "");

    $standPopup.css("display", "flex");
    $standWrap.css("display", "flex");

    $standPopup.hide().fadeIn(180);
    $("body").css("overflow", "hidden");
  }

  function closeStandPopup() {
    $standPopup.fadeOut(150, function () {
      $standPopup.css("display", "");
      $standWrap.css("display", "");
      $("body").css("overflow", "");
    });
  }

  $standPopup.on("click", ".sicx-popupCloses", function (e) {
    e.preventDefault();
    e.stopPropagation();
    closeStandPopup();
  });

  $standPopup.on("click", function (e) {
    if (e.target === this) closeStandPopup();
  });

  // ============================
  // MOBILE INTERACTION
  // ============================

  var isMobile = !isDesktop;

  if (isMobile) {
    // Disable the tooltip
    hideTooltip();
    $tooltip.remove();

    // Every stand opens the pop-up
    $("#sicx-mapSVG [id]").each(function () {
      var $el = $(this);
      var id = $el.attr("id");
      if (!id) return;

      var key = id.toLowerCase();
      var data = standsData[key];
      if (!data) return;

      $el.off();

      $el.on("pointerdown", function (e) {
        e.preventDefault();
        e.stopPropagation();
        openStandPopup(id);
      });
    });
  }


  // ============ MOBILE POPUP LOGIC ONLY ============
$(function () {
  var isMobile = window.innerWidth <= 1024;
  if (!isMobile) return;

  // ----------- POPUP6 -----------
  var $popup6 = $(".sicx-popup6");
  var $popup6Wrap = $popup6.find(".sicx-popupWrapp");
  var $popup6Name = $popup6.find("#sicx-popupName");
  var $popup6Area = $popup6.find("#sicx-popupArea");
  var canClose6 = false;

  function openPopup6(id, area) {
    $popup6Name.text(id.replace(/^sicx-/i, "").toUpperCase());
    $popup6Area.text(area || "");
    $popup6.css("display","flex").hide().fadeIn(180);
    $("body").css("overflow", "hidden");
    canClose6 = false;
    setTimeout(()=> canClose6 = true, 200);
  }

  function closePopup6() {
    $popup6.fadeOut(150, () => $("body").css("overflow",""));
  }

  $popup6.on("pointerup", ".sicx-popupCloses", e => { e.stopPropagation(); closePopup6(); });
  $popup6.on("pointerup", e => {
    if(!canClose6) return;
    if(!$(e.target).closest(".sicx-popupWrapp").length) closePopup6();
  });
  $popup6Wrap.on("pointerup", e => e.stopPropagation());

  // ----------- POPUP7 -----------
  var $popup7 = $(".sicx-popupOverlay2.sicx-popup7");
  var $popup7Wrap = $popup7.find(".sicx-popupWrapp");
  var $popup7Name = $popup7.find("#sicx-popupName2");
  var $popup7Area = $popup7.find("#sicx-popupArea2");
  var canClose7 = false;

  function openPopup7(id, status) {
    $popup7Name.text(id.replace(/^sicx-/i, "").toUpperCase());
    $popup7Area.text(status === "reserved" ? "stand reserved" : "stand paid for");
    $popup7.css("display","flex").hide().fadeIn(180);
    $("body").css("overflow", "hidden");
    canClose7 = false;
    setTimeout(()=> canClose7 = true, 200);
  }

  function closePopup7() {
    $popup7.fadeOut(150, () => $("body").css("overflow",""));
  }

  $("#sicx-popupCloseBtn").on("pointerup", function (e) {
  e.preventDefault();
  e.stopPropagation();
  closePopup7();
});
  $popup7.on("pointerup", e => {
    if(!canClose7) return;
    if(!$(e.target).closest(".sicx-popupWrapp").length) closePopup7();
  });
  $popup7Wrap.on("pointerup", e => e.stopPropagation());

  // -------- MOBILE STANDS HANDLERS --------
  $("#sicx-mapSVG [id]").each(function() {
    var $el = $(this);
    var id = $el.attr("id");
    if(!id) return;
    var key = id.toLowerCase();
    var data = standsData[key];
    if(!data) return;

    $el.off(); // remove old handlers

    $el.on("click.mobileStand", function(e){
      e.preventDefault();
      e.stopPropagation();

      if(data.status === "free") {
        openPopup6(id, data.area);
      } else if(data.status === "reserved" || data.status === "paid") {
        openPopup7(id, data.status);
      }
    });
  });
});



  // =====================================
  // DESKTOP INTERACTION
  // =====================================
  if (isDesktop) {
    $("body").append('<div id="sicx-hoverPlus">+</div>');
    var $plus = $("#sicx-hoverPlus");

    $plus.css({
      position: "fixed",
      width: "20px",
      height: "20px",
      background: "#fff",
      color: "#000",
      borderRadius: "50%",
      display: "none",
      alignItems: "center",
      justifyContent: "center",
      fontWeight: "bold",
      fontSize: "16px",
      pointerEvents: "none",
      zIndex: 9999
    });

    $("#sicx-mapSVG [id]").each(function () {
      var $el = $(this);
      var id = $el.attr("id");
      if (!id) return;

      var key = id.toLowerCase();
      var data = standsData[key];
      if (!data) return;

      $el.on("mouseenter", function (e) {
        currentHoverId = key;

        $tooltipTitle.text(id.replace(/^sicx-/i, "").toUpperCase());
        $tooltipBtnWrap.empty();
        $tooltip.removeClass("sicx-tooltip-reserved sicx-tooltip-paid sicx-tooltip-free");

        if (data.status === "free") {
          $tooltip.addClass("sicx-tooltip-free");
          $tooltipStatus.text("FREE STAND");
        } else if (data.status === "reserved") {
          $tooltip.addClass("sicx-tooltip-reserved");
          $tooltipStatus.text("STAND RESERVED");
        } else if (data.status === "paid") {
          $tooltip.addClass("sicx-tooltip-paid");
          $tooltipStatus.text("STAND PAID FOR");
        }

        showTooltipAt(e.pageX, e.pageY);
      });

      $el.on("mousemove", function (e) {
        if (currentHoverId === key) {
          $tooltip.css({ top: e.pageY + 14, left: e.pageX + 14 });
        }
      });

      $el.on("mouseleave", function () {
        hideTooltip();
      });

      $el.on("click", function (ev) {
        ev.stopPropagation();
        if (data.status !== "free") return;
        hideTooltip();
        openStandPopup(key);
      });
    });

    $("#sicx-mapSVG g.sicx-stand").each(function () {
      var $el = $(this);
      var id = $el.attr("id");
      if (!id) return;

      var key = id.toLowerCase();
      var data = standsData[key];

      if (!data || data.status !== "free") return;

      $el.on("mouseenter", function () {
        var box = this.getBoundingClientRect();

        $plus.css({
          top: box.top + box.height / 2 - 10 + "px",
          left: box.left + box.width / 2 - 10 + "px",
          display: "flex"
        });
      });

      $el.on("mouseleave", function () {
        $plus.hide();
      });
    });
  }

  $(document).on("click", function (e) {
    if ($standPopup.is(":visible") && $(e.target).closest(".sicx-popup6").length === 0) {
      closeStandPopup();
    }
  });

  $(document).on("keydown", function (e) {
    if (e.key === "Escape" && $standPopup.is(":visible")) {
      closeStandPopup();
    }
  });
});
//map end




// timer start
 var targetDate = new Date(2025, 11, 31, 23, 59, 59); // 31 December 2025 23:59:59

    function updateTimer() {
        var now = new Date();
        var diff = targetDate - now;

        if (diff <= 0) {
            diff = 0;
            clearInterval(timerInterval);
        }

        var days = Math.floor(diff / (1000 * 60 * 60 * 24));
        var hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        var minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        var seconds = Math.floor((diff % (1000 * 60)) / 1000);

        var items = $(".sicx-promDate .sicx-dateItem .sicx-number");
        $(items[0]).text(days);
        $(items[1]).text(hours);
        $(items[2]).text(minutes);
        $(items[3]).text(seconds);
    }

    updateTimer(); 
    var timerInterval = setInterval(updateTimer, 1000); 
// timer end

// preloader
  $('#sicx-preloader').fadeOut(500);


// animation start
$(function () {
    $('.sicx-group path').each(function () {
        var randX = (Math.random() * 1000 - 500);
        var randY = (Math.random() * 1000 - 500);
        var randDelay = Math.random() * 800;

        $(this)
            .css({
                transform: 'translate(' + randX + 'px,' + randY + 'px) scale(0)',
                opacity: 0
            })
            .delay(randDelay)
            .animate({
                opacity: 1
            }, {
                duration: 800,
                step: function (now, fx) {
                    // Copy values into the final form
                    $(this).css('transform', 'translate(0px, 0px) scale(' + now + ')');
                }
            });
    });
});

// animation end

// animation 2 start
var $group = $('.sicx-group');

  $group.css({
    transform: 'scale(0)',
    opacity: 0
  });

  $group.animate(
    { opacity: 1 },
    {
      duration: 800,
      step: function (now, fx) {
        $(this).css('transform', 'scale(' + now + ')');
      }
    }
  );

  // animation 2 end

   // animation petal

   $('.sicx-petal').each(function () {

        var rot1 = (Math.random() * 6 - 3).toFixed(2) + 'deg';   // -3° to +3°
        var rot2 = (Math.random() * 8 - 4).toFixed(2) + 'deg';   // -4° to +4°
        var x1   = (Math.random() * 12 - 6).toFixed(2) + 'px';   // -6px to +6px
        var x2   = (Math.random() * 16 - 8).toFixed(2) + 'px';   // -8px to +8px

        var delay = (Math.random() * 4000).toFixed(0) + 'ms';    
        var duration = 6000 + Math.random() * 6000;              // 6–12 seconds per cycle

        $(this).css({
            '--rot1': rot1,
            '--rot2': rot2,
            '--x1': x1,
            '--x2': x2,
            'animation-delay': delay,
            'animation-duration': duration + 'ms',
            'animation-name': 'petalSwing'
        });
    });
   // animation petal end

  // animation dots
// const hero = document.querySelector('.sicx-heroSection');
// const colors = ['#5274E8', '#82C7A7'];
// const dotCount = 40;

// for (let i = 0; i < dotCount; i++) {
//   const dot = document.createElement('div');
//   dot.classList.add('sicx-heroDot');

//   const size = Math.random() * 6 + 4; 
//   dot.style.width = `${size}px`;
//   dot.style.height = `${size}px`;

//   dot.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];

//   dot.style.top = `${Math.random() * 100}%`;
//   dot.style.left = `${Math.random() * 100}%`;

//   dot.style.setProperty('--scale', (Math.random() * 1.5 + 0.5).toFixed(2));

//   const duration = (Math.random() * 3 + 2).toFixed(2); 
//   dot.style.animationDuration = `${duration}s`;
//   dot.style.animationDelay = `${Math.random() * 3}s`;

//   hero.appendChild(dot);
// }

// animation dots end



var $section = $('.sicx-heroSection');
    var $wrap = $('.sicx-heroWrap');

if ($section.length && $wrap.length) {
    var sectionRect = $section[0].getBoundingClientRect();
    var wrapRect = $wrap[0].getBoundingClientRect();

    var $dotsContainer = $('<div class="heroDotsContainer"></div>').css({
        position: 'absolute',
        inset: 0,
        'pointer-events': 'none'
    });
    $section.append($dotsContainer);

    var colors = ['#5274E8', '#82C7A7'];
    var totalDots = 40;

    for (var i = 0; i < totalDots; i++) {
        var $dot;
        var x, y;
        var attempts = 0;

        do {
            x = Math.random() * $section.width();
            y = Math.random() * $section.height();
            attempts++;

            var dotLeft = sectionRect.left + x;
            var dotTop = sectionRect.top + y;

            var insideWrap = dotLeft >= wrapRect.left &&
                             dotLeft <= wrapRect.right &&
                             dotTop >= wrapRect.top &&
                             dotTop <= wrapRect.bottom;
        } while (insideWrap && attempts < 100);

        $dot = $('<div class="sicx-heroDot"></div>');
        var size = Math.random() * 6 + 2;
        var duration = Math.random() * 2 + 2;
        var scale = Math.random() * 1.5 + 1;

        $dot.css({
            width: size + 'px',
            height: size + 'px',
            left: x + 'px',
            top: y + 'px',
            'background-color': colors[Math.floor(Math.random() * colors.length)],
            '--scale': scale,
            'animation-duration': duration + 's'
        });

        $dotsContainer.append($dot);
    }
}


});




