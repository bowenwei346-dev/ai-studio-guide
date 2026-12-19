(() => {
  "use strict";

  const $ = selector => document.querySelector(selector);
  const reader = $("#reader");
  const contents = $("#contents");
  const spread = $(".spread");
  const viewer = $("#viewer");
  const large = $("#large");
  const narrow = matchMedia("(max-width: 760px)");
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
  // Reserve only a visible desktop scrollbar so opening a modal never shifts the books.
  if (innerWidth > document.documentElement.clientWidth) {
    document.documentElement.style.scrollbarGutter = "stable";
  }
  const icon = name => `<svg class="icon" aria-hidden="true"><use href="#${name}"/></svg>`;
  const number = n => String(n).padStart(2, "0");
  const tools = {
    Claude: { site: "https://claude.ai/new", logo: "claude" },
    ChatGPT: { site: "https://chatgpt.com/", logo: "openai" }
  };

  let current = 0;
  let lang = "zh";
  let deskBook;
  let motion;
  const translate = (zh, en) => lang === "zh" ? zh : en;
  const mark = product => `<img class="${tools[product].logo}" src="assets/${tools[product].logo}.svg" alt="">`;

  // Keep both contact surfaces in sync without repeating the account IDs.
  $("#contact .feedback").before($(".quick-contact .contact-list").cloneNode(true));
  let contactTimer;

  function setLanguage(value) {
    lang = value === "en" ? "en" : "zh";
    $(".quick-contact .feedback").textContent = "";
    document.documentElement.lang = translate("zh-CN", "en");
    document.title = translate("Claude 与 ChatGPT 使用指南 · AI Studio", "A practical guide to Claude & ChatGPT · AI Studio");
    document.querySelectorAll("[data-language]").forEach(button => {
      button.ariaLabel = translate("Switch to English", "切换到中文");
    });
    document.querySelectorAll("[data-label]").forEach(element => {
      element.dataset.zh ||= element.getAttribute("aria-label");
      element.setAttribute("aria-label", translate(element.dataset.zh, element.dataset.label));
    });
    document.querySelectorAll(".poster").forEach(link => {
      link.querySelector("img").alt = link.dataset.poster + translate(" 一对一专属服务价目表", " service prices");
    });
    if (reader.open) renderLesson();
    try { localStorage.setItem("lang", document.documentElement.lang); } catch {}
  }

  function openContents() {
    motion?.finish();
    $(".chapters").innerHTML = Object.keys(tools).map(product => {
      const rows = lessons.map((lesson, index) => {
        if (lesson.product !== product) return "";
        const active = reader.open && current === index ? 'aria-current="page"' : "";
        return `<button data-lesson="${index}" ${active}>
          <small>${number(index + 1)}</small>${lesson[lang].title}${icon("arrow")}
        </button>`;
      }).join("");
      return `<h3>${mark(product)}${product}</h3>${rows}`;
    }).join("");
    contents.showModal();
    contents.scrollTop = 0;
  }

  function renderLesson(direction = 0) {
    motion?.finish();
    const lesson = lessons[current];
    const { product, help } = lesson;
    const { title, steps, prompt, follow, sample } = lesson[lang];
    const download = sample ? `<a class="sample" href="${sample[0]}" download>${sample[1]}</a>` : "";
    const support = help ? `<a class="help" href="${help}" target="_blank" rel="noopener">${translate("官方帮助", "Official help")}${icon("up-right")}</a>` : "";
    const [oldLeft, oldRight] = spread.children;

    spread.innerHTML = `
      <section class="page steps">
        <div class="section-label">${mark(product)}${product}
          <small>${translate(`第 ${number(current + 1)} 课`, `Lesson ${number(current + 1)}`)}</small>
        </div>
        <h2 tabindex="-1">${title}</h2>
        <ol>${steps.map(text => `<li>${text}</li>`).join("")}</ol>
        ${download}
        <div class="page-links">
          <a class="open-tool" href="${tools[product].site}" target="_blank" rel="noopener">${translate("打开", "Open")} ${product}${icon("up-right")}</a>
          ${support}
        </div>
      </section>
      <section class="page practice">
        <h3 class="section-label">${icon("book")}${translate("示例提示词", "Example prompt")}</h3>
        <blockquote>${prompt}</blockquote>
        <div class="follow"><b>${translate("接着问", "Follow up")}</b><span>${follow}</span></div>
        <div class="copy-group">
          <button class="copy-prompt" data-copy="blockquote">${icon("copy")}${translate("复制提示词", "Copy prompt")}</button>
          <button class="copy-follow" data-copy=".follow span">${translate("复制追问", "Copy follow-up")}</button>
        </div>
        <div class="feedback" role="status"></div>
      </section>`;

    $(".reader-scroll").scrollTop = 0;
    $("#prev").disabled = current === 0;
    $("#progress").textContent = `${number(current + 1)} / ${number(lessons.length)}`;
    const last = current === lessons.length - 1;
    $(".next-label").textContent = last ? translate("合上", "Close") : translate("下一课", "Next");
    $("#next use").setAttribute("href", last ? "#close" : "#arrow");
    reader.ariaLabel = `${product} · ${title}`;

    if (!direction || reduceMotion.matches) return;
    if (narrow.matches) {
      spread.animate([{ opacity: .45, transform: `translateX(${direction * 18}px)` }, { opacity: 1, transform: "none" }], { duration: 220 });
    } else {
      turnPage(oldLeft, oldRight, direction);
    }
  }

  // Lay a temporary two-sided leaf over the new spread. Only the live pages
  // are interactive, including when readers skip ahead before a turn finishes.
  function turnPage(oldLeft, oldRight, direction) {
    const scroller = $(".reader-scroll");
    scroller.classList.toggle("roomy", scroller.scrollHeight <= scroller.clientHeight);
    const forward = direction > 0;
    const [newLeft, newRight] = spread.children;
    const under = forward ? oldLeft : oldRight;
    const leaf = document.createElement("div");
    under.classList.add("under");
    under.inert = leaf.inert = true;
    leaf.className = "turn";
    leaf.append(forward ? oldRight : newRight.cloneNode(true), forward ? newLeft.cloneNode(true) : oldLeft);
    spread.append(under, leaf);
    const timing = {
      duration: 650, easing: "cubic-bezier(.42,.02,.2,1)",
      direction: forward ? "normal" : "reverse", fill: "both"
    };
    const turn = leaf.animate([{ transform: "rotateY(0)" }, { transform: "rotateY(-180deg)" }], timing);
    leaf.lastElementChild.animate([
      { opacity: 0, easing: "step-end" }, { opacity: 1, offset: .5 }, { opacity: 1 }
    ], timing);
    turn.onfinish = () => { leaf.remove(); under.remove(); };
  }

  // Capture the resting transform before showModal() releases :hover.
  function bookPose() {
    if (reduceMotion.matches || !deskBook || !deskBook.animate) return;
    const desk = deskBook.parentElement.getBoundingClientRect();
    const style = getComputedStyle(deskBook);
    const width = parseFloat(style.width);
    const height = parseFloat(style.height);
    const x = desk.left + parseFloat(style.left) + width / 2;
    const y = desk.top + parseFloat(style.top) + height / 2;
    if (y < -height / 2 || y > innerHeight + height / 2 || !width || !height) return;
    return {
      x, y, width, height, turn: style.transform,
      eyeX: desk.left + desk.width / 2, eyeY: desk.top + desk.height / 2,
      depth: getComputedStyle(deskBook.parentElement).perspective
    };
  }

  function flyBook(pose, closing = false) {
    if (!pose) {
      if (closing) reader.close();
      return;
    }
    const scroller = $(".reader-scroll");
    const frame = scroller.getBoundingClientRect();
    const sheet = spread.getBoundingClientRect();
    const single = getComputedStyle(spread).display === "block";
    const w = single ? sheet.width : sheet.width / 2;
    const left = sheet.right - w;
    const top = Math.max(sheet.top, frame.top);
    const h = Math.min(sheet.bottom, frame.bottom) - top;
    if (w < 1 || h < 1) {
      if (closing) reader.close();
      return;
    }
    const flight = document.createElement("div");
    flight.className = "book-flight";
    flight.inert = true;
    flight.setAttribute("aria-hidden", "true");
    flight.innerHTML = `
      <div class="camera">
        <div class="moving-book">
          <div class="cast-shadow"></div>
          <div class="jacket binding-base"></div>
          <div class="page-block"><div class="tint"></div></div>
          <div class="inside-cover"><div class="tint"></div></div>
          <div class="cover-front"><div class="jacket"></div><div class="tint"></div></div>
        </div>
      </div>`;
    const find = selector => flight.querySelector(selector);
    const camera = find(".camera");
    Object.assign(camera.style, { left: `${left}px`, top: `${top}px`, width: `${w}px`, height: `${h}px` });
    // The cover's lettering is sized in container units. Keep its original ratio
    // independently of the aspect ratio of the open pages.
    const coverHeight = w * pose.height / pose.width;
    flight.style.setProperty("--cover-height", `${coverHeight}px`);
    flight.style.setProperty("--cover-scale", h / coverHeight);
    flight.classList.add(deskBook.classList.contains("claude") ? "claude" : "chatgpt");
    const binding = deskBook.querySelector(".binding").cloneNode(true);
    const cover = binding.cloneNode(false);
    cover.append(binding.querySelector(".cover"));
    find(".binding-base").append(binding);
    find(".cover-front .jacket").append(cover);

    // Use the visible part of the lesson, even when closing a scrolled page.
    function print(face, pages) {
      const copy = document.createElement("div");
      copy.className = "facsimile";
      copy.style.top = `${sheet.top - top}px`;
      copy.style.height = `${sheet.height}px`;
      copy.append(...pages.map(page => page.cloneNode(true)));
      find(face).prepend(copy);
    }
    const [steps, practice] = spread.children;
    print(".page-block", single ? [steps, practice] : [practice]);
    if (single) find(".inside-cover").classList.add("endpaper");
    else print(".inside-cover", [steps]);
    reader.append(flight);
    scroller.classList.add("in-motion");

    const tracks = [];
    const duration = closing ? 610 : 900;
    function track(node, frames, easing = "linear") {
      const animation = node.animate(frames, {
        duration, easing, fill: "both", direction: closing ? "reverse" : "normal"
      });
      tracks.push(animation);
      return animation;
    }

    // Move the perspective origin from the desk to the book's spine. All
    // transforms share one timeline, so the hinge stays attached during zoom.
    const cx = left + w / 2;
    const cy = top + h / 2;
    function view(x, y, eyeX, eyeY, depth, turn) {
      return `translate3d(${eyeX - cx}px,${eyeY - cy}px,0) perspective(${depth})
        translate3d(${x - eyeX}px,${y - eyeY}px,0) ${turn}`;
    }
    const cameraMove = track(camera, [
      { transform: view(pose.x, pose.y, pose.eyeX, pose.eyeY, pose.depth, pose.turn) },
      { transform: view(cx, cy, single ? cx : left, cy, "2050px", "matrix(1,0,0,1,0,0)") }
    ], "cubic-bezier(.35,.02,.21,1)");
    const sx = pose.width / w;
    const sy = pose.height / h;
    const lift = Math.min(1.25, 1 / sx, 1 / sy);
    track(find(".moving-book"), [
      { transform: `scale3d(${sx},${sy},${sx})`, easing: "cubic-bezier(.35,.02,.68,.55)" },
      { transform: `scale3d(${sx * lift},${sy * lift},${sx * lift})`, offset: .34, easing: "cubic-bezier(.23,.36,.2,1)" },
      { transform: "scale3d(1,1,1)" }
    ]);
    function hinge(selector, angle) {
      const start = `rotateY(${angle}deg)`;
      const end = `rotateY(${angle - 180}deg)`;
      track(find(selector), [
        { transform: start },
        { transform: start, offset: .07, easing: "cubic-bezier(.4,.03,.22,1)" },
        { transform: end, offset: .84 },
        { transform: end }
      ]);
    }
    hinge(".cover-front", 0);
    hinge(".inside-cover", 180);
    // Software renderers can draw both sides of a 3D face. Retire the
    // outside just as the cover crosses the vertical.
    track(find(".cover-front"), [
      { opacity: 1, easing: "step-end" }, { opacity: 0, offset: .348 }, { opacity: 0 }
    ]);
    // Keep the two volumes in their original stacking order during pickup.
    track(deskBook, [{ opacity: 1 }, { opacity: 1, offset: .035 }, { opacity: 0, offset: .09 }, { opacity: 0 }]);
    track(flight, [
      { opacity: 0 }, { opacity: 1, offset: .07 },
      { opacity: 1, offset: .945 }, { opacity: 0 }
    ]);
    track(scroller, [{ opacity: 0 }, { opacity: 0, offset: .9 }, { opacity: 1, offset: .945 }, { opacity: 1 }]);
    track(find(".binding-base"), [{ opacity: 1 }, { opacity: 1, offset: .25 }, { opacity: 0, offset: .8 }, { opacity: 0 }]);
    track(find(".page-block"), [{ opacity: 0 }, { opacity: 1, offset: .11 }, { opacity: 1 }]);
    track(find(".page-block .tint"), [
      { opacity: 1, transform: "scaleX(1)" },
      { opacity: .7, transform: "scaleX(1)", offset: .24 },
      { opacity: 0, transform: "scaleX(.08)", offset: .63 },
      { opacity: 0, transform: "scaleX(.08)" }
    ]);
    track(find(".cover-front .tint"), [{ opacity: 0 }, { opacity: 1, offset: .32 }, { opacity: 1 }]);
    track(find(".inside-cover .tint"), [{ opacity: 1 }, { opacity: 1, offset: .34 }, { opacity: 0, offset: .8 }, { opacity: 0 }]);
    track(find(".cast-shadow"), [
      { opacity: 0, transform: "scaleX(0) skewY(-11deg)" },
      { opacity: 0, transform: "scaleX(0) skewY(-11deg)", offset: .25 },
      { opacity: .9, transform: "scaleX(.92) skewY(-7deg)", offset: .48 },
      { opacity: 0, transform: "scaleX(1) skewY(0deg)", offset: .86 },
      { opacity: 0, transform: "scaleX(1) skewY(0deg)" }
    ]);
    if (single) track(find(".endpaper"), [{ opacity: 1 }, { opacity: 1, offset: .64 }, { opacity: 0, offset: .92 }, { opacity: 0 }]);
    track($(".reader-shade"), [{ opacity: 0 }, { opacity: 1, offset: .8 }, { opacity: 1 }], "cubic-bezier(.24,.28,.24,1)");
    for (const bar of [$(".reading-top"), $(".pager")]) {
      track(bar, [{ opacity: 0 }, { opacity: 0, offset: .69 }, { opacity: 1 }]);
    }

    function finish() {
      cameraMove.onfinish = null;
      tracks.forEach(animation => animation.cancel());
      flight.remove();
      scroller.classList.remove("in-motion");
      motion = null;
      if (closing) reader.close();
    }
    cameraMove.onfinish = finish;
    motion = {
      finish,
      close() {
        if (closing) return;
        closing = true;
        tracks.forEach(animation => { animation.playbackRate = -1.5; });
      }
    };
  }

  function closeReader() {
    if (motion) motion.close();
    else flyBook(bookPose(), true);
  }

  function openLesson(index) {
    contents.close();
    current = index;
    const opening = !reader.open;
    if (opening) deskBook = $(`.volume.${lessons[index].product.toLowerCase()}`);
    const pose = opening && bookPose();
    renderLesson();
    if (opening) {
      reader.showModal();
      flyBook(pose);
    }
    $(".steps h2").focus({ preventScroll: true });
  }

  function move(direction) {
    if (current + direction < 0 || current + direction >= lessons.length) return;
    current += direction;
    renderLesson(direction);
  }

  async function copy(button) {
    const area = button.closest(".practice, .quick-contact, #contact");
    const source = area.querySelector(button.dataset.copy);
    const status = area.querySelector(".feedback");
    const follow = button.classList.contains("copy-follow");
    try {
      await navigator.clipboard.writeText(source.textContent);
      if (source.matches(".wxid")) {
        status.textContent = translate("微信号已复制", "WeChat ID copied");
      } else if (source.matches(".qqid")) {
        status.textContent = translate("QQ 号已复制", "QQ ID copied");
      } else {
        status.textContent = follow ? translate("追问已复制", "Follow-up copied") : translate("提示词已复制", "Prompt copied");
      }
    } catch {
      const selection = getSelection();
      const range = document.createRange();
      range.selectNodeContents(source);
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = translate("文字已选中，请手动复制。", "Text selected. Copy it manually.");
    }
    if (area.matches(".quick-contact")) {
      clearTimeout(contactTimer);
      contactTimer = setTimeout(() => { status.textContent = ""; }, 3000);
    }
  }

  function openPoster(link) {
    large.src = link.href;
    large.alt = link.closest("figure").querySelector(`.transcript .${lang}`).textContent;
    $("#viewer-title").textContent = link.dataset.poster + translate(" 服务价目", " service pricing");
    viewer.classList.remove("zoomed");
    $("#zoom").textContent = translate("放大", "Zoom in");
    viewer.showModal();
    $(".viewer-scroll").scrollTo(0, 0);
  }

  function toggleZoom(event) {
    const frame = $(".viewer-scroll");
    const box = large.getBoundingClientRect();
    const x = event.target === large ? (event.clientX - box.left) / box.width : .5;
    const y = event.target === large ? (event.clientY - box.top) / box.height : .5;
    const zoom = viewer.classList.toggle("zoomed");
    $("#zoom").textContent = zoom ? translate("缩小", "Fit") : translate("放大", "Zoom in");
    frame.scrollTo(large.clientWidth * x - frame.clientWidth / 2, large.clientHeight * y - frame.clientHeight / 2);
    if (zoom) frame.focus({ preventScroll: true });
  }

  $("#large").addEventListener("click", toggleZoom);
  $("#zoom").addEventListener("click", toggleZoom);
  $("#prev").addEventListener("click", () => move(-1));
  $("#next").addEventListener("click", () => current === lessons.length - 1 ? closeReader() : move(1));

  window.addEventListener("resize", () => motion?.finish());
  reduceMotion.addEventListener("change", () => motion?.finish());
  reader.addEventListener("cancel", event => {
    event.preventDefault();
    closeReader();
  });
  reader.addEventListener("close", () => { if (!reader.open) motion?.finish(); });

  function dismiss(dialog) {
    if (dialog === reader) closeReader();
    else dialog.close();
  }

  document.addEventListener("click", event => {
    const el = event.target.closest("button, a");
    if (!el) return;
    if (el.hasAttribute("data-language")) setLanguage(translate("en", "zh"));
    if (el.hasAttribute("data-lesson")) openLesson(Number(el.dataset.lesson));
    if (el.hasAttribute("data-index")) openContents();
    if (el.hasAttribute("data-close")) dismiss(el.closest("dialog"));
    if (el.hasAttribute("data-contact")) {
      $("#contact .feedback").textContent = "";
      $("#contact").showModal();
    }
    if (el.hasAttribute("data-copy")) copy(el);
    if (el.matches(".poster, .enlarge, [data-price]") && !event.metaKey && !event.ctrlKey) {
      event.preventDefault();
      const sheet = el.dataset.price
        ? $(`.poster[data-poster="${el.dataset.price}"]`)
        : el.closest("figure").querySelector(".poster");
      openPoster(sheet);
    }
  });

  document.querySelectorAll("dialog").forEach(dialog => {
    dialog.addEventListener("click", event => {
      if (event.target !== dialog) return;
      const { left, right, top, bottom } = dialog.getBoundingClientRect();
      if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) dismiss(dialog);
    });
  });

  document.addEventListener("keydown", event => {
    if (contents.open || event.altKey || event.metaKey || event.ctrlKey) return;
    if (!document.querySelector("dialog[open]") && event.key === "ArrowRight" && window.scrollY < 50) {
      event.preventDefault();
      openLesson(0);
      return;
    }
    if (reader.open && ["ArrowLeft", "ArrowRight"].includes(event.key)) {
      event.preventDefault();
      move(event.key === "ArrowRight" ? 1 : -1);
    }
  });

  spread.addEventListener("click", event => {
    if (narrow.matches || event.target.closest("button, a") || !getSelection().isCollapsed) return;
    if (event.target.closest(".steps")) move(-1);
    if (event.target.closest(".practice")) move(1);
  });

  let start;
  reader.addEventListener("touchstart", event => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  }, { passive: true });
  reader.addEventListener("touchend", event => {
    if (!start || event.touches.length || !getSelection().isCollapsed) return;
    const { clientX, clientY } = event.changedTouches[0];
    const dx = start.clientX - clientX;
    const dy = start.clientY - clientY;
    start = null;
    if (Math.abs(dx) > Math.max(55, Math.abs(dy) * 1.7)) move(Math.sign(dx));
  });

  let saved;
  try { saved = localStorage.getItem("lang"); } catch {}
  setLanguage(saved);
})();
