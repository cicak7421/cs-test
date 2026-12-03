// public/js/guard.js
// Mendeteksi kandidat meninggalkan halaman tes (pindah tab, buka web lain,
// minimize browser/aplikasi, atau menutup halaman).
//  - Pelanggaran pertama: tampil peringatan, tes tetap lanjut.
//  - Pelanggaran kedua:   tes diakhiri otomatis.
// Hitungan disimpan di sessionStorage supaya berlaku untuk SELURUH sesi
// (tes pengetahuan, simulasi komplain, dan tes mengetik).

window.Guard = (function () {
  const KEY = "tj_violations";
  const MAX_WARNINGS = 1; // jumlah peringatan sebelum tes diakhiri
  let ended = false;

  function count() {
    return parseInt(sessionStorage.getItem(KEY) || "0", 10) || 0;
  }

  function showWarning(n) {
    let el = document.getElementById("guardWarning");
    if (!el) {
      el = document.createElement("div");
      el.id = "guardWarning";
      el.className = "guard-overlay";
      el.setAttribute("role", "alertdialog");
      el.setAttribute("aria-modal", "true");
      el.innerHTML =
        '<div class="guard-card">' +
        '<div class="guard-icon">!</div>' +
        "<h3>Peringatan: kamu keluar dari halaman tes</h3>" +
        "<p>Sistem mendeteksi kamu pindah tab, membuka aplikasi lain, atau minimize browser. " +
        "Ini peringatan <b>terakhir</b>. Jika terjadi sekali lagi, tes langsung diakhiri otomatis " +
        "dan tidak bisa diulang.</p>" +
        '<button type="button" class="btn btn-primary btn-block" id="guardOk">Saya mengerti, lanjutkan tes</button>' +
        "</div>";
      document.body.appendChild(el);
      el.querySelector("#guardOk").addEventListener("click", () => el.classList.remove("open"));
    }
    el.classList.add("open");
    setTimeout(() => {
      const btn = document.getElementById("guardOk");
      if (btn) btn.focus();
    }, 50);
  }

  return {
    count: count,
    // opts.onTerminate(n) wajib; opts.onWarn(n) opsional (mis. untuk kirim catatan ke server)
    start: function (opts) {
      const onTerminate = typeof opts === "function" ? opts : opts.onTerminate;
      const onWarn = typeof opts === "function" ? null : opts.onWarn;
      let lastHit = 0;
      let blurTimer = null;

      function violation() {
        if (ended) return;
        // Satu kejadian bisa memicu blur + visibilitychange sekaligus: hitung sekali.
        if (Date.now() - lastHit < 3000) return;
        lastHit = Date.now();
        const n = count() + 1;
        sessionStorage.setItem(KEY, String(n));
        if (n > MAX_WARNINGS) {
          ended = true;
          try { onTerminate(n); } catch (e) { /* abaikan */ }
        } else {
          showWarning(n);
          try { if (onWarn) onWarn(n); } catch (e) { /* abaikan */ }
        }
      }

      // Pindah tab / minimize / tutup aplikasi
      document.addEventListener("visibilitychange", function () {
        if (document.hidden) violation();
      });

      // Klik ke jendela/aplikasi lain sementara halaman tes tetap terlihat.
      // Diberi jeda 1,5 detik supaya klik sekilas (mis. ke address bar) tidak langsung terhitung.
      window.addEventListener("blur", function () {
        if (ended) return;
        clearTimeout(blurTimer);
        blurTimer = setTimeout(function () {
          if (!document.hasFocus()) violation();
        }, 1500);
      });
      window.addEventListener("focus", function () {
        clearTimeout(blurTimer);
      });
    },
    stop: function () { ended = true; },
  };
})();
