
$(document).ready(function () {

	/*menu*/
	$("#menu-toggle").on("click", function () {
		$(this).toggleClass("active open");
		$(".overlay-top").toggleClass("open");
		$("body").toggleClass("non-scroll");
	});
	/*menu end*/

	$("#localeChoice").on("click", function() {
		$(this).parent(".languages").toggleClass("active");
	});

	$(".languages ul li a").on("click", function(e) {
		e.preventDefault();
		const newLang = $(this).text().trim();
		const parent = $(this).closest(".languages");
		parent.find("#localeChoice").text(newLang);
		parent.removeClass("active");
	});

	$(document).click(function(e) {
		if ($(e.target).closest(".languages").length) {
			return;
		}
		$(".languages").removeClass("active");

		e.stopPropagation();
	});

	$('a[href*="#"]').click(function(e) {
    const href = $(this).attr('href');
    
    if (href === '#' || href === '') {
        e.preventDefault();
        return;
    }

    const target = $(href);
    if (target.length) {
        e.preventDefault();
        $('html, body').animate({
            scrollTop: target.offset().top - 109
        }, 600);
    }
});

// submenu

  $('.arrow').on('click', function(e) {
  e.preventDefault();
  e.stopPropagation(); 

  const $submenu = $(this).siblings('.submenu');
  const isActive = $(this).hasClass('active');

  
  $('.submenu').slideUp(200);
  $('.arrow').removeClass('active');

  
  if (!isActive) {
    $submenu.slideDown(200);
    $(this).addClass('active');
  }
});


	$(".drop").on("click", function() {
		let dropSelect = $(this);
		let dropContent = dropSelect.find(".options-holder");
		dropSelect.toggleClass("active");

	if (dropSelect.hasClass("active")) {
		dropContent.stop().slideDown();
	} else {
		dropContent.stop().slideUp();
		}
	});

	const $goUp = $("#goUp");
	if ($goUp.length) {
		const getScrollTop = () =>
			Math.max(
				window.pageYOffset || 0,
				(document.scrollingElement && document.scrollingElement.scrollTop) || 0,
				document.documentElement.scrollTop || 0,
				document.body.scrollTop || 0
			);

		const toggleGoUp = () => {
			if (getScrollTop() > 250) {
				$goUp.addClass("active");
			} else {
				$goUp.removeClass("active");
			}
		};

		toggleGoUp();
		$(window).on("scroll resize load", toggleGoUp);
		document.addEventListener("scroll", toggleGoUp, { passive: true, capture: true });

		$goUp.on("click", function (e) {
			e.preventDefault();
			$("html, body").animate({ scrollTop: 0 }, 500);
		});
	}

	const $panel = $("#panelL");
	const $footer = $("#footerL");
	if ($panel.length && $footer.length) {
		const setPanelOpacityByFooter = () => {
			const footerRect = $footer[0].getBoundingClientRect();
			const isFooterInView = footerRect.top <= window.innerHeight;
			$panel.css("opacity", isFooterInView ? "0" : "1");
		};

		if ("IntersectionObserver" in window) {
			const footerObserver = new IntersectionObserver((entries) => {
				const entry = entries[0];
				$panel.css("opacity", entry.isIntersecting ? "0" : "1");
			});
			footerObserver.observe($footer[0]);
		}

		setPanelOpacityByFooter();
		$(window).on("scroll resize load", setPanelOpacityByFooter);
		document.addEventListener("scroll", setPanelOpacityByFooter, { passive: true, capture: true });
	}

	  // marquee 
  
  const $track = $('#marqueeTr');
  const $group = $('#marqueeGr');
  const speed = 120;

  if (!$track.length || !$group.length) return;

  const $viewport = $track.parent();

  function outerWidth($el) {
   
    return $el.outerWidth(true);
  }

  function fillTrack() {
    const groupWidth = outerWidth($group);
    const viewportWidth = $viewport.width();
    const minTotalWidth = viewportWidth * 2;

    let totalWidth = groupWidth;

    while (totalWidth < minTotalWidth) {
      $track.append($group.clone(true, true));
      totalWidth += groupWidth;
    }
  }

  fillTrack();

  let offset = 0;
  let lastTime = null;

  function animate(time) {
    if (!lastTime) lastTime = time;

    const delta = (time - lastTime) / 1000;
    lastTime = time;

    offset -= speed * delta;

    const $firstGroup = $track.children().first();
    const firstWidth = outerWidth($firstGroup);

    if (-offset >= firstWidth) {
      offset += firstWidth;
      $track.append($firstGroup); 
    }

    $track.css('transform', 'translateX(' + offset + 'px)');
    requestAnimationFrame(animate);
  }

  requestAnimationFrame(animate);

		const initSwipers = () => {
			if (typeof Swiper === "undefined") {
				return;
			}

			const heroPromoSwiperElement = document.getElementById("heroPromoSwiper");
			if (heroPromoSwiperElement && !heroPromoSwiperElement.swiper) {
				new Swiper(heroPromoSwiperElement, {
					loop: true,
					speed: 700,
					autoplay: {
						delay: 3500,
						disableOnInteraction: false
					},
					navigation: {
						prevEl: "#heroPromoPrev",
						nextEl: "#heroPromoNext"
					},
					pagination: {
						el: "#heroPromoPagination",
						clickable: true
					}
				});
			}

			const jackpotSwiperElement = document.getElementById("jackpotSwiper");
			if (jackpotSwiperElement && !jackpotSwiperElement.swiper) {
				new Swiper(jackpotSwiperElement, {
					loop: true,
					speed: 600,
					navigation: {
						prevEl: "#jackpotPrev",
						nextEl: "#jackpotNext"
					},
					pagination: {
						el: "#jackpotPagination",
						clickable: true
					}
				});
			}
		};

		initSwipers();
		$(window).on("load", initSwipers);



// блок с казино

const $section = $('#casinoSection1');

if ($section.length) {
  const $buttons = $section.find('[id][data-tab]');
  const $grids = $section.find('[id]');

  $buttons.on('click', function () {
    const tabId = $(this).data('tab');
    if (!tabId) return;

    const $targetGrid = $section.find('#' + tabId);
    if (!$targetGrid.length) return;

    $buttons.removeClass('active');
    $grids.removeClass('active');

    $(this).addClass('active');
    $targetGrid.addClass('active');
  });
}



	});


	
