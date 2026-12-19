"use strict";

// A spread has two real pages. Only these nodes receive listeners, never the
// temporary copies used for the opening and page-turn animations.
function createChapterView({ spread, icon, number, t, narrow }) {
  const checked = new Set();
  const estimate = { units: 4, google: true, apple: true, plan: 1 };
  const faq = { group: 0, selected: 1 };
  const money = n => "¥" + n.toLocaleString("en-US");
  const faqLink = (id, text) => `<button data-faq="${id}">${text}${icon("arrow")}</button>`;
  const appleLink = (id, label) => `<a href="https://support.apple.com/${t("zh-cn", "en-us")}/${id}" target="_blank" rel="noopener">${label}${icon("up-right")}</a>`;
  const contact = () => `<button data-contact aria-haspopup="dialog">${icon("chat")}${t("联系我们", "Contact us")}</button>`;
  const label = (glyph, text) => `<h3 class="section-label">${icon(glyph)}${text}</h3>`;
  const steps = rows => `<ol class="step-list">${rows.map(([heading, body]) =>
    `<li><div><h3>${heading}</h3><p>${body}</p></div></li>`).join("")}</ol>`;
  const mark = '<img src="assets/claude.svg" width="350" height="225" alt="">';

  function protection(copy) {
    return [
      `${steps(copy.protection)}
       <div class="page-links">${faqLink(2, t("使用专线后，账号还会受限吗？", "Can my account still be restricted?"))}</div>`,
      `${label("shield", t("连接前自查", "Before you connect"))}
       <div class="route">
         <span>${icon("computer")}${t("你的电脑", "Your computer")}</span>
         ${icon("arrow")}
         <span>${icon("shield")}${t("客户端专线", "Dedicated line")}</span>
         ${icon("arrow")}
         <span>${mark}Claude</span>
       </div>
       <div class="section-row"><h4>${t("检查清单", "Checklist")}</h4><output class="check-count"></output></div>
       <div class="checklist">${copy.checks.map((text, i) =>
         `<label><input type="checkbox" value="${i}" ${checked.has(i) ? "checked" : ""}>${text}</label>`).join("")}</div>
       <p class="note">${t("请在客户端完成检测，再手动勾选。此页面不会读取你的 IP 或网络设置。", "Run the checks in the client, then tick the boxes here. This checklist does not inspect your IP or network settings.")}</p>`
    ];
  }

  function account(copy) {
    return [
      `<p class="page-intro">${t("Claude 账号由你本人注册、登录和管理。我们不出售 Claude 账号，也不代充。", "You register, sign in to and manage your Claude account. We do not sell Claude accounts or handle subscription payments.")}</p>
       <dl class="account-details">${copy.account.map(([name, value]) =>
         `<div><dt>${name}</dt><dd>${value}</dd></div>`).join("")}</dl>
       <p class="note">${t("远程配置时，请自己输入密码和验证码。不要把这些信息发给客服。", "During setup, enter your own password and verification codes. Keep them private, even from support staff.")}</p>
       <div class="page-links">${faqLink(8, t("已有 Claude 账号怎么办？", "Already have a Claude account?"))}</div>`,
      `${label("phone", t("在 iPhone 上订阅", "Subscribe on iPhone"))}
       ${steps(copy.subscription)}
       <div class="page-links">
         ${faqLink(6, t("为什么用 iPhone 订阅？", "Why use an iPhone?"))}
         ${appleLink(118428, t("管理订阅", "Manage subscriptions"))}
       </div>`
    ];
  }

  function costs() {
    const rows = [
      [t("网络环境", "Network access"), money(fees.network) + t("/月", "/mo"),
        t("每条专线最多 3 人共用。从第二个月起，服务费只需续这一项。", "Up to three users per line. This is the only recurring service fee.")],
      [t("首次远程配置", "Remote setup"), money(fees.halfHour) + t("/半小时", "/30 min"),
        t("按实际时长计费。一般 2 小时约 ¥400，复杂环境可能需要 3 小时。", "Billed by time. Allow ¥400 for two hours, or around three hours for a complex setup.")],
      [t("Claude 订阅", "Claude subscription"), t("另付给 Apple", "Billed by Apple"),
        t("示例月价为 Pro $20、Max $124.99、Ultra $249.99。按汇率 6.68 折算，约合 ¥134、¥835、¥1,670。", "Example monthly prices of $20 (Pro), $124.99 (Max) and $249.99 (Ultra) equal about ¥134, ¥835 and ¥1,670 at ¥6.68 per dollar.")]
    ];
    return [
      `<div class="fee-list">${rows.map(([heading, price, memo]) =>
        `<div><div class="section-row"><h3>${heading}</h3><b>${price}</b></div><p>${memo}</p></div>`).join("")}</div>
       <div class="page-links">${faqLink(5, t("以后网络环境费会涨吗？", "Can the network fee change?"))}${contact()}</div>`,
      `${label("receipt", t("费用试算", "Cost estimate"))}
       <div class="estimator">
         <div class="duration">
           <div><b>${t("远程配置时长", "Setup time")}</b><span class="setup-price"></span></div>
           <div class="stepper">
             <button data-step="-1" aria-label="${t("减少半小时", "Subtract 30 minutes")}">${icon("minus")}</button>
             <span class="hours"></span>
             <button data-step="1" aria-label="${t("增加半小时", "Add 30 minutes")}">${icon("plus")}</button>
           </div>
         </div>
         <fieldset class="extras">
           <legend>${t("可选费用，已有账号可取消勾选", "Deselect accounts you already have")}</legend>
           ${[["google", t("Google 老账号", "Google account")], ["apple", t("美国 Apple ID 老账号", "US Apple ID")]].map(([key, name]) =>
             `<label><input type="checkbox" name="${key}" ${estimate[key] ? "checked" : ""}>${name}<span>+${money(fees[key])}</span></label>`).join("")}
         </fieldset>
         <div class="plans" role="group" aria-label="${t("订阅方案示例", "Sample subscriptions")}">
           ${fees.plans.map(({ name, usd }, i) => `<button data-plan="${i}">${name} <span>$${usd}</span></button>`).join("")}
         </div>
         <div class="totals" role="status" aria-atomic="true">
           <div><span>${t("预计首月", "First month")}</span><strong class="initial"></strong></div>
           <div><span>${t("次月起每月", "Thereafter")}</span><strong class="monthly"></strong></div>
         </div>
         <p class="estimate-note">${t("以上为订阅示例，美元按整数估算。可选套餐和实际扣款以 App Store 确认页为准。", "These monthly plan examples use rounded USD amounts. Check the App Store for available plans and actual charges.")}</p>
       </div>`
    ];
  }

  function setupEstimator() {
    const panel = spread.querySelector(".estimator");
    const find = selector => panel.querySelector(selector);
    function update() {
      const remote = fees.halfHour * estimate.units;
      const setup = remote + (estimate.google ? fees.google : 0) + (estimate.apple ? fees.apple : 0);
      const subscription = " + $" + fees.plans[estimate.plan].usd;
      find(".setup-price").textContent = money(remote);
      find(".hours").textContent = estimate.units / 2 + t(" 小时", " h");
      find('[data-step="-1"]').disabled = estimate.units === 1;
      panel.querySelectorAll("[data-plan]").forEach((button, i) => button.setAttribute("aria-pressed", i === estimate.plan));
      find(".initial").textContent = money(fees.network + setup) + subscription;
      find(".monthly").textContent = money(fees.network) + subscription;
    }
    panel.addEventListener("change", ({ target }) => {
      estimate[target.name] = target.checked;
      update();
    });
    panel.addEventListener("click", event => {
      const button = event.target.closest("button");
      if (!button) return;
      if (button.hasAttribute("data-plan")) estimate.plan = Number(button.dataset.plan);
      if (button.hasAttribute("data-step")) estimate.units = Math.max(1, estimate.units + Number(button.dataset.step));
      update();
    });
    update();
  }

  // The same ten entries are used for the desktop index and mobile accordion.
  const category = id => id <= 3 ? 1 : id <= 7 ? 2 : 3;
  function questions(copy) {
    return [
      `<div class="categories" role="group" aria-label="${t("问题分类", "Topics")}">
         ${copy.groups.map((title, i) => `<button data-group="${i}">${title}</button>`).join("")}
       </div>
       <div class="questions"></div>`,
      '<div class="answer-area" aria-live="polite"></div>'
    ];
  }

  function setupQuestions(copy) {
    const list = spread.querySelector(".questions");
    const panel = spread.querySelector(".answer-area");
    const groups = spread.querySelector(".categories");
    const inGroup = id => !faq.group || category(id) === faq.group;
    function answer(id) {
      const [question, ...body] = copy.questions[id - 1];
      let action = "";
      if (id === 3) action = appleLink(118223, t("向 Apple 申请退款", "Request a refund"));
      if (id === 4 || id === 5) action = `<button data-chapter="2" data-estimate>${t("打开费用试算", "Estimate costs")}${icon("arrow")}</button>`;
      if (id === 6 || id === 8) action = appleLink(118428, t("管理订阅", "Manage subscriptions"));
      return `<div class="answer">
        ${narrow.matches ? "" : `<div class="question-number">${number(id)} <span>${copy.groups[category(id)]}</span></div><h3>${question}</h3>`}
        ${body.map(line => `<p>${line}</p>`).join("")}
        <div class="page-links">${action}${contact()}</div>
      </div>`;
    }

    function select(id) {
      faq.selected = id;
      list.querySelector(".answer")?.remove();
      list.querySelectorAll("[data-question]").forEach(button => {
        const active = Number(button.dataset.question) === id;
        button.setAttribute(narrow.matches ? "aria-expanded" : "aria-pressed", active);
        if (active && narrow.matches) button.insertAdjacentHTML("afterend", answer(id));
      });
      panel.innerHTML = narrow.matches ? "" : answer(id);
    }

    function filter() {
      groups.querySelectorAll("button").forEach((button, i) => button.setAttribute("aria-pressed", i === faq.group));
      list.innerHTML = copy.questions.map(([title], i) => {
        const id = i + 1;
        if (!inGroup(id)) return "";
        return `<button data-question="${id}"><small>${number(id)}</small><span>${title}</span>${icon(narrow.matches ? "plus" : "arrow")}</button>`;
      }).join("");
      if (!faq.selected || !inGroup(faq.selected)) faq.selected = first();
      select(faq.selected);
    }
    function first() {
      return narrow.matches ? 0 : Number(list.querySelector("button").dataset.question);
    }
    groups.addEventListener("click", event => {
      const button = event.target.closest("[data-group]");
      if (!button || faq.group === Number(button.dataset.group)) return;
      faq.group = Number(button.dataset.group);
      faq.selected = 0;
      filter();
    });
    list.addEventListener("click", event => {
      const button = event.target.closest("[data-question]");
      if (!button) return;
      const id = Number(button.dataset.question);
      select(narrow.matches && faq.selected === id ? 0 : id);
      if (narrow.matches && faq.selected) revealQuestion();
      else if (!narrow.matches) panel.scrollIntoView({ block: "nearest" });
    });
    filter();
  }

  function revealQuestion() {
    const button = spread.querySelector('[data-question][aria-expanded="true"]');
    if (!button) return;
    const scroll = spread.closest(".reader-scroll");
    scroll.scrollTop += button.getBoundingClientRect().top - scroll.getBoundingClientRect().top - 12;
  }

  const layouts = [protection, account, costs, questions];
  function render(copy, index, question) {
    if (question !== undefined) {
      faq.group = 0;
      faq.selected = question;
    }
    const [left, right] = layouts[index](copy);
    const extra = index === 3 ? " faq-page" : "";
    spread.innerHTML = `
      <section class="page steps${extra}">
        <div class="section-label">${mark}Claude
          <small>${t(`第 ${number(index + 1)} 章`, `Chapter ${number(index + 1)}`)}</small>
        </div>
        <h2 tabindex="-1">${copy.chapters[index][0]}</h2>
        ${left}
      </section>
      <section class="page practice${extra}">${right}</section>`;
    if (index === 0) {
      const count = spread.querySelector(".check-count");
      const update = () => { count.textContent = checked.size + " / " + copy.checks.length; };
      spread.querySelector(".checklist").addEventListener("change", ({ target }) => {
        const id = Number(target.value);
        if (target.checked) checked.add(id);
        else checked.delete(id);
        update();
      });
      update();
    }
    if (index === 2) setupEstimator();
    if (index === 3) setupQuestions(copy);
  }

  return { render, revealQuestion };
}
