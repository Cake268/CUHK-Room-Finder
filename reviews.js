(() => {
  // === 請在這裡填入你的 Google Form 與 Google Sheets 公開連結 ===
  window.CUHK_REVIEW_CONFIG = {
    // 1. Google Form「取得預填寫連結」的基礎網址（不要包含課程編號的值）
    //    例：'https://docs.google.com/forms/d/e/XXXX/viewform?usp=pp_url&entry.123456789='
    formBaseUrl: '',
    // 2. Google Sheets「發佈到網路」→ 選擇 CSV 後得到的網址
    //    例：'https://docs.google.com/spreadsheets/d/e/XXXX/pub?output=csv'
    sheetCsvUrl: '',
  };

  window.CUHK_REVIEWS = new Map(); // normalizedCourseCode -> Review[]

  function normCode(code) {
    return String(code || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8);
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function parseCSV(text) {
    const rows = [];
    let row = [];
    let cell = '';
    let inQuotes = false;
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      const next = text[i + 1];
      if (inQuotes) {
        if (ch === '"' && next === '"') {
          cell += '"';
          i++;
        } else if (ch === '"') {
          inQuotes = false;
        } else {
          cell += ch;
        }
      } else if (ch === '"') {
        inQuotes = true;
      } else if (ch === ',') {
        row.push(cell);
        cell = '';
      } else if (ch === '\n' || ch === '\r') {
        if (ch === '\r' && next === '\n') i++;
        row.push(cell);
        if (row.some((c) => c.trim() !== '')) rows.push(row);
        row = [];
        cell = '';
      } else {
        cell += ch;
      }
    }
    row.push(cell);
    if (row.some((c) => c.trim() !== '')) rows.push(row);
    return rows;
  }

  function indexReviews(rows) {
    const map = new Map();
    if (rows.length < 2) return map;
    const header = rows[0].map((h) => h.trim().toLowerCase());
    const findIdx = (re, fallback) => {
      const i = header.findIndex((h) => re.test(h));
      return i >= 0 ? i : fallback;
    };
    // Match Google Form response headers in English or Chinese
    const idxTime = findIdx(/timestamp|時間|日期/, 0);
    const idxCode = findIdx(/course|課程編號|code/, 1);
    const idxSit = findIdx(/sit|旁聽/, 2);
    const idxAtt = findIdx(/attend|點名/, 3);
    const idxPre = findIdx(/pre.?req|先備|要求/, 4);
    const idxComment = findIdx(/comment|exp|體驗|評語|備註/, 5);

    for (let i = 1; i < rows.length; i++) {
      const r = rows[i];
      const code = normCode(r[idxCode]);
      if (!code) continue;
      const item = {
        timestamp: (r[idxTime] || '').trim(),
        courseCode: (r[idxCode] || '').trim(),
        sitIn: (r[idxSit] || '').trim(),
        attendance: (r[idxAtt] || '').trim(),
        prereq: (r[idxPre] || '').trim(),
        comment: (r[idxComment] || '').trim(),
      };
      if (!map.has(code)) map.set(code, []);
      map.get(code).push(item);
    }
    // Newest first
    for (const arr of map.values()) arr.reverse();
    return map;
  }

  function sitClass(sitIn) {
    if (/可以|允許|yes|allow|ok/i.test(sitIn)) return 'sit-yes';
    if (/不可|禁止|no|deny|不允許/i.test(sitIn)) return 'sit-no';
    if (/不建議|小心|warn/i.test(sitIn)) return 'sit-warn';
    return 'sit-neutral';
  }

  window.cuhkGetReviewBadgeHtml = function (courseCode) {
    const list = window.CUHK_REVIEWS.get(normCode(courseCode)) || [];
    if (!list.length) return '';
    const latest = list[0];
    const cls = sitClass(latest.sitIn);
    const label = latest.sitIn ? `${escapeHtml(latest.sitIn)} · ${list.length}則` : `${list.length}則回報`;
    return `<span class="sit-badge ${cls}">${label}</span>`;
  };

  window.cuhkOpenReviewModal = function (courseCode, courseTitle) {
    const modal = document.getElementById('reviewModal');
    const titleEl = document.getElementById('reviewModalTitle');
    const subEl = document.getElementById('reviewModalSub');
    const bodyEl = document.getElementById('reviewModalList');
    const formBtn = document.getElementById('btnSubmitReview');
    if (!modal) return;

    const code = String(courseCode || '').trim();
    titleEl.textContent = `${code} 回報與評價`;
    subEl.textContent = courseTitle || '課堂 sit 堂、點名、先備知識與體驗回報';

    const cfg = window.CUHK_REVIEW_CONFIG;
    if (cfg.formBaseUrl) {
      formBtn.href = cfg.formBaseUrl + encodeURIComponent(code);
      formBtn.dataset.configured = 'true';
    } else {
      formBtn.href = '#';
      formBtn.dataset.configured = 'false';
    }

    const list = window.CUHK_REVIEWS.get(normCode(code)) || [];
    if (!list.length) {
      bodyEl.innerHTML = `<p class="empty-state" style="padding:18px 8px;">${
        cfg.sheetCsvUrl
          ? '目前尚無此課程的回報，歡迎點擊下方按鈕成為第一個回報者！'
          : '尚未設定 Google Form / Sheets 連結（請在 reviews.js 填入網址）。'
      }</p>`;
    } else {
      bodyEl.innerHTML = list
        .map(
          (item) => `
          <div class="review-item">
            <div class="review-item-head">
              <div class="review-tags">
                ${item.sitIn ? `<span class="sit-badge ${sitClass(item.sitIn)}">Sit堂：${escapeHtml(item.sitIn)}</span>` : ''}
                ${item.attendance ? `<span class="meta-pill tag-comp">點名：${escapeHtml(item.attendance)}</span>` : ''}
              </div>
              <span class="review-date">${escapeHtml(item.timestamp)}</span>
            </div>
            ${item.prereq ? `<div class="review-prereq"><strong>Pre-requisite / 先備：</strong>${escapeHtml(item.prereq)}</div>` : ''}
            ${item.comment ? `<div class="review-comment">${escapeHtml(item.comment)}</div>` : ''}
          </div>`
        )
        .join('');
    }

    modal.classList.remove('hidden');
  };

  window.cuhkLoadReviews = function () {
    const url = window.CUHK_REVIEW_CONFIG.sheetCsvUrl;
    if (!url) return Promise.resolve();
    return fetch(url)
      .then((res) => (res.ok ? res.text() : null))
      .then((csv) => {
        if (!csv) return;
        window.CUHK_REVIEWS = indexReviews(parseCSV(csv));
      })
      .catch(() => {});
  };

  document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('reviewModal');
    const closeBtn = document.getElementById('reviewModalClose');
    const formBtn = document.getElementById('btnSubmitReview');
    if (closeBtn && modal) {
      closeBtn.addEventListener('click', () => modal.classList.add('hidden'));
      modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.add('hidden');
      });
    }
    if (formBtn) {
      formBtn.addEventListener('click', (e) => {
        if (formBtn.dataset.configured !== 'true') {
          e.preventDefault();
          alert('請先在 reviews.js 填入你的 Google Form 預填寫連結（formBaseUrl）。');
        }
      });
    }
    window.cuhkLoadReviews();
  });
})();
