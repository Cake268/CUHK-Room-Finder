(function () {
  const DAYS = window.CUHK_DAYS;
  const TIME_PRESETS = window.CUHK_TIME_PRESETS;

  const state = {
    sessions: [...window.CUHK_MOCK_SESSIONS],
    isMock: true,
    // Floor view state (default: 星期四 09:30, 康本國際學術園 YIA 5樓)
    day: 4,
    timeMinutes: 570,
    buildingCode: 'YIA',
    floor: '5',
    onlyAvailable: false,
    // Independent global search state
    search: '',
    searchTarget: 'courseCode', // 'courseCode' | 'courseTitle' | 'instructor' | 'all'
    // Only when searching: explicitly activated narrowing filters
    searchFilters: {
      day: false,
      time: false,
      building: false,
      floor: false,
    },
  };

  // DOM refs
  const el = {
    btnMyCourses: document.getElementById('btnMyCourses'),
    savedCount: document.getElementById('savedCount'),
    myCoursesModal: document.getElementById('myCoursesModal'),
    myCoursesClose: document.getElementById('myCoursesClose'),
    myCoursesList: document.getElementById('myCoursesList'),
    dataBadge: document.getElementById('dataBadge'),
    btnResetData: document.getElementById('btnResetData'),
    btnTemplate: document.getElementById('btnTemplate'),
    importFile: document.getElementById('importFile'),
    searchModeTabs: document.getElementById('searchModeTabs'),
    searchModeHint: document.getElementById('searchModeHint'),
    searchInput: document.getElementById('searchInput'),
    searchClearBtn: document.getElementById('searchClearBtn'),
    scopeHint: document.getElementById('scopeHint'),
    activeFilterChips: document.getElementById('activeFilterChips'),
    dayPills: document.getElementById('dayPills'),
    timeInput: document.getElementById('timeInput'),
    timeSlider: document.getElementById('timeSlider'),
    timeReadout: document.getElementById('timeReadout'),
    timePresets: document.getElementById('timePresets'),
    buildingSelect: document.getElementById('buildingSelect'),
    floorPills: document.getElementById('floorPills'),
    roomFilterRow: document.getElementById('roomFilterRow'),
    onlyAvailable: document.getElementById('onlyAvailable'),
    modeNote: document.getElementById('modeNote'),
    resetDayTimeBtn: document.getElementById('resetDayTimeBtn'),
    resetBuildingBtn: document.getElementById('resetBuildingBtn'),
    resetFloorBtn: document.getElementById('resetFloorBtn'),
    viewHeading: document.getElementById('viewHeading'),
    viewSubheading: document.getElementById('viewSubheading'),
    statLabel1: document.getElementById('statLabel1'),
    statLabel2: document.getElementById('statLabel2'),
    statLabel3: document.getElementById('statLabel3'),
    statPill2: document.getElementById('statPill2'),
    statPill3: document.getElementById('statPill3'),
    statTotal: document.getElementById('statTotal'),
    statBusy: document.getElementById('statBusy'),
    statFree: document.getElementById('statFree'),
    roomsGrid: document.getElementById('roomsGrid'),
    searchResults: document.getElementById('searchResults'),
    emptyState: document.getElementById('emptyState'),
    toast: document.getElementById('toast'),
    roomModal: document.getElementById('roomModal'),
    modalEyebrow: document.getElementById('modalEyebrow'),
    modalTitle: document.getElementById('modalTitle'),
    modalDayLabel: document.getElementById('modalDayLabel'),
    modalTimeline: document.getElementById('modalTimeline'),
    modalClose: document.getElementById('modalClose'),
  };

  const BUILDING_NAMES = {
    AB: '教研樓',
    AB1: '教研樓一座',
    ARC: '李兆基建築學大樓',
    AMEW: '中國文化研究所文物館東翼',
    BATC: '美國銀行中心',
    BMS: '基本醫學大樓',
    CCCC: '崇基禮拜堂',
    CCT: '崇基神學樓',
    CKB: '陳國本樓',
    'CK TSE': '謝昭杰室(崇基圖書館)',
    CML: '錢穆圖書館',
    CWC: '敬文書院',
    CYT: '鄭裕彤樓',
    ELB: '利黃瑤璧樓',
    ERB: '蒙民偉工程學大樓',
    FYB: '王福元樓',
    FYT: '霍英東遙感科學館',
    GLC: '法律學院研究生部',
    HCA: '碧秋樓',
    HCF: '夏鼎基運動場',
    HKSP: '香港科技園',
    HTB: '何添樓',
    HTC: '6,7號夏鼎基網球場',
    HYS: '許讓成樓',
    IBSB: '羅桂祥綜合生物醫學大樓',
    ICS: '中國文化研究所',
    KHB: '馮景禧樓',
    KKB: '梁銶琚樓',
    KSB: '汾陽體育樓',
    'KSB SQ': '汾陽體育樓壁球場',
    LDS: '李達三樓',
    LHC: '潤昌堂',
    LHCH: '利希慎音樂廳',
    LKC: '李冠春堂(信和樓)',
    LN: '嶺南體育館',
    'LPN LT': '黎陳佩昂講堂(潤昌堂)',
    LSB: '邵逸夫夫人樓',
    LSK: '李兆基樓',
    LWC: '李慧珍樓',
    MCO: '晨興書院研討室',
    MMW: '蒙民偉樓',
    NAA: '新亞書院誠明館',
    NAG: '新亞體育館',
    NAH: '人文館(新亞書院)',
    'NA TT': '新亞書院乒乓球室',
    PGH3: '賽馬會研究生宿舍（三座）',
    PWH: '威爾斯親王醫院',
    RRS: '邵逸夫堂',
    SB: '信和樓',
    SC: '科學館',
    SCE: '科學館東座',
    SCSH: '逸夫書院室內體育及多功能館',
    SCTT: '逸夫書院乒乓球室',
    SHB: '何善衡工程大樓',
    SP: '游泳池',
    'SWC LT': '大講堂(逸夫書院)',
    SWH: '太古堂(馮景禧樓)',
    TC: '3,4,5 號網球場',
    'TYW LT': '王統元堂(何善衡工程大樓)',
    UCA: '曾肇添樓(聯合書院)',
    UCC: '鄭棟材樓(聯合書院)',
    UCG: '聯合體育館',
    'UC TT': '聯合書院乒乓球室',
    UCTT: '聯合書院乒乓球室',
    UG: '大學體育館',
    USC: '大學體育中心',
    USCCP: '大學體育中心 有蓋操場',
    'USC TT': '大學體育中心乒乓球室',
    USCTT: '大學體育中心 乒乓球室',
    WLS: '文瀾堂(逸夫書院)',
    WMY: '伍何曼原樓',
    WS1: '和聲書院南座',
    YCT: '容啟東校長紀念樓',
    YIA: '康本國際學術園',
  };

  function dedupeCourseTitle(raw) {
    const s = String(raw || '').trim().replace(/\s+/g, ' ');
    if (!s) return '';
    if (!/[\u4e00-\u9fff]/.test(s)) {
      const m = s.match(/^(.+?)\s+\1$/i);
      if (m) return m[1].trim();
    }
    return s;
  }

  function resolveBuilding(rawCode, rawRoom, fallbackName) {
    const upperRoom = String(rawRoom || '').toUpperCase().replace(/_/g, ' ').trim();
    const upperCode = String(rawCode || '').toUpperCase().replace(/_/g, ' ').trim();
    // Merge BMSB into BMS
    if (upperCode === 'BMSB' || upperRoom === 'BMSB' || upperRoom.startsWith('BMSB ')) {
      return { code: 'BMS', name: BUILDING_NAMES.BMS };
    }
    // Longest-prefix match for multi-word codes (e.g. "LPN LT", "TYW LT", "CK TSE")
    const keys = Object.keys(BUILDING_NAMES).sort((a, b) => b.length - a.length);
    for (const k of keys) {
      if (upperCode === k || upperRoom === k || upperRoom.startsWith(k + ' ')) {
        return { code: k, name: BUILDING_NAMES[k] };
      }
    }
    return { code: upperCode || 'UNKNOWN', name: fallbackName || upperCode || '未命名樓宇' };
  }

  // Helpers
  function isSearchMode() {
    return state.search.trim().length > 0;
  }

  function toMinutes(hhmm) {
    const [h, m] = String(hhmm).trim().split(':').map(Number);
    if (Number.isNaN(h) || Number.isNaN(m)) return 0;
    return h * 60 + m;
  }

  function formatMinutes(total) {
    const clamped = Math.max(0, Math.min(23 * 60 + 59, Math.round(total)));
    const h = String(Math.floor(clamped / 60)).padStart(2, '0');
    const m = String(clamped % 60).padStart(2, '0');
    return `${h}:${m}`;
  }

  function getDayLabel(dayId) {
    const found = DAYS.find((d) => d.id === Number(dayId));
    return found ? found.label : `Day ${dayId}`;
  }

  function floorDisplay(floor) {
    return /^\d+$/.test(String(floor)) ? `${floor}樓` : String(floor);
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderMetaBadges(item) {
    const parts = [];
    if (item.component) {
      parts.push(`<span class="tag-pill tag-comp" title="課堂類型">${escapeHtml(item.component)}</span>`);
    }
    if (item.language) {
      parts.push(`<span class="tag-pill tag-lang" title="授課語言">${escapeHtml(item.language)}</span>`);
    }
    return parts.join('');
  }

  function renderGroupBadges(sessions) {
    const comps = [...new Set(sessions.map((s) => s.component).filter(Boolean))];
    const langs = [...new Set(sessions.map((s) => s.language).filter(Boolean))];
    const parts = [];
    comps.forEach((c) => parts.push(`<span class="tag-pill tag-comp" title="課堂類型">${escapeHtml(c)}</span>`));
    langs.forEach((l) => parts.push(`<span class="tag-pill tag-lang" title="授課語言">${escapeHtml(l)}</span>`));
    return parts.join('');
  }

  function jumpToFloorView(buildingCode, floor, dayId, startTime) {
    state.search = '';
    el.searchInput.value = '';
    clearSearchFilters();
    state.buildingCode = buildingCode;
    state.floor = String(floor);
    state.day = Number(dayId);
    state.timeMinutes = toMinutes(startTime);
    closeRoomModal();
    renderAll();
    const b = getBuildings().find((x) => x.code === buildingCode);
    const bName = b ? `${b.name}（${b.code}）` : buildingCode;
    showToast(`已跳轉至 ${bName} · ${floorDisplay(floor)}（${getDayLabel(dayId)} ${formatMinutes(state.timeMinutes)}）`);
    el.viewHeading.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.remove('hidden');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.toast.classList.add('hidden'), 3200);
  }

  function getBuildings() {
    const map = new Map();
    for (const s of state.sessions) {
      if (!map.has(s.buildingCode)) {
        map.set(s.buildingCode, {
          code: s.buildingCode,
          name: s.buildingName || s.buildingCode,
        });
      }
    }
    return Array.from(map.values()).sort((a, b) => a.code.localeCompare(b.code));
  }

  function getFloors(buildingCode) {
    const set = new Set();
    for (const s of state.sessions) {
      if (s.buildingCode === buildingCode) set.add(String(s.floor));
    }
    return Array.from(set).sort((a, b) => {
      const na = Number(a);
      const nb = Number(b);
      if (!Number.isNaN(na) && !Number.isNaN(nb)) return nb - na;
      return a.localeCompare(b);
    });
  }

  function getRoomsOnFloor(buildingCode, floor) {
    const map = new Map();
    for (const s of state.sessions) {
      if (s.buildingCode === buildingCode && String(s.floor) === String(floor)) {
        if (!map.has(s.room)) {
          map.set(s.room, {
            room: s.room,
            roomType: s.roomType || '課室',
            buildingCode: s.buildingCode,
            buildingName: s.buildingName || s.buildingCode,
            floor: String(s.floor),
          });
        }
      }
    }
    return Array.from(map.values()).sort((a, b) => a.room.localeCompare(b.room, undefined, { numeric: true }));
  }

  function getRoomStatus(roomName, day, timeMinutes) {
    const daySessions = state.sessions
      .filter((s) => s.room === roomName && Number(s.day) === Number(day))
      .sort((a, b) => toMinutes(a.start) - toMinutes(b.start));

    const current = daySessions.find(
      (s) => timeMinutes >= toMinutes(s.start) && timeMinutes < toMinutes(s.end)
    );
    const next = daySessions.find((s) => toMinutes(s.start) > timeMinutes);

    if (current) {
      const startM = toMinutes(current.start);
      const endM = toMinutes(current.end);
      const pct = Math.max(0, Math.min(100, ((timeMinutes - startM) / Math.max(1, endM - startM)) * 100));
      return { status: 'busy', current, next, pct, daySessions };
    }

    if (next && toMinutes(next.start) - timeMinutes <= 30) {
      return { status: 'soon', current: null, next, pct: 0, daySessions };
    }

    return { status: 'free', current: null, next, pct: 0, daySessions };
  }

  function clearSearchFilters() {
    state.searchFilters = { day: false, time: false, building: false, floor: false };
  }

  // Rendering controls
  function renderDayPills() {
    const searching = isSearchMode();
    el.dayPills.innerHTML = DAYS.map((d) => {
      const active = searching ? (state.searchFilters.day && d.id === state.day) : d.id === state.day;
      return `<button type="button" class="pill-btn ${active ? 'active' : ''}" data-day="${d.id}">${d.label}</button>`;
    }).join('');
  }

  function renderTimePresets() {
    const searching = isSearchMode();
    const current = formatMinutes(state.timeMinutes);
    el.timePresets.innerHTML = TIME_PRESETS.map((t) => {
      const active = searching ? (state.searchFilters.time && t === current) : t === current;
      return `<button type="button" class="preset-btn ${active ? 'active' : ''}" data-time="${t}">${t}</button>`;
    }).join('');
  }

  function renderBuildingSelect() {
    const buildings = getBuildings();
    if (!buildings.some((b) => b.code === state.buildingCode) && buildings.length) {
      state.buildingCode = buildings[0].code;
    }
    const searching = isSearchMode();
    const allOption = searching
      ? `<option value="__ALL__" ${!state.searchFilters.building ? 'selected' : ''}>全部教學樓（不限）</option>`
      : '';
    el.buildingSelect.innerHTML =
      allOption +
      buildings
        .map((b) => {
          const selected = searching
            ? (state.searchFilters.building && b.code === state.buildingCode)
            : b.code === state.buildingCode;
          return `<option value="${escapeHtml(b.code)}" ${selected ? 'selected' : ''}>${escapeHtml(b.name)}（${escapeHtml(b.code)}）</option>`;
        })
        .join('');
  }

  function renderFloorPills() {
    const searching = isSearchMode();
    const floors = getFloors(state.buildingCode);
    if (!floors.includes(String(state.floor)) && floors.length) {
      state.floor = floors[0];
    }
    if (searching && !state.searchFilters.building) {
      el.floorPills.innerHTML = `<span class="scope-hint">請先選擇教學樓以收窄樓層</span>`;
      return;
    }
    el.floorPills.innerHTML = floors
      .map((f) => {
        const active = searching
          ? (state.searchFilters.floor && String(f) === String(state.floor))
          : String(f) === String(state.floor);
        return `<button type="button" class="pill-btn ${active ? 'active' : ''}" data-floor="${escapeHtml(f)}">${escapeHtml(floorDisplay(f))}</button>`;
      })
      .join('');
  }

  const SEARCH_TARGETS = {
    courseCode: {
      label: '課程編號',
      hint: '搜尋課程編號',
      placeholder: '搜尋全校課程編號（例：CSCI2100、UGFN1000）…',
    },
    courseTitle: {
      label: '課程名稱',
      hint: '搜尋課程中／英文名稱',
      placeholder: '搜尋全校課程名稱（例：Psychology、基礎財務會計）…',
    },
    instructor: {
      label: '導師',
      hint: '搜尋導師姓名（結果按課程編號排序）',
      placeholder: '搜尋全校導師姓名（例：CHAN、WONG）…',
    },
    all: {
      label: '全部',
      hint: '同時搜尋課程編號、名稱、導師及課室',
      placeholder: '搜尋全校課程、導師或課室…',
    },
  };

  function renderSearchModeTabs() {
    const cfg = SEARCH_TARGETS[state.searchTarget] || SEARCH_TARGETS.courseCode;
    el.searchModeHint.textContent = cfg.hint;
    el.searchInput.placeholder = cfg.placeholder;
    const buttons = el.searchModeTabs.querySelectorAll('[data-search-target]');
    buttons.forEach((btn) => {
      const isActive = btn.dataset.searchTarget === state.searchTarget;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
    });
  }

  function renderScopeBar() {
    const searching = isSearchMode();
    el.searchClearBtn.classList.toggle('hidden', !searching);

    if (!searching) {
      el.scopeHint.textContent = '輸入關鍵字即可搜尋全校所有課程、導師及課室；如需收窄範圍，再於下方選擇星期、時間、教學樓或樓層。';
      el.activeFilterChips.classList.add('hidden');
      el.activeFilterChips.innerHTML = '';
      el.resetDayTimeBtn.classList.add('hidden');
      el.resetBuildingBtn.classList.add('hidden');
      el.resetFloorBtn.classList.add('hidden');
      el.onlyAvailable.closest('.toggle-chip').classList.remove('hidden');
      el.modeNote.textContent = '目前為課室樓層視圖';
      return;
    }

    el.onlyAvailable.closest('.toggle-chip').classList.add('hidden');
    el.modeNote.textContent = '搜尋模式：點選上方條件可收窄範圍';

    el.resetDayTimeBtn.classList.toggle('hidden', !(state.searchFilters.day || state.searchFilters.time));
    el.resetBuildingBtn.classList.toggle('hidden', !state.searchFilters.building);
    el.resetFloorBtn.classList.toggle('hidden', !state.searchFilters.floor);

    const chips = [];
    if (state.searchFilters.day) {
      chips.push({ key: 'day', label: getDayLabel(state.day) });
    }
    if (state.searchFilters.time) {
      chips.push({ key: 'time', label: formatMinutes(state.timeMinutes) });
    }
    if (state.searchFilters.building) {
      const b = getBuildings().find((x) => x.code === state.buildingCode);
      chips.push({ key: 'building', label: b ? b.code : state.buildingCode });
    }
    if (state.searchFilters.floor) {
      chips.push({ key: 'floor', label: floorDisplay(state.floor) });
    }

    if (!chips.length) {
      el.scopeHint.textContent = '目前搜尋範圍：全校所有星期、時段、教學樓與樓層（可於下方點選條件收窄）';
      el.activeFilterChips.classList.add('hidden');
      el.activeFilterChips.innerHTML = '';
    } else {
      el.scopeHint.textContent = '已收窄搜尋範圍：';
      el.activeFilterChips.classList.remove('hidden');
      el.activeFilterChips.innerHTML =
        chips
          .map(
            (c) =>
              `<span class="filter-chip">${escapeHtml(c.label)} <button type="button" data-clear-filter="${c.key}" aria-label="移除 ${escapeHtml(c.label)}">✕</button></span>`
          )
          .join('') +
        `<button type="button" class="filter-chip-reset" data-clear-filter="all">重設為全校</button>`;
    }
  }

  function renderFloorView() {
    const timeStr = formatMinutes(state.timeMinutes);
    const dayLabel = getDayLabel(state.day);
    el.timeReadout.textContent = `${dayLabel} ${timeStr}`;
    el.timeInput.value = timeStr;
    el.timeSlider.value = String(Math.max(480, Math.min(1320, state.timeMinutes)));

    const building = getBuildings().find((b) => b.code === state.buildingCode);
    const buildingLabel = building ? `${building.name}（${building.code}）` : state.buildingCode;
    el.viewHeading.textContent = `${buildingLabel} · ${floorDisplay(state.floor)}`;
    el.viewSubheading.textContent = `顯示 ${dayLabel} ${timeStr} 的各課室上課狀態（點擊卡片可查看該課室全日課表）`;

    el.statLabel1.textContent = '總課室';
    el.statLabel2.textContent = '上課中';
    el.statLabel3.textContent = '空堂';
    el.statPill2.classList.remove('hidden');
    el.statPill3.classList.remove('hidden');

    const allRooms = getRoomsOnFloor(state.buildingCode, state.floor).map((r) => ({
      ...r,
      ...getRoomStatus(r.room, state.day, state.timeMinutes),
    }));

    const busyCount = allRooms.filter((r) => r.status === 'busy').length;
    const freeCount = allRooms.length - busyCount;
    el.statTotal.textContent = allRooms.length;
    el.statBusy.textContent = busyCount;
    el.statFree.textContent = freeCount;

    const visibleRooms = allRooms.filter((r) => !(state.onlyAvailable && r.status === 'busy'));

    el.searchResults.classList.add('hidden');
    if (!visibleRooms.length) {
      el.roomsGrid.classList.add('hidden');
      el.emptyState.textContent = '此樓層目前沒有符合條件的課室。';
      el.emptyState.classList.remove('hidden');
      return;
    }

    el.emptyState.classList.add('hidden');
    el.roomsGrid.classList.remove('hidden');
    el.roomsGrid.innerHTML = visibleRooms
      .map((r) => {
        if (r.status === 'busy') {
          const c = r.current;
          return `
            <button type="button" class="room-card status-busy" data-room="${escapeHtml(r.room)}" data-day="${state.day}">
              <div class="room-head">
                <div>
                  <div class="room-name">${escapeHtml(r.room)}</div>
                  <div class="room-meta">${escapeHtml(r.roomType)}</div>
                </div>
                <span class="status-badge badge-busy">上課中</span>
              </div>
              <div class="course-block">
                <div class="course-code-row">
                  <span class="course-code">${escapeHtml(c.courseCode)}</span>
                  ${renderMetaBadges(c)}
                </div>
                <div class="course-title">${escapeHtml(c.courseTitle)}</div>
              </div>
              <div class="detail-list">
                <div class="detail-item">
                  <span class="detail-label">導師</span>
                  <span class="detail-val">${escapeHtml(c.instructor || '未提供')}</span>
                </div>
                <div class="detail-item">
                  <span class="detail-label">課堂時間</span>
                  <span class="detail-val">${escapeHtml(c.start)} – ${escapeHtml(c.end)}</span>
                </div>
              </div>
              <div class="progress-track" title="課堂進行進度">
                <div class="progress-fill" style="width:${r.pct.toFixed(0)}%"></div>
              </div>
              <div class="card-foot">查看全日課表 →</div>
            </button>
          `;
        }

        const isSoon = r.status === 'soon';
        const nextText = r.next
          ? `下一堂：${escapeHtml(r.next.courseCode)}（${escapeHtml(r.next.start)} – ${escapeHtml(r.next.end)}）`
          : '本日餘下時間無課堂';

        return `
          <button type="button" class="room-card ${isSoon ? 'status-soon' : 'status-free'}" data-room="${escapeHtml(r.room)}" data-day="${state.day}">
            <div class="room-head">
              <div>
                <div class="room-name">${escapeHtml(r.room)}</div>
                <div class="room-meta">${escapeHtml(r.roomType)}</div>
              </div>
              <span class="status-badge ${isSoon ? 'badge-soon' : 'badge-free'}">${isSoon ? '即將上課' : '空堂'}</span>
            </div>
            <div class="free-body">
              <div>目前沒有安排課堂</div>
              <div class="free-hint">${nextText}</div>
            </div>
            <div class="card-foot">查看全日課表 →</div>
          </button>
        `;
      })
      .join('');
  }

  function renderGlobalSearch() {
    const qRaw = state.search.trim();
    const q = qRaw.toLowerCase();
    const timeStr = formatMinutes(state.timeMinutes);

    // Update time readout to clearly indicate whether day/time is filtering
    const readoutParts = [];
    readoutParts.push(state.searchFilters.day ? getDayLabel(state.day) : '不限星期');
    readoutParts.push(state.searchFilters.time ? timeStr : '不限時間');
    el.timeReadout.textContent = readoutParts.join(' · ');
    el.timeInput.value = timeStr;
    el.timeSlider.value = String(Math.max(480, Math.min(1320, state.timeMinutes)));

    const matched = state.sessions
      .filter((s) => {
        if (state.searchFilters.day && Number(s.day) !== Number(state.day)) return false;
        if (state.searchFilters.time) {
          if (state.timeMinutes < toMinutes(s.start) || state.timeMinutes >= toMinutes(s.end)) return false;
        }
        if (state.searchFilters.building && s.buildingCode !== state.buildingCode) return false;
        if (state.searchFilters.floor && String(s.floor) !== String(state.floor)) return false;

        let fields;
        if (state.searchTarget === 'courseCode') {
          fields = [s.courseCode];
        } else if (state.searchTarget === 'courseTitle') {
          fields = [s.courseTitle];
        } else if (state.searchTarget === 'instructor') {
          fields = [s.instructor];
        } else {
          fields = [s.courseCode, s.courseTitle, s.instructor, s.room, s.buildingCode, s.buildingName];
        }
        const haystack = fields.filter(Boolean).join(' ').toLowerCase();
        return haystack.includes(q);
      })
      .sort((a, b) => {
        const cmpCode = a.courseCode.localeCompare(b.courseCode, undefined, { numeric: true });
        if (cmpCode !== 0) return cmpCode;
        const cmpDay = Number(a.day) - Number(b.day);
        if (cmpDay !== 0) return cmpDay;
        return toMinutes(a.start) - toMinutes(b.start);
      });

    // Group by courseCode + courseTitle + instructor (sorted by courseCode)
    const groups = new Map();
    for (const s of matched) {
      const key = `${s.courseCode}||${s.courseTitle}||${s.instructor || ''}`;
      if (!groups.has(key)) {
        groups.set(key, {
          courseCode: s.courseCode,
          courseTitle: s.courseTitle,
          instructor: s.instructor || '未提供',
          sessions: [],
        });
      }
      groups.get(key).sessions.push(s);
    }

    const groupList = Array.from(groups.values()).sort((a, b) =>
      a.courseCode.localeCompare(b.courseCode, undefined, { numeric: true })
    );

    const targetLabel = (SEARCH_TARGETS[state.searchTarget] || SEARCH_TARGETS.courseCode).label;
    el.viewHeading.textContent = `${targetLabel}搜尋結果：「${qRaw}」`;
    el.viewSubheading.textContent = '依課程編號排序顯示所有相符課程的上課時段及地點（點擊任一時段可查看該課室當日課表）';

    el.statLabel1.textContent = '相關課程';
    el.statLabel2.textContent = '上課時段';
    el.statTotal.textContent = groupList.length;
    el.statBusy.textContent = matched.length;
    el.statPill2.classList.remove('hidden');
    el.statPill3.classList.add('hidden');

    el.roomsGrid.classList.add('hidden');

    if (!groupList.length) {
      el.searchResults.classList.add('hidden');
      el.emptyState.textContent = `找不到與「${qRaw}」相符的課程、導師或課室。可嘗試移除下方的篩選條件再搜尋。`;
      el.emptyState.classList.remove('hidden');
      return;
    }

    el.emptyState.classList.add('hidden');
    el.searchResults.classList.remove('hidden');
    el.searchResults.innerHTML = groupList
      .map(
        (g) => `
          <article class="course-result-group">
            <div class="course-group-header">
              <div>
                <div class="course-code-row">
                  <span class="course-group-code">${escapeHtml(g.courseCode)}</span>
                  ${renderGroupBadges(g.sessions)}
                  ${window.cuhkGetReviewBadgeHtml ? window.cuhkGetReviewBadgeHtml(g.courseCode) : ''}
                  <button type="button" class="review-btn" data-review-course="${escapeHtml(g.courseCode)}" data-review-title="${escapeHtml(g.courseTitle)}">回報 / 評價</button>
                </div>
                <h3 class="course-group-title">${escapeHtml(g.courseTitle)}</h3>
              </div>
              <div class="course-group-meta">導師：${escapeHtml(g.instructor)} · ${g.sessions.length} 節</div>
            </div>
            <div class="session-rows">
              ${g.sessions
                .map(
                  (s) => `
                    <button type="button" class="session-row-btn" data-room="${escapeHtml(s.room)}" data-day="${s.day}">
                      <div class="session-when">
                        <span class="session-day">${escapeHtml(getDayLabel(s.day))}</span>
                        <span class="session-time">${escapeHtml(s.start)} – ${escapeHtml(s.end)}</span>
                      </div>
                      <div class="session-where">
                        <div class="course-code-row">
                          <span class="session-room">${escapeHtml(s.room)}</span>
                          ${renderMetaBadges(s)}
                        </div>
                        <span class="session-building">${escapeHtml(s.buildingName || s.buildingCode)}（${escapeHtml(s.buildingCode)}）· ${escapeHtml(floorDisplay(s.floor))}</span>
                      </div>
                      <div class="session-actions">
                        <span
                          role="button"
                          tabindex="0"
                          class="star-btn ${savedKeys.has(getSessionKey(s)) ? 'is-saved' : ''}"
                          data-toggle-save="${escapeHtml(getSessionKey(s))}"
                          title="${savedKeys.has(getSessionKey(s)) ? '從我的課表移除' : '標記到我的課表'}"
                        >${savedKeys.has(getSessionKey(s)) ? '★ 已標記' : '☆ 標記'}</span>
                        <span
                          role="button"
                          tabindex="0"
                          class="jump-floor-btn"
                          data-jump-building="${escapeHtml(s.buildingCode)}"
                          data-jump-floor="${escapeHtml(s.floor)}"
                          data-jump-day="${s.day}"
                          data-jump-start="${escapeHtml(s.start)}"
                        >前往該樓層 →</span>
                        <span class="session-action">課室課表</span>
                      </div>
                    </button>
                  `
                )
                .join('')}
            </div>
          </article>
        `
      )
      .join('');
  }

  function renderAll() {
    renderSearchModeTabs();
    renderScopeBar();
    renderDayPills();
    renderTimePresets();
    renderBuildingSelect();
    renderFloorPills();
    if (isSearchMode()) {
      renderGlobalSearch();
    } else {
      renderFloorView();
    }
  }

  function openRoomModal(roomName, dayId) {
    const targetDay = Number(dayId || state.day);
    const info = state.sessions.find((s) => s.room === roomName);
    if (!info) return;
    el.modalEyebrow.textContent = `${info.buildingName || info.buildingCode}（${info.buildingCode}）· ${floorDisplay(info.floor)}`;
    el.modalTitle.textContent = roomName;
    el.modalDayLabel.textContent = `${getDayLabel(targetDay)} 全日課表` + (!isSearchMode() || state.searchFilters.time ? `（${formatMinutes(state.timeMinutes)}）` : '');

    const sessions = state.sessions
      .filter((s) => s.room === roomName && Number(s.day) === targetDay)
      .sort((a, b) => toMinutes(a.start) - toMinutes(b.start));

    if (!sessions.length) {
      el.modalTimeline.innerHTML = `<div class="free-body">此課室於 ${escapeHtml(getDayLabel(targetDay))} 沒有安排任何課堂。</div>`;
    } else {
      el.modalTimeline.innerHTML = sessions
        .map((s) => {
          const highlightTime = !isSearchMode() || state.searchFilters.time;
          const isNow = highlightTime && state.timeMinutes >= toMinutes(s.start) && state.timeMinutes < toMinutes(s.end);
          return `
            <div class="timeline-item ${isNow ? 'is-now' : ''}">
              <div class="timeline-time">${escapeHtml(s.start)}<span> 至 ${escapeHtml(s.end)}</span></div>
              <div>
                <div class="course-code-row">
                  <span class="timeline-course-code">${escapeHtml(s.courseCode)}${isNow ? ' · 上課中' : ''}</span>
                  ${renderMetaBadges(s)}
                </div>
                <div class="timeline-course-title">${escapeHtml(s.courseTitle)}</div>
                <div class="timeline-instructor">導師：${escapeHtml(s.instructor || '未提供')}</div>
              </div>
            </div>
          `;
        })
        .join('');
    }

    el.roomModal.classList.remove('hidden');
  }

  function closeRoomModal() {
    el.roomModal.classList.add('hidden');
  }

  // CSV parser (supports quoted fields)
  function parseCSV(text) {
    const rows = [];
    let row = [];
    let field = '';
    let inQuotes = false;

    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      const next = text[i + 1];
      if (inQuotes) {
        if (ch === '"' && next === '"') {
          field += '"';
          i++;
        } else if (ch === '"') {
          inQuotes = false;
        } else {
          field += ch;
        }
      } else {
        if (ch === '"') {
          inQuotes = true;
        } else if (ch === ',') {
          row.push(field.trim());
          field = '';
        } else if (ch === '\n' || ch === '\r') {
          if (ch === '\r' && next === '\n') i++;
          row.push(field.trim());
          if (row.some((c) => c !== '')) rows.push(row);
          row = [];
          field = '';
        } else {
          field += ch;
        }
      }
    }
    row.push(field.trim());
    if (row.some((c) => c !== '')) rows.push(row);
    if (rows.length < 2) return [];

    const headers = rows[0].map((h) => h.replace(/^\uFEFF/, '').trim());
    return rows
      .slice(1)
      .map((cols) => {
        const obj = {};
        headers.forEach((h, idx) => {
          obj[h] = cols[idx] ?? '';
        });
        const rawRoom = obj.room || obj.Room || '';
        const rawCode = obj.buildingCode || obj.BuildingCode || 'UNKNOWN';
        const resolved = resolveBuilding(rawCode, rawRoom, obj.buildingName || obj.BuildingName);
        return {
          buildingCode: resolved.code,
          buildingName: resolved.name,
          floor: String(obj.floor || obj.Floor || '1'),
          room: rawRoom,
          roomType: obj.roomType || obj.RoomType || '課室',
          day: Number(obj.day || obj.Day || 1),
          start: obj.start || obj.Start || '08:30',
          end: obj.end || obj.End || '09:15',
          courseCode: obj.courseCode || obj.CourseCode || '',
          courseTitle: dedupeCourseTitle(obj.courseTitle || obj.CourseTitle || ''),
          instructor: obj.instructor || obj.Instructor || '',
          component: obj.component || obj.Component || '',
          language: obj.language || obj.Language || '',
          meetingDate: obj.meetingDate || obj.MeetingDate || '',
        };
      })
      .filter((s) => {
        if (!s.room || !s.courseCode) return false;
        const rUpper = s.room.toUpperCase().trim();
        const cUpper = s.buildingCode.toUpperCase().trim();
        return cUpper !== 'NRR' && !/^NRR(\b|_|\s|$)/.test(rUpper);
      });
  }

  function downloadTemplate() {
    const headers = 'buildingCode,buildingName,floor,room,roomType,day,start,end,courseCode,courseTitle,instructor,component,language,meetingDate';
    const sample = [
      'YIA,康本國際學術園,5,YIA 501,課室,4,09:30,11:15,CSCI2100,Data Structures,Prof. CHAN Tai Man,LEC,E,"14/1, 21/1, 28/1"',
      'YIA,康本國際學術園,5,YIA 502,課室,4,10:30,12:15,UGFH1000,In Dialogue with Humanity,Dr. WONG Wing Yan,LEC,C,"14/1, 21/1, 28/1"',
    ];
    const csv = '\uFEFF' + [headers, ...sample].join('\r\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'cuhk_room_schedule_template.csv';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('已下載 CSV 匯入範本');
  }

  const STORAGE_KEY = 'cuhk_room_finder_sessions_v1';
  const SAVED_KEY = 'cuhk_room_finder_saved_v1';

  function getSessionKey(s) {
    return `${s.courseCode}|${s.component || ''}|${s.day}|${s.start}|${s.end}|${s.room}`;
  }

  function loadSavedKeys() {
    try {
      const raw = localStorage.getItem(SAVED_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(arr) ? arr : []);
    } catch {
      return new Set();
    }
  }

  const savedKeys = loadSavedKeys();

  function saveSavedKeys() {
    try {
      localStorage.setItem(SAVED_KEY, JSON.stringify([...savedKeys]));
    } catch (err) {
      console.warn('無法儲存我的課表', err);
    }
    el.savedCount.textContent = savedKeys.size;
  }

  function toggleSavedSession(session) {
    const key = getSessionKey(session);
    if (savedKeys.has(key)) {
      savedKeys.delete(key);
      showToast(`已從「我的課表」移除 ${session.courseCode}`);
    } else {
      savedKeys.add(key);
      showToast(`已加入「我的課表」：${session.courseCode}`);
    }
    saveSavedKeys();
    renderAll();
    if (!el.myCoursesModal.classList.contains('hidden')) {
      renderMyCoursesModal();
    }
  }

  function renderMyCoursesModal() {
    const items = state.sessions
      .filter((s) => savedKeys.has(getSessionKey(s)))
      .sort((a, b) => {
        const d = Number(a.day) - Number(b.day);
        if (d !== 0) return d;
        return toMinutes(a.start) - toMinutes(b.start);
      });

    if (!items.length) {
      el.myCoursesList.innerHTML = `<div class="free-body">目前尚未標記任何課堂。在搜尋結果或課室卡片點擊 <strong>☆</strong> 即可收藏到這裡！</div>`;
      return;
    }

    el.myCoursesList.innerHTML = items
      .map(
        (s) => `
          <div class="saved-course-item">
            <div class="saved-course-main">
              <div class="course-code-row">
                <span class="timeline-course-code">${escapeHtml(s.courseCode)}</span>
                ${renderMetaBadges(s)}
              </div>
              <div class="timeline-course-title">${escapeHtml(s.courseTitle)}</div>
              <div class="timeline-instructor">
                ${escapeHtml(getDayLabel(s.day))} ${escapeHtml(s.start)} – ${escapeHtml(s.end)} ·
                ${escapeHtml(s.room)}（${escapeHtml(s.buildingName || s.buildingCode)} ${escapeHtml(floorDisplay(s.floor))}）
              </div>
            </div>
            <div class="saved-course-actions">
              <button
                type="button"
                class="jump-floor-btn"
                data-jump-building="${escapeHtml(s.buildingCode)}"
                data-jump-floor="${escapeHtml(s.floor)}"
                data-jump-day="${s.day}"
                data-jump-start="${escapeHtml(s.start)}"
              >前往樓層 →</button>
              <button type="button" class="star-btn is-saved" data-toggle-save="${escapeHtml(getSessionKey(s))}" title="從我的課表移除">★ 移除</button>
            </div>
          </div>
        `
      )
      .join('');
  }

  function normalizeSessionList(list) {
    return list
      .map((item) => {
        const rawRoom = item.room || item.Room || '';
        const rawCode = item.buildingCode || item.BuildingCode || 'UNKNOWN';
        const resolved = resolveBuilding(rawCode, rawRoom, item.buildingName || item.BuildingName);
        return {
          ...item,
          buildingCode: resolved.code,
          buildingName: resolved.name,
          floor: String(item.floor || item.Floor || '1'),
          room: rawRoom,
        };
      })
      .filter((s) => {
        if (!s.room || !s.courseCode) return false;
        const rUpper = s.room.toUpperCase().trim();
        const cUpper = s.buildingCode.toUpperCase().trim();
        return cUpper !== 'NRR' && !/^NRR(\b|_|\s|$)/.test(rUpper);
      });
  }

  function saveSessionsToStorage(sessions) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions));
    } catch (err) {
      console.warn('無法儲存到 localStorage（可能超出容量上限）', err);
    }
  }

  function loadSessionsFromStorage() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed) || !parsed.length) return null;
      return normalizeSessionList(parsed);
    } catch {
      return null;
    }
  }

  function updateDataBadge() {
    if (state.isMock) {
      el.dataBadge.textContent = '示範資料（Mock Data）';
      el.dataBadge.classList.remove('is-real');
      el.btnResetData.classList.add('hidden');
    } else {
      el.dataBadge.textContent = `已儲存自訂資料（${state.sessions.length} 筆）`;
      el.dataBadge.classList.add('is-real');
      el.btnResetData.classList.remove('hidden');
    }
  }

  function handleImport(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const text = String(reader.result || '');
        const rawParsed = file.name.toLowerCase().endsWith('.json')
          ? JSON.parse(text)
          : parseCSV(text);
        const parsed = Array.isArray(rawParsed) ? normalizeSessionList(rawParsed) : [];

        if (!parsed.length) {
          showToast('檔案沒有有效課堂資料，請檢查欄位格式');
          return;
        }
        state.sessions = parsed;
        state.isMock = false;
        saveSessionsToStorage(parsed);
        updateDataBadge();
        clearSearchFilters();
        renderAll();
        showToast(`成功匯入並儲存 ${parsed.length} 筆課堂資料！`);
      } catch (err) {
        console.error(err);
        showToast('匯入失敗，請確認 CSV / JSON 格式正確');
      } finally {
        el.importFile.value = '';
      }
    };
    reader.readAsText(file, 'utf-8');
  }

  // Events
  el.searchModeTabs.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-search-target]');
    if (!btn) return;
    state.searchTarget = btn.dataset.searchTarget;
    renderAll();
    el.searchInput.focus();
  });

  el.searchInput.addEventListener('input', (e) => {
    const wasSearching = isSearchMode();
    state.search = e.target.value;
    const nowSearching = isSearchMode();
    // Reset narrowing filters when entering a fresh global search
    if (!wasSearching && nowSearching) {
      clearSearchFilters();
    }
    if (!nowSearching) {
      clearSearchFilters();
    }
    renderAll();
  });

  el.searchClearBtn.addEventListener('click', () => {
    state.search = '';
    el.searchInput.value = '';
    clearSearchFilters();
    renderAll();
    el.searchInput.focus();
  });

  el.activeFilterChips.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-clear-filter]');
    if (!btn) return;
    const key = btn.dataset.clearFilter;
    if (key === 'all') {
      clearSearchFilters();
    } else if (key === 'building') {
      state.searchFilters.building = false;
      state.searchFilters.floor = false;
    } else {
      state.searchFilters[key] = false;
    }
    renderAll();
  });

  el.resetDayTimeBtn.addEventListener('click', () => {
    state.searchFilters.day = false;
    state.searchFilters.time = false;
    renderAll();
  });

  el.resetBuildingBtn.addEventListener('click', () => {
    state.searchFilters.building = false;
    state.searchFilters.floor = false;
    renderAll();
  });

  el.resetFloorBtn.addEventListener('click', () => {
    state.searchFilters.floor = false;
    renderAll();
  });

  el.dayPills.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-day]');
    if (!btn) return;
    const clicked = Number(btn.dataset.day);
    if (isSearchMode()) {
      if (state.searchFilters.day && state.day === clicked) {
        state.searchFilters.day = false;
      } else {
        state.day = clicked;
        state.searchFilters.day = true;
      }
    } else {
      state.day = clicked;
    }
    renderAll();
  });

  el.timePresets.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-time]');
    if (!btn) return;
    const clicked = toMinutes(btn.dataset.time);
    if (isSearchMode()) {
      if (state.searchFilters.time && state.timeMinutes === clicked) {
        state.searchFilters.time = false;
      } else {
        state.timeMinutes = clicked;
        state.searchFilters.time = true;
      }
    } else {
      state.timeMinutes = clicked;
    }
    renderAll();
  });

  el.timeInput.addEventListener('change', (e) => {
    if (!e.target.value) return;
    state.timeMinutes = toMinutes(e.target.value);
    if (isSearchMode()) state.searchFilters.time = true;
    renderAll();
  });

  el.timeSlider.addEventListener('input', (e) => {
    state.timeMinutes = Number(e.target.value);
    if (isSearchMode()) state.searchFilters.time = true;
    renderAll();
  });

  el.buildingSelect.addEventListener('change', (e) => {
    const val = e.target.value;
    if (val === '__ALL__') {
      state.searchFilters.building = false;
      state.searchFilters.floor = false;
    } else {
      state.buildingCode = val;
      if (isSearchMode()) {
        state.searchFilters.building = true;
        state.searchFilters.floor = false;
      }
    }
    renderAll();
  });

  el.floorPills.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-floor]');
    if (!btn) return;
    const clicked = btn.dataset.floor;
    if (isSearchMode()) {
      if (state.searchFilters.floor && String(state.floor) === String(clicked)) {
        state.searchFilters.floor = false;
      } else {
        state.floor = clicked;
        state.searchFilters.floor = true;
      }
    } else {
      state.floor = clicked;
    }
    renderAll();
  });

  el.onlyAvailable.addEventListener('change', (e) => {
    state.onlyAvailable = e.target.checked;
    renderAll();
  });

  el.roomsGrid.addEventListener('click', (e) => {
    const card = e.target.closest('[data-room]');
    if (!card) return;
    openRoomModal(card.dataset.room, card.dataset.day);
  });

  el.searchResults.addEventListener('click', (e) => {
    const reviewBtn = e.target.closest('[data-review-course]');
    if (reviewBtn) {
      e.stopPropagation();
      if (window.cuhkOpenReviewModal) {
        window.cuhkOpenReviewModal(reviewBtn.dataset.reviewCourse, reviewBtn.dataset.reviewTitle);
      }
      return;
    }
    const saveBtn = e.target.closest('[data-toggle-save]');
    if (saveBtn) {
      e.stopPropagation();
      const target = state.sessions.find((s) => getSessionKey(s) === saveBtn.dataset.toggleSave);
      if (target) toggleSavedSession(target);
      return;
    }
    const jumpBtn = e.target.closest('[data-jump-building]');
    if (jumpBtn) {
      e.stopPropagation();
      jumpToFloorView(
        jumpBtn.dataset.jumpBuilding,
        jumpBtn.dataset.jumpFloor,
        jumpBtn.dataset.jumpDay,
        jumpBtn.dataset.jumpStart
      );
      return;
    }
    const row = e.target.closest('[data-room]');
    if (!row) return;
    openRoomModal(row.dataset.room, row.dataset.day);
  });

  el.modalClose.addEventListener('click', closeRoomModal);
  el.roomModal.addEventListener('click', (e) => {
    if (e.target === el.roomModal) closeRoomModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeRoomModal();
  });

  el.btnResetData.addEventListener('click', () => {
    localStorage.removeItem(STORAGE_KEY);
    state.sessions = [...window.CUHK_MOCK_SESSIONS];
    state.isMock = true;
    clearSearchFilters();
    updateDataBadge();
    renderAll();
    showToast('已清除儲存資料，恢復為示範資料');
  });

  el.btnMyCourses.addEventListener('click', () => {
    renderMyCoursesModal();
    el.myCoursesModal.classList.remove('hidden');
  });
  el.myCoursesClose.addEventListener('click', () => el.myCoursesModal.classList.add('hidden'));
  el.myCoursesModal.addEventListener('click', (e) => {
    if (e.target === el.myCoursesModal) el.myCoursesModal.classList.add('hidden');
  });
  el.myCoursesList.addEventListener('click', (e) => {
    const saveBtn = e.target.closest('[data-toggle-save]');
    if (saveBtn) {
      const target = state.sessions.find((s) => getSessionKey(s) === saveBtn.dataset.toggleSave);
      if (target) toggleSavedSession(target);
      return;
    }
    const jumpBtn = e.target.closest('[data-jump-building]');
    if (jumpBtn) {
      el.myCoursesModal.classList.add('hidden');
      jumpToFloorView(
        jumpBtn.dataset.jumpBuilding,
        jumpBtn.dataset.jumpFloor,
        jumpBtn.dataset.jumpDay,
        jumpBtn.dataset.jumpStart
      );
    }
  });

  el.btnTemplate.addEventListener('click', downloadTemplate);
  el.importFile.addEventListener('change', (e) => handleImport(e.target.files[0]));

  // Initial render (restore saved imported data, or load bundled data synchronously)
  el.savedCount.textContent = savedKeys.size;
  const saved = loadSessionsFromStorage();
  if (saved) {
    state.sessions = saved;
    state.isMock = false;
    updateDataBadge();
    renderAll();
  } else if (window.CUHK_BUNDLED_CSV) {
    const parsed = normalizeSessionList(parseCSV(window.CUHK_BUNDLED_CSV));
    if (parsed.length) {
      state.sessions = parsed;
      state.isMock = false;
      el.dataBadge.textContent = `已載入內建課表（${parsed.length} 筆）`;
      el.dataBadge.classList.add('is-real');
      renderAll();
    } else {
      updateDataBadge();
      renderAll();
    }
  } else {
    updateDataBadge();
    renderAll();
    fetch('./data.csv')
      .then((res) => (res.ok ? res.text() : null))
      .then((csvText) => {
        if (!csvText) return;
        const parsed = normalizeSessionList(parseCSV(csvText));
        if (parsed.length) {
          state.sessions = parsed;
          state.isMock = false;
          el.dataBadge.textContent = `已載入內建課表（${parsed.length} 筆）`;
          el.dataBadge.classList.add('is-real');
          renderAll();
        }
      })
      .catch(() => {});
  }
})();
