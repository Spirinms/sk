  const API_URL = "https://functions.yandexcloud.net/d4eh95forkv3bla3tju7";
  document.addEventListener("DOMContentLoaded", function () {
    const form = document.querySelector("form");
    if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const btn = form.querySelector("button");
      const data = {};
      form.querySelectorAll("input, select, textarea").forEach(function (el) {
        if (el.name || el.id) data[el.name || el.id] = el.value.trim();
      });
      if (btn) { btn.disabled = true; btn.textContent = "Отправляем…"; }
      fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      })
      .then(r => r.json())
      .then(res => {
        if (!res.ok) throw new Error("сервер не принял");
        if (btn) { btn.textContent = "Заявка отправлена!"; }
        form.reset();
      })
      .catch(() => { if (btn) { btn.disabled = false; btn.textContent = "Отправить заявку"; } });
    });
  });
