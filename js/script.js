$(document).ready(function () {
    let spans = document.querySelectorAll('.login span');
    spans.forEach((span, idx) => {
        span.addEventListener('click', (e) => {
            e.target.classList.add('active');
        });
        span.addEventListener('animationend', (e) => {
            e.target.classList.remove('active');
        });

        // Initial animation
        setTimeout(() => {
            span.classList.add('active');
        }, 750 * (idx + 1))
    });


    $(window).scroll(function () {
        if ($(this).scrollTop() != 0) {

            $('#top').fadeIn();
        } else {
            $('#top').fadeOut();
        }
    });
    $('#top').click(function () {
        $('body,html').animate({scrollTop: 0}, 800);
    });


    $("#work").on("click", "a", function (event) {
        event.preventDefault();
        var id = $(this).attr('href'),
            headerHeight = $('.header').outerHeight() || 0,
            top = $(id).offset().top - headerHeight - 20;
        $('body,html').animate({scrollTop: top}, 1000);

    });

    var dustCanvas = document.getElementById("dustCanvas");
    var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (dustCanvas && dustCanvas.getContext && !reduceMotion && window.matchMedia("(pointer: fine)").matches) {
        var ctx = dustCanvas.getContext("2d");
        var particles = [];
        var pointerX = window.innerWidth / 2;
        var pointerY = window.innerHeight / 2;

        function resizeDustCanvas() {
            var dpr = window.devicePixelRatio || 1;
            dustCanvas.width = Math.floor(window.innerWidth * dpr);
            dustCanvas.height = Math.floor(window.innerHeight * dpr);
            dustCanvas.style.width = window.innerWidth + "px";
            dustCanvas.style.height = window.innerHeight + "px";
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }

        function spawnDustParticle(x, y, ambient) {
            var angle = Math.random() * Math.PI * 2;
            var speed = ambient ? 0.12 + Math.random() * 0.35 : 0.35 + Math.random() * 1.1;
            var sizeRoll = Math.random();
            particles.push({
                x: x,
                y: y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                opacity: ambient ? 0.38 + Math.random() * 0.32 : 0.95,
                size: ambient
                    ? sizeRoll < 0.6 ? 0.5 + Math.random() * 0.45 : sizeRoll < 0.9 ? 0.95 + Math.random() * 0.6 : 1.4 + Math.random() * 0.7
                    : sizeRoll < 0.55 ? 0.9 + Math.random() * 0.45 : sizeRoll < 0.85 ? 1.35 + Math.random() * 0.65 : 2 + Math.random() * 0.9,
                life: ambient ? 180 + Math.random() * 180 : 34 + Math.random() * 26
            });
        }

        function seedDustParticles() {
            var total = Math.floor((window.innerWidth * window.innerHeight) / 6200);
            particles.length = 0;
            for (var i = 0; i < total; i++) {
                spawnDustParticle(Math.random() * window.innerWidth, Math.random() * window.innerHeight, true);
            }
        }

        function renderDust() {
            ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

            for (var i = particles.length - 1; i >= 0; i--) {
                var p = particles[i];
                var dx = p.x - pointerX;
                var dy = p.y - pointerY;
                var distance = Math.sqrt(dx * dx + dy * dy);

                // Gentle cursor repulsion: stars drift away instead of shooting apart.
                if (distance < 145 && distance > 0.01) {
                    var push = (145 - distance) / 145;
                    var force = push * push * 0.075;
                    p.vx += (dx / distance) * force;
                    p.vy += (dy / distance) * force;
                }

                // Extra damping and a speed cap keep hover movement slow and fluid.
                p.vx *= 0.965;
                p.vy *= 0.965;
                var dustSpeed = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
                var maxDustSpeed = 0.62;
                if (dustSpeed > maxDustSpeed) {
                    p.vx = (p.vx / dustSpeed) * maxDustSpeed;
                    p.vy = (p.vy / dustSpeed) * maxDustSpeed;
                }
                p.x += p.vx;
                p.y += p.vy;
                p.opacity -= 0.0014;
                p.life -= 1;

                ctx.beginPath();
                ctx.fillStyle = "rgba(255,255,255," + Math.max(p.opacity, 0) + ")";
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fill();

                if (p.life <= 0 || p.opacity <= 0 || p.x < -20 || p.y < -20 || p.x > window.innerWidth + 20 || p.y > window.innerHeight + 20) {
                    particles.splice(i, 1);
                }
            }

            while (particles.length < Math.max(90, Math.floor((window.innerWidth * window.innerHeight) / 6200))) {
                spawnDustParticle(Math.random() * window.innerWidth, Math.random() * window.innerHeight, true);
            }

            window.requestAnimationFrame(renderDust);
        }

        function handlePointerMove(event) {
            pointerX = event.clientX;
            pointerY = event.clientY;
        }

        resizeDustCanvas();
        seedDustParticles();
        window.addEventListener("resize", resizeDustCanvas);
        window.addEventListener("resize", seedDustParticles);
        window.addEventListener("mousemove", handlePointerMove, { passive: true });
        renderDust();
    }

    var planetCanvas = document.getElementById("planetCanvas");
    if (planetCanvas && planetCanvas.getContext && !reduceMotion) {
        var planet = planetCanvas.closest(".shape-core");
        var planetCtx = planetCanvas.getContext("2d");
        var planetTexture = new Image();
        var planetOffset = 0;
        var planetSize = 0;
        var planetBaseSpeed = 0.00022;
        var planetHoverSpeed = 0.0024;
        var isPlanetHovered = false;

        function resizePlanetCanvas() {
            var rect = planetCanvas.getBoundingClientRect();
            var dpr = window.devicePixelRatio || 1;
            planetSize = Math.max(1, Math.floor(rect.width));
            planetCanvas.width = Math.floor(rect.width * dpr);
            planetCanvas.height = Math.floor(rect.height * dpr);
            planetCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }

        function drawRotatingPlanet() {
            if (!planetTexture.complete || !planetTexture.naturalWidth) {
                window.requestAnimationFrame(drawRotatingPlanet);
                return;
            }

            var size = planetSize;
            var radius = size / 2;
            var center = radius;
            var textureWidth = planetTexture.naturalWidth;
            var textureHeight = planetTexture.naturalHeight;
            var visibleWidth = textureWidth * 0.42;
            var sourceX = planetOffset % textureWidth;

            planetCtx.clearRect(0, 0, size, size);
            planetCtx.save();
            planetCtx.beginPath();
            planetCtx.arc(center, center, radius, 0, Math.PI * 2);
            planetCtx.clip();

            if (sourceX + visibleWidth <= textureWidth) {
                planetCtx.drawImage(
                    planetTexture,
                    sourceX,
                    0,
                    visibleWidth,
                    textureHeight,
                    0,
                    0,
                    size,
                    size
                );
            } else {
                var firstWidth = textureWidth - sourceX;
                var firstDestWidth = size * (firstWidth / visibleWidth);
                var secondWidth = visibleWidth - firstWidth;

                planetCtx.drawImage(
                    planetTexture,
                    sourceX,
                    0,
                    firstWidth,
                    textureHeight,
                    0,
                    0,
                    firstDestWidth,
                    size
                );
                planetCtx.drawImage(
                    planetTexture,
                    0,
                    0,
                    secondWidth,
                    textureHeight,
                    firstDestWidth,
                    0,
                    size - firstDestWidth,
                    size
                );
            }

            var gradient = planetCtx.createRadialGradient(size * 0.32, size * 0.25, size * 0.08, center, center, radius);
            gradient.addColorStop(0, "rgba(255,255,255,0.32)");
            gradient.addColorStop(0.46, "rgba(255,255,255,0)");
            gradient.addColorStop(0.72, "rgba(0,13,46,0.18)");
            gradient.addColorStop(1, "rgba(0,7,25,0.7)");
            planetCtx.fillStyle = gradient;
            planetCtx.beginPath();
            planetCtx.arc(center, center, radius, 0, Math.PI * 2);
            planetCtx.fill();
            planetCtx.restore();

            planetOffset = (planetOffset + textureWidth * (isPlanetHovered ? planetHoverSpeed : planetBaseSpeed)) % textureWidth;
            window.requestAnimationFrame(drawRotatingPlanet);
        }

        planetTexture.onload = function () {
            resizePlanetCanvas();
            drawRotatingPlanet();
        };
        planetTexture.src = "img/planet-map.webp";
        window.addEventListener("resize", resizePlanetCanvas);
        if (planet) {
            planet.addEventListener("pointerenter", function () {
                isPlanetHovered = true;
            });
            planet.addEventListener("pointerleave", function () {
                isPlanetHovered = false;
            });
        }
    }


});

//block interesting
//To Do List

function addTask () {
  var input = document.getElementById("input");
  var tasks = document.getElementById("tasks");
  if (!input || !tasks) {
    return;
  }
  // get current text from input field
  var newTask = input.value;
  
  if (newTask != "") {
    
    var item = document.createElement("li");
    // add HTML for buttons and new task text
    // Note, need to use '' because of "" in HTML
    item.innerHTML = '<input type="button" class="done" onclick="markDone(this.parentNode)" value="&#x2713;" /> ' + 
    '<input type="button" class="remove" onclick="remove(this.parentNode)" value="&#x2715;" /> ' + '<input type="button" class="important" onclick="important(this.parentNode)" value="!" />' +
    newTask;
    // add new item as part of existing list
    tasks.appendChild(item);  
    
    input.value=("");
    input.placeholder=("enter next task …");
  }
}

function markDone (item) { 
    item.className = 'finished';
}

function remove (item) {
    if (item) {
      item.remove();
    }
   }
function important(item) {
    item.className = 'important';
}
 
//Painting picture
var paintcanvas = document.getElementById("canvas1");
var context = paintcanvas ? paintcanvas.getContext("2d") : null;
var color = 'black';
var radius = 20;
var isPainting = false;

function setWidth(value) {
  var canvas = document.getElementById("canvas1");
  if (canvas && isNumeric(value)) {
    canvas.width = value;
  }
}

function setHeight(value) {
  var canvas = document.getElementById("canvas1");
  if (canvas && isNumeric(value)) {
    canvas.height = value;
  }
}

function clearCanvas() {
  if (context && paintcanvas) {
    context.clearRect(0, 0, paintcanvas.width, paintcanvas.height);
  }
}

function paintCircle(x, y) {
  if (!context) {
    return;
  }
  context.beginPath();
  context.arc(x, y, radius, 0, Math.PI * 2, true);
  context.fillStyle = color;
  context.fill();
}

function isNumeric(value) {
  return !isNaN(value);
}

function startPaint() {
  isPainting = true;
};

function endPaint() {
  isPainting = false;
};

function doPaint(event) {
  if (isPainting && paintcanvas && context) {
    var x = event.clientX - paintcanvas.getBoundingClientRect().left;
    var y = event.clientY - paintcanvas.getBoundingClientRect().top;
    paintCircle(x, y);
  }
};

function setColor(newColor) {
  color = newColor;
}

function resizeBrush(newSize) {
  radius = newSize;
  var sizeOutput = document.getElementById("sizeOutput");
  if (sizeOutput) {
    sizeOutput.value = newSize;
  }
}


/* =========================================================
   UFO GAME — GSAP only
   UFO flies in depth, can leave viewport, release animated aliens,
   and aliens hide/peek/run/jump/hang only around portfolio cards.
   ========================================================= */
(function () {
    "use strict";

    var game = document.getElementById("ufo-game");

    if (!game || !window.gsap) {
        return;
    }

    var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var ship = null;
    var shipWanderTween = null;
    var shipDepthTween = null;
    var shipDepthCall = null;
    var shipReleaseCall = null;
    var shipRespawnCall = null;
    var aliens = [];
    var alienSvgTemplate = null;
    var shipDestroyed = false;
    var worksReleased = false;
    var aliensReleasedOnce = false;
    var worksReleaseTrigger = null;
    var alienSequence = 0;
    var shipPointerX = -9999;
    var shipPointerY = -9999;
    var shipTargetVisible = false;
    var shipTargetTickerAdded = false;
    var SW = 176;
    var SH = 92;
    var AW = 92;
    var AH = 116;
    var ALIEN_FOOT_Y = AH * (1058 / 1200);

    function rnd(min, max) {
        return gsap.utils.random(min, max);
    }

    function cards() {
        return Array.prototype.slice.call(
            document.querySelectorAll(".my_works_block_item")
        ).filter(function (card) {
            var rect = card.getBoundingClientRect();
            return rect.width > 0 && rect.height > 0;
        });
    }

    function visibleCards() {
        var visible = cards().filter(function (card) {
            var rect = card.getBoundingClientRect();
            return rect.bottom > 40 && rect.top < window.innerHeight - 30;
        });
        return visible.length ? visible : cards();
    }

    function targetMarkup(className) {
        return '' +
            '<span class="' + className + '">' +
                '<span class="ufo-game__target-ring ufo-game__target-ring--outer"></span>' +
                '<span class="ufo-game__target-ring ufo-game__target-ring--inner"></span>' +
                '<span class="ufo-game__target-line ufo-game__target-line--h"></span>' +
                '<span class="ufo-game__target-line ufo-game__target-line--v"></span>' +
                '<span class="ufo-game__target-center"></span>' +
            '</span>';
    }

    function randomShipDestination() {
        var outside = Math.random() < 0.28;
        var margin = Math.max(90, SW * 0.75);
        var x;
        var y;

        if (outside) {
            var side = Math.floor(Math.random() * 4);
            if (side === 0) {
                x = -SW - rnd(20, 150);
                y = rnd(50, Math.max(70, window.innerHeight - SH - 30));
            } else if (side === 1) {
                x = window.innerWidth + rnd(20, 150);
                y = rnd(50, Math.max(70, window.innerHeight - SH - 30));
            } else if (side === 2) {
                x = rnd(-margin, window.innerWidth - SW + margin);
                y = -SH - rnd(20, 100);
            } else {
                x = rnd(-margin, window.innerWidth - SW + margin);
                y = window.innerHeight + rnd(20, 100);
            }
        } else {
            x = rnd(10, Math.max(20, window.innerWidth - SW - 10));
            y = rnd(44, Math.max(70, window.innerHeight * 0.68));
        }

        return { x: x, y: y };
    }

    function animateShipTarget(show) {
        if (!ship) {
            shipTargetVisible = false;
            return;
        }
        var target = ship.querySelector(".ufo-game__ship-target");
        if (!target) {
            shipTargetVisible = false;
            return;
        }

        show = Boolean(show && !shipDestroyed);
        if (shipTargetVisible === show) {
            return;
        }
        shipTargetVisible = show;

        gsap.killTweensOf(target);
        gsap.to(target, {
            autoAlpha: show ? 1 : 0,
            scale: show ? 1 : 0.65,
            duration: show ? 0.10 : 0.12,
            ease: "power2.out",
            overwrite: true
        });
    }

    function updateShipTargetFromPointer() {
        if (!ship || shipDestroyed || !ship.isConnected) {
            animateShipTarget(false);
            return;
        }

        var rect = ship.getBoundingClientRect();
        var inside = shipPointerX >= rect.left &&
            shipPointerX <= rect.right &&
            shipPointerY >= rect.top &&
            shipPointerY <= rect.bottom;

        animateShipTarget(inside);
    }

    function setupShipTargetTracking() {
        if (shipTargetTickerAdded) {
            return;
        }
        shipTargetTickerAdded = true;

        window.addEventListener("pointermove", function (event) {
            shipPointerX = event.clientX;
            shipPointerY = event.clientY;
        }, { passive: true });

        window.addEventListener("pointerout", function (event) {
            if (!event.relatedTarget) {
                shipPointerX = -9999;
                shipPointerY = -9999;
                animateShipTarget(false);
            }
        });

        /*
         * Shoot from the visual crosshair, not only from the UFO DOM hit box.
         * The UFO changes z-index while moving in depth, so cards/text can sit
         * above it and receive the original pointer event. A capture listener
         * still sees that event and checks the current GSAP-positioned target
         * geometry. This makes every visible crosshair reliably clickable.
         */
        window.addEventListener("pointerdown", function (event) {
            if (!ship || shipDestroyed || !shipTargetVisible || !ship.isConnected) {
                return;
            }

            var target = ship.querySelector(".ufo-game__ship-target");
            if (!target) {
                return;
            }

            var rect = target.getBoundingClientRect();
            var hit = event.clientX >= rect.left &&
                event.clientX <= rect.right &&
                event.clientY >= rect.top &&
                event.clientY <= rect.bottom;

            if (!hit) {
                return;
            }

            event.preventDefault();
            event.stopPropagation();
            shootShip(event.clientX, event.clientY);
        }, true);

        gsap.ticker.add(updateShipTargetFromPointer);
    }

    function updateShipLayer() {
        if (!ship) {
            return;
        }

        var scale = Number(gsap.getProperty(ship, "scale")) || 1;
        var visual = ship.querySelector(".ufo-game__ship-visual");

        /* Depth is real layering, not fading. Far UFO stays visible in open space
           but naturally passes behind painted cards, text and images. */
        if (scale < 0.72) {
            game.style.zIndex = "0";
            ship.setAttribute("data-depth", "far");
        } else if (scale < 0.94) {
            game.style.zIndex = "2";
            ship.setAttribute("data-depth", "mid");
        } else {
            game.style.zIndex = "30";
            ship.setAttribute("data-depth", "near");
        }

        if (visual) {
            var blur = scale < 0.66 ? 0.55 : (scale < 0.78 ? 0.25 : 0);
            var brightness = scale < 0.72 ? 0.88 : (scale > 0.98 ? 1.04 : 0.98);
            visual.style.filter = "blur(" + blur + "px) brightness(" + brightness + ") drop-shadow(0 13px 13px rgba(0,0,0,.34))";
        }
    }

    function animateShipDepth() {
        if (!ship || shipDestroyed || reduceMotion) {
            return;
        }

        var roll = Math.random();
        var targetScale;

        if (roll < 0.34) {
            targetScale = rnd(0.50, 0.61);
        } else if (roll < 0.75) {
            targetScale = rnd(0.63, 0.78);
        } else {
            targetScale = rnd(0.80, 0.91);
        }

        shipDepthTween = gsap.to(ship, {
            scale: targetScale,
            autoAlpha: 1,
            duration: rnd(2.8, 5.6),
            ease: "sine.inOut",
            overwrite: false,
            onUpdate: updateShipLayer,
            onComplete: function () {
                updateShipLayer();
                shipDepthCall = gsap.delayedCall(rnd(0.4, 1.45), animateShipDepth);
            }
        });
    }

    function wanderShip() {
        if (!ship || shipDestroyed || reduceMotion) {
            return;
        }

        var destination = randomShipDestination();
        var duration = rnd(2.8, 6.4);

        shipWanderTween = gsap.to(ship, {
            x: destination.x,
            y: destination.y,
            rotation: rnd(-8, 8),
            duration: duration,
            ease: "sine.inOut",
            overwrite: "auto",
            onComplete: wanderShip
        });
    }

    function createShip() {
        if (ship) {
            return;
        }

        shipDestroyed = false;
        ship = document.createElement("div");
        ship.className = "ufo-game__ship";
        ship.innerHTML = '' +
            '<span class="ufo-game__beam"></span>' +
            '<span class="ufo-game__ship-visual">' +
                '<span class="ufo-game__dome"></span>' +
                '<span class="ufo-game__saucer-body"></span>' +
                '<span class="ufo-game__saucer-rim"></span>' +
                '<span class="ufo-game__light ufo-game__light--1"></span>' +
                '<span class="ufo-game__light ufo-game__light--2"></span>' +
                '<span class="ufo-game__light ufo-game__light--3"></span>' +
                '<span class="ufo-game__light ufo-game__light--4"></span>' +
            '</span>' +
            targetMarkup("ufo-game__ship-target");

        game.appendChild(ship);

        var startX = rnd(-40, Math.max(20, window.innerWidth - SW));
        var startY = rnd(55, Math.max(80, window.innerHeight * 0.34));
        gsap.set(ship, { x: startX, y: startY, scale: rnd(0.62, 0.84), autoAlpha: 1 });
        updateShipLayer();
        shipTargetVisible = false;
        gsap.set(ship.querySelector(".ufo-game__ship-target"), { autoAlpha: 0, scale: 0.65 });
        gsap.set(ship.querySelector(".ufo-game__beam"), { scaleY: 0, autoAlpha: 0, transformOrigin: "50% 0%" });
        setupShipTargetTracking();

        gsap.to(ship.querySelector(".ufo-game__ship-visual"), {
            y: rnd(4, 10),
            rotation: rnd(-1.5, 1.5),
            duration: rnd(1.8, 2.8),
            yoyo: true,
            repeat: -1,
            ease: "sine.inOut"
        });

        gsap.to(ship.querySelectorAll(".ufo-game__light"), {
            autoAlpha: 0.25,
            duration: 0.5,
            stagger: { each: 0.11, repeat: -1, yoyo: true },
            ease: "sine.inOut"
        });

        ship.addEventListener("pointerenter", function () {
            if (!shipDestroyed) {
                animateShipTarget(true);
            }
        });
        ship.addEventListener("pointerleave", function () {
            animateShipTarget(false);
        });
        ship.addEventListener("pointerdown", function (event) {
            event.preventDefault();
            event.stopPropagation();
            if (!shipDestroyed) {
                shootShip(event.clientX, event.clientY);
            }
        });

        wanderShip();
        animateShipDepth();
        if (worksReleased && !aliensReleasedOnce) {
            shipReleaseCall = gsap.delayedCall(0.45, releaseAliens);
        }
    }

    function parseAlienSvg(svgText) {
        var parser = new DOMParser();
        var doc = parser.parseFromString(svgText, "image/svg+xml");
        var svg = doc.documentElement;
        var allWithIds = svg.querySelectorAll("[id]");

        Array.prototype.forEach.call(allWithIds, function (node) {
            node.setAttribute("data-alien-part", node.getAttribute("id"));
        });
        svg.removeAttribute("width");
        svg.removeAttribute("height");
        svg.setAttribute("class", "ufo-game__alien-svg");
        return svg;
    }

    function uniquifySvgIds(svg, prefix) {
        var map = {};
        var nodes = svg.querySelectorAll("[id]");

        Array.prototype.forEach.call(nodes, function (node) {
            var originalId = node.getAttribute("id");
            map[originalId] = prefix + originalId;
            node.setAttribute("data-alien-part", node.getAttribute("data-alien-part") || originalId);
            node.setAttribute("id", map[originalId]);
        });

        Array.prototype.forEach.call(svg.querySelectorAll("*"), function (node) {
            Array.prototype.forEach.call(node.attributes || [], function (attribute) {
                var value = attribute.value;
                Object.keys(map).forEach(function (oldId) {
                    value = value.split("#" + oldId).join("#" + map[oldId]);
                });
                if (value !== attribute.value) {
                    node.setAttribute(attribute.name, value);
                }
            });
        });
    }

    function part(alien, name) {
        return alien.querySelector('[data-alien-part="' + name + '"]');
    }

    function createSvgRigGroup(name) {
        var group = document.createElementNS("http://www.w3.org/2000/svg", "g");
        group.setAttribute("data-alien-part", name);
        return group;
    }

    function wrapAlienParts(alien, parentName, wrapperName, childNames) {
        var parent = part(alien, parentName);
        var first = part(alien, childNames[0]);
        if (!parent || !first || part(alien, wrapperName)) {
            return;
        }
        var wrapper = createSvgRigGroup(wrapperName);
        parent.insertBefore(wrapper, first);
        childNames.forEach(function (childName) {
            var child = part(alien, childName);
            if (child) {
                wrapper.appendChild(child);
            }
        });
    }

    function rigAlien(alien) {
        wrapAlienParts(alien, "armLeft", "forearmLeftRig", ["forearmLeft", "handLeft"]);
        wrapAlienParts(alien, "forearmLeftRig", "handLeftRig", ["handLeft"]);
        wrapAlienParts(alien, "armRight", "forearmRightRig", ["forearmRight", "handRight"]);
        wrapAlienParts(alien, "forearmRightRig", "handRightRig", ["handRight"]);
        wrapAlienParts(alien, "legLeft", "shinLeftRig", ["shinLeft", "footLeft"]);
        wrapAlienParts(alien, "shinLeftRig", "footLeftRig", ["footLeft"]);
        wrapAlienParts(alien, "legRight", "shinRightRig", ["shinRight", "footRight"]);
        wrapAlienParts(alien, "shinRightRig", "footRightRig", ["footRight"]);

        gsap.set(part(alien, "body"), { svgOrigin: "600 930" });
        gsap.set(part(alien, "head"), { svgOrigin: "600 548" });
        gsap.set([part(alien, "eyeLeft"), part(alien, "eyeRight")], { transformOrigin: "50% 50%" });
        gsap.set(part(alien, "antennaLeft"), { svgOrigin: "470 285" });
        gsap.set(part(alien, "antennaRight"), { svgOrigin: "730 285" });
        gsap.set(part(alien, "armLeft"), { svgOrigin: "410 610" });
        gsap.set(part(alien, "forearmLeftRig"), { svgOrigin: "326 680" });
        gsap.set(part(alien, "handLeftRig"), { svgOrigin: "246 814" });
        gsap.set(part(alien, "armRight"), { svgOrigin: "790 610" });
        gsap.set(part(alien, "forearmRightRig"), { svgOrigin: "874 680" });
        gsap.set(part(alien, "handRightRig"), { svgOrigin: "954 814" });
        gsap.set(part(alien, "legLeft"), { svgOrigin: "492 827" });
        gsap.set(part(alien, "thighLeft"), { svgOrigin: "492 827" });
        gsap.set(part(alien, "shinLeftRig"), { svgOrigin: "500 900" });
        gsap.set(part(alien, "shinLeft"), { svgOrigin: "500 900" });
        gsap.set(part(alien, "footLeftRig"), { svgOrigin: "500 1010" });
        gsap.set(part(alien, "footLeft"), { svgOrigin: "500 1010" });
        gsap.set(part(alien, "legRight"), { svgOrigin: "708 827" });
        gsap.set(part(alien, "thighRight"), { svgOrigin: "708 827" });
        gsap.set(part(alien, "shinRightRig"), { svgOrigin: "700 900" });
        gsap.set(part(alien, "shinRight"), { svgOrigin: "700 900" });
        gsap.set(part(alien, "footRightRig"), { svgOrigin: "700 1010" });
        gsap.set(part(alien, "footRight"), { svgOrigin: "700 1010" });
    }

    function createAlienIdle(alien) {
        var timeline = gsap.timeline({ paused: true, repeat: -1 });
        timeline.to(part(alien, "body"), {
            y: -5,
            scaleY: 1.018,
            duration: 1.55,
            yoyo: true,
            repeat: 1,
            ease: "sine.inOut"
        }, 0);
        timeline.to(part(alien, "head"), {
            rotation: 1.8,
            duration: 1.8,
            yoyo: true,
            repeat: 1,
            ease: "sine.inOut"
        }, 0.1);
        timeline.to([part(alien, "armLeft"), part(alien, "armRight")], {
            rotation: function (index) { return index === 0 ? 2.5 : -2.5; },
            duration: 1.6,
            yoyo: true,
            repeat: 1,
            ease: "sine.inOut"
        }, 0.1);
        timeline.to([part(alien, "antennaLeft"), part(alien, "antennaRight")], {
            rotation: function (index) { return index === 0 ? -2 : 2; },
            duration: 1.7,
            yoyo: true,
            repeat: 1,
            ease: "sine.inOut"
        }, 0.2);
        return timeline;
    }

    function createAlienRun(alien) {
        /*
         * Strong, readable GSAP run cycle for the small portfolio aliens.
         * The whole leg swings from the hip while shin/foot rigs bend at
         * knee/ankle.  The two sides are always in opposite phases.
         */
        var tl = gsap.timeline({ paused: true, repeat: -1 });
        var step = 0.16;
        var leftLeg = part(alien, "legLeft");
        var rightLeg = part(alien, "legRight");
        var leftShin = part(alien, "shinLeftRig");
        var rightShin = part(alien, "shinRightRig");
        var leftFoot = part(alien, "footLeftRig");
        var rightFoot = part(alien, "footRightRig");
        var leftArm = part(alien, "armLeft");
        var rightArm = part(alien, "armRight");
        var leftFore = part(alien, "forearmLeftRig");
        var rightFore = part(alien, "forearmRightRig");
        var body = part(alien, "body");
        var head = part(alien, "head");

        var poses = [
            { ll:-28, ls:18, lf:-10, rl:25, rs:62, rf:-30, la:24, ra:-24, lfa:-24, rfa:24, y:0 },
            { ll:-10, ls:36, lf:-18, rl:12, rs:76, rf:-34, la:10, ra:-10, lfa:-18, rfa:18, y:5 },
            { ll:18, ls:68, lf:-32, rl:-18, rs:24, rf:-12, la:-18, ra:18, lfa:22, rfa:-22, y:-3 },
            { ll:28, ls:30, lf:-12, rl:-26, rs:42, rf:-20, la:-25, ra:25, lfa:26, rfa:-26, y:-6 },
            { ll:25, ls:62, lf:-30, rl:-28, rs:18, rf:-10, la:-24, ra:24, lfa:24, rfa:-24, y:0 },
            { ll:12, ls:76, lf:-34, rl:-10, rs:36, rf:-18, la:-10, ra:10, lfa:18, rfa:-18, y:5 },
            { ll:-18, ls:24, lf:-12, rl:18, rs:68, rf:-32, la:18, ra:-18, lfa:-22, rfa:22, y:-3 },
            { ll:-26, ls:42, lf:-20, rl:28, rs:30, rf:-12, la:25, ra:-25, lfa:-26, rfa:26, y:-6 },
            { ll:-28, ls:18, lf:-10, rl:25, rs:62, rf:-30, la:24, ra:-24, lfa:-24, rfa:24, y:0 }
        ];

        gsap.set([leftLeg,rightLeg,leftShin,rightShin,leftFoot,rightFoot,leftArm,rightArm,leftFore,rightFore], { force3D:false });

        poses.forEach(function (pose, i) {
            var at = i * step;
            var vars = { duration: step, ease: "sine.inOut", overwrite: false };
            tl.to(leftLeg, Object.assign({}, vars, { rotation: pose.ll }), at)
              .to(leftShin, Object.assign({}, vars, { rotation: pose.ls }), at)
              .to(leftFoot, Object.assign({}, vars, { rotation: pose.lf }), at)
              .to(rightLeg, Object.assign({}, vars, { rotation: pose.rl }), at)
              .to(rightShin, Object.assign({}, vars, { rotation: pose.rs }), at)
              .to(rightFoot, Object.assign({}, vars, { rotation: pose.rf }), at)
              .to(leftArm, Object.assign({}, vars, { rotation: pose.la }), at)
              .to(rightArm, Object.assign({}, vars, { rotation: pose.ra }), at)
              .to(leftFore, Object.assign({}, vars, { rotation: pose.lfa }), at)
              .to(rightFore, Object.assign({}, vars, { rotation: pose.rfa }), at)
              .to(body, Object.assign({}, vars, { y: pose.y, rotation: -2 }), at)
              .to(head, Object.assign({}, vars, { y: -pose.y * 0.32, rotation: i % 2 ? -1 : 1 }), at);
        });

        return tl;
    }

    function createAlienBlink(alien) {
        function schedule() {
            alien._blinkCall = gsap.delayedCall(rnd(1.8, 4.7), blink);
        }
        function blink() {
            if (!alien.isConnected || alien.classList.contains("is-hit")) {
                return;
            }
            gsap.timeline({ onComplete: schedule })
                .to([part(alien, "eyeLeft"), part(alien, "eyeRight")], {
                    scaleY: 0.05,
                    duration: 0.07,
                    ease: "power2.in"
                })
                .to([part(alien, "eyeLeft"), part(alien, "eyeRight")], {
                    scaleY: 1,
                    duration: 0.13,
                    ease: "power2.out"
                });
        }
        schedule();
    }

    function setAlienFigureState(alien, state) {
        var previousState = alien._figureState;
        alien._figureState = state;

        if (alien._idleTimeline) {
            alien._idleTimeline.pause();
        }

        if (state === "run") {
            /* Keep the leg cycle alive for the entire time the alien is actually walking/running. */
            if (alien._runTimeline) {
                if (previousState !== "run") {
                    alien._runTimeline.restart();
                } else if (alien._runTimeline.paused()) {
                    alien._runTimeline.play();
                }
                alien._runTimeline.timeScale(1.18);
            }
            return;
        }

        if (alien._runTimeline) {
            alien._runTimeline.pause();
        }

        if (state === "jump") {
            /* A jump has a held airborne pose: no running leg cycle while off the card. */
            gsap.to(part(alien, "legLeft"), { rotation: 18, duration: 0.12, ease: "power2.out", overwrite: true });
            gsap.to(part(alien, "shinLeftRig"), { rotation: 48, duration: 0.12, ease: "power2.out", overwrite: true });
            gsap.to(part(alien, "footLeftRig"), { rotation: -18, duration: 0.12, ease: "power2.out", overwrite: true });
            gsap.to(part(alien, "legRight"), { rotation: -14, duration: 0.12, ease: "power2.out", overwrite: true });
            gsap.to(part(alien, "shinRightRig"), { rotation: 38, duration: 0.12, ease: "power2.out", overwrite: true });
            gsap.to(part(alien, "footRightRig"), { rotation: -12, duration: 0.12, ease: "power2.out", overwrite: true });
            gsap.to(part(alien, "armLeft"), { rotation: -18, duration: 0.12, ease: "power2.out", overwrite: true });
            gsap.to(part(alien, "armRight"), { rotation: 18, duration: 0.12, ease: "power2.out", overwrite: true });
            gsap.to(part(alien, "body"), { y: 0, rotation: 0, scaleY: 1, duration: 0.12, overwrite: true });
            gsap.to(part(alien, "head"), { y: 0, rotation: 0, duration: 0.12, overwrite: true });
            return;
        }

        gsap.to([
            part(alien, "legLeft"),
            part(alien, "thighLeft"),
            part(alien, "shinLeftRig"),
            part(alien, "shinLeft"),
            part(alien, "footLeftRig"),
            part(alien, "footLeft"),
            part(alien, "legRight"),
            part(alien, "thighRight"),
            part(alien, "shinRightRig"),
            part(alien, "shinRight"),
            part(alien, "footRightRig"),
            part(alien, "footRight"),
            part(alien, "forearmLeftRig"),
            part(alien, "handLeftRig"),
            part(alien, "forearmRightRig"),
            part(alien, "handRightRig"),
            part(alien, "armLeft"),
            part(alien, "armRight")
        ], { rotation: 0, duration: 0.18, ease: "power2.out", overwrite: true });
        gsap.to(part(alien, "body"), { y: 0, rotation: 0, scaleY: 1, duration: 0.18, overwrite: true });
        gsap.to(part(alien, "head"), { y: 0, rotation: 0, duration: 0.18, overwrite: true });
        if (alien._idleTimeline) {
            alien._idleTimeline.restart();
        }
    }

    function orientAlien(alien, direction) {
        var figure = alien.querySelector(".ufo-game__alien-figure");
        if (!figure) {
            return;
        }

        direction = direction >= 0 ? 1 : -1;
        var current = alien._visualDirection || 1;
        alien._visualDirection = direction;

        if (current === direction) {
            gsap.to(figure, {
                scaleX: direction,
                skewY: 0,
                duration: 0.12,
                ease: "power2.out",
                overwrite: "auto"
            });
            return;
        }

        /* Fake a rounded 3D turn without ever scaling through zero. */
        gsap.timeline({ overwrite: true })
            .to(figure, {
                scaleX: current * 0.76,
                skewY: current * 3.5,
                filter: "brightness(.9) drop-shadow(0 8px 7px rgba(0,0,0,.38))",
                duration: 0.09,
                ease: "power2.in"
            })
            .set(figure, { scaleX: direction * 0.76, skewY: direction * -3.5 })
            .to(figure, {
                scaleX: direction,
                skewY: 0,
                filter: "brightness(1) drop-shadow(0 8px 7px rgba(0,0,0,.32))",
                duration: 0.14,
                ease: "power2.out"
            });
    }

    function animateAlienTarget(alien, show) {
        var target = alien.querySelector(".ufo-game__target");
        if (!target) {
            return;
        }
        gsap.to(target, {
            autoAlpha: show ? 1 : 0,
            scale: show ? 1 : 0.55,
            duration: 0.12,
            ease: "power2.out",
            overwrite: true
        });
        gsap.to(alien.querySelector(".ufo-game__alien-figure"), {
            filter: show ? "brightness(1.12) drop-shadow(0 0 10px rgba(255,60,85,.45))" : "brightness(1)",
            duration: 0.12,
            overwrite: true
        });
    }

    function createAlien(cardIndex) {
        if (!alienSvgTemplate) {
            return null;
        }

        alienSequence += 1;
        var alien = document.createElement("div");
        alien.className = "ufo-game__alien";
        alien.setAttribute("data-alien-index", String(alienSequence));
        alien.innerHTML = '<span class="ufo-game__alien-figure"></span>' + targetMarkup("ufo-game__target");
        var figure = alien.querySelector(".ufo-game__alien-figure");
        var svgClone = alienSvgTemplate.cloneNode(true);
        uniquifySvgIds(svgClone, "ufoAlien" + alienSequence + "-");
        figure.appendChild(svgClone);
        var worksSection = document.querySelector(".my_works");
        (worksSection || document.body).appendChild(alien);

        rigAlien(alien);
        alien._idleTimeline = createAlienIdle(alien);
        alien._runTimeline = createAlienRun(alien);
        alien._idleTimeline.play(0);
        createAlienBlink(alien);

        alien._card = cardIndex;
        alien._direction = Math.random() < 0.5 ? 1 : -1;
        alien._visualDirection = 1;
        alien._motion = null;
        alien._actionCall = null;
        alien._figureState = "idle";
        alien._mode = "top";
        aliens.push(alien);

        gsap.set(alien, { x: 0, y: 0, transformOrigin: "50% 100%" });
        gsap.set(figure, { transformOrigin: "50% 100%" });
        gsap.set(alien.querySelector(".ufo-game__target"), { autoAlpha: 0, scale: 0.55 });

        alien.addEventListener("pointerenter", function () {
            if (!alien.classList.contains("is-hit")) {
                animateAlienTarget(alien, true);
            }
        });
        alien.addEventListener("pointerleave", function () {
            animateAlienTarget(alien, false);
        });
        alien.addEventListener("pointerdown", function (event) {
            event.preventDefault();
            event.stopPropagation();
            if (!alien.classList.contains("is-hit")) {
                shootAlien(alien, event.clientX, event.clientY);
            }
        });

        return alien;
    }

    function positionForCard(card, mode, alien) {
        var worksSection = document.querySelector(".my_works");
        var sectionRect = worksSection ? worksSection.getBoundingClientRect() : { left: 0, top: 0 };
        var rect = card.getBoundingClientRect();
        var localLeft = rect.left - sectionRect.left;
        var localTop = rect.top - sectionRect.top;
        var cardWidth = rect.width;
        var x = alien && Number.isFinite(alien._topX)
            ? alien._topX
            : localLeft + Math.max(12, (cardWidth - AW) / 2);
        var y = localTop - ALIEN_FOOT_Y;

        x = Math.max(localLeft + 8, Math.min(localLeft + cardWidth - AW - 8, x));

        if (mode === "hide") {
            x = localLeft + Math.max(12, Math.min(cardWidth - AW - 12, (cardWidth - AW) * rnd(0.18, 0.82)));
            y = localTop + 10;
        } else if (mode === "peek") {
            x = alien && Number.isFinite(alien._hideX) ? alien._hideX : x;
            y = localTop - 34;
        }

        return { x: x, y: y, cardTop: localTop, cardLeft: localLeft, cardWidth: cardWidth };
    }

    function killAlienAction(alien) {
        if (alien._motion) {
            alien._motion.kill();
            alien._motion = null;
        }
        if (alien._actionCall) {
            alien._actionCall.kill();
            alien._actionCall = null;
        }
        if (alien._hangTimeline) {
            alien._hangTimeline.kill();
            alien._hangTimeline = null;
        }
    }

    function chooseNextCardIndex(alien) {
        var list = cards();
        if (list.length < 2) {
            return alien._card;
        }
        var current = list[alien._card];
        var currentRect = current ? current.getBoundingClientRect() : list[0].getBoundingClientRect();
        var candidates = list.map(function (card, index) {
            var rect = card.getBoundingClientRect();
            return {
                index: index,
                distance: Math.hypot(
                    rect.left + rect.width / 2 - (currentRect.left + currentRect.width / 2),
                    rect.top + rect.height / 2 - (currentRect.top + currentRect.height / 2)
                )
            };
        }).filter(function (item) {
            return item.index !== alien._card;
        }).sort(function (a, b) {
            return a.distance - b.distance;
        });
        var pool = candidates.slice(0, Math.min(4, candidates.length));
        return pool[Math.floor(Math.random() * pool.length)].index;
    }

    function scheduleAlienAction(alien) {
        if (!alien.isConnected || alien.classList.contains("is-hit")) {
            return;
        }
        alien._actionCall = gsap.delayedCall(rnd(0.75, 1.65), function () {
            var roll = Math.random();
            if (roll < 0.30) {
                alienHide(alien);
            } else if (roll < 0.62) {
                alienRun(alien);
            } else {
                alienJumpToCard(alien);
            }
        });
    }

    function alienRun(alien) {
        alien._mode = "top";
        var list = cards();
        var card = list[alien._card];
        if (!card) {
            scheduleAlienAction(alien);
            return;
        }

        killAlienAction(alien);
        alien.style.zIndex = "10";

        /* Rebuild the run cycle for every real walk across a card.
           This prevents a previously paused/killed GSAP timeline from leaving
           the legs frozen while the wrapper keeps moving horizontally. */
        if (alien._runTimeline) {
            alien._runTimeline.kill();
        }
        alien._runTimeline = createAlienRun(alien);
        alien._figureState = "idle";
        setAlienFigureState(alien, "run");

        var spot = positionForCard(card, "top", alien);
        var leftEdge = spot.cardLeft + 10;
        var rightEdge = spot.cardLeft + spot.cardWidth - AW - 10;
        var currentX = Number(gsap.getProperty(alien, "x"));
        if (!Number.isFinite(currentX)) currentX = spot.x;
        var targetX = alien._direction > 0 ? rightEdge : leftEdge;

        if (Math.abs(targetX - currentX) < 18) {
            alien._direction *= -1;
            targetX = alien._direction > 0 ? rightEdge : leftEdge;
        }

        alien._topX = targetX;
        orientAlien(alien, alien._direction);

        alien._motion = gsap.to(alien, {
            x: targetX,
            y: spot.y,
            duration: Math.max(0.7, Math.abs(targetX - currentX) / rnd(105, 138)),
            ease: "none",
            overwrite: "auto",
            onStart: function () {
                setAlienFigureState(alien, "run");
            },
            onUpdate: function () {
                if (alien._runTimeline && alien._runTimeline.paused()) {
                    alien._runTimeline.play();
                }
            },
            onComplete: function () {
                alien._direction *= -1;
                setAlienFigureState(alien, "idle");
                scheduleAlienAction(alien);
            }
        });
    }

    function alienJumpToCard(alien) {
        alien._mode = "jump-card";
        var list = cards();
        var nextIndex = chooseNextCardIndex(alien);
        var nextCard = list[nextIndex];

        if (!nextCard || nextIndex === alien._card) {
            alienRun(alien);
            return;
        }

        killAlienAction(alien);
        var worksSection = document.querySelector(".my_works");
        if (!worksSection) {
            scheduleAlienAction(alien);
            return;
        }

        var sectionRect = worksSection.getBoundingClientRect();
        var nextRect = nextCard.getBoundingClientRect();
        var currentX = Number(gsap.getProperty(alien, "x"));
        var currentY = Number(gsap.getProperty(alien, "y"));
        var targetX = nextRect.left - sectionRect.left + Math.max(10, Math.min(nextRect.width - AW - 10, rnd(18, Math.max(22, nextRect.width - AW - 18))));
        var targetY = nextRect.top - sectionRect.top - ALIEN_FOOT_Y;
        var direction = targetX >= currentX ? 1 : -1;
        var horizontalDistance = Math.abs(targetX - currentX);
        var apexLift = Math.max(34, Math.min(68, 30 + horizontalDistance * 0.07));
        var apexY = Math.max(6, Math.min(currentY, targetY) - apexLift);
        var figure = alien.querySelector(".ufo-game__alien-figure");

        alien._direction = direction;
        alien._topX = targetX;
        alien.style.zIndex = "10";
        orientAlien(alien, direction);
        setAlienFigureState(alien, "jump");

        alien._motion = gsap.timeline({
            onComplete: function () {
                alien._card = nextIndex;
                alien._mode = "top";
                gsap.set(alien, { x: targetX, y: targetY, rotation: 0 });
                setAlienFigureState(alien, "idle");
                gsap.to(figure, {
                    scaleY: 0.90,
                    scaleX: direction * 1.04,
                    duration: 0.07,
                    yoyo: true,
                    repeat: 1,
                    ease: "power2.out",
                    onComplete: function () { gsap.set(figure, { scaleX: direction, scaleY: 1 }); }
                });
                scheduleAlienAction(alien);
            }
        })
            .to(figure, { scaleY: 0.88, duration: 0.09, ease: "power2.in" })
            .to(figure, { scaleY: 1, duration: 0.09, ease: "power2.out" })
            .to(alien, {
                x: currentX + (targetX - currentX) * 0.52,
                y: apexY,
                rotation: direction * 4,
                duration: Math.max(0.30, Math.min(0.52, horizontalDistance / 620)),
                ease: "power2.out"
            }, 0.05)
            .to(alien, {
                x: targetX,
                y: targetY,
                rotation: 0,
                duration: Math.max(0.30, Math.min(0.52, horizontalDistance / 620)),
                ease: "power2.in"
            });
    }

    function alienHide(alien) {
        alien._mode = "hide";
        var list = cards();
        var card = list[alien._card];
        if (!card) {
            scheduleAlienAction(alien);
            return;
        }

        killAlienAction(alien);
        setAlienFigureState(alien, "idle");
        alien.style.zIndex = "6";
        var spot = positionForCard(card, "hide", alien);
        alien._hideX = spot.x;

        alien._motion = gsap.to(alien, {
            x: spot.x,
            y: spot.y,
            rotation: 0,
            duration: 0.42,
            ease: "power2.in",
            overwrite: "auto",
            onComplete: function () {
                alien._actionCall = gsap.delayedCall(rnd(0.45, 1.0), function () {
                    alienPeek(alien);
                });
            }
        });
    }

    function alienPeek(alien) {
        alien._mode = "peek";
        var list = cards();
        var card = list[alien._card];
        if (!card) {
            scheduleAlienAction(alien);
            return;
        }

        killAlienAction(alien);
        alien.style.zIndex = "6";
        setAlienFigureState(alien, "idle");
        var spot = positionForCard(card, "peek", alien);
        var figure = alien.querySelector(".ufo-game__alien-figure");

        alien._motion = gsap.timeline({
            onComplete: function () {
                alien._actionCall = gsap.delayedCall(rnd(0.65, 1.25), function () {
                    alienPopOntoCard(alien);
                });
            }
        })
            .to(alien, {
                x: spot.x,
                y: spot.y,
                duration: 0.38,
                ease: "back.out(1.35)"
            })
            .to(figure, {
                rotation: alien._direction > 0 ? 4 : -4,
                duration: 0.22,
                yoyo: true,
                repeat: 1,
                ease: "sine.inOut"
            }, "-=0.12");
    }

    function alienPopOntoCard(alien) {
        alien._mode = "jump";
        var list = cards();
        var card = list[alien._card];
        if (!card) {
            scheduleAlienAction(alien);
            return;
        }

        killAlienAction(alien);
        var topSpot = positionForCard(card, "top", alien);
        var startX = Number(gsap.getProperty(alien, "x"));
        var startY = Number(gsap.getProperty(alien, "y"));
        if (!Number.isFinite(startX)) startX = topSpot.x;
        if (!Number.isFinite(startY)) startY = topSpot.cardTop - 34;

        var targetX = Math.max(
            topSpot.cardLeft + 10,
            Math.min(topSpot.cardLeft + topSpot.cardWidth - AW - 10, startX + rnd(-28, 28))
        );
        var apexY = Math.max(8, topSpot.y - rnd(22, 38));
        var direction = targetX >= startX ? 1 : -1;
        var figure = alien.querySelector(".ufo-game__alien-figure");

        alien._direction = direction;
        alien._topX = targetX;
        alien.style.zIndex = "10";
        setAlienFigureState(alien, "jump");
        orientAlien(alien, direction);

        alien._motion = gsap.timeline({
            onComplete: function () {
                alien._mode = "top";
                setAlienFigureState(alien, "idle");
                gsap.set(alien, { y: topSpot.y, rotation: 0 });
                gsap.to(figure, {
                    scaleY: 0.91,
                    scaleX: direction * 1.05,
                    duration: 0.07,
                    yoyo: true,
                    repeat: 1,
                    ease: "power2.out",
                    onComplete: function () {
                        gsap.set(figure, { scaleX: direction, scaleY: 1 });
                    }
                });
                scheduleAlienAction(alien);
            }
        })
            .to(figure, { scaleY: 0.88, duration: 0.08, ease: "power2.in" })
            .to(figure, { scaleY: 1, duration: 0.09, ease: "power2.out" })
            .to(alien, {
                x: startX + (targetX - startX) * 0.55,
                y: apexY,
                rotation: direction * 3,
                duration: 0.24,
                ease: "power2.out"
            }, 0.06)
            .to(alien, {
                x: targetX,
                y: topSpot.y,
                rotation: 0,
                duration: 0.25,
                ease: "power2.in"
            });
    }

    function setAlienHangPose(alien) {
        setAlienFigureState(alien, "idle");
        if (alien._idleTimeline) {
            alien._idleTimeline.pause();
        }

        gsap.to(part(alien, "armLeft"), { rotation: 126, duration: 0.28, ease: "power2.out" });
        gsap.to(part(alien, "forearmLeftRig"), { rotation: -10, duration: 0.28, ease: "power2.out" });
        gsap.to(part(alien, "handLeftRig"), { rotation: -6, duration: 0.28, ease: "power2.out" });
        gsap.to(part(alien, "armRight"), { rotation: -126, duration: 0.28, ease: "power2.out" });
        gsap.to(part(alien, "forearmRightRig"), { rotation: 10, duration: 0.28, ease: "power2.out" });
        gsap.to(part(alien, "handRightRig"), { rotation: 6, duration: 0.28, ease: "power2.out" });
        gsap.to(part(alien, "legLeft"), { rotation: 8, duration: 0.3 });
        gsap.to(part(alien, "shinLeftRig"), { rotation: 18, duration: 0.3 });
        gsap.to(part(alien, "legRight"), { rotation: -8, duration: 0.3 });
        gsap.to(part(alien, "shinRightRig"), { rotation: 14, duration: 0.3 });
    }

    function alienHang(alien) {
        alien._mode = "hang";
        var list = cards();
        var nextIndex = Math.random() < 0.55 ? alien._card : chooseNextCardIndex(alien);
        var card = list[nextIndex];

        if (!card) {
            scheduleAlienAction(alien);
            return;
        }

        killAlienAction(alien);
        alien.style.zIndex = "10";
        var spot = positionForCard(card, "hang", alien);
        var currentX = Number(gsap.getProperty(alien, "x")) || spot.x;
        var currentY = Number(gsap.getProperty(alien, "y")) || spot.y;
        var direction = spot.x >= currentX ? 1 : -1;
        var figure = alien.querySelector(".ufo-game__alien-figure");
        var apexY = Math.min(currentY, spot.y) - rnd(78, 120);

        setAlienFigureState(alien, "jump");
        gsap.to(figure, { scaleX: direction, duration: 0.12, overwrite: true });

        alien._motion = gsap.timeline({
            onComplete: function () {
                alien._card = nextIndex;
                alien._motion = null;
                gsap.to(figure, { scaleX: direction, rotation: 0, duration: 0.15 });
                setAlienHangPose(alien);

                alien._hangTimeline = gsap.timeline({ repeat: -1, yoyo: true })
                    .to(figure, { rotation: direction * 3.5, x: direction * 3, duration: 0.85, ease: "sine.inOut" })
                    .to(part(alien, "legLeft"), { rotation: 13, duration: 0.85, ease: "sine.inOut" }, 0)
                    .to(part(alien, "legRight"), { rotation: -13, duration: 0.85, ease: "sine.inOut" }, 0);

                alien._actionCall = gsap.delayedCall(rnd(1.8, 3.6), function () {
                    if (alien._hangTimeline) {
                        alien._hangTimeline.kill();
                        alien._hangTimeline = null;
                    }
                    gsap.to(figure, { rotation: 0, x: 0, duration: 0.18 });
                    alienJumpToCard(alien);
                });
            }
        });

        alien._motion
            .to(figure, { scaleY: 0.9, scaleX: direction * 1.06, duration: 0.1, ease: "power2.in" })
            .to(figure, { scaleY: 1, scaleX: direction, duration: 0.12, ease: "power2.out" })
            .to(alien, {
                x: currentX + (spot.x - currentX) * 0.5,
                y: apexY,
                rotation: direction * 6,
                duration: 0.38,
                ease: "power2.out"
            }, 0.08)
            .to(alien, {
                x: spot.x,
                y: spot.y,
                rotation: 0,
                duration: 0.4,
                ease: "power2.in"
            })
            .to(figure, { scaleY: 0.94, scaleX: direction * 1.03, duration: 0.08, yoyo: true, repeat: 1 }, "-=0.08");
    }

    function releaseAliens() {
        if (!worksReleased || aliensReleasedOnce || !ship || shipDestroyed || aliens.length || !alienSvgTemplate) {
            return;
        }

        var worksSection = document.querySelector(".my_works");
        var list = cards();
        if (!worksSection || !list.length) {
            return;
        }

        if (shipWanderTween) {
            shipWanderTween.kill();
            shipWanderTween = null;
        }
        if (shipDepthTween) {
            shipDepthTween.kill();
            shipDepthTween = null;
        }
        if (shipDepthCall) {
            shipDepthCall.kill();
            shipDepthCall = null;
        }

        var worksRect = worksSection.getBoundingClientRect();
        var releaseX = Math.max(20, Math.min(window.innerWidth - SW - 20, worksRect.left + worksRect.width * 0.5 - SW * 0.5));
        var releaseY = Math.max(70, Math.min(window.innerHeight - SH - 30, worksRect.top + 26));

        gsap.to(ship, {
            x: releaseX,
            y: releaseY,
            rotation: 0,
            scale: 0.86,
            autoAlpha: 1,
            duration: 0.8,
            ease: "power2.inOut",
            onUpdate: updateShipLayer,
            onComplete: function () {
                if (!ship || shipDestroyed) {
                    return;
                }

                aliensReleasedOnce = true;
                var beam = ship.querySelector(".ufo-game__beam");
                gsap.timeline()
                    .to(beam, { scaleY: 1, autoAlpha: 1, duration: 0.26, ease: "power2.out" })
                    .to(beam, { scaleY: 0, autoAlpha: 0, duration: 0.36, ease: "power2.in" }, "+=0.55");

                var shipRect = ship.getBoundingClientRect();
                var sectionRect = worksSection.getBoundingClientRect();
                var count = Math.min(window.innerWidth < 768 ? 2 : 3, list.length);
                var step = Math.max(1, Math.floor(list.length / count));

                for (var i = 0; i < count; i += 1) {
                    (function (index) {
                        var cardIndex = Math.min(list.length - 1, index * step);
                        var card = list[cardIndex];
                        var alien = createAlien(cardIndex);
                        if (!alien) {
                            return;
                        }

                        var destination = positionForCard(card, "top", alien);
                        var startX = shipRect.left + shipRect.width / 2 - sectionRect.left - AW / 2 + (index - (count - 1) / 2) * 12;
                        var startY = shipRect.top + shipRect.height * 0.64 - sectionRect.top;

                        startX = Math.max(8, Math.min(sectionRect.width - AW - 8, startX));
                        startY = Math.max(8, startY);

                        var apex = Math.max(8, Math.min(startY, destination.y) - rnd(28, 48));
                        alien._topX = destination.x;
                        alien.style.zIndex = "10";
                        gsap.set(alien, { x: startX, y: startY, scale: 0.72, autoAlpha: 0 });
                        setAlienFigureState(alien, "jump");

                        alien._motion = gsap.timeline({
                            delay: index * 0.12,
                            onComplete: function () {
                                alien._mode = "top";
                                gsap.set(alien, { x: destination.x, y: destination.y, scale: 1, rotation: 0 });
                                setAlienFigureState(alien, "idle");
                                scheduleAlienAction(alien);
                            }
                        })
                            .to(alien, { autoAlpha: 1, scale: 1, duration: 0.16 })
                            .to(alien, {
                                x: startX + (destination.x - startX) * 0.5,
                                y: apex,
                                duration: 0.32,
                                ease: "power2.out"
                            }, 0)
                            .to(alien, {
                                x: destination.x,
                                y: destination.y,
                                duration: 0.34,
                                ease: "power2.in"
                            });
                    }(i));
                }

                gsap.delayedCall(1.25, function () {
                    wanderShip();
                    animateShipDepth();
                });
            }
        });
    }

    function setupWorksReleaseTrigger() {
        var worksSection = document.querySelector(".my_works");
        if (!worksSection || worksReleaseTrigger) {
            return;
        }

        function releaseOnce() {
            worksReleased = true;
            releaseAliens();
        }

        if (window.ScrollTrigger) {
            gsap.registerPlugin(window.ScrollTrigger);
            worksReleaseTrigger = window.ScrollTrigger.create({
                trigger: worksSection,
                start: "top 72%",
                once: true,
                onEnter: releaseOnce
            });
        } else if ("IntersectionObserver" in window) {
            var observer = new IntersectionObserver(function (entries) {
                if (entries.some(function (entry) { return entry.isIntersecting; })) {
                    observer.disconnect();
                    releaseOnce();
                }
            }, { threshold: 0.12 });
            observer.observe(worksSection);
            worksReleaseTrigger = { kill: function () { observer.disconnect(); } };
        }
    }

    function muzzle(x, y) {
        var flash = document.createElement("span");
        flash.className = "ufo-game__muzzle";
        game.appendChild(flash);
        gsap.set(flash, { x: x, y: y, scale: 0.2, autoAlpha: 1 });
        gsap.to(flash, {
            scale: 1.7,
            autoAlpha: 0,
            duration: 0.24,
            ease: "power2.out",
            onComplete: function () { flash.remove(); }
        });
    }

    function sparks(x, y, count, minDistance, maxDistance) {
        for (var i = 0; i < count; i += 1) {
            var spark = document.createElement("span");
            spark.className = "ufo-game__spark";
            game.appendChild(spark);
            var angle = rnd(0, Math.PI * 2);
            var distance = rnd(minDistance, maxDistance);
            gsap.set(spark, { x: x, y: y, scale: rnd(0.5, 1.25), autoAlpha: 1 });
            gsap.to(spark, {
                x: x + Math.cos(angle) * distance,
                y: y + Math.sin(angle) * distance,
                scale: 0,
                rotation: rnd(-250, 250),
                autoAlpha: 0,
                duration: rnd(0.35, 0.75),
                ease: "power3.out",
                onComplete: function (node) {
                    return function () { node.remove(); };
                }(spark)
            });
        }
    }

    function explosion(x, y, size) {
        var blast = document.createElement("span");
        blast.className = "ufo-game__big-explosion";
        game.appendChild(blast);
        gsap.set(blast, { x: x, y: y, scale: 0.1, autoAlpha: 1 });
        gsap.timeline({ onComplete: function () { blast.remove(); } })
            .to(blast, { scale: size || 1, duration: 0.22, ease: "power3.out" })
            .to(blast, { scale: (size || 1) * 1.55, autoAlpha: 0, duration: 0.42, ease: "power2.out" });
    }

    function shootAlien(alien, x, y) {
        alien.classList.add("is-hit");
        animateAlienTarget(alien, false);
        killAlienAction(alien);
        if (alien._runTimeline) alien._runTimeline.kill();
        if (alien._idleTimeline) alien._idleTimeline.kill();
        if (alien._blinkCall) alien._blinkCall.kill();
        muzzle(x, y);
        var rect = alien.getBoundingClientRect();
        var cx = rect.left + rect.width / 2;
        var cy = rect.top + rect.height / 2;
        sparks(cx, cy, 14, 25, 88);
        explosion(cx, cy, 0.7);
        gsap.to(alien, {
            rotation: rnd(-65, 65),
            scale: 0.15,
            autoAlpha: 0,
            duration: 0.34,
            ease: "back.in(2)",
            onComplete: function () {
                alien.remove();
                aliens = aliens.filter(function (item) { return item !== alien; });
            }
        });
    }

    function breakShipApart(cx, cy) {
        if (!ship) {
            return;
        }
        var visual = ship.querySelector(".ufo-game__ship-visual");
        var fragments = ["dome", "rim", "left", "right"];
        fragments.forEach(function (name, index) {
            var fragment = document.createElement("span");
            fragment.className = "ufo-game__ship-fragment ufo-game__ship-fragment--" + name;
            game.appendChild(fragment);
            gsap.set(fragment, { x: cx, y: cy, autoAlpha: 1, scale: 1 });
            gsap.to(fragment, {
                x: cx + (index < 2 ? rnd(-150, -55) : rnd(55, 150)),
                y: cy + rnd(-80, 150),
                rotation: rnd(-420, 420),
                scale: rnd(0.45, 0.9),
                autoAlpha: 0,
                duration: rnd(0.7, 1.15),
                ease: "power2.out",
                onComplete: function (node) {
                    return function () { node.remove(); };
                }(fragment)
            });
        });
        if (visual) {
            gsap.set(visual, { autoAlpha: 0 });
        }
    }

    function impactShockwave(x, y) {
        var ring = document.createElement("span");
        ring.className = "ufo-game__shockwave";
        game.appendChild(ring);
        gsap.set(ring, { x: x, y: y, scale: 0.2, autoAlpha: 1 });
        gsap.to(ring, {
            scale: 2.7,
            autoAlpha: 0,
            duration: 0.55,
            ease: "power2.out",
            onComplete: function () { ring.remove(); }
        });
    }

    function shootShip(x, y) {
        if (!ship || shipDestroyed) {
            return;
        }
        shipDestroyed = true;
        animateShipTarget(false);
        if (shipWanderTween) shipWanderTween.kill();
        if (shipDepthTween) shipDepthTween.kill();
        if (shipDepthCall) shipDepthCall.kill();
        if (shipReleaseCall) shipReleaseCall.kill();
        muzzle(x, y);

        var rect = ship.getBoundingClientRect();
        var impactY = Math.max(70, window.innerHeight - SH * 0.72);
        var impactX = Number(gsap.getProperty(ship, "x")) + rnd(-150, 150);

        gsap.timeline({
            onComplete: function () {
                if (!ship) {
                    return;
                }
                var finalRect = ship.getBoundingClientRect();
                var fx = finalRect.left + finalRect.width / 2;
                var fy = Math.min(window.innerHeight - 18, finalRect.top + finalRect.height * 0.55);

                /* The ship visibly tears apart at impact, then the explosion follows. */
                impactShockwave(fx, fy);
                sparks(fx, fy, 46, 45, 220);
                breakShipApart(fx, fy);
                explosion(fx - 22, fy - 4, 0.85);
                gsap.delayedCall(0.08, function () { explosion(fx + 26, fy + 3, 1.05); });
                gsap.delayedCall(0.16, function () { explosion(fx, fy - 10, 1.45); });

                gsap.delayedCall(0.38, function () {
                    if (ship) {
                        ship.remove();
                        ship = null;
                        shipTargetVisible = false;
                    }
                });
                shipRespawnCall = gsap.delayedCall(6.5, createShip);
            }
        })
            .to(ship, {
                x: "+=" + rnd(-26, 26),
                y: "+=" + rnd(-12, 18),
                rotation: rnd(-18, 18),
                duration: 0.08,
                yoyo: true,
                repeat: 5,
                ease: "none"
            })
            .to(ship, {
                x: impactX,
                y: impactY,
                rotation: rnd(-210, 210),
                scale: 0.82,
                autoAlpha: 1,
                duration: 1.0,
                ease: "power2.in",
                onUpdate: function () {
                    updateShipLayer();
                    if (Math.random() < 0.28 && ship) {
                        var r = ship.getBoundingClientRect();
                        sparks(r.left + r.width / 2, r.top + r.height / 2, 2, 8, 34);
                    }
                }
            })
            .to(ship, {
                scaleX: 1.14,
                scaleY: 0.72,
                y: impactY + 7,
                duration: 0.08,
                ease: "power3.in"
            });
    }

    function cleanupAlien(alien) {
        killAlienAction(alien);
        if (alien._runTimeline) alien._runTimeline.kill();
        if (alien._idleTimeline) alien._idleTimeline.kill();
        if (alien._blinkCall) alien._blinkCall.kill();
    }

    function start() {
        if (reduceMotion) {
            return;
        }

        var inlineTemplate = document.getElementById("alienSvgTemplate");
        if (inlineTemplate && inlineTemplate.innerHTML.trim()) {
            alienSvgTemplate = parseAlienSvg(inlineTemplate.innerHTML);
            gsap.delayedCall(5, createShip);
            setupWorksReleaseTrigger();
            return;
        }

        // The alien SVG is embedded in index.html so local file:// preview works
        // without CORS/XHR restrictions. If the template is unavailable we still
        // keep the UFO game running, but do not attempt a local fetch().
        gsap.delayedCall(5, createShip);
        setupWorksReleaseTrigger();
    }

    var scrollSyncCall = null;
    window.addEventListener("scroll", function () {
        if (scrollSyncCall) {
            scrollSyncCall.kill();
        }
        scrollSyncCall = gsap.delayedCall(0.05, function () {
            var list = cards();
            aliens.forEach(function (alien) {
                if (!alien.isConnected || alien.classList.contains("is-hit")) return;
                if (alien._motion && alien._motion.isActive && alien._motion.isActive()) return;
                var card = list[alien._card];
                if (!card) return;
                var mode = alien._mode === "hide" || alien._mode === "peek" ? alien._mode : "top";
                var spot = positionForCard(card, mode, alien);
                gsap.set(alien, { x: spot.x, y: spot.y });
            });
        });
    }, { passive: true });

    window.addEventListener("resize", function () {
        aliens.forEach(function (alien) {
            if (!alien.isConnected || alien.classList.contains("is-hit")) return;
            var list = cards();
            var card = list[alien._card];
            if (!card) return;
            killAlienAction(alien);
            var mode = alien._mode === "hide" || alien._mode === "peek" ? alien._mode : "top";
            var spot = positionForCard(card, mode, alien);
            alien.style.zIndex = (mode === "hide" || mode === "peek") ? "6" : "10";
            gsap.to(alien, { x: spot.x, y: spot.y, duration: 0.3, ease: "power2.out", onComplete: function () { scheduleAlienAction(alien); } });
        });
    });

    window.addEventListener("beforeunload", function () {
        if (shipWanderTween) shipWanderTween.kill();
        if (shipDepthTween) shipDepthTween.kill();
        if (shipDepthCall) shipDepthCall.kill();
        if (shipReleaseCall) shipReleaseCall.kill();
        if (shipRespawnCall) shipRespawnCall.kill();
        if (worksReleaseTrigger && worksReleaseTrigger.kill) worksReleaseTrigger.kill();
        if (scrollSyncCall) scrollSyncCall.kill();
        aliens.forEach(cleanupAlien);
    });

    gsap.delayedCall(5, start);
})();
