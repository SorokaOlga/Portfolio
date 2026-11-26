document.addEventListener('DOMContentLoaded', () => {
	if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
		document.querySelectorAll('.pulse-mainHeroBgVideo[autoplay]').forEach((video) => {
			video.removeAttribute('autoplay');
			video.pause();
		});
	}
	const header = document.querySelector('.pulse-siteHeader');
	if (!header) return;

	const toggleButton = header.querySelector('.pulse-menuToggle');
	const mobilePanel = header.querySelector('.pulse-mobilePanel');
	const mobileMenuToggles = header.querySelectorAll('[data-target]');
	const langMenu = header.querySelector('.pulse-langMenu');
	const langButton = langMenu ? langMenu.querySelector('.pulse-langButton') : null;
	const langDropdown = langMenu ? langMenu.querySelector('.pulse-langMenuDropdown') : null;

	if (!toggleButton || !mobilePanel) return;

	const activeBlogTag = document.querySelector('.pulse-blogTags .pulse-blogTag.pulse-isActive');
	if (activeBlogTag) {
		const blogTags = activeBlogTag.closest('.pulse-blogTags');
		const mobileBlogTagsMedia = window.matchMedia('(max-width: 1023px)');

		const revealActiveBlogTag = () => {
			if (!blogTags || !mobileBlogTagsMedia.matches) return;
			const targetScrollLeft = activeBlogTag.offsetLeft - Math.max((blogTags.clientWidth - activeBlogTag.offsetWidth) / 2, 0);
			blogTags.scrollLeft = Math.max(targetScrollLeft, 0);
		};

		requestAnimationFrame(revealActiveBlogTag);
		if (typeof mobileBlogTagsMedia.addEventListener === 'function') {
			mobileBlogTagsMedia.addEventListener('change', revealActiveBlogTag);
		} else if (typeof mobileBlogTagsMedia.addListener === 'function') {
			mobileBlogTagsMedia.addListener(revealActiveBlogTag);
		}
	}

	const setOpenState = (isOpen) => {
		header.classList.toggle('pulse-menuOpen', isOpen);
		document.body.classList.toggle('pulse-menuLocked', isOpen);
		toggleButton.setAttribute('aria-expanded', String(isOpen));
		toggleButton.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
		mobilePanel.setAttribute('aria-hidden', String(!isOpen));
	};

	toggleButton.addEventListener('click', () => {
		const isOpen = !header.classList.contains('pulse-menuOpen');
		setOpenState(isOpen);
	});

	window.addEventListener('resize', () => {
		if (window.innerWidth > 1100 && header.classList.contains('pulse-menuOpen')) {
			setOpenState(false);
		}
	});

	mobileMenuToggles.forEach((toggle) => {
		toggle.addEventListener('click', () => {
			const targetId = toggle.getAttribute('data-target');
			if (!targetId) return;
			const targetMenu = header.querySelector(`#${targetId}`);
			if (!targetMenu) return;

			const isExpanded = toggle.classList.contains('pulse-isExpanded');
			toggle.classList.toggle('pulse-isExpanded', !isExpanded);
			toggle.setAttribute('aria-expanded', String(!isExpanded));
			targetMenu.hidden = isExpanded;
		});
	});

	if (langMenu && langButton && langDropdown) {
		const setLangMenuState = (isOpen) => {
			langMenu.classList.toggle('pulse-isOpen', isOpen);
			langButton.setAttribute('aria-expanded', String(isOpen));
			langDropdown.setAttribute('aria-hidden', String(!isOpen));
		};

		langButton.addEventListener('click', (event) => {
			event.stopPropagation();
			const isOpen = !langMenu.classList.contains('pulse-isOpen');
			setLangMenuState(isOpen);
		});

		langDropdown.addEventListener('click', (event) => {
			event.stopPropagation();
		});

		document.addEventListener('click', (event) => {
			if (!langMenu.contains(event.target)) {
				setLangMenuState(false);
			}
		});

		document.addEventListener('keydown', (event) => {
			if (event.key === 'Escape') {
				setLangMenuState(false);
			}
		});
	}

	if (window.Swiper) {
		const casesSliderEl = document.querySelector('#pulse-cases-slider');
		if (casesSliderEl) {
			const casesSwiper = new Swiper('#pulse-cases-slider', {
				slidesPerView: 1,
				spaceBetween: 16,
				loop: true,
				allowTouchMove: true,
				speed: 500,
				navigation: {
					nextEl: '#pulse-cases-next',
					prevEl: '#pulse-cases-prev'
				},
				breakpoints: {
					768: {
						slidesPerView: 2,
						spaceBetween: 18
					},
					1200: {
						slidesPerView: 3,
						spaceBetween: 20
					}
				}
			});

			const casesMobilePrev = document.querySelector('#pulse-cases-mobile-prev');
			const casesMobileNext = document.querySelector('#pulse-cases-mobile-next');
			if (casesMobilePrev && casesMobileNext) {
				casesMobilePrev.addEventListener('click', () => casesSwiper.slidePrev());
				casesMobileNext.addEventListener('click', () => casesSwiper.slideNext());
			}
		}

		const moreArticlesSliderEl = document.querySelector('#pulse-moreArticles-slider');
		if (moreArticlesSliderEl) {
			const moreArticlesSwiper = new Swiper('#pulse-moreArticles-slider', {
				slidesPerView: 1,
				spaceBetween: 16,
				loop: true,
				allowTouchMove: true,
				speed: 500,
				navigation: {
					nextEl: '#pulse-more-next',
					prevEl: '#pulse-more-prev'
				},
				breakpoints: {
					768: {
						slidesPerView: 2,
						spaceBetween: 18
					},
					1200: {
						slidesPerView: 3,
						spaceBetween: 20
					}
				}
			});

			const moreArticlesMobilePrev = document.querySelector('#pulse-more-mobile-prev');
			const moreArticlesMobileNext = document.querySelector('#pulse-more-mobile-next');
			if (moreArticlesMobilePrev && moreArticlesMobileNext) {
				moreArticlesMobilePrev.addEventListener('click', () => moreArticlesSwiper.slidePrev());
				moreArticlesMobileNext.addEventListener('click', () => moreArticlesSwiper.slideNext());
			}
		}

		const reviewsSliderEl = document.querySelector('#pulse-reviews-slider');
		if (reviewsSliderEl) {
			const reviewsSwiper = new Swiper('#pulse-reviews-slider', {
				slidesPerView: 1,
				spaceBetween: 16,
				loop: true,
				allowTouchMove: true,
				speed: 500,
				navigation: {
					nextEl: '#pulse-reviews-next',
					prevEl: '#pulse-reviews-prev'
				},
				breakpoints: {
					768: {
						slidesPerView: 2,
						spaceBetween: 18
					},
					1200: {
						slidesPerView: 3,
						spaceBetween: 20
					}
				}
			});

			const reviewsMobilePrev = document.querySelector('#pulse-reviews-mobile-prev');
			const reviewsMobileNext = document.querySelector('#pulse-reviews-mobile-next');
			if (reviewsMobilePrev && reviewsMobileNext) {
				reviewsMobilePrev.addEventListener('click', () => reviewsSwiper.slidePrev());
				reviewsMobileNext.addEventListener('click', () => reviewsSwiper.slideNext());
			}
		}

		const advantagesSliderEl = document.querySelector('#pulse-advantages-slider');
		if (advantagesSliderEl) {
			const advantagesMobilePrev = document.querySelector('#pulse-advantages-mobile-prev');
			const advantagesMobileNext = document.querySelector('#pulse-advantages-mobile-next');
			const advantagesMedia = window.matchMedia('(max-width: 766px)');
			let advantagesSwiper = null;

			const syncAdvantagesSlider = () => {
				if (advantagesMedia.matches) {
					if (!advantagesSwiper) {
						advantagesSwiper = new Swiper('#pulse-advantages-slider', {
							slidesPerView: 1,
							spaceBetween: 16,
							loop: true,
							allowTouchMove: true,
							speed: 500
						});

						if (advantagesMobilePrev && advantagesMobileNext) {
							advantagesMobilePrev.addEventListener('click', () => advantagesSwiper && advantagesSwiper.slidePrev());
							advantagesMobileNext.addEventListener('click', () => advantagesSwiper && advantagesSwiper.slideNext());
						}
					}
				} else if (advantagesSwiper) {
					advantagesSwiper.destroy(true, true);
					advantagesSwiper = null;
				}
			};

			syncAdvantagesSlider();
			if (typeof advantagesMedia.addEventListener === 'function') {
				advantagesMedia.addEventListener('change', syncAdvantagesSlider);
			} else if (typeof advantagesMedia.addListener === 'function') {
				advantagesMedia.addListener(syncAdvantagesSlider);
			}
		}

	}

	const contactPopup = document.querySelector('#pulse-contact-popup');
	const contactPopupSuccess = document.querySelector('#pulse-contact-popup-success');
	const contactPopupSuccessForm = document.querySelector('#pulse-contact-popup-success-form');
	const popupTriggers = document.querySelectorAll('[data-popup-trigger="contact"]');
	const popupCloseButtons = document.querySelectorAll('[data-popup-close]');
	const popupSuccessCloseButtons = document.querySelectorAll('[data-popup-success-close]');
	const popupSuccessFormCloseButtons = document.querySelectorAll('[data-popup-success-form-close]');

	const setPopupState = (popup, isOpen) => {
		if (!popup) return;
		popup.classList.toggle('pulse-isOpen', isOpen);
		popup.setAttribute('aria-hidden', String(!isOpen));
		document.body.classList.toggle('pulse-menuLocked', isOpen);
	};

	popupTriggers.forEach((trigger) => {
		trigger.addEventListener('click', (event) => {
			event.preventDefault();
			setPopupState(contactPopup, true);
			setPopupState(contactPopupSuccess, false);
			setPopupState(contactPopupSuccessForm, false);
		});
	});

	popupCloseButtons.forEach((button) => {
		button.addEventListener('click', () => setPopupState(contactPopup, false));
	});

	popupSuccessCloseButtons.forEach((button) => {
		button.addEventListener('click', (event) => {
			if (button.tagName === 'A') return;
			event.preventDefault();
			setPopupState(contactPopupSuccess, false);
		});
	});

	popupSuccessFormCloseButtons.forEach((button) => {
		button.addEventListener('click', (event) => {
			event.preventDefault();
			setPopupState(contactPopupSuccessForm, false);
		});
	});

	document.addEventListener('keydown', (event) => {
		if (event.key !== 'Escape') return;
		setPopupState(contactPopup, false);
		setPopupState(contactPopupSuccess, false);
		setPopupState(contactPopupSuccessForm, false);
	});

	const contactForms = document.querySelectorAll('.pulse-contactForm');
	contactForms.forEach((contactForm) => {
		const fields = contactForm.querySelectorAll('input[type="text"], input[type="email"], textarea');
		const isPopupForm = contactForm.classList.contains('pulse-contactPopupForm');
		const isSectionForm = contactForm.classList.contains('pulse-contactSectionForm');

		const updateFieldError = (field) => {
			const isEmpty = !field.value.trim();
			field.classList.toggle('pulse-isError', isEmpty);
		};

		fields.forEach((field) => {
			field.addEventListener('blur', () => updateFieldError(field));
			field.addEventListener('input', () => {
				if (field.classList.contains('pulse-isError') && field.value.trim()) {
					field.classList.remove('pulse-isError');
				}
			});
		});

		contactForm.addEventListener('submit', (event) => {
			let hasErrors = false;
			fields.forEach((field) => {
				updateFieldError(field);
				if (field.classList.contains('pulse-isError')) hasErrors = true;
			});

			if (hasErrors) {
				event.preventDefault();
				return;
			}

			if (isPopupForm) {
				event.preventDefault();
				setPopupState(contactPopup, false);
				setPopupState(contactPopupSuccess, true);
				contactForm.reset();
				return;
			}

			if (isSectionForm) {
				event.preventDefault();
				setPopupState(contactPopupSuccessForm, true);
				contactForm.reset();
			}
		});
	});

	const faqItems = document.querySelectorAll('.pulse-faqItem');
	faqItems.forEach((item) => {
		const answer = item.querySelector('p');
		if (!answer || answer.querySelector('.pulse-faqAnswerInner')) return;

		const inner = document.createElement('span');
		inner.className = 'pulse-faqAnswerInner';
		while (answer.firstChild) inner.appendChild(answer.firstChild);
		answer.appendChild(inner);
	});

	faqItems.forEach((item) => {
		item.addEventListener('click', () => {
			const isOpen = item.classList.contains('pulse-isOpen');
			faqItems.forEach((other) => other.classList.remove('pulse-isOpen'));
			if (!isOpen) item.classList.add('pulse-isOpen');
		});
	});

	const awardsSpeed = 120;
	const awardsRoots = document.querySelectorAll('.pulse-awardsMarquee');

	awardsRoots.forEach((root) => {
		const track = root.querySelector('.pulse-awardsTrack');
		const group = root.querySelector('.pulse-awardsGroup');
		if (!track || !group) return;
		const prevBtn = document.querySelector('#pulse-awards-prev');
		const nextBtn = document.querySelector('#pulse-awards-next');

		let offset = 0;
		let lastTime = null;
		let baseWidth = 0;
		let lastViewportWidth = 0;
		let rafResize = null;
		const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');

		const outerWidth = (el) => {
			const style = getComputedStyle(el);
			return el.offsetWidth
				+ (parseFloat(style.marginLeft) || 0)
				+ (parseFloat(style.marginRight) || 0);
		};

		const build = () => {
			track.querySelectorAll('.pulse-awardsGroup--clone').forEach((node) => node.remove());

			baseWidth = outerWidth(group) || 0;
			if (!baseWidth) {
				requestAnimationFrame(build);
				return;
			}

			const viewportWidth = root.offsetWidth || 0;
			lastViewportWidth = viewportWidth;

			let totalWidth = baseWidth;
			while (totalWidth < viewportWidth + baseWidth) {
				const clone = group.cloneNode(true);
				clone.classList.add('pulse-awardsGroup--clone');
				clone.setAttribute('aria-hidden', 'true');
				track.appendChild(clone);
				totalWidth += baseWidth;
			}

			offset = offset % baseWidth;
			track.style.transform = `translateX(${offset}px)`;
		};

		const animate = (time) => {
			if (prefersReduced.matches) return;
			if (!lastTime) lastTime = time;
			const delta = (time - lastTime) / 1000;
			lastTime = time;

			if (baseWidth) {
				offset -= awardsSpeed * delta;
				if (offset <= -baseWidth) offset += baseWidth;
				track.style.transform = `translateX(${offset}px)`;
			}

			requestAnimationFrame(animate);
		};

		requestAnimationFrame(build);
		window.addEventListener('load', build);
		window.addEventListener('orientationchange', build);

		window.addEventListener('resize', () => {
			if (rafResize) cancelAnimationFrame(rafResize);
			rafResize = requestAnimationFrame(() => {
				const width = root.offsetWidth || 0;
				if (Math.abs(width - lastViewportWidth) >= 2) build();
			});
		});
		const shiftByCard = (direction) => {
			const card = group.querySelector('.pulse-awardCard');
			if (!card || !baseWidth) return;
			const style = getComputedStyle(group);
			const gap = parseFloat(style.columnGap || style.gap || '0') || 0;
			const step = card.offsetWidth + gap;
			offset += direction * step;
			while (offset > 0) offset -= baseWidth;
			while (offset <= -baseWidth) offset += baseWidth;
			track.style.transition = 'transform 0.35s ease';
			track.style.transform = `translateX(${offset}px)`;
			window.setTimeout(() => {
				track.style.transition = '';
			}, 360);
		};

		requestAnimationFrame(animate);

		if (prevBtn && nextBtn) {
			nextBtn.addEventListener('click', () => shiftByCard(-1));
			prevBtn.addEventListener('click', () => shiftByCard(1));
		}
	});
});
