document.addEventListener("DOMContentLoaded", () => {
	// Shared helpers: start
	const languageMenu = document.getElementById("fld-languageMenu");
	const languageButton = document.getElementById("fld-languageButton");
	const languageValue = document.getElementById("fld-languageValue");
	const languageList = document.getElementById("fld-languageList");
	const setCurrentLanguage = (languageCode) => {
		if (!languageValue || !languageCode) return;
		languageValue.textContent = languageCode;
		document.documentElement.lang = languageCode;
		document.documentElement.dir = languageCode === "ar" ? "rtl" : "ltr";
		document.dispatchEvent(new CustomEvent("site:languagechange", { detail: { languageCode } }));
		languageList?.querySelectorAll("a[data-language]").forEach((link) => {
			link.classList.toggle("fld-active", link.dataset.language === languageCode);
		});
		document.querySelectorAll(".fld-mobileMoreLanguageOption").forEach((option) => {
			const isSelected = option.dataset.language === languageCode;
			option.classList.toggle("fld-isSelected", isSelected);
			option.setAttribute("aria-pressed", String(isSelected));
		});

		const selectedLink = Array.from(languageList?.querySelectorAll("a[data-language]") || [])
			.find((link) => link.dataset.language === languageCode);
		const selectedFlag = selectedLink?.querySelector(".fld-languageOptionFlag");
		const currentFlag = languageButton?.querySelector(".fld-languageFlag");
		if (!selectedFlag || !currentFlag) return;
		if (selectedFlag instanceof HTMLImageElement) {
			if (currentFlag instanceof HTMLImageElement) {
				currentFlag.src = selectedFlag.src;
			} else {
				const flagImage = document.createElement("img");
				flagImage.className = "fld-languageFlag";
				flagImage.src = selectedFlag.src;
				flagImage.alt = "";
				currentFlag.replaceWith(flagImage);
			}
		}
	};
	const headerSearch = document.getElementById("fld-headerSearch");
	const searchButton = document.getElementById("fld-searchButton");
	const searchPanel = document.getElementById("fld-searchPanel");
	const siteSearchInput = document.getElementById("fld-siteSearchInput");
	const searchClear = document.getElementById("fld-searchClear");
	const giftButton = document.getElementById("fld-giftButton");
	const bonusPopup = document.getElementById("fld-bonusPopup");
	const bonusPopupClose = bonusPopup?.querySelector(".fld-bonusPopupClose");
	const mobileMoreButton = document.getElementById("fld-mobileMoreButton");
	const mobileMoreMenu = document.getElementById("fld-mobileMoreMenu");
	const mobileMoreClose = document.getElementById("fld-mobileMoreClose");
	const mobileMoreHeader = mobileMoreMenu?.querySelector(".fld-mobileMoreHeader");
	const mobileMoreTitle = mobileMoreMenu?.querySelector(".fld-mobileMoreTitle");
	const mobileMoreContent = mobileMoreMenu?.querySelector(".fld-mobileMoreContent");
	const mobileMoreBack = mobileMoreHeader ? document.createElement("button") : null;
	const mobileMoreHeaderAction = mobileMoreHeader ? document.createElement("button") : null;
	const mobileMoreDetail = mobileMoreMenu ? document.createElement("div") : null;
	const mobileMoreDetailContent = mobileMoreDetail ? document.createElement("div") : null;
	const mobileMoreSections = new Map();
	let mobileMoreMatchesCount = null;
	if (mobileMoreHeader && mobileMoreTitle && mobileMoreContent && mobileMoreBack && mobileMoreHeaderAction && mobileMoreDetail && mobileMoreDetailContent) {
		mobileMoreBack.type = "button";
		mobileMoreBack.className = "fld-mobileMoreBack";
		mobileMoreBack.setAttribute("aria-label", "Back to More");
		mobileMoreBack.hidden = true;
		mobileMoreHeader.insertBefore(mobileMoreBack, mobileMoreTitle);

		mobileMoreHeaderAction.type = "button";
		mobileMoreHeaderAction.className = "fld-mobileMoreHeaderAction fld-clearMatches";
		mobileMoreHeaderAction.textContent = "Clear All";
		mobileMoreHeaderAction.hidden = true;
		mobileMoreHeader.append(mobileMoreHeaderAction);

		mobileMoreDetail.className = "fld-mobileMoreDetail";
		mobileMoreDetail.hidden = true;
		mobileMoreDetail.setAttribute("aria-hidden", "true");
		mobileMoreDetail.setAttribute("inert", "");
		mobileMoreDetailContent.className = "fld-mobileMoreDetailContent";
		mobileMoreDetail.append(mobileMoreDetailContent);
		mobileMoreMenu.append(mobileMoreDetail);
	}
	const addMobileMoreSection = (key, title, content) => {
		if (!mobileMoreDetailContent || !content) return null;
		const section = document.createElement("section");
		section.className = `fld-mobileMoreDetailSection fld-mobileMoreDetailSection-${key}`;
		section.hidden = true;
		section.setAttribute("aria-hidden", "true");
		section.setAttribute("inert", "");
		section.setAttribute("aria-label", title);
		section.append(content);
		mobileMoreDetailContent.append(section);
		mobileMoreSections.set(key, { section, title });
		return section;
	};
	const mobileMenuOverlay = document.getElementById("fld-mobileMenuOverlay");
	const mobileMatchesMedia = window.matchMedia("(width < 1140px)");
	const mobileMatchesCard = mobileMoreMenu?.querySelector(".fld-mobileMatchesCard");
	const mobileMatchesSourceList = document.querySelector('[data-mobile-sidebar-panel="matches"] .fld-matchesList');
	const mobileMatchesSourcePanel = mobileMatchesSourceList?.closest(".fld-panel");
	const mobileMatchesEmptySource = mobileMatchesSourcePanel?.parentElement?.querySelector(".fld-matchesEmptyPanel");
	const mobileMatchesMenu = mobileMatchesCard && mobileMatchesSourcePanel
		? document.createElement("div")
		: null;
	const mobileMatchesPanel = mobileMatchesSourcePanel?.cloneNode(true);
	const mobileMatchesEmptyPanel = mobileMatchesEmptySource?.cloneNode(true);
	if (mobileMatchesMenu && mobileMatchesPanel) {
		mobileMatchesMenu.className = "fld-mobileMatchesMenu";
		mobileMatchesMenu.id = "fld-mobileMatchesMenu";
		mobileMatchesMenu.setAttribute("aria-hidden", "true");
		mobileMatchesMenu.setAttribute("inert", "");
		const clonedMatchesHeader = mobileMatchesPanel.querySelector(".fld-panelHeader");
		mobileMoreMatchesCount = clonedMatchesHeader?.querySelector(".fld-countBadge")?.textContent.trim() || "0";
		clonedMatchesHeader?.remove();
		mobileMatchesPanel.classList.remove("fld-panel");
		mobileMatchesPanel.removeAttribute("data-mobile-sidebar-panel");
		mobileMatchesPanel.setAttribute("data-mobile-sidebar-copy", "matches");
		mobileMatchesPanel.querySelector(".fld-panelContent.fld-matchesList")?.classList.remove("fld-sidebarSubmenu", "fld-open");
		mobileMatchesMenu.append(mobileMatchesPanel);
		mobileMatchesSourcePanel.classList.add("fld-mobileMatchesSidebarSource");
		if (mobileMatchesEmptyPanel) {
			mobileMatchesEmptyPanel.classList.add("fld-mobileMatchesEmptyCopy");
			mobileMatchesEmptyPanel.setAttribute("data-mobile-sidebar-copy", "matches");
			mobileMatchesEmptyPanel.hidden = mobileMatchesSourceList.querySelectorAll(".fld-matchItem").length > 0;
			mobileMatchesMenu.append(mobileMatchesEmptyPanel);
			mobileMatchesEmptySource.classList.add("fld-mobileMatchesSidebarSource");
		}
		addMobileMoreSection("matches", "My Matches", mobileMatchesMenu);
		mobileMatchesMenu.setAttribute("aria-hidden", "true");
		mobileMatchesCard.setAttribute("aria-controls", mobileMatchesMenu.id);
		mobileMatchesCard.setAttribute("aria-expanded", "false");
	}
	const mobileMatchesList = mobileMatchesPanel?.querySelector(".fld-matchesList");
	const mobileLanguageButton = document.getElementById("fld-mobileLanguageButton");
	const mobileLanguageMenu = document.getElementById("fld-mobileLanguageMenu");
	if (mobileLanguageMenu) {
		mobileLanguageMenu.classList.remove("fld-mobileSubMenu");
		mobileLanguageMenu.classList.add("fld-mobileMoreDetailOptions", "fld-mobileMoreLanguageOptions");
		const languageNames = { en: "English", fr: "French", ar: "Arabic" };
		const languageFlags = { en: "img/language-en.webp", fr: "img/language-fr.webp", ar: "img/language-ar.webp" };
		if (!mobileLanguageMenu.querySelector('[data-language="ar"]')) {
			const arabicOption = document.createElement("button");
			arabicOption.className = "fld-mobileMoreItem";
			arabicOption.type = "button";
			arabicOption.dataset.language = "ar";
			arabicOption.textContent = "ARABIC";
			mobileLanguageMenu.append(arabicOption);
		}
		mobileLanguageMenu.querySelectorAll('button[data-language]:not([data-language="en"]):not([data-language="fr"]):not([data-language="ar"])').forEach((option) => option.remove());
		const languageOrder = ["en", "fr", "ar"];
		Array.from(mobileLanguageMenu.querySelectorAll("button[data-language]"))
			.sort((a, b) => languageOrder.indexOf(a.dataset.language) - languageOrder.indexOf(b.dataset.language))
			.forEach((option) => {
				const code = option.dataset.language;
				const flag = languageFlags[code];
				const flagElement = document.createElement("img");
				flagElement.className = "fld-mobileMoreLanguageFlag";
				flagElement.src = flag;
				flagElement.alt = "";
				const label = document.createElement("div");
				label.className = "fld-mobileMoreLanguageLabel";
				label.textContent = languageNames[code] || option.textContent.trim();
				const indicator = document.createElement("div");
				indicator.className = "fld-mobileMoreLanguageIndicator";
				indicator.setAttribute("aria-hidden", "true");
				const indicatorDot = document.createElement("div");
				indicator.append(indicatorDot);
				option.classList.add("fld-mobileMoreLanguageOption");
				option.setAttribute("aria-pressed", "false");
				option.replaceChildren(flagElement, label, indicator);
				mobileLanguageMenu.append(option);
			});
		const currentLanguageCode = languageValue?.textContent.trim().toLowerCase() || "en";
		mobileLanguageMenu.querySelectorAll(".fld-mobileMoreLanguageOption").forEach((option) => {
			const isSelected = option.dataset.language === currentLanguageCode;
			option.classList.toggle("fld-isSelected", isSelected);
			option.setAttribute("aria-pressed", String(isSelected));
		});
		addMobileMoreSection("language", "Language", mobileLanguageMenu);
	}
	// Mobile footer accordions: start
	const footerAccordionMedia = window.matchMedia("(max-width: 767px)");
	const footerAccordionToggles = Array.from(
		document.querySelectorAll(".fld-footerAccordionToggle")
	);
	// Main column wheel routing: start
	document.addEventListener(
		"wheel",
		(event) => {
			if (
				event.deltaY === 0 ||
				event.ctrlKey ||
				window.matchMedia("(max-width: 1300px)").matches
			) {
				return;
			}
			if (event.target.closest?.(".fld-subMenuFlyoutList")) {
				return;
			}

			const eventTarget = event.target.closest?.(".fld-leftRail, .fld-rightRail, .fld-contentColumn");
			if (eventTarget?.classList.contains("fld-contentColumn")) {
				return;
			}
			if (eventTarget && eventTarget.scrollHeight > eventTarget.clientHeight) {
				return;
			}

			const contentColumn = document.querySelector(".fld-contentColumn");
			if (!contentColumn) {
				return;
			}

			const maxScroll = contentColumn.scrollHeight - contentColumn.clientHeight;
			const canScroll = event.deltaY > 0
				? contentColumn.scrollTop < maxScroll
				: contentColumn.scrollTop > 0;
			if (maxScroll <= 0 || !canScroll) {
				return;
			}

			event.preventDefault();
			contentColumn.scrollTop += event.deltaY;
		},
		{ passive: false }
	);
	// Main column wheel routing: end



	const setOpenState = (button, target, isOpen, options = {}) => {
		const { buttonClasses = [], syncHidden = false } = options;

		target?.classList.toggle("fld-open", isOpen);
		button?.setAttribute("aria-expanded", isOpen ? "true" : "false");
		buttonClasses.forEach((className) => button?.classList.toggle(className, isOpen));

		if (syncHidden) {
			target?.setAttribute("aria-hidden", isOpen ? "false" : "true");
			target?.toggleAttribute("inert", !isOpen);
		}
	};

	const disclosureAnimations = new WeakMap();
	const disclosureMargins = new WeakMap();
	const setDisclosureState = (button, container, panel, isOpen, options = {}) => {
		if (!panel) {
			return;
		}

		const { buttonClasses = [], display = "flex" } = options;
		const runningAnimation = disclosureAnimations.get(panel);
		const currentHeight = panel.getBoundingClientRect().height;
		const currentOpacity = currentHeight === 0 ? 0 : Number.parseFloat(getComputedStyle(panel).opacity) || 0;
		const computedMarginTop = Number.parseFloat(getComputedStyle(panel).marginTop) || 0;
		const parentGap = Number.parseFloat(getComputedStyle(panel.parentElement).rowGap) || 0;
		const collapsedMarginTop = -parentGap;
		const currentMarginTop = currentHeight === 0 ? collapsedMarginTop : computedMarginTop;
		const naturalMarginTop = disclosureMargins.get(panel) ?? computedMarginTop;
		disclosureMargins.set(panel, naturalMarginTop);

		runningAnimation?.cancel();
		panel.style.display = display;
		panel.style.overflow = "hidden";
		panel.style.height = `${currentHeight}px`;
		panel.style.marginTop = `${currentMarginTop}px`;
		setOpenState(button, container, isOpen, { buttonClasses });
		panel.toggleAttribute("inert", !isOpen);
		if (button && !button.hasAttribute("aria-controls")) {
			if (!panel.id) {
				panel.id = `disclosure-${Math.random().toString(36).slice(2, 10)}`;
			}
			button.setAttribute("aria-controls", panel.id);
		}

		let targetHeight = 0;
		if (isOpen) {
			panel.style.height = "auto";
			targetHeight = panel.getBoundingClientRect().height;
			panel.style.height = `${currentHeight}px`;
		}
		const targetMarginTop = isOpen ? naturalMarginTop : collapsedMarginTop;
		const animation = panel.animate(
			[
				{ height: `${currentHeight}px`, marginTop: `${currentMarginTop}px`, opacity: currentOpacity },
				{ height: `${targetHeight}px`, marginTop: `${targetMarginTop}px`, opacity: isOpen ? 1 : 0 }
			],
			{ duration: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 240, easing: "ease", fill: "forwards" }
		);
		disclosureAnimations.set(panel, animation);

		animation.onfinish = () => {
			if (disclosureAnimations.get(panel) !== animation) {
				return;
			}

			panel.style.removeProperty("height");
			panel.style.removeProperty("overflow");
			panel.style.removeProperty("margin-top");
			panel.style.removeProperty("opacity");
			panel.style.display = isOpen ? display : "none";
			disclosureAnimations.delete(panel);
			animation.cancel();
		};
	};

	const syncFooterAccordions = () => {
		footerAccordionToggles.forEach((toggle) => {
			const container = toggle.closest(".fld-footerAccordion");
			const panel = document.getElementById(toggle.getAttribute("aria-controls"));
			if (!container || !panel) {
				return;
			}

			panel.getAnimations().forEach((animation) => animation.cancel());
			panel.style.removeProperty("height");
			panel.style.removeProperty("overflow");
			panel.style.removeProperty("margin-top");
			panel.style.removeProperty("opacity");
			container.classList.remove("fld-open");
			toggle.setAttribute("aria-expanded", "false");
			toggle.disabled = !footerAccordionMedia.matches;
			panel.toggleAttribute("inert", footerAccordionMedia.matches);
			panel.style.display = footerAccordionMedia.matches ? "none" : "";
		});
	};
	syncFooterAccordions();
	footerAccordionMedia.addEventListener("change", syncFooterAccordions);
	// Mobile footer accordions: end

	const isToggleKey = (event) => event.key === "Enter" || event.key === " ";

	const initAutoplaySlider = (element, options = {}) => new Swiper(element, {
		slidesPerView: 1,
		loop: true,
		speed: 700,
		autoplay: {
			delay: 3000,
			disableOnInteraction: false,
			pauseOnMouseEnter: true
		},
		pagination: {
			el: element.querySelector(".swiper-pagination"),
			clickable: true
		},
		...options
	});

	const copyText = async (value) => {
		try {
			await navigator.clipboard.writeText(value);
			return true;
		} catch {
			const copyField = document.createElement("textarea");
			copyField.value = value;
			document.body.append(copyField);
			copyField.select();
			const copied = document.execCommand("copy");
			copyField.remove();
			return copied;
		}
	};
	document.querySelectorAll(".fld-articleShareBlock").forEach((block) => {
		const url = encodeURIComponent(window.location.href);
		const title = encodeURIComponent(document.querySelector(".fld-articleMeta")?.previousElementSibling?.textContent.trim() || document.title);
		block.querySelector('[data-article-share="facebook"]')?.setAttribute("href", `https://www.facebook.com/sharer/sharer.php?u=${url}`);
		block.querySelector('[data-article-share="whatsapp"]')?.setAttribute("href", `https://wa.me/?text=${title}%20${url}`);
		block.querySelector('[data-article-share="mail"]')?.setAttribute("href", `mailto:?subject=${title}&body=${url}`);
	});
	// Shared helpers: end

	// Mobile navigation: start
	if (mobileMoreButton && mobileMoreMenu) {
		const initialMobileMoreTitle = mobileMoreTitle?.textContent.trim() || "More";
		const setMobileMoreDetail = (key = null) => {
			const activeView = key ? mobileMoreSections.get(key) : null;
			if (key && !activeView) return;

			const isDetailOpen = Boolean(activeView);
			if (mobileMoreContent) mobileMoreContent.hidden = isDetailOpen;
			if (mobileMoreDetail) {
				mobileMoreDetail.hidden = !isDetailOpen;
				mobileMoreDetail.setAttribute("aria-hidden", String(!isDetailOpen));
				mobileMoreDetail.toggleAttribute("inert", !isDetailOpen);
			}
			mobileMoreSections.forEach(({ section }, sectionKey) => {
				const isActive = isDetailOpen && sectionKey === key;
				section.hidden = !isActive;
				section.setAttribute("aria-hidden", String(!isActive));
				section.toggleAttribute("inert", !isActive);
				const content = section.firstElementChild;
				content?.setAttribute("aria-hidden", String(!isActive));
				content?.toggleAttribute("inert", !isActive);
			});
			if (mobileMoreTitle) {
				mobileMoreTitle.textContent = isDetailOpen ? activeView.title : initialMobileMoreTitle;
				if (isDetailOpen && key === "matches") {
					mobileMoreMatchesCount = mobileMatchesList?.querySelectorAll(".fld-matchItem").length.toString() || mobileMoreMatchesCount || "0";
					const count = document.createElement("div");
					count.className = "fld-mobileMoreMatchesCount";
					count.textContent = mobileMoreMatchesCount;
					mobileMoreTitle.append(count);
				}
			}
			if (mobileMoreBack) mobileMoreBack.hidden = !isDetailOpen;
			if (mobileMoreClose) mobileMoreClose.hidden = isDetailOpen;
			if (mobileMoreHeaderAction) mobileMoreHeaderAction.hidden = !isDetailOpen || key !== "matches";
			mobileMoreMenu.dataset.view = isDetailOpen ? key : "main";
			mobileLanguageButton?.setAttribute("aria-expanded", String(key === "language"));
			mobileMatchesCard?.setAttribute("aria-expanded", String(key === "matches"));
			mobileMatchesCard?.classList.toggle("fld-active", key === "fld-matches");
		};

		const setMobileMoreMenu = (isOpen) => {
			setMobileMoreDetail(null);
			setOpenState(mobileMoreButton, mobileMoreMenu, isOpen, {
				buttonClasses: ["active"],
				syncHidden: true
			});
			document.body.classList.toggle("fld-mobileMenuOpen", isOpen);
		};

		mobileMoreButton.addEventListener("click", () => setMobileMoreMenu(!mobileMoreMenu.classList.contains("fld-open")));
		mobileMoreClose?.addEventListener("click", () => setMobileMoreMenu(false));
		mobileMenuOverlay?.addEventListener("click", () => setMobileMoreMenu(false));
		mobileMoreBack?.addEventListener("click", () => setMobileMoreDetail(null));

		mobileMatchesCard?.addEventListener("click", (event) => {
			if (!mobileMatchesMedia.matches || !mobileMatchesMenu || !mobileMatchesList) {
				return;
			}

			event.preventDefault();
			setMobileMoreDetail("matches");
		});

		mobileLanguageButton?.addEventListener("click", () => setMobileMoreDetail("language"));

		mobileLanguageMenu?.addEventListener("click", (event) => {
			const languageOption = event.target.closest("button[data-language]");
			if (languageOption && languageValue) {
				const languageCode = languageOption.dataset.language;
				setCurrentLanguage(languageCode);
				setMobileMoreMenu(false);
			}
		});
	}
	// Mobile navigation: end

	// Bonus popup: start
	if (giftButton && bonusPopup) {
		const isAnchoredBonusPopup = Boolean(giftButton.closest(".fld-giftPopupAnchor"));

		const setBonusPopup = (isOpen) => {
			bonusPopup.classList.toggle("fld-open", isOpen);
			bonusPopup.setAttribute("aria-hidden", isOpen ? "false" : "true");
			bonusPopup.toggleAttribute("inert", !isOpen);
			giftButton.setAttribute("aria-expanded", isOpen ? "true" : "false");
		};

		const positionBonusPopup = () => {
			if (isAnchoredBonusPopup) return;

			const buttonRect = giftButton.getBoundingClientRect();
			const popupWidth = bonusPopup.offsetWidth;
			const pointerWidth = 27;
			const pointerAnchor = 171.5;
			const left = Math.min(
				Math.max(10, buttonRect.left + buttonRect.width / 2 - pointerAnchor),
				window.innerWidth - popupWidth - 10
			);
			const pointerOffset = Math.max(0, Math.min(popupWidth - pointerWidth, buttonRect.left + buttonRect.width / 2 - left - pointerWidth / 2));

			bonusPopup.style.setProperty("--bonus-popup-top", `${buttonRect.bottom}px`);
			bonusPopup.style.setProperty("--bonus-popup-left", `${left}px`);
			bonusPopup.style.setProperty("--bonus-pointer-offset", `${pointerOffset}px`);
		};

		giftButton.addEventListener("click", (event) => {
			event.stopPropagation();
			event.preventDefault();
			const isOpen = !bonusPopup.classList.contains("fld-open");
			positionBonusPopup();
			setBonusPopup(isOpen);
		});

		bonusPopupClose?.addEventListener("click", (event) => {
			event.stopPropagation();
			setBonusPopup(false);
		});

		bonusPopup.querySelector(".fld-bonusPopupAction")?.addEventListener("click", () => {
			setBonusPopup(false);
		});

		bonusPopup.addEventListener("click", (event) => {
			event.stopPropagation();
		});
		if (!isAnchoredBonusPopup) {
			window.addEventListener("resize", () => {
				if (bonusPopup.classList.contains("fld-open")) {
					positionBonusPopup();
				}
			});

			const searchField = document.querySelector(".fld-searchField");
			if (searchField && "ResizeObserver" in window) {
				const searchFieldObserver = new ResizeObserver(() => {
					if (bonusPopup.classList.contains("fld-open")) {
						positionBonusPopup();
					}
				});
				searchFieldObserver.observe(searchField);
			}
		}

		document.addEventListener("click", (event) => {
			if (!bonusPopup.contains(event.target) && !giftButton.contains(event.target)) {
				setBonusPopup(false);
			}
		});

		document.addEventListener("keydown", (event) => {
			if (event.key === "Escape") {
				setBonusPopup(false);
			}
		});
	}
	// Bonus popup: end

	// Collapsible blocks (sidebars, predictions, FAQ): start
	const toggleCollapsible = (toggle) => {
		const isSidebarToggle = toggle.classList.contains("fld-sidebarToggle");
		const target = isSidebarToggle
			? toggle.closest(".fld-sportRow")?.nextElementSibling
				|| (toggle.nextElementSibling?.classList.contains("fld-sidebarSubmenu")
					? toggle.nextElementSibling
					: toggle.closest(".fld-panel")?.querySelector(".fld-sidebarSubmenu"))
			: toggle.closest(".fld-todayPredictionGroup");

		if (!target) {
			return;
		}

		const isOpen = !target.classList.contains("fld-open");
		const panel = isSidebarToggle ? target : target.querySelector(".fld-todayPredictionContent");
		if (!panel || target.classList.contains("fld-isEmpty")) {
			return;
		}

		setDisclosureState(toggle, target, panel, isOpen, {
			buttonClasses: isSidebarToggle ? ["open", "active"] : [],
			display: panel.classList.contains("fld-leagueList") ? "grid" : "flex"
		});
		const sportRow = toggle.closest(".fld-sportRow");
		if (sportRow) {
			sportRow.querySelector(".fld-sport")?.classList.toggle("fld-active", isOpen);
			sportRow.querySelector(".fld-sportArrow")?.classList.toggle("fld-open", isOpen);
		}
		if (toggle.classList.contains("fld-collapseButton")) {
			toggle.setAttribute("aria-label", isOpen ? "Collapse" : "Expand");
		}
	};

	document.querySelectorAll(".fld-todayPredictionGroup").forEach((group) => {
		const toggle = group.querySelector(".fld-todayPredictionToggle");
		const content = group.querySelector(".fld-todayPredictionContent");
		if (toggle) {
			toggle.setAttribute("aria-expanded", group.classList.contains("fld-open") ? "true" : "false");
			if (content) {
				if (!content.id) {
					content.id = `disclosure-${Math.random().toString(36).slice(2, 10)}`;
				}
				toggle.setAttribute("aria-controls", content.id);
			}
		}
		if (content && !group.classList.contains("fld-open")) {
			content.style.display = "none";
		}
	});
	// Prediction group match counts: start
	document.querySelectorAll(".fld-todayPredictionGroups > .fld-todayPredictionGroup").forEach((group) => {
		const countLabel = group.querySelector(".fld-todayPredictionToggle strong b");
		if (!countLabel) {
			return;
		}

		const standings = group.querySelector(".fld-standingsContent");
		if (standings) {
			countLabel.textContent = `${standings.querySelectorAll(".standingsRow").length} teams`;
			return;
		}

		const matchCount = group.closest(".fld-streamSportGroups")
			? group.querySelectorAll(".fld-streamList .fld-matchItem").length
			: group.querySelectorAll(".fld-todayPredictionContent .fld-todayPredictionRow").length;
		countLabel.dataset.allMatches = String(matchCount);
		countLabel.textContent = `${matchCount} ${matchCount === 1 ? "match" : "matches"}`;
	});
	// Prediction group match counts: end
	// Mobile prediction labels: start
	document.querySelectorAll(".fld-todayPredictionContent").forEach((content) => {
		const labels = content.querySelectorAll(":scope > .fld-todayPredictionLabels > div");
		if (!labels.length) {
			return;
		}

		content.querySelectorAll(":scope > .fld-todayPredictionItem > .fld-todayPredictionRow").forEach((row) => {
			Array.from(row.children).forEach((cell, index) => {
				if (index < 1 || index > 3 || cell.tagName !== "DIV" || !labels[index]) {
					return;
				}

				const label = document.createElement("span");
				label.className = "fld-todayPredictionMobileLabel";
				label.textContent = labels[index].textContent.trim();
				cell.prepend(label);
			});
		});
	});
	// Mobile prediction labels: end
	// Prediction card watermarks: start
	document.querySelectorAll(".fld-indexPage .fld-todayPredictionGroups .fld-todayPredictionRow").forEach((card) => {
		const leagueIcon = card.querySelector(".fld-predictionCardLeagueIcon");
		const watermark = card.querySelector(".fld-predictionCardWatermark");
		if (!leagueIcon || !watermark) {
			return;
		}

		watermark.src = watermark.getAttribute("src") || leagueIcon.currentSrc || leagueIcon.src;
		watermark.classList.add("fld-isReady");
	});
	// Prediction card watermarks: end
	// Mobile league card watermarks: start
	document.querySelectorAll(".fld-indexPage :is(.fld-mobileLeagueCard, .fld-topLeaguesCard)").forEach((card) => {
		const logo = card.querySelector(".fld-mobileLeagueLogo");
		const watermark = card.querySelector(".fld-mobileLeagueWatermark");
		if (!logo || !watermark) {
			return;
		}

		watermark.src = logo.currentSrc || logo.src;
		watermark.classList.add("fld-isReady");
	});
	document.querySelectorAll(".fld-indexPage .fld-homepageLeagueStripCard").forEach((card) => {
		const logo = card.querySelector(".fld-homepageLeagueStripLogo");
		const watermark = card.querySelector(".fld-homepageLeagueStripWatermark");
		if (!logo || !watermark) return;
		watermark.src = logo.currentSrc || logo.src;
		watermark.classList.add("fld-isReady");
	});
	// Mobile league card watermarks: end
	const topLeaguesSection = document.querySelector(".fld-topLeaguesSection");
	const topLeaguesToggle = topLeaguesSection?.querySelector(".fld-topLeaguesToggle");
	const topLeaguesCards = [...(topLeaguesSection?.querySelectorAll(".fld-topLeaguesCard") || [])];
	let topLeaguesAnimation = null;
	const updateTopLeagues = (keepOverflowVisible = false) => {
		const container = topLeaguesSection?.querySelector(".fld-topLeaguesCards");
		if (!container) return null;
		const isMobile = window.matchMedia("(max-width: 767px)").matches;
		const cardWidth = isMobile ? 74 : 147;
		const gap = parseFloat(getComputedStyle(container).columnGap) || 8;
		const firstRowCount = isMobile
			? Math.max(1, Math.floor((container.clientWidth + gap) / (cardWidth + gap)))
			: 5;
		const orderedCards = topLeaguesCards.map((card, index) => ({
			card,
			index,
			order: Number.parseInt(getComputedStyle(card).order, 10) || 0
		})).sort((a, b) => a.order - b.order || a.index - b.index);
		orderedCards.forEach(({ card }, index) => {
			card.hidden = !keepOverflowVisible && !topLeaguesSection.classList.contains("fld-isExpanded") && index >= firstRowCount;
		});
		topLeaguesSection.classList.add("fld-isReady");
		return { container, orderedCards, firstRowCount };
	};
	if (topLeaguesSection) {
		updateTopLeagues();
		window.addEventListener("resize", () => {
			topLeaguesAnimation?.cancel();
			topLeaguesAnimation = null;
			const container = topLeaguesSection.querySelector(".fld-topLeaguesCards");
			if (container) container.style.overflow = "";
			updateTopLeagues();
		});
	}
	topLeaguesToggle?.addEventListener("click", () => {
		const container = topLeaguesSection.querySelector(".fld-topLeaguesCards");
		const startHeight = container.getBoundingClientRect().height;
		topLeaguesAnimation?.cancel();
		const isExpanded = topLeaguesSection.classList.toggle("fld-isExpanded");
		topLeaguesToggle.setAttribute("aria-expanded", String(isExpanded));
		const layout = updateTopLeagues(!isExpanded);
		const endHeight = isExpanded
			? container.scrollHeight
			: Math.max(...layout.orderedCards.slice(0, layout.firstRowCount)
				.map(({ card }) => card.getBoundingClientRect().bottom)) - container.getBoundingClientRect().top;
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || startHeight === endHeight) {
			updateTopLeagues();
			container.style.overflow = "";
			return;
		}
		container.style.overflow = "hidden";
		const animation = container.animate([
			{ height: `${startHeight}px` },
			{ height: `${endHeight}px` }
		], { duration: 360, easing: "ease-in-out" });
		topLeaguesAnimation = animation;
		animation.onfinish = () => {
			if (topLeaguesAnimation !== animation) return;
			topLeaguesAnimation = null;
			updateTopLeagues();
			container.style.overflow = "";
		};
	});
	document.querySelectorAll(".fld-sidebarSubmenu").forEach((submenu) => {
		if (!submenu.classList.contains("fld-open") || submenu.classList.contains("fld-isEmpty")) {
			submenu.style.display = "none";
			submenu.setAttribute("inert", "");
		}
		const previous = submenu.previousElementSibling;
		const toggle = previous?.matches(".fld-sportRow.fld-sidebarToggle")
			? previous
			: previous?.querySelector(".fld-sportArrow")
			|| (previous?.classList.contains("fld-sidebarToggle")
				? previous
				: submenu.closest(".fld-panel")?.querySelector(".fld-collapseButton"));
		if (toggle) {
			toggle.setAttribute("aria-expanded", submenu.classList.contains("fld-open") && !submenu.classList.contains("fld-isEmpty") ? "true" : "false");
			if (!submenu.id) {
				submenu.id = `disclosure-${Math.random().toString(36).slice(2, 10)}`;
			}
			toggle.setAttribute("aria-controls", submenu.id);
		}
	});
	document.querySelectorAll('[aria-hidden="true"]').forEach((panel) => panel.setAttribute("inert", ""));

	// Collapsible blocks (sidebars, predictions, FAQ): end

	// My matches: start
	const updateMatchesCount = (matchesList) => {
		const countBadge = matchesList.closest(".fld-panel")?.querySelector(".fld-countBadge");
		const matchesCount = matchesList.querySelectorAll(".fld-matchItem").length;

		if (countBadge) {
			countBadge.textContent = matchesCount;
		}
		const mobileCardCount = mobileMatchesCard?.querySelector(".fld-mobileMoreActions b");
		if (mobileCardCount) mobileCardCount.textContent = matchesCount;
		if (matchesList.closest('[data-mobile-sidebar-copy="matches"]')) {
			mobileMoreMatchesCount = String(matchesCount);
			document.querySelectorAll(".fld-mobileMoreMatchesCount").forEach((badge) => {
				badge.textContent = mobileMoreMatchesCount;
			});
		}

		matchesList.classList.toggle("fld-isEmpty", matchesCount === 0);
		const mobileEmptyPanel = matchesList.closest('[data-mobile-sidebar-copy="matches"]')
			?.parentElement?.querySelector(".fld-mobileMatchesEmptyCopy");
		if (mobileEmptyPanel) {
			mobileEmptyPanel.hidden = matchesCount !== 0;
		}
		if (matchesCount === 0) {
			const toggle = matchesList.closest(".fld-panel")?.querySelector(".fld-collapseButton");
			setDisclosureState(toggle, matchesList, matchesList, false, {
				buttonClasses: ["open", "active"],
				display: "flex"
			});
			toggle?.setAttribute("aria-label", "Expand");
		} else {
			const toggle = matchesList.closest(".fld-panel")?.querySelector(".fld-collapseButton");
			toggle?.setAttribute("aria-expanded", matchesList.classList.contains("fld-open") ? "true" : "false");
		}
	};

	const removeMatch = (removeButton) => {
		const matchesList = removeButton.closest(".fld-matchesList");
		const matchItem = removeButton.closest(".fld-matchItem");
		if (!matchesList || !matchItem) {
			return;
		}

		const matchIndex = Array.from(matchesList.querySelectorAll(".fld-matchItem")).indexOf(matchItem);
		const relatedPanels = document.querySelectorAll(
			'[data-mobile-sidebar-panel="matches"], [data-mobile-sidebar-copy="matches"]'
		);
		relatedPanels.forEach((panel) => {
			const relatedList = panel.querySelector(".fld-matchesList");
			relatedList?.querySelectorAll(".fld-matchItem")[matchIndex]?.remove();
			if (relatedList) {
				updateMatchesCount(relatedList);
			}
		});
	};
	// My matches: end

	// Shared click actions (sidebar, matches, promocode, favourites): start
	document.addEventListener("click", async (event) => {
		const betOfDayContentsLink = event.target.closest(".fld-betOfDayContentsPanel a");
		if (betOfDayContentsLink) {
			const target = document.getElementById(decodeURIComponent(betOfDayContentsLink.hash.slice(1)));
			if (target) {
				event.preventDefault();
				const headerHeight = document.querySelector(".fld-homeHeader")?.getBoundingClientRect().height || 0;
				const top = window.scrollY + target.getBoundingClientRect().top - headerHeight - 15;
				const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
				window.scrollTo({ top: Math.max(0, top), behavior });
				if (window.location.hash !== betOfDayContentsLink.hash) {
					window.history.pushState(null, "", betOfDayContentsLink.hash);
				}
			}
			return;
		}

		const betOfDayContents = event.target.closest(".fld-betOfDayContents");
		if (betOfDayContents) {
			const toggle = betOfDayContents.querySelector(".fld-betOfDayContentsToggle");
			const panel = betOfDayContents.querySelector(".fld-betOfDayContentsPanel");
			setDisclosureState(toggle, betOfDayContents, panel, !betOfDayContents.classList.contains("fld-open"));
			return;
		}

		const faqGroup = event.target.closest(".fld-faqSection .fld-todayPredictionGroup");
		if (faqGroup && !event.target.closest("a, button, input, select, textarea")) {
			toggleCollapsible(faqGroup.querySelector(".fld-todayPredictionToggle"));
			return;
		}

		// Mobile footer accordions: start
		const footerAccordionToggle = event.target.closest(".fld-footerAccordionToggle");
		if (footerAccordionToggle && footerAccordionMedia.matches) {
			const container = footerAccordionToggle.closest(".fld-footerAccordion");
			const panel = document.getElementById(footerAccordionToggle.getAttribute("aria-controls"));
			if (container && panel) {
				setDisclosureState(
					footerAccordionToggle,
					container,
					panel,
					!container.classList.contains("fld-open"),
					{ display: "block" }
				);
			}
			return;
		}
		// Mobile footer accordions: end

		const navToggle = event.target.closest(".fld-navSubmenuToggle");
		if (navToggle) {
			const item = navToggle.closest(".fld-navItem");
			setHeaderMenuState(item, !item.classList.contains("fld-open"));
			return;
		}

		const sidebarToggle = event.target.closest(".fld-sidebarToggle");
		if (sidebarToggle) {
			event.preventDefault();
			toggleCollapsible(sidebarToggle);
			return;
		}

		const predictionToggle = event.target.closest(".fld-todayPredictionToggle");
		if (predictionToggle) {
			toggleCollapsible(predictionToggle);
			return;
		}

		const removeButton = event.target.closest(".fld-matchRemove");
		if (removeButton) {
			event.preventDefault();
			removeMatch(removeButton);
			return;
		}

		const clearButton = event.target.closest(".fld-clearMatches");
		if (clearButton) {
			event.preventDefault();
			document.querySelectorAll(
				'[data-mobile-sidebar-panel="matches"] .fld-matchesList, [data-mobile-sidebar-copy="matches"] .fld-matchesList'
			).forEach((matchesList) => {
				matchesList.querySelectorAll(".fld-matchItem").forEach((matchItem) => matchItem.remove());
				updateMatchesCount(matchesList);
			});
			return;
		}

		const filterOption = event.target.closest(".fld-filterMenu button");
		if (filterOption) {
			const control = filterOption.closest(".fld-filterControl");
			const filterButton = control?.querySelector(".fld-headToHeadFilter");
			const section = filterOption.closest("section");
			if (!control || !filterButton || !section) {
				return;
			}

			filterButton.firstChild.textContent = `${filterOption.textContent} `;
			filterButton.setAttribute("aria-expanded", "false");
			setDisclosureState(filterButton, control, control.querySelector(".fld-filterMenu"), false, { display: "flex" });

			const selectedValue = filterOption.dataset.filterValue;
			const isTournamentFilter = section.classList.contains("fld-matchResults") && control === section.querySelector(".fld-matchResultsFilters .fld-filterControl");
			if (isTournamentFilter) {
				section.dataset.filterTournament = selectedValue;
			} else {
				section.dataset.filterVenue = selectedValue;
			}
			const tournamentValue = section.dataset.filterTournament || "all";
			const venueValue = section.dataset.filterVenue || "overall";
			section.querySelectorAll(".fld-headToHeadHistory .fld-headToHeadMatch").forEach((match) => {
				const tournament = match.querySelector("div:first-child span")?.textContent.trim().toLowerCase().replaceAll(" ", "-");
				const firstTeam = match.querySelector("div:nth-child(2) span")?.textContent.trim().toLowerCase();
				const tournamentMatches = tournamentValue === "all" || tournamentValue === "overall" || tournament === tournamentValue;
				const venueMatches = venueValue === "home" ? firstTeam?.includes("man city") : venueValue === "away" ? !firstTeam?.includes("man city") : true;
				match.classList.toggle("fld-filterHidden", !(tournamentMatches && venueMatches));
			});
			return;
		}

		const filterButton = event.target.closest(".fld-filterControl > .fld-headToHeadFilter");
		if (filterButton) {
			document.querySelectorAll(".fld-filterControl.fld-open").forEach((control) => {
				if (control !== filterButton.parentElement) {
					const otherButton = control.querySelector(".fld-headToHeadFilter");
					otherButton?.setAttribute("aria-expanded", "false");
					setDisclosureState(otherButton, control, control.querySelector(".fld-filterMenu"), false, { display: "flex" });
				}
			});
			const control = filterButton.parentElement;
			const isOpen = !control.classList.contains("fld-open");
			filterButton.setAttribute("aria-expanded", isOpen ? "true" : "false");
			setDisclosureState(filterButton, control, control.querySelector(".fld-filterMenu"), isOpen, { display: "flex" });
			return;
		}

		const copyArticleLink = event.target.closest("[data-copy-article-link]");
		if (copyArticleLink) {
			await copyText(window.location.href);
			return;
		}

		const promocodeButton = event.target.closest(".fld-promocodeButton");
		if (promocodeButton?.dataset.promocode) {
			await copyText(promocodeButton.dataset.promocode);
			promocodeButton.classList.add("fld-copied");
			return;
		}

		const favoriteToggle = event.target.closest(".fld-todayFavoriteToggle, .fld-matchFavorite, .fld-headToHeadFavorite");
		if (favoriteToggle) {
			const predictionRow = favoriteToggle.closest(".fld-todayPredictionRow")
				|| favoriteToggle.closest(".fld-todayPredictionItem")?.querySelector(".fld-todayPredictionRow");
			const isFavorite = predictionRow
				? predictionRow.classList.toggle("fld-isFavorite")
				: favoriteToggle.classList.toggle("fld-isFavorite");
			favoriteToggle.setAttribute("aria-pressed", isFavorite ? "true" : "false");
		}
	});
	// Shared click actions (sidebar, matches, promocode, favourites): end

	const updateHeaderFlyoutScrollbar = (flyout) => {
		const list = flyout?.querySelector(".fld-subMenuFlyoutList");
		const track = flyout?.querySelector(".fld-subMenuFlyoutScrollbar");
		const thumb = track?.firstElementChild;
		if (!list || !track || !thumb) return;

		const scrollRange = list.scrollHeight - list.clientHeight;
		const hasOverflow = scrollRange > 0;
		track.hidden = !hasOverflow;
		thumb.hidden = !hasOverflow;
		if (!hasOverflow) return;

		const visibleRatio = list.clientHeight / list.scrollHeight;
		const thumbHeight = Math.min(track.clientHeight, Math.max(24, track.clientHeight * visibleRatio));
		const trackRange = track.clientHeight - thumbHeight;
		thumb.style.height = `${thumbHeight}px`;
		thumb.style.transform = `translateY(${scrollRange > 0 ? (list.scrollTop / scrollRange) * trackRange : 0}px)`;
	};
	document.querySelectorAll(".fld-subMenuFlyout").forEach((flyout) => {
		const list = flyout.querySelector(".fld-subMenuFlyoutList");
		const track = flyout.querySelector(".fld-subMenuFlyoutScrollbar");
		list?.addEventListener("scroll", () => updateHeaderFlyoutScrollbar(flyout), { passive: true });
		if (list && "ResizeObserver" in window) {
			const scrollbarResizeObserver = new ResizeObserver(() => updateHeaderFlyoutScrollbar(flyout));
			scrollbarResizeObserver.observe(list);
			if (track) scrollbarResizeObserver.observe(track);
		}
		if (list && "MutationObserver" in window) {
			new MutationObserver(() => updateHeaderFlyoutScrollbar(flyout)).observe(list, { childList: true, subtree: true });
		}
		updateHeaderFlyoutScrollbar(flyout);
	});
	window.addEventListener("resize", () => {
		document.querySelectorAll(".fld-subMenuFlyout").forEach(updateHeaderFlyoutScrollbar);
	});
	const getHeaderFlyout = (trigger) => document.getElementById(trigger?.getAttribute("aria-controls"));
	const setHeaderFlyoutState = (trigger, isOpen) => {
		const flyout = getHeaderFlyout(trigger);
		trigger?.setAttribute("aria-expanded", String(isOpen));
		flyout?.setAttribute("aria-hidden", String(!isOpen));
		flyout?.toggleAttribute("inert", !isOpen);
		if (isOpen) requestAnimationFrame(() => updateHeaderFlyoutScrollbar(flyout));
	};
	const setHeaderMenuExpanded = (item, isOpen) => {
		item.querySelector(".fld-navSubmenuToggle")?.setAttribute("aria-expanded", String(isOpen));
		if (!isOpen) {
			item.querySelectorAll(".fld-subMenuSport.fld-hasSubmenu").forEach((trigger) => setHeaderFlyoutState(trigger, false));
		}
	};
	const setHeaderMenuState = (item, isOpen) => {
		item.classList.toggle("fld-open", isOpen);
		item.classList.toggle("fld-menuClosed", !isOpen);
		setHeaderMenuExpanded(item, isOpen);
	};
	const closeHeaderMenus = () => document.querySelectorAll(".fld-navItem").forEach((item) => setHeaderMenuState(item, false));
	document.querySelectorAll(".fld-subMenuSport.fld-hasSubmenu").forEach((trigger) => {
		const flyout = getHeaderFlyout(trigger);
		const closeWhenInactive = () => requestAnimationFrame(() => {
			if (trigger.matches(":hover") || flyout?.matches(":hover") || trigger.contains(document.activeElement) || flyout?.contains(document.activeElement)) return;
			setHeaderFlyoutState(trigger, false);
		});
		[trigger, flyout].filter(Boolean).forEach((element) => {
			element.addEventListener("pointerenter", () => setHeaderFlyoutState(trigger, true));
			element.addEventListener("pointerleave", closeWhenInactive);
			element.addEventListener("focusin", () => setHeaderFlyoutState(trigger, true));
			element.addEventListener("focusout", closeWhenInactive);
		});
	});
	document.querySelectorAll(".fld-navItem").forEach((item) => {
		item.addEventListener("pointerenter", () => {
			item.classList.remove("fld-menuClosed");
			setHeaderMenuExpanded(item, true);
		});
		item.addEventListener("pointerleave", () => {
			if (item.contains(document.activeElement) || item.classList.contains("fld-open")) return;
			item.classList.add("fld-menuClosed");
			setHeaderMenuExpanded(item, false);
		});
		item.addEventListener("focusin", (event) => {
			if (!item.contains(event.relatedTarget)) {
				item.classList.remove("fld-menuClosed");
				setHeaderMenuExpanded(item, true);
			} else if (!item.classList.contains("fld-menuClosed")) {
				setHeaderMenuExpanded(item, true);
			}
		});
		item.addEventListener("focusout", (event) => {
			if (item.contains(event.relatedTarget) || item.matches(":hover") || item.classList.contains("fld-open")) return;
			item.classList.add("fld-menuClosed");
			setHeaderMenuExpanded(item, false);
		});
	});
	document.addEventListener("click", (event) => {
		if (!event.target.closest(".fld-navItem")) closeHeaderMenus();
	});
	document.addEventListener("keydown", (event) => {
		if (event.key === "Escape") {
			const focusedItem = event.target.closest(".fld-navItem");
			closeHeaderMenus();
			if (focusedItem) focusedItem.querySelector(".fld-navSubmenuToggle")?.focus();
		}
	});

	// Keyboard actions: start
	document.addEventListener("keydown", (event) => {
		if (!isToggleKey(event)) {
			return;
		}

		const predictionToggle = event.target.closest(".fld-todayPredictionToggle");
		if (predictionToggle) {
			event.preventDefault();
			toggleCollapsible(predictionToggle);
			return;
		}

		const removeButton = event.target.closest(".fld-matchRemove");
		if (removeButton) {
			event.preventDefault();
			removeMatch(removeButton);
		}
	});
	// Keyboard actions: end

	// My matches initial state: start
	document.querySelectorAll(".fld-matchesList").forEach(updateMatchesCount);
	// My matches initial state: end

	// Main banner slider: start
	const mainSlider = document.getElementById("fld-mainSlider");

	if (mainSlider && typeof Swiper !== "undefined" && !mainSlider.swiper) {
		const setMainSliderHeight = () => {
			mainSlider.style.removeProperty("--main-slider-height");
			const baseHeight = window.matchMedia("(max-width: 560px)").matches ? 220 : 268;
			const slidesHeight = [...mainSlider.querySelectorAll(".fld-primeSlide")]
				.reduce((height, slide) => Math.max(height, slide.scrollHeight), baseHeight);
			mainSlider.style.setProperty("--main-slider-height", `${slidesHeight}px`);
		};

		setMainSliderHeight();

		const slider = initAutoplaySlider(mainSlider, {
			navigation: {
				prevEl: mainSlider.querySelector(".fld-sliderArrowPrev"),
				nextEl: mainSlider.querySelector(".fld-sliderArrowNext")
			}
		});

		window.addEventListener("resize", () => { setMainSliderHeight(); slider.update(); });
	}
	// Main banner slider: end

	// League statistics: Figma overall data and home/away demo data.
	const leagueStatsViews = new WeakMap();
	document.querySelectorAll(".fld-leagueStats").forEach((section) => {
		const filters = section.querySelector(".fld-leagueStatsFilters");
		const tabs = section.querySelector(".fld-leagueOverviewTabs");
		const table = section.querySelector(".fld-standingsTable");
		const list = table?.querySelector(".fld-standingsRows");
		if (!list) return;
		const tableContext = table.getAttribute("aria-label")?.replace(/\s+league table$/i, "") || "Team";
		const header = table.querySelector(".fld-standingsHeader");
		const thresholds = section.querySelector(".fld-leagueStatsThresholds");
		const legend = section.querySelector(".fld-leagueStatsLegend");
		const scorers = section.querySelector(".fld-leagueScorersTable");
		const moreButton = section.querySelector(".fld-hubShowMore");
		const state = { location: "overall", view: "table", threshold: 3.5 };
		const abbreviations = { "Man City": "MCI", Arsenal: "ARS", "Real Madrid": "RMA", Chelsea: "CHE", Tottenham: "TOT", "Aston Villa": "AVL", "West Ham": "WHU", "Nottingham Forest": "NFO", Liverpool: "LIV", Burnley: "BUR", Wolverhampton: "WOL", Sunderland: "SUN", "Leeds United": "LEE", Bournemouth: "BOU", Fulham: "FUL", Brentford: "BRE", "Crystal Palace": "CRY", Everton: "EVE" };
		list.querySelectorAll(".fld-standingsTeam").forEach((team) => {
			const name = team.querySelector("div");
			if (!name) return;
			name.classList.add("fld-leagueStatsTeamName");
			const shortName = document.createElement("div");
			shortName.className = "fld-leagueStatsTeamShort";
			shortName.textContent = abbreviations[name.textContent.trim()] || name.textContent;
			shortName.setAttribute("aria-hidden", "true");
			team.append(shortName);
		});
		let rows = [...list.children].map((row, index) => ({
			row, index, cells: row.querySelector(".fld-standingsCells"),
			overall: {
				values: [...row.querySelectorAll(".fld-standingsNumber")].map((cell) => cell.textContent),
				form: [...row.querySelectorAll(".fld-leagueStatsForm > div")].map((dot) => dot.className)
			},
			home: JSON.parse(row.dataset.statsHome), away: JSON.parse(row.dataset.statsAway),
			htft: JSON.parse(row.dataset.statsHtft), highlights: JSON.parse(row.dataset.statsHighlights)
		}));
		const cell = (text, className, role = "cell") => {
			const element = document.createElement("div");
			element.className = className;
			element.setAttribute("role", role);
			element.textContent = text;
			return element;
		};
		const render = () => {
			const { view, location, threshold } = state;
			const isHtft = view === "htft";
			const isOver = view === "over-under";
			const isScorers = view === "top-scores";
			section.dataset.statsView = view;
			thresholds.hidden = !isOver;
			legend.hidden = !isOver;
			if (filters) filters.hidden = isScorers;
			table.hidden = isScorers;
			scorers.hidden = !isScorers;
			if (isScorers) {
				if (section.matches(".fld-teamOverviewTableSection")) {
					moreButton.hidden = section.dataset.teamScorersLoaded === "true";
				}
				return;
			}
			if (section.matches(".fld-teamOverviewTableSection")) {
				moreButton.hidden = section.dataset.teamTableLoaded === "true";
			}
			const columns = isHtft ? ["P", "W/W", "W/D", "W/L", "D/W", "D/D", "D/L", "L/W", "L/D", "L/L", "Pts"] : ["P", "W", "D", "L", "G", "GD", "Pts"];
			header.replaceChildren(cell("#", "", "columnheader"), cell("Team", "standingsTeam", "columnheader"), ...columns.map((label) => {
				const column = cell(label, "standingsNumber", "columnheader");
				if (isHtft && label.includes("/")) {
					column.setAttribute("aria-label", label);
					const desktopLabel = document.createElement("div");
					desktopLabel.className = "fld-leagueStatsColumnDesktop";
					desktopLabel.textContent = label;
					desktopLabel.setAttribute("aria-hidden", "true");
					const mobileLabel = document.createElement("div");
					mobileLabel.className = "fld-leagueStatsColumnMobile";
					mobileLabel.setAttribute("aria-hidden", "true");
					label.split("/").forEach((part) => {
						const line = document.createElement("div");
						line.textContent = part;
						mobileLabel.append(line);
					});
					column.replaceChildren(desktopLabel, mobileLabel);
				}
				return column;
			}));
			if (!isHtft) header.append(cell(view === "table" ? "Form" : "Last 5", "leagueStatsFormHeader", "columnheader"));
			const ordered = location === "overall" ? rows : [...rows].sort((a, b) => b[location][6] - a[location][6] || Number(b[location][5]) - Number(a[location][5]) || Number(b[location][4].split(":")[0]) - Number(a[location][4].split(":")[0]) || a.index - b.index);
			ordered.forEach((entry, index) => {
				const { row, cells } = entry;
				while (cells.children.length > 2) cells.lastElementChild.remove();
				let values = location === "overall" ? entry.overall.values : entry[location].slice(0, 7);
				if (isHtft) values = location === "overall" ? entry.htft : entry.htft.map((value) => Math.floor(Number(value) * (location === "home" ? 0.6 : 0.4)));
				values.forEach((value, i) => {
					const number = cell(value, "standingsNumber");
					if (isHtft && entry.highlights.includes(i)) number.classList.add("fld-isHighlighted");
					cells.append(number);
				});
				row.querySelector(".fld-standingsRank").textContent = String(index + 1);
				if (!isHtft) {
					const outcomes = { W: "Win", D: "Draw", L: "Loss" };
					let classes = location === "overall" ? entry.overall.form : [...entry[location][7]].map((result) => `is${outcomes[result]}`);
					if (isOver) {
						// Demo goal totals produce the exact 3.5 pattern from the design.
						const goals = location === "away" ? [2, 1, 4, 0] : location === "home" ? [5, 2, 4, 1, 0] : [4, 2, 5, 1, 0];
						classes = goals.map((total) => total > threshold ? "isOver" : "isUnder");
					}
					if (view !== "table") classes = ["isUnknown", ...classes];
					const form = cell("", "leagueStatsForm");
					const formLabel = document.createElement("div");
					formLabel.className = "fld-leagueStatsFormLabel";
					formLabel.textContent = view === "table" ? "Form:" : "Last 5:";
					formLabel.setAttribute("aria-hidden", "true");
					form.append(formLabel);
					const labels = { isWin: "win", isDraw: "draw", isLoss: "loss", isUnknown: "no data", isOver: "over", isUnder: "under" };
					form.setAttribute("aria-label", `${location} results${isOver ? `, threshold ${threshold}` : ""}: ${classes.map((name) => labels[name]).join(", ")}`);
					classes.forEach((className) => {
						const dot = document.createElement("div");
						dot.className = className;
						dot.setAttribute("aria-hidden", "true");
						form.append(dot);
					});
					cells.append(form);
				}
				list.append(row);
			});
			table.setAttribute("aria-label", `${tableContext} ${view} statistics — ${location}${isOver ? `, threshold ${threshold}` : ""}`);
		};
		if (section.matches(".fld-teamOverviewTableSection")) {
			const originalRows = rows.slice();
			section.__teamOverviewLoadMore = () => {
				originalRows.forEach((entry) => {
					const row = entry.row.cloneNode(true);
					const index = rows.length;
					row.querySelector(".fld-standingsRank").textContent = String(index + 1);
					list.append(row);
					rows.push({ ...entry, row, index, cells: row.querySelector(".fld-standingsCells") });
				});
				section.dataset.teamTableLoaded = "true";
				render();
			};
		}
		if (filters) leagueStatsViews.set(filters, (location) => { state.location = location; render(); });
		leagueStatsViews.set(tabs, (view) => {
			if (!["table", "form", "over-under", "htft", "top-scores"].includes(view)) return;
			state.view = view;
			render();
		});
		leagueStatsViews.set(thresholds, (threshold) => { state.threshold = Number(threshold); render(); });
	});

	// League overview selection: start
	document.querySelectorAll(".fld-leagueOverviewTabs, .fld-leagueStatsFilters, .fld-leagueStatsThresholds").forEach((tabList) => {
		const tabs = [...tabList.querySelectorAll(".fld-leagueOverviewTab")];
		if (!tabs.length) return;
		const panels = [...tabList.parentElement.querySelectorAll(":scope > [data-league-panel]")];

		const selectTab = (selectedTab) => {
			leagueStatsViews.get(tabList)?.(selectedTab.dataset.statsFilter || selectedTab.dataset.statsView || selectedTab.dataset.statsThreshold || "overall");
			tabs.forEach((tab) => {
				const isActive = tab === selectedTab;
				tab.classList.toggle("fld-active", isActive);
				tab.setAttribute("aria-pressed", String(isActive));
			});
			if (selectedTab.dataset.leagueTab) {
				panels.forEach((panel) => {
					panel.hidden = panel.dataset.leaguePanel !== selectedTab.dataset.leagueTab;
				});
			}
		};
		selectTab(tabs.find((tab) => tab.classList.contains("fld-active")) || tabs[0]);
		tabs.forEach((tab) => tab.addEventListener("click", () => selectTab(tab)));
		tabList.addEventListener("keydown", (event) => {
			if (event.altKey || event.ctrlKey || event.metaKey) return;
			const index = tabs.indexOf(document.activeElement);
			if (index < 0) return;
			let nextIndex;
			if (event.key === "Home") nextIndex = 0;
			else if (event.key === "End") nextIndex = tabs.length - 1;
			else if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
				const direction = getComputedStyle(tabList).direction === "rtl" ? -1 : 1;
				const step = event.key === "ArrowRight" ? direction : -direction;
				nextIndex = (index + step + tabs.length) % tabs.length;
			} else return;
			event.preventDefault();
			selectTab(tabs[nextIndex]);
			tabs[nextIndex].focus();
		});
	});
	// League overview selection: end

	// League panels: one additional batch of demo content for the static template.
	document.querySelectorAll(".fld-leagueTabPanel").forEach((panel) => {
		const button = panel.querySelector(".fld-hubShowMore");
		const list = panel.querySelector(".fld-leagueMatches, .fld-standingsRows, .fld-newsCardGrid, .fld-todayPredictionContent");
		if (!button || !list) return;
		const items = [...list.children];
		if (!items.length) return;
		if (!list.id) list.id = `${panel.id}-items`;
		button.setAttribute("aria-controls", list.id);
		button.setAttribute("aria-expanded", "false");
		button.addEventListener("click", () => {
			if (button.hidden) return;
			const batch = document.createDocumentFragment();
			items.forEach((item, index) => {
				const copy = item.cloneNode(true);
				const rank = copy.querySelector(".fld-standingsRank");
				if (rank) rank.textContent = String(items.length + index + 1);
				batch.append(copy);
			});
			const firstItem = batch.firstElementChild;
			list.append(batch);
			button.setAttribute("aria-expanded", "true");
			if (document.activeElement === button) {
				const link = firstItem.matches("a[href]") ? firstItem : firstItem.querySelector("a[href]");
				link?.focus({ preventScroll: true });
			}
			button.hidden = true;
		}, { once: true });
	});

	// Sports tabs horizontal scroller: start
	document.querySelectorAll(".fld-sportsScroller").forEach((sportsScroller) => {
		const track = sportsScroller.querySelector(".fld-sportsScrollerTrack");
		const nextButton = sportsScroller.querySelector(".fld-sportsScrollNext");
		const prevButton = sportsScroller.querySelector(".fld-sportsScrollPrev");
		if (!track) {
			return;
		}

		const updateScrollControls = () => {
			const canScroll = track.scrollWidth > track.clientWidth + 2;
			const hasPrevious = track.scrollLeft > 2;
			const hasNext = track.scrollLeft + track.clientWidth < track.scrollWidth - 2;
			sportsScroller.classList.toggle("fld-canScrollPrev", canScroll && hasPrevious);
			sportsScroller.classList.toggle("fld-canScrollNext", canScroll && hasNext);
		};

		updateScrollControls();
		track.addEventListener("scroll", updateScrollControls);
		window.addEventListener("resize", updateScrollControls);
		const scrollTrack = (direction) => track.scrollBy({ left: track.clientWidth * direction, behavior: "smooth" });
		nextButton?.addEventListener("click", () => scrollTrack(1));
		prevButton?.addEventListener("click", () => scrollTrack(-1));

		let dragStart = null;
		let suppressTabClick = false;
		let suppressResetTimer;
		const stopDragging = () => {
			if (!dragStart) return;
			track.classList.remove("fld-isDragging");
			dragStart = null;
			clearTimeout(suppressResetTimer);
			suppressResetTimer = setTimeout(() => { suppressTabClick = false; }, 0);
			window.removeEventListener("pointermove", dragTrack);
			window.removeEventListener("pointerup", stopDragging);
			window.removeEventListener("pointercancel", stopDragging);
		};
		const dragTrack = (event) => {
			if (!dragStart || event.pointerId !== dragStart.pointerId) return;
			const distance = event.clientX - dragStart.x;
			if (Math.abs(distance) > 5) {
				track.classList.add("fld-isDragging");
				suppressTabClick = true;
			}
			if (!suppressTabClick) return;
			event.preventDefault();
			track.scrollLeft = dragStart.scrollLeft - distance;
		};
		track.addEventListener("pointerdown", (event) => {
			clearTimeout(suppressResetTimer);
			suppressTabClick = false;
			if (event.pointerType !== "mouse" || event.button !== 0 || track.scrollWidth <= track.clientWidth + 2) return;
			dragStart = { pointerId: event.pointerId, x: event.clientX, scrollLeft: track.scrollLeft };
			window.addEventListener("pointermove", dragTrack);
			window.addEventListener("pointerup", stopDragging);
			window.addEventListener("pointercancel", stopDragging);
		});
		track.addEventListener("click", (event) => {
			if (!suppressTabClick || event.detail === 0) return;
			event.preventDefault();
			event.stopImmediatePropagation();
			suppressTabClick = false;
		}, true);
		let wheelEndTimer;
		track.addEventListener("wheel", (event) => {
			if (event.ctrlKey || Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;
			const maxScroll = track.scrollWidth - track.clientWidth;
			if (maxScroll <= 2) return;
			const isRtl = getComputedStyle(track).direction === "rtl";
			const offset = isRtl ? -track.scrollLeft : track.scrollLeft;
			if ((event.deltaY < 0 && offset <= 0) || (event.deltaY > 0 && offset >= maxScroll)) return;
			event.preventDefault();
			track.classList.add("fld-isWheelScrolling");
			const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? track.clientWidth : 1);
			track.scrollLeft += isRtl ? -delta : delta;
			clearTimeout(wheelEndTimer);
			wheelEndTimer = setTimeout(() => track.classList.remove("fld-isWheelScrolling"), 120);
		}, { passive: false });

		if (!sportsScroller.closest("[data-independent-slider]")) {
			track.addEventListener("click", (event) => {
				const selectedTab = event.target.closest(".fld-sportTab");
				if (selectedTab) {
					track.querySelectorAll(".fld-sportTab").forEach((tab) => tab.classList.toggle("fld-active", tab === selectedTab));
					const newsCards = sportsScroller.closest(".fld-latestNews")?.querySelector(".fld-newsCards");
					const newsFilter = selectedTab.dataset.newsFilter;
					if (newsCards && newsFilter) {
						newsCards.querySelectorAll("[data-news-sport]").forEach((card) => {
							card.hidden = newsFilter !== "all" && card.dataset.newsSport !== newsFilter;
						});
					}
				}
			});
		}
	});
	// Sports tabs horizontal scroller: end

	// Hub prediction filters: start
	document.querySelectorAll(".fld-hubShowMore").forEach((button) => {
		if (button.closest(".fld-leagueTabPanel")) return;
		button.addEventListener("click", () => {
			const group = button.closest(".fld-todayPredictionGroup");
			if (!group) return;
			const standings = group?.querySelector(".fld-standingsContent");
			if (standings) {
				const hiddenRows = [...standings.querySelectorAll(".fld-standingsRow[hidden]")];
				hiddenRows.forEach((row) => { row.hidden = false; });
				button.setAttribute("aria-expanded", "true");
				if (document.activeElement === button) hiddenRows[0]?.focus({ preventScroll: true });
				button.hidden = true;
				return;
			}
			const selectedFilter = group?.closest(".fld-topTodaySection")?.querySelector(".fld-hubDateFilters button.fld-active");
			const selectedDate = selectedFilter?.dataset.predictionFilter || "all";
			const hiddenRows = [...(group?.querySelectorAll(".fld-todayPredictionRow.fld-isLoadMoreHidden") || [])];
			const rowsToReveal = hiddenRows.filter((row) => selectedDate === "all" || row.dataset.predictionDate === selectedDate);

			rowsToReveal.forEach((row) => {
				row.classList.remove("fld-isLoadMoreHidden");
				row.hidden = false;
				const item = row.closest(".fld-todayPredictionItem");
				if (item) {
					item.hidden = false;
				}
			});
			button.hidden = !hiddenRows.some((row) =>
				!rowsToReveal.includes(row) &&
				(selectedDate === "all" || row.dataset.predictionDate === selectedDate),
			);
		});
	});

	document.querySelectorAll(".fld-hubDateFilters").forEach((filters) => {
		const topTodaySection = filters.closest(".fld-topTodaySection");
		const predictionGroups = [...(topTodaySection?.querySelectorAll(".fld-todayPredictionGroups > .fld-todayPredictionGroup") || [])];
		const sportsTrack = topTodaySection?.querySelector(".fld-sportsScrollerTrack");
		const dateFilterButtons = [...filters.querySelectorAll("button[data-prediction-filter]")];
		let selectedSport = "all";

		predictionGroups.forEach((group) => {
			group.dataset.hubDefaultOpen = group.classList.contains("fld-open") ? "true" : "false";
		});

		const applyHubFilters = () => {
			const selectedDate = filters.querySelector("button.fld-active")?.dataset.predictionFilter || "all";
			const dateCounts = new Map(dateFilterButtons.map((button) => [button.dataset.predictionFilter, 0]));

			predictionGroups.forEach((group) => {
				const rows = [...group.querySelectorAll(".fld-todayPredictionRow")];
				let visibleRows = 0;
				const groupSport = group.querySelector(".fld-predictionSportName")?.textContent.trim().toLocaleLowerCase();
				const matchesSport = selectedSport === "all" || groupSport === selectedSport;

				rows.forEach((row) => {
					const isVisible = selectedDate === "all" || row.dataset.predictionDate === selectedDate;
					row.hidden = !isVisible || row.classList.contains("fld-isLoadMoreHidden");
					const item = row.closest(".fld-todayPredictionItem");
					if (item) {
						item.hidden = row.hidden;
					}
					visibleRows += Number(isVisible);
					if (matchesSport) {
						dateCounts.set("all", (dateCounts.get("all") || 0) + 1);
						if (dateCounts.has(row.dataset.predictionDate)) {
							dateCounts.set(row.dataset.predictionDate, dateCounts.get(row.dataset.predictionDate) + 1);
						}
					}
				});

				const showMoreButton = group.querySelector(".fld-hubShowMore");
				if (showMoreButton) {
					const hasMoreForFilter = rows.some((row) =>
						row.classList.contains("fld-isLoadMoreHidden") &&
						(selectedDate === "all" || row.dataset.predictionDate === selectedDate),
					);
					showMoreButton.hidden = !hasMoreForFilter;
				}

				group.hidden = !matchesSport || (selectedDate !== "all" && visibleRows === 0);
				const toggle = group.querySelector(".fld-todayPredictionToggle");
				const content = group.querySelector(".fld-todayPredictionContent");
				const shouldOpen = selectedSport !== "all" && matchesSport
					? true
					: selectedDate === "all"
						? group.dataset.hubDefaultOpen === "true"
						: visibleRows > 0;

				if (!group.hidden && group.classList.contains("fld-open") !== shouldOpen) {
					setDisclosureState(toggle, group, content, shouldOpen);
				}

				const countLabel = group.querySelector(".fld-todayPredictionToggle strong b");
				if (countLabel) {
					const allMatches = Number(countLabel.dataset.allMatches || rows.length);
					const matchCount = selectedDate === "all" ? allMatches : visibleRows;
					countLabel.textContent = selectedDate === "all"
						? `${allMatches} ${allMatches === 1 ? "match" : "matches"}`
						: `${matchCount} ${matchCount === 1 ? "match" : "matches"}`;
				}
			});

			dateFilterButtons.forEach((button) => {
				const count = button.querySelector(".fld-hubDateFilterCount");
				if (count) {
					count.textContent = String(dateCounts.get(button.dataset.predictionFilter) || 0);
				}
			});
		};

		filters.addEventListener("click", (event) => {
			const selectedFilter = event.target.closest("button[data-prediction-filter]");
			if (!selectedFilter) {
				return;
			}

			filters.querySelectorAll("button").forEach((filter) => {
				const isActive = filter === selectedFilter;
				filter.classList.toggle("fld-active", isActive);
				filter.setAttribute("aria-selected", isActive ? "true" : "false");
			});
			applyHubFilters();
		});

		sportsTrack?.addEventListener("click", (event) => {
			const selectedTab = event.target.closest(".fld-sportTab");
			if (!selectedTab) {
				return;
			}

			const sportName = selectedTab.textContent.trim().replace(/\s+/g, " ").toLocaleLowerCase();
			selectedSport = sportName === "top matches" ? "all" : sportName;
			applyHubFilters();
		});

		applyHubFilters();
	});
	// Hub prediction filters: end

	// Single prediction: local demo history filters, disclosure and voting.
	document.querySelectorAll(".fld-singlePredictionSection").forEach((section) => {
		const rows = [...section.querySelectorAll("[data-single-row]")];
		const filters = [...section.querySelectorAll("[data-single-filter]")];
		const filterTriggers = [...section.querySelectorAll("[data-single-filter-trigger]")];
		const more = section.querySelector("[data-single-more]");
		const state = { venue: "overall", tournament: "all", expanded: false };
		const closeFilterMenus = (restoreFocus = false) => {
			const activeTrigger = restoreFocus ? filterTriggers.find((trigger) => trigger.getAttribute("aria-expanded") === "true") : null;
			filterTriggers.forEach((trigger) => {
				trigger.setAttribute("aria-expanded", "false");
				const menu = document.getElementById(trigger.getAttribute("aria-controls"));
				if (menu) menu.hidden = true;
			});
			activeTrigger?.focus();
		};
		const renderHistory = () => {
			const matching = rows.filter((row) => (state.venue === "overall" || row.dataset.venue === state.venue) && (state.tournament === "all" || row.dataset.tournament === state.tournament));
			rows.forEach((row) => { row.hidden = !matching.includes(row) || (!state.expanded && matching.indexOf(row) >= 3); });
			if (more) {
				more.hidden = state.expanded || matching.length <= 3;
				more.setAttribute("aria-expanded", String(state.expanded));
			}
		};
		filterTriggers.forEach((trigger) => trigger.addEventListener("click", () => {
			const menu = document.getElementById(trigger.getAttribute("aria-controls"));
			if (!menu) return;
			const shouldOpen = menu.hidden;
			closeFilterMenus();
			if (shouldOpen) {
				menu.hidden = false;
				trigger.setAttribute("aria-expanded", "true");
			}
		}));
		filters.forEach((filter) => filter.addEventListener("change", () => {
			if (!filter.checked) return;
			const filterName = filter.dataset.singleFilter;
			state[filterName] = filter.value;
			state.expanded = false;
			filters.filter((other) => other.dataset.singleFilter === filterName).forEach((other) => { other.checked = other.value === filter.value; });
			const selectedLabel = filter.closest(".fld-matchFilterOption")?.querySelector(".fld-matchFilterOptionLabel")?.textContent.trim() || filter.value;
			filterTriggers.filter((trigger) => trigger.dataset.singleFilterTrigger === filterName).forEach((trigger) => {
				const label = trigger.querySelector("span");
				if (label) label.textContent = selectedLabel;
			});
			closeFilterMenus(true);
			renderHistory();
		}));
		document.addEventListener("click", (event) => {
			if (!section.contains(event.target) || !event.target.closest(".fld-singleFilter")) closeFilterMenus();
		});
		document.addEventListener("keydown", (event) => {
			if (event.key === "Escape" && filterTriggers.some((trigger) => trigger.getAttribute("aria-expanded") === "true")) {
				closeFilterMenus(true);
			}
		});
		more?.addEventListener("click", () => {
			const next = rows.find((row) => row.hidden && (state.venue === "overall" || row.dataset.venue === state.venue) && (state.tournament === "all" || row.dataset.tournament === state.tournament));
			state.expanded = true;
			renderHistory();
			if (document.activeElement === more && next) {
				next.tabIndex = -1;
				next.focus({ preventScroll: true });
			}
		});
		section.querySelectorAll(".fld-singleTrendToggle").forEach((toggle) => toggle.addEventListener("click", () => {
			const group = toggle.closest(".fld-singleTrendGroup");
			const content = document.getElementById(toggle.getAttribute("aria-controls"));
			if (!group || !content) {
				return;
			}

			const isOpen = toggle.getAttribute("aria-expanded") !== "true";
			setDisclosureState(toggle, group, content, isOpen, { display: "flex" });
		}));
		section.querySelector("[data-single-trends-more]")?.addEventListener("click", (event) => {
			section.querySelectorAll(".fld-singleTrendToggle[aria-expanded='false']").forEach((toggle) => toggle.click());
			section.querySelector(".fld-singleTrendToggle")?.focus({ preventScroll: true });
			event.currentTarget.hidden = true;
		});
		section.querySelectorAll(".fld-singleVoteBlock").forEach((voteBlock) => {
			const buttons = [...voteBlock.querySelectorAll(".fld-singleVote button")];
			const choices = voteBlock.querySelector(".fld-singleVote");
			const thanks = voteBlock.querySelector(".fld-singleVoteThanks");
			buttons.forEach((button) => button.addEventListener("click", () => {
				buttons.forEach((other) => other.setAttribute("aria-pressed", String(other === button)));
				if (choices && thanks) {
					choices.hidden = true;
					thanks.hidden = false;
				}
			}));
		});
	});
	document.querySelectorAll(".fld-singleArticleNav").forEach((nav) => nav.addEventListener("click", (event) => {
		const link = event.target.closest("a");
		if (!link || !nav.contains(link)) return;
		const targetId = decodeURIComponent(link.hash.slice(1));
		const target = document.getElementById(targetId);
		if (!target) return;

		event.preventDefault();
		nav.querySelectorAll("a").forEach((item) => {
			item.classList.toggle("fld-active", item === link);
			if (item === link) item.setAttribute("aria-current", "location");
			else item.removeAttribute("aria-current");
		});

		const stickyHeaderHeight = document.querySelector(".fld-homeHeader")?.getBoundingClientRect().height || 0;
		const targetTop = window.scrollY + target.getBoundingClientRect().top - stickyHeaderHeight - 15;
		window.scrollTo({ top: targetTop, behavior: "smooth" });
		if (window.location.hash !== link.hash) window.history.pushState(null, "", link.hash);
	}));
	document.querySelectorAll(".fld-singleSquadGroup").forEach((group) => {
		const headerStats = group.querySelector(".fld-singleSquadHeader .fld-singleSquadStatsGroup");
		if (!headerStats) {
			return;
		}

		group.querySelectorAll(".fld-singleSquadRow .fld-singleSquadStatsGroup").forEach((stats) => {
			if (stats.querySelector(".fld-singleSquadMobileStatsLabels")) {
				return;
			}

			const labels = document.createElement("div");
			labels.className = "fld-singleSquadMobileStatsLabels";
			labels.setAttribute("aria-hidden", "true");
			headerStats.querySelectorAll(":scope > [role='columnheader']").forEach((header) => {
				const label = header.cloneNode(true);
				label.removeAttribute("role");
				label.classList.add("fld-singleSquadMobileStatsLabel");
				labels.append(label);
			});
			stats.prepend(labels);
		});
	});
	document.querySelectorAll(".fld-authorProfileTabs").forEach((nav) => {
		const tabs = [...nav.querySelectorAll("[data-author-tab]")];
		const panels = tabs.map((tab) => document.getElementById(tab.getAttribute("aria-controls"))).filter(Boolean);
		if (!tabs.length || !panels.length) return;
		const activateTab = (selectedTab, moveFocus = false) => {
			tabs.forEach((tab) => {
				const isActive = tab === selectedTab;
				tab.classList.toggle("fld-active", isActive);
				tab.setAttribute("aria-selected", String(isActive));
				tab.tabIndex = isActive ? 0 : -1;
			});
			panels.forEach((panel) => { panel.hidden = panel.id !== selectedTab.getAttribute("aria-controls"); });
			if (moveFocus) selectedTab.focus();
		};
		nav.addEventListener("click", (event) => {
			const tab = event.target.closest("[data-author-tab]");
			if (tab && nav.contains(tab)) activateTab(tab);
		});
		nav.addEventListener("keydown", (event) => {
			const currentIndex = tabs.indexOf(event.target.closest("[data-author-tab]"));
			if (currentIndex < 0) return;
			const isRtl = getComputedStyle(nav).direction === "rtl";
			let nextIndex = currentIndex;
			if (event.key === "ArrowRight") nextIndex = (currentIndex + (isRtl ? -1 : 1) + tabs.length) % tabs.length;
			else if (event.key === "ArrowLeft") nextIndex = (currentIndex + (isRtl ? 1 : -1) + tabs.length) % tabs.length;
			else if (event.key === "Home") nextIndex = 0;
			else if (event.key === "End") nextIndex = tabs.length - 1;
			else return;
			event.preventDefault();
			activateTab(tabs[nextIndex], true);
		});
		activateTab(tabs.find((tab) => tab.classList.contains("fld-active")) || tabs[0]);
	});
	document.querySelectorAll(".fld-authorNewsSection").forEach((section) => {
		const button = section.querySelector(".fld-hubShowMore");
		const grid = section.querySelector(".fld-newsCardGrid");
		if (!button || !grid) return;
		if (!grid.id) grid.id = "fld-author-news-cards";
		button.setAttribute("aria-controls", grid.id);
		button.setAttribute("aria-expanded", "false");
		button.addEventListener("click", () => {
			const cards = [...grid.children];
			const batch = document.createDocumentFragment();
			cards.forEach((card) => batch.append(card.cloneNode(true)));
			grid.append(batch);
			button.setAttribute("aria-expanded", "true");
			button.hidden = true;
		});
	});
	document.querySelectorAll(".fld-sportsWritersSection").forEach((section) => {
		const button = section.querySelector(".fld-sportsWritersShowMore");
		const list = section.querySelector(".fld-sportsWritersList");
		if (!button || !list) return;
		button.setAttribute("aria-controls", list.id);
		button.setAttribute("aria-expanded", "false");
		button.addEventListener("click", () => {
			const originals = [...list.children];
			const batch = document.createDocumentFragment();
			originals.forEach((card) => batch.append(card.cloneNode(true)));
			list.append(batch);
			button.setAttribute("aria-expanded", "true");
			button.hidden = true;
		});
	});
	document.querySelectorAll(".fld-teamOverviewNav").forEach((nav) => {
		const tabs = [...nav.querySelectorAll("[data-team-tab]")];
		const section = nav.closest(".fld-teamOverviewSection");
		const panel = section?.parentElement.querySelector(':scope > [data-team-panel="overview"]');
		const content = panel?.querySelector(":scope > .fld-teamOverviewContent");
		const contentSections = content ? [...content.querySelectorAll(":scope > .fld-teamOverviewDataSection")] : [];
		if (!tabs.length || !panel || !contentSections.length) return;

		const sectionsByTab = {
			news: ["teamOverviewNews"],
			results: ["teamOverviewResults"],
			calendar: ["teamOverviewSchedule"],
			table: ["teamOverviewTableSection"],
			transfers: ["teamOverviewTransfers"],
			squad: ["teamOverviewSquad"],
		};
		const squadSection = panel.querySelector(".fld-teamOverviewSquad");
		const squadFilters = squadSection ? [...squadSection.querySelectorAll("[data-squad-filter]")] : [];
		const applySquadFilter = (filter = "all") => {
			squadFilters.forEach((button) => {
				const isActive = button.dataset.squadFilter === filter;
				button.classList.toggle("fld-active", isActive);
				button.setAttribute("aria-pressed", String(isActive));
			});
			squadSection?.querySelectorAll("[data-squad-competition]").forEach((group) => {
				group.hidden = filter !== "all" && group.dataset.squadCompetition !== filter;
			});
		};
		squadFilters.forEach((button) => {
			button.addEventListener("click", () => applySquadFilter(button.dataset.squadFilter));
		});
		const transferSection = panel.querySelector(".fld-teamOverviewTransfers");
		const transferFilters = transferSection ? [...transferSection.querySelectorAll("[data-transfer-filter]")] : [];
		let activeTransferFilter = "overall";
		const applyTransferFilter = (filter = activeTransferFilter) => {
			activeTransferFilter = filter;
			transferFilters.forEach((button) => {
				const isActive = button.dataset.transferFilter === activeTransferFilter;
				button.classList.toggle("fld-active", isActive);
				button.setAttribute("aria-pressed", String(isActive));
			});
			transferSection?.querySelectorAll(".fld-teamTransferRow").forEach((row) => {
				row.hidden = activeTransferFilter !== "overall" && row.dataset.transferDirection !== activeTransferFilter;
			});
		};
		transferFilters.forEach((button) => {
			button.addEventListener("click", () => applyTransferFilter(button.dataset.transferFilter));
		});
		const activateTab = (selectedTab, moveFocus = false) => {
			const tabName = selectedTab.dataset.teamTab;
			const visibleSections = tabName === "overview"
				? contentSections.filter((dataSection) => !dataSection.matches(".fld-teamOverviewSquad"))
				: contentSections.filter((dataSection) => (sectionsByTab[tabName] || []).some((className) => dataSection.classList.contains(className)));

			tabs.forEach((tab) => {
				const isActive = tab === selectedTab;
				tab.classList.toggle("fld-active", isActive);
				tab.setAttribute("aria-selected", String(isActive));
				tab.tabIndex = isActive ? 0 : -1;
			});
			panel.setAttribute("aria-labelledby", selectedTab.id);
			panel.classList.toggle("fld-teamOverviewSecondaryTab", ["fld-news", "fld-results", "fld-calendar", "fld-table", "fld-transfers"].includes(tabName));
			contentSections.forEach((dataSection) => {
				dataSection.hidden = !visibleSections.includes(dataSection);
			});
			if (moveFocus) selectedTab.focus();
		};

		nav.addEventListener("click", (event) => {
			const selectedTab = event.target.closest("[data-team-tab]");
			if (selectedTab && nav.contains(selectedTab)) activateTab(selectedTab);
		});
		panel.querySelectorAll(".fld-hubShowMore").forEach((button) => {
			button.addEventListener("click", () => {
				const dataSection = button.closest(".fld-teamOverviewDataSection");
				if (!dataSection) return;
				if (dataSection.matches(".fld-teamOverviewTableSection")) {
					if (dataSection.dataset.statsView === "top-scores") {
						const scorerRows = dataSection.querySelector(".fld-leagueScorersTable .fld-standingsRows");
						const originals = scorerRows ? [...scorerRows.children] : [];
						originals.forEach((row, index) => {
							const copy = row.cloneNode(true);
							copy.querySelector(".fld-standingsRank").textContent = String(originals.length + index + 1);
							scorerRows.append(copy);
						});
						dataSection.dataset.teamScorersLoaded = "true";
					} else {
						dataSection.__teamOverviewLoadMore?.();
					}
				} else {
					const lists = dataSection.matches(".fld-teamOverviewSchedule, .fld-teamOverviewResults")
						? [...dataSection.querySelectorAll(".fld-leagueRound .fld-leagueMatches")]
						: [dataSection.querySelector(".fld-newsCardGrid, .fld-teamTransferTable")].filter(Boolean);
					lists.forEach((list) => {
						const originals = [...list.children].filter((item) => !item.classList.contains("fld-teamTransferHeader"));
						originals.forEach((item) => list.append(item.cloneNode(true)));
					});
					if (dataSection.matches(".fld-teamOverviewTransfers")) applyTransferFilter();
				}
				button.setAttribute("aria-expanded", "true");
				button.hidden = true;
			});
		});
		nav.addEventListener("keydown", (event) => {
			const currentIndex = tabs.indexOf(event.target.closest("[data-team-tab]"));
			if (currentIndex < 0) return;
			const isRtl = getComputedStyle(nav).direction === "rtl";
			let nextIndex = currentIndex;
			if (event.key === "ArrowRight") nextIndex = (currentIndex + (isRtl ? -1 : 1) + tabs.length) % tabs.length;
			else if (event.key === "ArrowLeft") nextIndex = (currentIndex + (isRtl ? 1 : -1) + tabs.length) % tabs.length;
			else if (event.key === "Home") nextIndex = 0;
			else if (event.key === "End") nextIndex = tabs.length - 1;
			else return;
			event.preventDefault();
			activateTab(tabs[nextIndex], true);
		});
		activateTab(tabs.find((tab) => tab.classList.contains("fld-active")) || tabs[0]);
	});
	document.querySelectorAll(".fld-singleMatchNav").forEach((nav) => {
		const tabs = [...nav.querySelectorAll("[role='tab']")];
		const predictionPanel = document.getElementById("fld-single-match-panel-prediction");
		const squadPanel = document.getElementById("fld-single-match-panel-squad");
		const predictionSections = predictionPanel ? [...predictionPanel.querySelectorAll(":scope > section")] : [];
		if (!predictionPanel || !squadPanel || !tabs.length) {
			return;
		}

		const activateTab = (selectedTab, moveFocus = false) => {
			const isSquad = selectedTab.dataset.singleNav === "squad";
			const isStats = selectedTab.dataset.singleNav === "stats";
			tabs.forEach((tab) => {
				const isActive = tab === selectedTab;
				tab.classList.toggle("fld-active", isActive);
				tab.setAttribute("aria-selected", String(isActive));
				tab.tabIndex = isActive ? 0 : -1;
				if (isActive) {
					predictionPanel.setAttribute("aria-labelledby", tab.id);
				}
			});
			predictionPanel.hidden = isSquad;
			squadPanel.hidden = !isSquad;
			predictionSections.forEach((section) => {
				section.hidden = isStats && section.id !== "single-h2h";
			});
			if (moveFocus) {
				selectedTab.focus();
			}
		};

		nav.addEventListener("click", (event) => {
			const selectedTab = event.target.closest("[role='tab']");
			if (selectedTab && nav.contains(selectedTab)) {
				activateTab(selectedTab);
			}
		});
		nav.addEventListener("keydown", (event) => {
			const currentIndex = tabs.indexOf(event.target.closest("[role='tab']"));
			if (currentIndex < 0) {
				return;
			}

			const isRtl = getComputedStyle(nav).direction === "rtl";
			let nextIndex = currentIndex;
			if (event.key === "ArrowRight") {
				nextIndex = (currentIndex + (isRtl ? -1 : 1) + tabs.length) % tabs.length;
			} else if (event.key === "ArrowLeft") {
				nextIndex = (currentIndex + (isRtl ? 1 : -1) + tabs.length) % tabs.length;
			} else if (event.key === "Home") {
				nextIndex = 0;
			} else if (event.key === "End") {
				nextIndex = tabs.length - 1;
			} else {
				return;
			}

			event.preventDefault();
			activateTab(tabs[nextIndex], true);
		});
	});
	// Single prediction: end.

	// Match overview tabs: start
	document.querySelectorAll(".fld-matchOverviewTabs").forEach((tabs) => {
		tabs.addEventListener("click", (event) => {
			const selectedTab = event.target.closest("button[role='tab']");
			if (!selectedTab) {
				return;
			}

			tabs.querySelectorAll("button[role='tab']").forEach((tab) => {
				const isActive = tab === selectedTab;
				tab.classList.toggle("fld-active", isActive);
				tab.setAttribute("aria-selected", isActive ? "true" : "false");
			});
		});
	});
	// Match overview tabs: end

	// Head-to-head history: start
	document.querySelectorAll(".fld-headToHeadMore").forEach((button) => {
		button.addEventListener("click", () => {
			const hiddenMatches = button.closest(".fld-headToHeadStats, .fld-matchResults")?.querySelectorAll(".fld-headToHeadMatch.fld-isHidden");
			if (!hiddenMatches?.length) {
				return;
			}

			hiddenMatches.forEach((match) => match.classList.remove("fld-isHidden"));
			button.hidden = true;
		});
	});
	// Head-to-head history: end

	// Top today predictions slider: start
	const topTodaySliderElement = document.getElementById("fld-topTodaySlider");
	const topTodaySection = topTodaySliderElement?.closest(".fld-topTodaySection");
	if (topTodaySliderElement && typeof Swiper !== "undefined" && !topTodaySliderElement.swiper) {
		if (topTodaySection?.hasAttribute("data-independent-slider")) {
			initAutoplaySlider(topTodaySliderElement, {
				pagination: { el: topTodaySection.querySelector(".fld-topTodayPagination"), clickable: true },
				navigation: {
					prevEl: topTodaySection.querySelector(".fld-topTodaySliderPrev"),
					nextEl: topTodaySection.querySelector(".fld-topTodaySliderNext")
				}
			});
		} else {
			const sportTabs = [...document.querySelectorAll(".fld-sportsScrollerTrack .fld-sportTab")];
			const updateActiveSportTab = (slideIndex) => {
				const activeTab = sportTabs[slideIndex];
				if (!activeTab) {
					return;
				}

				sportTabs.forEach((tab) => tab.classList.toggle("fld-active", tab === activeTab));
				activeTab.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
			};

			const topTodaySlider = new Swiper("#fld-topTodaySlider", {
				slidesPerView: 1,
				loop: true,
				speed: 500,
				...(topTodaySection ? { pagination: { el: ".fld-topTodayPagination", clickable: true } } : {}),
				navigation: {
					prevEl: ".fld-topTodaySliderPrev",
					nextEl: ".fld-topTodaySliderNext"
				}
			});

			topTodaySlider.on("slideChange", () => updateActiveSportTab(topTodaySlider.realIndex));

			sportTabs.forEach((sportTab, index) => {
				sportTab.addEventListener("click", () => topTodaySlider.slideToLoop(index));
			});
		}
	}

	topTodaySection?.addEventListener("click", (event) => {
		const favorite = event.target.closest(".fld-topTodayFavorite");
		if (!favorite) {
			return;
		}

		const isFavorite = favorite.getAttribute("aria-pressed") !== "true";
		const slideIndex = favorite.closest(".swiper-slide")?.dataset.swiperSlideIndex;
		const favorites = slideIndex === undefined
			? [favorite]
			: topTodaySliderElement.querySelectorAll(`.swiper-slide[data-swiper-slide-index="${slideIndex}"] .fld-topTodayFavorite`);
		favorites.forEach((button) => {
			button.setAttribute("aria-pressed", String(isFavorite));
			button.setAttribute("aria-label", isFavorite ? "Remove match from favorites" : "Add match to favorites");
		});
	});
	// Top today predictions slider: end

	// Search results page: local demo filtering and remaining news.
	document.querySelectorAll(".fld-searchResultsSection").forEach((section) => {
		const input = section.querySelector("[data-results-input]");
		const groups = [...section.querySelectorAll("[data-results-group]")];
		const more = section.querySelector("[data-results-more]");
		const empty = section.querySelector("[data-results-empty]");
		const summary = section.querySelector(".fld-searchResultsSummary");
		const originals = [...section.querySelectorAll("[data-results-highlight]")].map((node) => ({ node, text: node.textContent }));
		let newsLimit = 10;
		const highlight = (query) => originals.forEach(({ node, text }) => {
			node.replaceChildren();
			let start = 0;
			let index = query ? text.toLocaleLowerCase().indexOf(query) : -1;
			while (index >= 0) {
				node.append(document.createTextNode(text.slice(start, index)));
				const match = document.createElement("div");
				match.className = "fld-searchHighlight";
				match.textContent = text.slice(index, index + query.length);
				node.append(match);
				start = index + query.length;
				index = text.toLocaleLowerCase().indexOf(query, start);
			}
			node.append(document.createTextNode(text.slice(start)));
		});
		const render = () => {
			const value = input.value.trim();
			const query = value.toLocaleLowerCase();
			let total = 0;
			groups.forEach((group) => {
				const items = [...group.querySelectorAll("[data-results-item]")];
				const matching = items.filter((item) => query.length > 0 && item.dataset.resultsText.toLocaleLowerCase().includes(query));
				items.forEach((item) => {
					item.dataset.resultsMatch = String(matching.includes(item));
					item.hidden = !matching.includes(item);
				});
				const news = matching.filter((item) => item.hasAttribute("data-results-news"));
				news.forEach((item, index) => { item.hidden = index >= newsLimit; });
				if (items.some((item) => item.hasAttribute("data-results-news"))) {
					const remaining = Math.max(0, news.length - newsLimit);
					more.hidden = remaining === 0;
					more.textContent = `Show More News (${remaining})`;
				}
				group.querySelector("[data-results-count]").textContent = matching.length;
				group.hidden = matching.length === 0;
				total += matching.length;
			});
			summary.replaceChildren(document.createTextNode(`${total} ${total === 1 ? "result" : "results"}${value ? " for “" : ""}`));
			if (value) {
				const queryLabel = document.createElement("div");
				queryLabel.className = "fld-searchHighlight";
				queryLabel.textContent = value;
				summary.append(queryLabel, document.createTextNode("”"));
			}
			empty.querySelector("[data-results-empty-query]").textContent = value;
			empty.hidden = total !== 0;
			highlight(query);
		};
		input.addEventListener("input", () => { newsLimit = 10; more.setAttribute("aria-expanded", "false"); render(); });
		section.querySelectorAll("[data-results-popular]").forEach((button) => {
			button.addEventListener("click", () => {
				input.value = button.dataset.resultsPopular;
				input.dispatchEvent(new Event("input"));
				input.focus();
			});
		});
		section.querySelector("[data-results-clear]").addEventListener("click", () => {
			input.value = "";
			input.dispatchEvent(new Event("input"));
			input.focus();
		});
		more.addEventListener("click", () => {
			const remaining = [...section.querySelectorAll("[data-results-news][hidden]")].filter((item) => item.dataset.resultsMatch !== "false");
			remaining.forEach((item) => { item.hidden = false; });
			newsLimit = 22;
			more.setAttribute("aria-expanded", "true");
			if (document.activeElement === more) remaining[0]?.focus({ preventScroll: true });
			more.hidden = true;
		});
		render();
	});

	// Header search: start
	if (headerSearch && searchButton && searchPanel && siteSearchInput) {
		const results = searchPanel.querySelector(".fld-searchResults");
		const footer = searchPanel.querySelector(".fld-searchResultsFooter");
		const count = searchPanel.querySelector(".fld-searchMatchCount");
		const empty = searchPanel.querySelector(".fld-searchEmpty");
		const closeSearch = () => {
			headerSearch.classList.remove("fld-open");
			searchButton.setAttribute("aria-expanded", "false");
			searchPanel.setAttribute("aria-hidden", "true");
			siteSearchInput.value = "";
			filterSearchResults();
		};

		const filterSearchResults = () => {
			const query = siteSearchInput.value.trim().toLocaleLowerCase();
			headerSearch.classList.toggle("fld-hasQuery", query.length > 0);
			let matchesCount = 0;
			searchPanel.querySelectorAll("[data-search-group]").forEach((group) => {
				let hasVisibleItem = false;
				group.querySelectorAll(".fld-searchResultItem").forEach((item) => {
					const matches = query.length > 0 && item.dataset.search.includes(query);
					item.hidden = !matches;
					if (matches) {
						hasVisibleItem = true;
						matchesCount += 1;
					}
				});
				group.hidden = !hasVisibleItem;
			});
			const hasResults = matchesCount > 0;
			const hasQuery = query.length > 0;
			const isVisible = hasQuery && headerSearch.classList.contains("fld-open");
			headerSearch.classList.toggle("fld-hasResults", hasResults);
			searchPanel.classList.toggle("fld-isEmpty", hasQuery && !hasResults);
			results.hidden = !hasResults;
			footer.hidden = !hasResults;
			empty.hidden = !hasQuery || hasResults;
			count.textContent = `${matchesCount} ${matchesCount === 1 ? "match" : "matches"} found`;
			searchPanel.setAttribute("aria-hidden", isVisible ? "false" : "true");
			searchPanel.toggleAttribute("inert", !isVisible);
		};

		searchButton.addEventListener("click", (event) => {
			event.preventDefault();
			event.stopPropagation();
			const isOpen = !headerSearch.classList.contains("fld-open");
			if (!isOpen) {
				closeSearch();
				return;
			}
			headerSearch.classList.add("fld-open");
			searchButton.setAttribute("aria-expanded", "true");
			filterSearchResults();
			window.setTimeout(() => siteSearchInput.focus(), 0);
		});

		siteSearchInput.addEventListener("input", filterSearchResults);
		searchClear?.addEventListener("click", () => {
			if (siteSearchInput.value) {
				siteSearchInput.value = "";
				filterSearchResults();
				siteSearchInput.focus();
			} else {
				closeSearch();
			}
		});

		headerSearch.addEventListener("click", (event) => {
			event.stopPropagation();
			const resultLink = event.target.closest(".fld-searchResultItem");
			if (resultLink) {
				closeSearch();
			}
		});

		document.addEventListener("click", (event) => {
			if (!headerSearch.contains(event.target)) closeSearch();
		});

		document.addEventListener("keydown", (event) => {
			if (event.key === "Escape" && headerSearch.classList.contains("fld-open")) {
				closeSearch();
				searchButton.focus();
			}
		});
	}
	// Header search: end

	// Desktop language menu: start
	if (languageMenu && languageButton) {
		const closeLanguageMenu = () => {
			languageMenu.classList.remove("fld-open");
			languageButton.setAttribute("aria-expanded", "false");
		};

		languageButton.addEventListener("click", (event) => {
			event.stopPropagation();
			const isOpen = languageMenu.classList.toggle("fld-open");
			languageButton.setAttribute("aria-expanded", isOpen ? "true" : "false");
		});

		languageList?.addEventListener("click", (event) => {
			const languageLink = event.target.closest("a");
			if (!languageLink || !languageValue) {
				return;
			}

			event.preventDefault();
			setCurrentLanguage(languageLink.dataset.language || languageLink.textContent.trim().slice(-2).toLowerCase());
			closeLanguageMenu();
		});

		document.addEventListener("click", (event) => {
			if (!languageMenu.contains(event.target)) {
				closeLanguageMenu();
			}
		});

		document.addEventListener("keydown", (event) => {
			if (event.key === "Escape") {
				closeLanguageMenu();
			}
		});
	}
	// Desktop language menu: end

	// match filter dropdowns: start
	const matchFilterToolbar = document.querySelector("[data-match-filter-toolbar]");
	if (matchFilterToolbar) {
		const matchFilterScroller = matchFilterToolbar.querySelector(".fld-matchFilters");
		const matchMobileFilterSheet = matchFilterToolbar.querySelector(".fld-matchMobileFilterSheet");
		const matchMobileFilterOpen = matchFilterToolbar.querySelector("[data-match-mobile-filter-open]");
		const matchMobileFilterClose = matchFilterToolbar.querySelectorAll("[data-match-mobile-filter-close]");
		const matchMobileFilterHandles = matchFilterToolbar.querySelectorAll(".fld-matchMobileFilterHandle");
		const matchMobileTournamentsOpen = matchFilterToolbar.querySelector("[data-match-mobile-tournaments-open]");
		const matchMobileTournamentsBack = matchFilterToolbar.querySelector("[data-match-mobile-tournaments-back]");
		const matchMobileTournamentsClear = matchFilterToolbar.querySelector("[data-match-mobile-tournaments-clear]");
		const matchDropdowns = [...matchFilterToolbar.querySelectorAll("[data-match-filter-trigger]")]
			.map((trigger) => ({
				trigger,
				label: trigger.querySelector("[data-match-filter-label]"),
				menu: document.getElementById(trigger.getAttribute("aria-controls")),
			}))
			.filter(({ menu }) => menu);

		if (matchFilterScroller && matchDropdowns.length) {
			let openmatchDropdown = null;
			let isMobileFilterSheetOpen = false;
			const isMobileFilterViewport = () => window.matchMedia("(max-width: 499px)").matches;
			const defaultDropdownLabels = new Map(matchDropdowns.map((dropdown) => [dropdown, {
				text: dropdown.label?.textContent,
				nodes: dropdown.label ? [...dropdown.label.childNodes] : [],
				oddsLabel: dropdown.label?.querySelector("[data-match-odds-label]"),
				oddsLabelText: dropdown.label?.querySelector("[data-match-odds-label]")?.textContent,
				oddsLabelHidden: dropdown.label?.querySelector("[data-match-odds-label]")?.hidden,
			}]));
			const defaultActiveTriggers = new Map(matchDropdowns.map((dropdown) => [dropdown, dropdown.trigger.classList.contains("fld-active")]));
			const resetFilterEffects = [];

			const positionmatchDropdown = (dropdown) => {
				if (isMobileFilterSheetOpen && isMobileFilterViewport() && dropdown.trigger.dataset.matchFilterTrigger === "tournaments") return;
				const toolbarBounds = matchFilterToolbar.getBoundingClientRect();
				const triggerBounds = dropdown.trigger.getBoundingClientRect();
				const maxLeft = Math.max(0, toolbarBounds.width - dropdown.menu.offsetWidth);
				const triggerLeft = triggerBounds.left - toolbarBounds.left;
				dropdown.menu.style.left = `${Math.max(0, Math.min(triggerLeft, maxLeft))}px`;
			};

			const closematchDropdown = (dropdown, restoreFocus = false) => {
				dropdown.menu.hidden = true;
				matchFilterToolbar.classList.remove("fld-is-open");
				dropdown.trigger.setAttribute("aria-expanded", "false");
				if (openmatchDropdown === dropdown) openmatchDropdown = null;
				if (restoreFocus) dropdown.trigger.focus();
			};

			const updatematchMobileFilterSummary = () => {
				const tournamentInputs = matchFilterToolbar.querySelectorAll(".fld-matchTournamentOptionInput");
				const selectedTournaments = [...tournamentInputs].filter((input) => input.checked);
				const changedRadioGroups = [...matchFilterToolbar.querySelectorAll('.fld-matchMobileChoiceMenu input[type="radio"]:checked')]
					.filter((input) => !input.defaultChecked).length;
				const count = selectedTournaments.length + changedRadioGroups + (matchDropdowns.find(({ trigger }) => trigger.dataset.matchFilterTrigger === "odds")?.trigger.classList.contains("fld-active") ? 1 : 0);
				const countLabel = matchFilterToolbar.querySelector("[data-match-mobile-filter-count]");
				const tournamentSummary = matchFilterToolbar.querySelector("[data-match-mobile-tournament-summary]");
				const selectedList = matchFilterToolbar.querySelector("[data-match-mobile-selected-tournaments]");
				const visibleRows = matchFilterToolbar.closest(".fld-topTodaySection")?.querySelectorAll(".fld-todayPredictionRow:not([hidden])").length || 0;
				const matchCounts = matchFilterToolbar.querySelectorAll("[data-match-mobile-match-count]");

				if (countLabel) countLabel.textContent = String(count);
				if (tournamentSummary) {
					tournamentSummary.textContent = selectedTournaments.length
						? `${selectedTournaments.length} selected`
						: "All tournaments";
				}
				matchCounts.forEach((matchCount) => { matchCount.textContent = String(visibleRows); });
				if (selectedList) {
					const selectedLabel = selectedList.querySelector(".fld-matchMobileSelectedLabel");
					const chipTemplate = matchFilterToolbar.querySelector("[data-match-mobile-tournament-chip]");
					selectedList.hidden = selectedTournaments.length === 0;
					const chips = selectedTournaments.map((input) => {
						const option = input.closest(".fld-matchTournamentOption");
						const chip = chipTemplate.content.firstElementChild.cloneNode(true);
						const name = option?.querySelector(".fld-matchTournamentName")?.textContent.trim() || input.value;

						chip.dataset.tournamentValue = input.value;
						chip.querySelector("span").textContent = name;
						chip.setAttribute("aria-label", `Remove ${name} from tournaments`);
						return chip;
					});
					selectedList.replaceChildren(...[selectedLabel, ...chips].filter(Boolean));
				}
			};

			const closematchMobileFilterSheet = (restoreFocus = false) => {
				if (!isMobileFilterSheetOpen) return;
				if (openmatchDropdown) closematchDropdown(openmatchDropdown);
				isMobileFilterSheetOpen = false;
				matchFilterToolbar.classList.remove("fld-is-mobile-open", "fld-show-tournaments", "fld-is-open");
				matchMobileFilterSheet?.removeAttribute("aria-hidden");
				matchMobileFilterOpen?.setAttribute("aria-expanded", "false");
				matchMobileTournamentsOpen?.setAttribute("aria-expanded", "false");
				matchFilterToolbar.querySelectorAll(".fld-matchFilterMenu").forEach((menu) => {
					menu.hidden = true;
				});
				document.body.classList.remove("fld-matchMobileFiltersOpen");
				if (restoreFocus) matchMobileFilterOpen?.focus();
			};

			const openmatchMobileFilterSheet = () => {
				if (openmatchDropdown) closematchDropdown(openmatchDropdown);
				isMobileFilterSheetOpen = true;
				matchFilterToolbar.classList.add("fld-is-mobile-open");
				matchFilterToolbar.classList.remove("fld-show-tournaments");
				matchMobileFilterSheet?.removeAttribute("aria-hidden");
				matchMobileFilterOpen?.setAttribute("aria-expanded", "true");
				matchFilterToolbar.querySelectorAll('[data-match-filter-menu="match-status"], [data-match-filter-menu="prediction-type"], [data-match-filter-menu="date"], [data-match-filter-menu="odds"]').forEach((menu) => {
					menu.hidden = false;
				});
				document.body.classList.add("fld-matchMobileFiltersOpen");
			};

			const updatematchTournamentSearchPlaceholder = () => {
				const search = matchFilterToolbar.querySelector("[data-match-tournament-search]");
				if (!search) return;
				const desktopPlaceholder = search.dataset.desktopPlaceholder || search.getAttribute("placeholder") || "Search";
				search.dataset.desktopPlaceholder = desktopPlaceholder;
				search.setAttribute("placeholder", isMobileFilterViewport() ? "Search 126 tournaments" : desktopPlaceholder);
			};

			const updatematchScrollbar = (list) => {
				const scrollbar = list.parentElement.querySelector(".fld-matchFilterScrollbar");
				const thumb = scrollbar?.querySelector("span");
				if (!scrollbar || !thumb) return;

				const trackHeight = scrollbar.clientHeight;
				const maxScroll = list.scrollHeight - list.clientHeight;
				if (maxScroll <= 0) {
					thumb.style.height = "";
					thumb.style.top = "";
					thumb.style.bottom = "0";
					return;
				}

				const thumbHeight = Math.min(trackHeight, Math.max(65, trackHeight * list.clientHeight / list.scrollHeight));
				const thumbTravel = trackHeight - thumbHeight;
				const thumbTop = list.scrollTop / maxScroll * thumbTravel;
				thumb.style.height = `${thumbHeight}px`;
				thumb.style.top = `${thumbTop}px`;
				thumb.style.bottom = "auto";
			};

			const matchPredictionGroups = [...(matchFilterToolbar.closest(".fld-topTodaySection")?.querySelectorAll(".fld-todayPredictionGroups > .fld-todayPredictionGroup") || [])];
			const applymatchMatchStatus = (status) => {
				matchPredictionGroups.forEach((group) => {
					const rows = [...group.querySelectorAll(".fld-todayPredictionContent .fld-todayPredictionRow")];
					rows.forEach((row) => {
						row.hidden = status !== "all" && row.dataset.matchStatus !== status;
					});

					const visibleCount = rows.filter((row) => !row.hidden).length;
					group.hidden = visibleCount === 0;
					const countLabel = group.querySelector(".fld-todayPredictionToggle > strong > b");
					if (countLabel) {
						const count = status === "all" ? Number(countLabel.dataset.allMatches ?? rows.length) : visibleCount;
						countLabel.textContent = `${count} ${count === 1 ? "match" : "matches"}`;
					}
				});
			};
			if (matchFilterToolbar.querySelector('[data-match-filter-trigger="match-status"]')) {
				resetFilterEffects.push(() => applymatchMatchStatus("all"));
			}

			const matchScrollLists = [...matchFilterToolbar.querySelectorAll(".fld-matchTournamentList")];
			matchScrollLists.forEach((list) => {
				list.addEventListener("scroll", () => updatematchScrollbar(list), { passive: true });
				updatematchScrollbar(list);
			});

			const selectmatchFilterOption = (dropdown, option) => {
				const input = option?.querySelector('input[type="radio"]');
				const label = option?.querySelector(".fld-matchFilterOptionLabel");
				if (!input?.checked || !label) return;
				if (dropdown.label) dropdown.label.textContent = label.textContent.trim();
				if (dropdown.trigger.dataset.matchFilterTrigger === "match-status") {
					applymatchMatchStatus(input.value);
					updatematchMobileFilterSummary();
				}
				if (isMobileFilterSheetOpen && isMobileFilterViewport()) return;
				closematchDropdown(dropdown, true);
			};

			matchDropdowns.forEach((dropdown) => {
				const tournamentSearch = dropdown.menu.querySelector("[data-match-tournament-search]");
				if (tournamentSearch) {
					const tournamentList = dropdown.menu.querySelector(".fld-matchTournamentList");
					const tournamentOptions = [...dropdown.menu.querySelectorAll(".fld-matchTournamentOption")];
					const tournamentGroups = [...dropdown.menu.querySelectorAll(".fld-matchTournamentGroupLabel")];
					tournamentSearch.addEventListener("input", () => {
						const searchValue = tournamentSearch.value.trim().toLocaleLowerCase();
						tournamentOptions.forEach((option) => {
							const tournamentName = option.querySelector(".fld-matchTournamentName")?.textContent || "";
							option.hidden = !tournamentName.toLocaleLowerCase().includes(searchValue);
						});
						tournamentGroups.forEach((group, index) => {
							const nextGroup = tournamentGroups[index + 1];
							let option = group.nextElementSibling;
							let hasVisibleOption = false;
							while (option && option !== nextGroup) {
								if (option.matches(".fld-matchTournamentOption") && !option.hidden) hasVisibleOption = true;
								option = option.nextElementSibling;
							}
							group.hidden = !hasVisibleOption;
						});
						if (tournamentList) {
							tournamentList.scrollTop = 0;
							updatematchScrollbar(tournamentList);
						}
					});
					tournamentSearch.dataset.desktopPlaceholder = tournamentSearch.getAttribute("placeholder") || "Search";
				}
				const oddsMinimum = dropdown.menu.querySelector("[data-match-odds-min]");
				const oddsMaximum = dropdown.menu.querySelector("[data-match-odds-max]");
				if (oddsMinimum && oddsMaximum) {
					const minimumValue = dropdown.menu.querySelector("[data-match-odds-min-value]");
					const maximumValue = dropdown.menu.querySelector("[data-match-odds-max-value]");
					const oddsLabel = dropdown.trigger.querySelector("[data-match-odds-label]");
					const applyOdds = dropdown.menu.querySelector("[data-match-odds-apply]");
					const clearOdds = dropdown.menu.querySelector("[data-match-odds-clear]");
					const defaultMinimum = Number(oddsMinimum.min);
					const defaultMaximum = Number(oddsMaximum.max);
					const defaultMinimumValue = oddsMinimum.defaultValue;
					const defaultMaximumValue = oddsMaximum.defaultValue;
					const formatOdds = (value) => Number(value).toFixed(2).replace(/\.?0+$/, "");

					const updateOddsRange = () => {
						const minimum = Number(oddsMinimum.value);
						const maximum = Number(oddsMaximum.value);
						oddsMinimum.max = String(maximum);
						oddsMaximum.min = String(minimum);
						if (minimumValue) minimumValue.textContent = formatOdds(minimum);
						if (maximumValue) maximumValue.textContent = formatOdds(maximum);
					};

					resetFilterEffects.push(() => {
						oddsMinimum.min = String(defaultMinimum);
						oddsMinimum.max = String(defaultMaximum);
						oddsMaximum.min = String(defaultMinimum);
						oddsMaximum.max = String(defaultMaximum);
						oddsMinimum.value = defaultMinimumValue;
						oddsMaximum.value = defaultMaximumValue;
						updateOddsRange();
					});

					oddsMinimum.addEventListener("input", () => {
						if (Number(oddsMinimum.value) > Number(oddsMaximum.value)) oddsMaximum.value = oddsMinimum.value;
						updateOddsRange();
					});

					oddsMaximum.addEventListener("input", () => {
						if (Number(oddsMaximum.value) < Number(oddsMinimum.value)) oddsMinimum.value = oddsMaximum.value;
						updateOddsRange();
					});

					applyOdds?.addEventListener("click", () => {
						if (oddsLabel) {
							oddsLabel.textContent = `${formatOdds(oddsMinimum.value)}+`;
							oddsLabel.hidden = false;
						}
						dropdown.trigger.dataset.appliedOddsMin = oddsMinimum.value;
						dropdown.trigger.dataset.appliedOddsMax = oddsMaximum.value;
						dropdown.trigger.classList.add("fld-active");
						updatematchMobileFilterSummary();
						if (!isMobileFilterSheetOpen || !isMobileFilterViewport()) closematchDropdown(dropdown, true);
					});

					clearOdds?.addEventListener("click", () => {
						oddsMinimum.value = String(defaultMinimum);
						oddsMaximum.value = String(defaultMaximum);
						oddsMinimum.min = String(defaultMinimum);
						oddsMinimum.max = String(defaultMaximum);
						oddsMaximum.min = String(defaultMinimum);
						oddsMaximum.max = String(defaultMaximum);
						updateOddsRange();
						dropdown.trigger.classList.remove("fld-active");
						delete dropdown.trigger.dataset.appliedOddsMin;
						delete dropdown.trigger.dataset.appliedOddsMax;
						if (oddsLabel) {
							oddsLabel.textContent = "";
							oddsLabel.hidden = true;
						}
						updatematchMobileFilterSummary();
					});
				}

				dropdown.trigger.addEventListener("click", (event) => {
					if (openmatchDropdown === dropdown) {
						closematchDropdown(dropdown);
						return;
					}

					if (openmatchDropdown) closematchDropdown(openmatchDropdown);
					openmatchDropdown = dropdown;
					dropdown.menu.hidden = false;
					dropdown.menu.querySelectorAll(".fld-matchTournamentList").forEach(updatematchScrollbar);
					matchFilterToolbar.classList.add("fld-is-open");
					dropdown.trigger.setAttribute("aria-expanded", "true");
					positionmatchDropdown(dropdown);
					const checkedOption = dropdown.menu.querySelector('input[type="radio"]:checked');
					if (checkedOption) {
						checkedOption.focus({ preventScroll: true });
					} else if (event.detail === 0 && !(isMobileFilterSheetOpen && isMobileFilterViewport())) {
						dropdown.menu.querySelector("[data-match-tournament-search], .fld-matchOddsRangeInput")?.focus({ preventScroll: true });
					}
				});

				dropdown.menu.addEventListener("click", (event) => {
					const option = event.target.closest(".fld-matchFilterOption");
					if (option) window.requestAnimationFrame(() => selectmatchFilterOption(dropdown, option));
				});

				dropdown.menu.addEventListener("change", (event) => {
					const option = event.target.closest(".fld-matchFilterOption");
					if (option) selectmatchFilterOption(dropdown, option);
				});
			});

			const resetmatchFilters = () => {
				if (openmatchDropdown) closematchDropdown(openmatchDropdown);

				matchDropdowns.forEach((dropdown) => {
					dropdown.menu.querySelectorAll('input[type="radio"], input[type="checkbox"]').forEach((input) => {
						input.checked = input.defaultChecked;
					});

					const tournamentSearch = dropdown.menu.querySelector("[data-match-tournament-search]");
					if (tournamentSearch) {
						tournamentSearch.value = tournamentSearch.defaultValue;
						dropdown.menu.querySelectorAll(".fld-matchTournamentOption").forEach((option) => {
							option.hidden = false;
						});
					}

					const defaultLabel = defaultDropdownLabels.get(dropdown);
					if (defaultLabel.oddsLabel && dropdown.label) {
						defaultLabel.oddsLabel.textContent = defaultLabel.oddsLabelText;
						defaultLabel.oddsLabel.hidden = defaultLabel.oddsLabelHidden;
						dropdown.label.replaceChildren(...defaultLabel.nodes);
					} else if (dropdown.label) {
						dropdown.label.textContent = defaultLabel.text;
					}

					dropdown.trigger.classList.toggle("fld-active", defaultActiveTriggers.get(dropdown));
					delete dropdown.trigger.dataset.appliedOddsMin;
					delete dropdown.trigger.dataset.appliedOddsMax;
					dropdown.trigger.setAttribute("aria-expanded", "false");
					dropdown.menu.hidden = true;
				});

				matchFilterToolbar.classList.remove("fld-is-open");
				openmatchDropdown = null;
				resetFilterEffects.forEach((resetEffect) => resetEffect());
				if (isMobileFilterSheetOpen) {
					matchFilterToolbar.querySelectorAll('[data-match-filter-menu="match-status"], [data-match-filter-menu="prediction-type"], [data-match-filter-menu="date"], [data-match-filter-menu="odds"]').forEach((menu) => {
						menu.hidden = false;
					});
					matchFilterToolbar.classList.remove("fld-show-tournaments");
				}
				matchMobileTournamentsOpen?.setAttribute("aria-expanded", "false");
				updatematchMobileFilterSummary();
			};
			matchFilterToolbar.querySelectorAll("[data-match-filter-reset], .fld-matchFilters > .fld-matchFilterReset").forEach((button) => {
				button.addEventListener("click", resetmatchFilters);
			});

			matchMobileFilterOpen?.addEventListener("click", openmatchMobileFilterSheet);
			matchMobileFilterHandles.forEach((handle) => {
				let pointerStartY = null;
				handle.addEventListener("pointerdown", (event) => {
					pointerStartY = event.clientY;
					handle.setPointerCapture(event.pointerId);
				});
				handle.addEventListener("pointerup", (event) => {
					if (pointerStartY !== null && event.clientY - pointerStartY > 40) {
						closematchMobileFilterSheet(true);
					}
					pointerStartY = null;
				});
				handle.addEventListener("pointercancel", () => { pointerStartY = null; });
				handle.addEventListener("click", () => closematchMobileFilterSheet(true));
			});
			matchMobileFilterClose.forEach((button) => {
				button.addEventListener("click", () => {
					matchDropdowns.find(({ trigger }) => trigger.dataset.matchFilterTrigger === "odds")?.menu.querySelector("[data-match-odds-apply]")?.click();
					closematchMobileFilterSheet();
				});
			});
			matchFilterToolbar.addEventListener("click", (event) => {
				if (isMobileFilterSheetOpen && event.target === matchFilterToolbar) closematchMobileFilterSheet();
			});
			matchMobileTournamentsOpen?.addEventListener("click", () => {
				const tournamentsTrigger = matchFilterToolbar.querySelector('[data-match-filter-trigger="tournaments"]');
				matchFilterToolbar.classList.add("fld-show-tournaments");
				matchMobileTournamentsOpen.setAttribute("aria-expanded", "true");
				tournamentsTrigger?.click();
			});
			matchMobileTournamentsBack?.addEventListener("click", () => {
				const dropdown = matchDropdowns.find(({ trigger }) => trigger.dataset.matchFilterTrigger === "tournaments");
				if (dropdown && openmatchDropdown === dropdown) closematchDropdown(dropdown);
				matchFilterToolbar.classList.remove("fld-show-tournaments");
				matchMobileTournamentsOpen?.setAttribute("aria-expanded", "false");
				matchMobileTournamentsOpen?.focus();
			});
			matchMobileTournamentsClear?.addEventListener("click", () => {
				matchFilterToolbar.querySelectorAll(".fld-matchTournamentOptionInput").forEach((input) => {
					input.checked = false;
				});
				updatematchMobileFilterSummary();
			});
			matchFilterToolbar.querySelector("[data-match-mobile-selected-tournaments]")?.addEventListener("click", (event) => {
				const chip = event.target.closest("[data-tournament-value]");
				if (!chip) return;
				const input = [...matchFilterToolbar.querySelectorAll(".fld-matchTournamentOptionInput")].find((item) => item.value === chip.dataset.tournamentValue);
				if (input) input.checked = false;
				updatematchMobileFilterSummary();
			});
			matchFilterToolbar.querySelectorAll(".fld-matchTournamentOptionInput").forEach((input) => {
				input.addEventListener("change", updatematchMobileFilterSummary);
			});
			updatematchMobileFilterSummary();
			updatematchTournamentSearchPlaceholder();
			window.addEventListener("resize", () => {
				updatematchTournamentSearchPlaceholder();
				if (isMobileFilterSheetOpen && !isMobileFilterViewport()) closematchMobileFilterSheet();
			});

			document.addEventListener("click", (event) => {
				if (openmatchDropdown && !matchFilterToolbar.contains(event.target)) {
					closematchDropdown(openmatchDropdown);
				}
			});

			document.addEventListener("keydown", (event) => {
				if (event.key === "Escape" && isMobileFilterSheetOpen) {
					closematchMobileFilterSheet(true);
				} else if (event.key === "Escape" && openmatchDropdown) {
					closematchDropdown(openmatchDropdown, true);
				}
			});

			matchFilterScroller.addEventListener("scroll", () => {
				if (openmatchDropdown) positionmatchDropdown(openmatchDropdown);
			});

			window.addEventListener("resize", () => {
				if (openmatchDropdown) positionmatchDropdown(openmatchDropdown);
			});
		}
	}
	// match filter dropdowns: end
});

/* ===== Arabic RTL responsive adjustments: start ===== */
(() => {
  const initializedScrollers = new WeakSet();
  let scheduleLayout = () => {};
  let layoutInitialized = false;

  const initLayoutHelpers = () => {
    const toolbar = document.querySelector('[data-match-filter-toolbar]');
    const positionDropdowns = () => {
      if (!toolbar || (toolbar.classList.contains('fld-is-mobile-open') &&
        window.matchMedia('(max-width: 499px)').matches)) return;
      const bounds = toolbar.getBoundingClientRect();
      toolbar.querySelectorAll('[data-match-filter-trigger][aria-expanded="true"]').forEach((trigger) => {
        const menu = document.getElementById(trigger.getAttribute('aria-controls'));
        if (!menu || menu.hidden) return;
        const maxLeft = Math.max(0, bounds.width - menu.offsetWidth);
        const left = trigger.getBoundingClientRect().right - bounds.left - menu.offsetWidth;
        menu.style.left = `${Math.max(0, Math.min(left, maxLeft))}px`;
      });
    };

    const gift = document.getElementById('fld-giftButton');
    const popup = document.getElementById('fld-bonusPopup');
    const positionBonus = () => {
      const anchor = gift?.closest('.fld-giftPopupAnchor');
      if (!anchor || !popup?.classList.contains('fld-open')) return;
      const bounds = anchor.getBoundingClientRect();
      const center = bounds.left + bounds.width / 2;
      const width = popup.offsetWidth;
      const left = Math.max(10, Math.min(center - width / 2, document.documentElement.clientWidth - width - 10));
      popup.style.left = `${left - bounds.left}px`;
      popup.style.setProperty('--rtl-bonus-pointer', `${Math.max(0, Math.min(width - 31, center - left - 15.5))}px`);
    };

    let layoutFrame = 0;
    scheduleLayout = () => {
      cancelAnimationFrame(layoutFrame);
      layoutFrame = requestAnimationFrame(() => {
        positionDropdowns();
        positionBonus();
      });
    };
    toolbar?.addEventListener('click', scheduleLayout);
    toolbar?.querySelector('.fld-matchFilters')?.addEventListener('scroll', scheduleLayout, { passive: true });
    gift?.addEventListener('click', scheduleLayout);
    window.addEventListener('resize', scheduleLayout);
    window.addEventListener('load', scheduleLayout, { once: true });
    layoutInitialized = true;
  };

  const init = () => {
    queueMicrotask(() => {
      const isArabic = document.documentElement.matches('html:lang(ar)[dir="rtl"]');
      document.querySelectorAll('#fld-mainSlider, #fld-topTodaySlider').forEach((element) => {
        const slider = element.swiper;
        if (slider && slider.rtl !== isArabic && typeof slider.changeLanguageDirection === 'function') {
          slider.changeLanguageDirection(isArabic ? 'rtl' : 'ltr');
        }
        slider?.update();
      });

      document.querySelectorAll('.fld-sportsScroller').forEach((scroller) => {
        const track = scroller.querySelector('.fld-sportsScrollerTrack');
        if (!track) return;

        const update = () => {
          const max = Math.max(0, track.scrollWidth - track.clientWidth);
          const isRtl = getComputedStyle(track).direction === 'rtl';
          // Modern browsers use negative scrollLeft values in RTL; clamp bounce.
          const offset = Math.max(0, Math.min(max, isRtl ? -track.scrollLeft : track.scrollLeft));
          scroller.classList.toggle('fld-canScrollPrev', max > 2 && offset > 2);
          scroller.classList.toggle('fld-canScrollNext', max > 2 && offset < max - 2);
        };
        let frame = 0;
        const scheduleUpdate = () => {
          cancelAnimationFrame(frame);
          frame = requestAnimationFrame(update);
        };

        if (!initializedScrollers.has(scroller)) {
          // Own RTL arrow clicks only; keep the shared LTR and tab/filter handlers intact.
          scroller.addEventListener('click', (event) => {
            if (!document.documentElement.matches('html:lang(ar)[dir="rtl"]')) return;
            const button = event.target.closest('.fld-sportsScrollNext, .fld-sportsScrollPrev');
            if (!button || !scroller.contains(button)) return;
            event.preventDefault();
            event.stopImmediatePropagation();
            const direction = button.classList.contains('fld-sportsScrollNext') ? -1 : 1;
            track.scrollBy({ left: track.clientWidth * direction, behavior: 'smooth' });
          }, true);
          track.addEventListener('scroll', scheduleUpdate, { passive: true });
          window.addEventListener('resize', scheduleUpdate);
          // Track width may also change when fonts/assets finish loading.
          if (typeof ResizeObserver !== 'undefined') new ResizeObserver(scheduleUpdate).observe(track);
          initializedScrollers.add(scroller);
        }
        update();
      });

      if (!layoutInitialized) initLayoutHelpers();
      scheduleLayout();
    });
  };
  document.addEventListener('site:languagechange', init);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
/* ===== Arabic RTL responsive adjustments: end ===== */
