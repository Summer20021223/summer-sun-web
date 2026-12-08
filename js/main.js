/* ==========================================================================
   Yuqian Sun — portfolio framework JS
   Vanilla JS only. Handles: mobile nav, header scroll state, project card
   hover-to-video swap, lazy-loaded in-page videos, and scroll reveal.
   ========================================================================== */

(function () {
  "use strict";

  /* ---- Mobile nav toggle ---- */
  var navToggle = document.getElementById("navToggle");
  if (navToggle) {
    navToggle.addEventListener("click", function () {
      var isOpen = document.body.classList.toggle("nav-open");
      navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
    document.querySelectorAll(".main-nav .nav-link").forEach(function (link) {
      link.addEventListener("click", function () {
        document.body.classList.remove("nav-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---- Header background on scroll ---- */
  var header = document.getElementById("siteHeader");
  if (header) {
    var updateHeader = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 40);
    };
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
  }

  /* ---- Mark current page in nav ---- */
  var currentPath = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-link").forEach(function (link) {
    var linkPath = link.getAttribute("href").split("#")[0] || "index.html";
    if (linkPath === currentPath) link.classList.add("is-active");
  });

  /* ---- Showreel: silently handle blocked autoplay ---- */
  var showreelVideo = document.getElementById("showreelVideo");
  if (showreelVideo) {
    var playPromise = showreelVideo.play();
    if (playPromise && playPromise.catch) playPromise.catch(function () {});
  }

  /* ---- Project card hover-to-video swap ----
     Video src is assigned lazily (on first hover) so nothing downloads
     until a visitor actually shows interest. If no video file exists yet
     at that path, the card simply keeps showing the still cover image. */
  // Touch-only devices (phones/tablets) have no real hover: a tap would
  // fire mouseenter, start downloading the 10–13 MB hover clip and then
  // navigate away. There the card simply shows its cover still and acts
  // as a plain link. Devices with a mouse/trackpad behave exactly as before.
  var canHover = !window.matchMedia || window.matchMedia("(hover: hover)").matches;
  document.querySelectorAll(".project-media[data-hover-video]").forEach(function (media) {
    if (!canHover) return;
    var video = media.querySelector(".project-hover-video");
    if (!video) return;
    var src = media.getAttribute("data-hover-video");
    var loaded = false;
    var failed = false;
    var hovering = false;

    video.addEventListener("error", function () {
      failed = true;
      media.classList.add("no-video");
    });

    // Safety net alongside the native `loop` attribute: some exports
    // (odd keyframe structure, missing faststart, etc.) can cause a
    // browser to stop on the last frame instead of looping. If that
    // happens while the card is still hovered, restart immediately.
    video.addEventListener("ended", function () {
      if (!hovering) return;
      video.currentTime = 0;
      var p = video.play();
      if (p && p.catch) p.catch(function () {});
    });

    var enter = function () {
      if (failed) return;
      hovering = true;
      if (!loaded) {
        video.src = src;
        loaded = true;
      }
      media.classList.add("is-hovering");
      var p = video.play();
      if (p && p.catch) p.catch(function () {});
    };

    var leave = function () {
      hovering = false;
      media.classList.remove("is-hovering");
      video.pause();
      video.currentTime = 0;
    };

    media.addEventListener("mouseenter", enter);
    media.addEventListener("mouseleave", leave);
    media.addEventListener("focus", enter);
    media.addEventListener("blur", leave);
  });

  /* ---- Lazy-loaded in-page videos (project detail pages) ----
     Any <video class="lazy-video" data-src="..."> only receives its
     source once it's approaching the viewport (real src assigned +
     load() called), autoplays once actually visible, and pauses again
     once it scrolls away — keeps heavy project pages (e.g. Cosmic
     Blue's seven closing shots) from fetching/decoding everything at
     once. rootMargin gives each clip a head start so it's buffered
     before the user actually reaches it. */
  var lazyVideos = document.querySelectorAll("video.lazy-video[data-src]");
  if (lazyVideos.length) {
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            var v = entry.target;
            if (entry.isIntersecting) {
              if (!v.src) {
                v.src = v.getAttribute("data-src");
                v.load();
              }
              var p = v.play();
              if (p && p.catch) p.catch(function () {});
            } else if (v.src) {
              v.pause();
            }
          });
        },
        { rootMargin: "200px 0px" }
      );
      lazyVideos.forEach(function (v) { io.observe(v); });
    } else {
      lazyVideos.forEach(function (v) {
        v.src = v.getAttribute("data-src");
        v.load();
      });
    }
  }

  /* ---- Deferred autoplay videos (e.g. Cosmic Blue closing shots) ----
     <video class="defer-video" autoplay muted loop data-src="..."
     data-src-mobile="..." data-poster="..."> only gets its poster and
     source about 1.5 screens before it scrolls into view; from then
     on the native autoplay/loop attributes behave exactly as before (it
     is not paused when scrolled away). Phones get the lighter mobile file. */
  var deferVideos = document.querySelectorAll("video.defer-video[data-src]");
  if (deferVideos.length) {
    var small = window.matchMedia && window.matchMedia("(max-width: 900px)").matches;
    var startVideo = function (v) {
      if (v.getAttribute("src")) return;
      if (v.getAttribute("data-poster")) v.poster = v.getAttribute("data-poster");
      v.src = (small && v.getAttribute("data-src-mobile")) || v.getAttribute("data-src");
      var p = v.play();
      if (p && p.catch) p.catch(function () {});
    };
    if ("IntersectionObserver" in window) {
      var deferIo = new IntersectionObserver(
        function (entries, obs) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              startVideo(entry.target);
              obs.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "150% 0px" }
      );
      deferVideos.forEach(function (v) { deferIo.observe(v); });
    } else {
      deferVideos.forEach(startVideo);
    }
  }

  /* ---- Scroll reveal ---- */
  var revealEls = document.querySelectorAll(".reveal");
  if (revealEls.length) {
    if ("IntersectionObserver" in window) {
      var revealIo = new IntersectionObserver(
        function (entries, obs) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      revealEls.forEach(function (el) { revealIo.observe(el); });
    } else {
      revealEls.forEach(function (el) { el.classList.add("is-visible"); });
    }
  }
})();
