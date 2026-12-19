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
  const icon = name => `<svg class="icon" aria-hidden="true"><use href="#${name}"/></svg>`;
  const number = n => String(n).padStart(2, "0");
  const tools = {
    Claude: { site: "https://claude.ai/new", logo: "claude" },
    ChatGPT: { site: "https://chatgpt.com/", logo: "openai" }
  };

  let current = 0;
  let lang = "zh";
  const translate = (zh, en) => lang === "zh" ? zh : en;
  const mark = product => `<img class="${tools[product].logo}" src="assets/${tools[product].logo}.svg" alt="">`;

  function setLanguage(value) {
    lang = value === "en" ? "en" : "zh";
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
          <button class="copy-prompt" data-copy=".practice blockquote">${icon("copy")}${translate("复制提示词", "Copy prompt")}</button>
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
    const motion = leaf.animate(
      [{ transform: "rotateY(0)" }, { transform: "rotateY(-180deg)" }],
      { duration: 650, easing: "cubic-bezier(.42,.02,.2,1)", direction: forward ? "normal" : "reverse", fill: "both" }
    );
    motion.onfinish = () => { leaf.remove(); under.remove(); };
  }

  function openLesson(index) {
    contents.close();
    current = index;
    renderLesson();
    if (!reader.open) reader.showModal();
    $(".steps h2").focus({ preventScroll: true });
  }

  function move(direction) {
    if (current + direction < 0 || current + direction >= lessons.length) return;
    current += direction;
    renderLesson(direction);
  }

  async function copy(button) {
    const source = $(button.dataset.copy);
    const status = button.closest(".practice, #contact").querySelector(".feedback");
    const wechat = source.id === "wxid";
    const follow = button.classList.contains("copy-follow");
    try {
      await navigator.clipboard.writeText(source.textContent);
      if (wechat) {
        status.textContent = translate("微信号已复制，请在微信里粘贴并添加好友。", "WeChat ID copied. Paste it in WeChat to add us.");
      } else {
        status.textContent = follow ? translate("追问已复制", "Follow-up copied") : translate("提示词已复制", "Prompt copied");
      }
    } catch {
      const selection = getSelection();
      const range = document.createRange();
      range.selectNodeContents(source);
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = translate("文字已选中，请手动复制。", "Text selected. Use your device’s Copy command.");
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
  $("#next").addEventListener("click", () => current === lessons.length - 1 ? reader.close() : move(1));

  document.addEventListener("click", event => {
    const el = event.target.closest("button, a");
    if (!el) return;
    if (el.hasAttribute("data-language")) setLanguage(translate("en", "zh"));
    if (el.hasAttribute("data-lesson")) openLesson(Number(el.dataset.lesson));
    if (el.hasAttribute("data-index")) openContents();
    if (el.hasAttribute("data-close")) el.closest("dialog").close();
    if (el.hasAttribute("data-contact")) {
      $("#contact .feedback").textContent = "";
      $("#contact").showModal();
    }
    if (el.hasAttribute("data-copy")) copy(el);
    if (el.matches(".poster, .enlarge") && !event.metaKey && !event.ctrlKey) {
      event.preventDefault();
      openPoster(el.closest("figure").querySelector(".poster"));
    }
  });

  document.querySelectorAll("dialog").forEach(dialog => {
    dialog.addEventListener("click", event => {
      if (event.target !== dialog) return;
      const { left, right, top, bottom } = dialog.getBoundingClientRect();
      if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) dialog.close();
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
  spread.addEventListener("touchstart", event => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  }, { passive: true });
  spread.addEventListener("touchend", event => {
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
