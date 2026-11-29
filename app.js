const navItems = [
  { id: 'overview', label: 'Tổng quan', icon: '◫' },
  { id: 'ponds', label: 'Quản lý ao', icon: '◉' },
  { id: 'devices', label: 'Thiết bị', icon: '▣' },
  { id: 'water', label: 'Chất lượng nước', icon: '≈' },
  { id: 'feeding', label: 'Thức ăn', icon: '◌' },
  { id: 'health', label: 'Sức khỏe', icon: '✚' },
  { id: 'harvest', label: 'Thu hoạch', icon: '▤' },
  { id: 'reports', label: 'Thống kê & báo cáo', icon: '▥' },
  { id: 'alerts', label: 'Cảnh báo', icon: '◉' },
];

const deviceImageOptions = [
  { value: 'temperature', label: 'Cảm biến pH và nhiệt độ', src: 'assets/device-temperature.svg', alt: 'Minh họa cảm biến pH và nhiệt độ' },
  { value: 'oxygen', label: 'Cảm biến oxy hòa tan', src: 'assets/device-oxygen.svg', alt: 'Minh họa cảm biến oxy hòa tan' },
  { value: 'aerator', label: 'Máy quạt nước', src: 'assets/device-aerator.svg', alt: 'Minh họa máy quạt nước' },
  { value: 'pump', label: 'Máy bơm tuần hoàn', src: 'assets/device-pump.svg', alt: 'Minh họa máy bơm tuần hoàn' },
  { value: 'generic', label: 'Thiết bị khác', src: 'assets/device-generic.svg', alt: 'Minh họa thiết bị thủy sản' },
];

function deviceImageKey(device) {
  const record = device && typeof device === 'object' ? device : {};
  if (deviceImageOptions.some((option) => option.value === record.image)) return record.image;
  const name = String(record.name || '').toLowerCase();
  if (name.includes('oxy') || name.includes('do')) return 'oxygen';
  if (name.includes('quạt')) return 'aerator';
  if (name.includes('bơm')) return 'pump';
  if (String(record.type || '').includes('Cảm biến')) return 'temperature';
  return 'generic';
}

function isSafeDeviceCategoryImage(value) {
  const imageUrl = String(value || '').trim();
  if (!imageUrl) return true;
  return /^https:\/\/[^\s"'<>]+$/i.test(imageUrl) ||
    (/^(?:assets\/|\.\/|\.\.\/|\/(?!\/))[^\s"'<>]*$/i.test(imageUrl) && !imageUrl.includes('\\'));
}

function deviceCategoryImage(value) {
  const imageUrl = String(value || '').trim();
  return isSafeDeviceCategoryImage(imageUrl) && imageUrl ? imageUrl : 'assets/device-generic.svg';
}

const initialData = {
  farmProfile: { name: 'Thủy sản Minh Phú', location: 'Cà Mau · Việt Nam' },
  ponds: [
    { id: 'P-01', name: 'Ao Sú 01', species: 'Tôm thẻ chân trắng', area: 2400, stocked: '2026-09-18', status: 'Đang nuôi', temp: 29.1, ph: 7.8, oxygen: 5.4, salinity: 18, stock: 120000 },
    { id: 'P-02', name: 'Ao Sú 02', species: 'Tôm thẻ chân trắng', area: 1800, stocked: '2026-10-02', status: 'Cần theo dõi', temp: 30.4, ph: 8.6, oxygen: 4.1, salinity: 20, stock: 90000 },
    { id: 'P-03', name: 'Ao Cá 01', species: 'Cá rô phi', area: 3200, stocked: '2026-08-26', status: 'Đang nuôi', temp: 27.8, ph: 7.2, oxygen: 6.2, salinity: 0, stock: 18000 },
    { id: 'P-04', name: 'Ao Sú 03', species: 'Tôm thẻ chân trắng', area: 2100, stocked: '2026-10-14', status: 'Đang nuôi', temp: 28.6, ph: 7.7, oxygen: 5.7, salinity: 17, stock: 105000 },
  ],
  deviceCategories: [
    { id: 'CAT-SENSOR', name: 'Cảm biến môi trường', description: 'Theo dõi các chỉ số chất lượng nước.', imageUrl: 'assets/device-temperature.svg', status: 'Đang hoạt động' },
    { id: 'CAT-OPERATIONS', name: 'Thiết bị vận hành', description: 'Thiết bị hỗ trợ vận hành ao nuôi.', imageUrl: 'assets/device-aerator.svg', status: 'Đang hoạt động' },
    { id: 'CAT-OTHER', name: 'Khác', description: 'Thiết bị chưa thuộc danh mục riêng.', imageUrl: 'assets/device-generic.svg', status: 'Đang hoạt động' },
  ],
  devices: [
    { id: 'DV-001', name: 'Cảm biến pH và nhiệt độ', type: 'Cảm biến môi trường', image: 'temperature', pondId: 'P-01', status: 'Đang hoạt động', lastChecked: '2026-11-28' },
    { id: 'DV-002', name: 'Cảm biến oxy hòa tan', type: 'Cảm biến môi trường', image: 'oxygen', pondId: 'P-02', status: 'Cần bảo trì', lastChecked: '2026-11-26' },
    { id: 'DV-003', name: 'Máy quạt nước', type: 'Thiết bị vận hành', image: 'aerator', pondId: 'P-03', status: 'Đang hoạt động', lastChecked: '2026-11-27' },
    { id: 'DV-004', name: 'Máy bơm tuần hoàn', type: 'Thiết bị vận hành', image: 'pump', pondId: '', status: 'Ngoại tuyến', lastChecked: '2026-11-24' },
  ],
  feeds: [
    { id: 'F-104', date: '2026-11-28', pondId: 'P-01', food: 'Thức ăn viên 40% đạm', amount: 48, cost: 1248000, note: 'Bữa sáng' },
    { id: 'F-103', date: '2026-11-28', pondId: 'P-02', food: 'Thức ăn viên 42% đạm', amount: 36, cost: 1008000, note: 'Bữa sáng' },
    { id: 'F-102', date: '2026-11-27', pondId: 'P-03', food: 'Cám nổi cá rô phi', amount: 22, cost: 462000, note: 'Bữa chiều' },
  ],
  health: [
    { id: 'H-021', date: '2026-11-28', pondId: 'P-02', issue: 'Tôm giảm ăn nhẹ', treatment: 'Kiểm tra oxy, giảm 10% lượng thức ăn', status: 'Đang theo dõi', cost: 250000 },
    { id: 'H-020', date: '2026-11-26', pondId: 'P-01', issue: 'Kiểm tra sức khỏe định kỳ', treatment: 'Siphon đáy, bổ sung vi sinh', status: 'Đã xử lý', cost: 480000 },
  ],
  harvests: [
    { id: 'T-008', date: '2026-11-20', pondId: 'P-03', quantity: 420, price: 52000, note: 'Thu tỉa đợt 1' },
    { id: 'T-007', date: '2026-11-12', pondId: 'P-01', quantity: 85, price: 138000, note: 'Thu mẫu kiểm tra' },
  ],
  thresholds: { tempMin: 25, tempMax: 32, phMin: 6.5, phMax: 8.5, oxygenMin: 4.5, salinityMin: 5, salinityMax: 30 },
};
const emptyData = {
  ...structuredClone(initialData),
  farmProfile: { name: 'Trang trại của tôi', location: 'Chưa cập nhật' },
  ponds: [],
  devices: [],
  feeds: [],
  health: [],
  harvests: [],
};

let data = structuredClone(emptyData);
let activeView = 'overview';
let activeUser = null;
let loginMode = 'login';
let toastTimer;
const canManageFarm = () => Boolean(activeUser);

function normalizeData(parsed) {
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('Dữ liệu máy chủ không hợp lệ.');
  const savedFarmProfile = parsed.farmProfile && typeof parsed.farmProfile === 'object' && !Array.isArray(parsed.farmProfile)
    ? parsed.farmProfile
    : {};
  const devices = (Array.isArray(parsed.devices) ? parsed.devices : structuredClone(initialData.devices))
    .map((device) => ({ ...device, image: deviceImageKey(device) }));
  const deviceCategories = (Array.isArray(parsed.deviceCategories) ? parsed.deviceCategories : structuredClone(initialData.deviceCategories))
    .filter((category) => category && typeof category === 'object' && !Array.isArray(category))
    .map((category, index) => ({
      id: String(category.id || `CAT-${index + 1}`),
      name: String(category.name || '').trim(),
      description: String(category.description || '').trim(),
      imageUrl: deviceCategoryImage(category.imageUrl),
      status: category.status === 'Tạm dừng' ? 'Tạm dừng' : 'Đang hoạt động',
    }))
    .filter((category) => category.name);
  let legacyCategoryIndex = 1;
  devices.forEach((device) => {
    const type = String(device.type || '').trim();
    if (!type || deviceCategories.some((category) => category.name.toLowerCase() === type.toLowerCase())) return;
    deviceCategories.push({
      id: `CAT-LEGACY-${legacyCategoryIndex++}`,
      name: type,
      description: 'Danh mục được giữ lại từ dữ liệu thiết bị hiện có.',
      imageUrl: 'assets/device-generic.svg',
      status: 'Đang hoạt động',
    });
  });
  return {
    ...structuredClone(initialData),
    ...parsed,
    devices,
    deviceCategories,
    farmProfile: { ...initialData.farmProfile, ...savedFarmProfile },
    thresholds: { ...initialData.thresholds, ...parsed.thresholds },
  };
}

function appendSampleDataOnce(farmData) {
  if (farmData.sampleDataSeeded) return farmData;

  const existingIds = {
    ponds: new Set(farmData.ponds.map((record) => record.id)),
    devices: new Set(farmData.devices.map((record) => record.id)),
    feeds: new Set(farmData.feeds.map((record) => record.id)),
    health: new Set(farmData.health.map((record) => record.id)),
    harvests: new Set(farmData.harvests.map((record) => record.id)),
  };
  const createSampleId = (collection, id) => {
    const ids = existingIds[collection];
    let candidate = `DEMO-${id}`;
    let suffix = 1;
    while (ids.has(candidate)) {
      candidate = `DEMO-${id}-${suffix}`;
      suffix += 1;
    }
    ids.add(candidate);
    return candidate;
  };

  const samplePonds = structuredClone(initialData.ponds).map((pond) => ({
    ...pond,
    id: createSampleId('ponds', pond.id),
  }));
  const pondIdMap = new Map(initialData.ponds.map((pond, index) => [pond.id, samplePonds[index].id]));
  const mapSampleRecords = (collection) => structuredClone(initialData[collection]).map((record) => ({
    ...record,
    id: createSampleId(collection, record.id),
    pondId: pondIdMap.get(record.pondId) || record.pondId,
  }));

  return {
    ...farmData,
    ponds: [...farmData.ponds, ...samplePonds],
    devices: [...farmData.devices, ...structuredClone(initialData.devices).map((device) => ({
      ...device,
      id: createSampleId('devices', device.id),
      pondId: pondIdMap.get(device.pondId) || '',
    }))],
    feeds: [...farmData.feeds, ...mapSampleRecords('feeds')],
    health: [...farmData.health, ...mapSampleRecords('health')],
    harvests: [...farmData.harvests, ...mapSampleRecords('harvests')],
    sampleDataSeeded: true,
  };
}

let pendingCloudSave = Promise.resolve();
function saveAndRender(successMessage) {
  const ownerId = activeUser?.id;
  const snapshot = structuredClone(data);
  render();
  if (!ownerId) {
    notify('Phiên đăng nhập không hợp lệ. Vui lòng đăng nhập lại.', true);
    return;
  }
  const save = pendingCloudSave.catch(() => {}).then(() => window.aquasenseBackend.saveFarmData(ownerId, snapshot));
  pendingCloudSave = save;
  save.then(() => notify(successMessage)).catch((error) => {
    console.error('Không thể đồng bộ dữ liệu lên máy chủ:', error);
    notify('Không đồng bộ được dữ liệu lên máy chủ. Kiểm tra kết nối rồi thử lại.', true);
  });
}

const app = document.querySelector('#app');
const fmt = (value) => new Intl.NumberFormat('vi-VN').format(value || 0);
const money = (value) => `${fmt(value)} đ`;
const dateText = (value) => value ? new Date(`${value}T00:00:00`).toLocaleDateString('vi-VN') : '—';
const pondName = (id) => data.ponds.find((pond) => pond.id === id)?.name || 'Ao đã xóa';
const employee = () => activeUser?.role === 'employee';
const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[char]);

function icon(name) {
  const paths = {
    water: '<path d="M12 3.2s-6.7 7.3-6.7 11.4a6.7 6.7 0 0 0 13.4 0C18.7 10.5 12 3.2 12 3.2Z"/><path d="M9 15.5a3 3 0 0 0 3 3"/>',
    thermometer: '<path d="M14 14.76V5a2 2 0 0 0-4 0v9.76a4 4 0 1 0 4 0Z"/><path d="M12 11V5"/>',
    salinity: '<path d="M3 9c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/><path d="M3 15c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/>',
    fish: '<path d="M3 12c3.4-4.1 8.5-5 13-2l4-3v10l-4-3c-4.5 3-9.6 2.1-13-2Z"/><path d="M9 10.5v.1"/><path d="M3 12H1"/>',
    chart: '<path d="M4 19V5m0 14h17"/><path d="m7 15 4-4 3 2 6-7"/>',
    alert: '<path d="M12 3 2.8 19h18.4L12 3Z"/><path d="M12 9v4m0 3h.01"/>',
    feed: '<path d="M4 5h16M6 9h12m-10 4h8m-6 4h4"/><path d="M3 3h18v18H3z"/>',
    pond: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M5 10c2 2 4 2 6 0s4-2 8 0"/>',
    heart: '<path d="M20.8 8.8c0 5.1-8.8 10-8.8 10s-8.8-4.9-8.8-10a4.8 4.8 0 0 1 8.8-2.6 4.8 4.8 0 0 1 8.8 2.6Z"/><path d="M8 12h2l1-2 2 4 1-2h2"/>',
    harvest: '<path d="M4 20h16M6 20V8l6-4 6 4v12"/><path d="M9 12h6m-6 4h6"/>',
    plus: '<path d="M12 5v14m-7-7h14"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9m-8 12h4"/>',
    search: '<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4 4"/>',
    download: '<path d="M12 3v12m-5-5 5 5 5-5"/><path d="M4 20h16"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    edit: '<path d="m4 16.5-.8 4.3 4.3-.8L19 8.5 15.5 5 4 16.5Z"/><path d="m13.5 7 3.5 3.5"/>',
    trash: '<path d="M4 7h16m-10 4v6m4-6v6M6 7l1 14h10l1-14M9 7V4h6v3"/>',
  };
  return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.water}</svg>`;
}

function shell(content) {
  const alertCount = getAlerts().length;
  const displayName = escapeHtml(activeUser.name || activeUser.username);
  const userInitials = escapeHtml(displayName.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase());
  const roleName = employee() ? 'Nhân viên vận hành' : 'Quản lý trang trại';
  const farmDetails = `<span class="farm-avatar">${icon('pond')}</span><span class="farm-meta"><span class="farm-name">${escapeHtml(data.farmProfile.name)}</span><span class="farm-location">${escapeHtml(data.farmProfile.location)}</span></span>`;
  const farmCard = canManageFarm()
    ? `<button type="button" class="farm-switch farm-switch-editable" data-action="edit-farm" aria-label="Chỉnh sửa thông tin trang trại">${farmDetails}<span class="farm-edit-icon">${icon('edit')}</span></button>`
    : `<div class="farm-switch">${farmDetails}</div>`;
  app.innerHTML = `
    <div class="app-shell light-shell ${activeView === 'overview' ? 'overview-shell' : ''}">
      <aside class="sidebar" id="sidebar">
        <div class="brand"><div class="brand-mark">${icon('water')}</div><div><div class="brand-name">AquaSense</div><div class="brand-sub">Aquaculture OS</div></div></div>
        <div class="nav-caption">Vận hành</div>
        <nav class="nav-list" aria-label="Điều hướng chính">
          ${navItems.map((item) => `<button class="nav-item ${activeView === item.id ? 'active' : ''}" data-view="${item.id}"><span class="nav-icon">${item.icon}</span><span>${item.label}</span>${item.id === 'alerts' && alertCount ? `<span class="nav-count">${alertCount}</span>` : ''}</button>`).join('')}
        </nav>
        <div class="sidebar-bottom">
          <div class="nav-caption">Trang trại</div>
          ${farmCard}
          <div class="sidebar-help">AquaSense · Dữ liệu đồng bộ trực tuyến</div>
        </div>
      </aside>
      <main class="main">
        <header class="topbar">
          <div class="breadcrumbs"><button class="icon-button mobile-menu" data-action="toggle-menu" aria-label="Mở menu">${icon('menu')}</button> Vùng nuôi / <strong>${navItems.find((item) => item.id === activeView)?.label || 'Tổng quan'}</strong></div>
          <div class="topbar-right">
            <div class="connection"><span class="live-dot"></span> Hệ thống đang hoạt động</div>
            <div class="date-label">${new Date().toLocaleDateString('vi-VN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}</div>
            <div class="top-divider"></div>
            <button class="icon-button" data-view="alerts" aria-label="Xem cảnh báo">${icon('bell')}${alertCount ? '<span class="bell-dot"></span>' : ''}</button>
            <button class="user-chip" data-action="logout" title="Đăng xuất"><span class="user-avatar">${userInitials}</span><span class="user-details"><span class="user-name">${displayName}</span><span class="user-role">${roleName} · Đăng xuất</span></span></button>
          </div>
        </header>
        <section class="content">${data.sampleDataSeeded ? '<div class="sample-data-notice">Đây là dữ liệu minh họa. Hãy chỉnh sửa hoặc xóa để thay bằng số liệu trang trại của bạn.</div>' : ''}${content}</section>
      </main>
    </div>`;
}

function heading(kicker, title, subtitle, actions = '') {
  return `<div class="page-heading"><div><div class="eyebrow">${kicker}</div><h1>${title}</h1><p class="page-subtitle">${subtitle}</p></div><div class="heading-actions">${actions}</div></div>`;
}

function button(label, action, primary = false, iconName = '') {
  return `<button class="button ${primary ? 'button-primary' : ''}" data-action="${action}">${iconName ? icon(iconName) : ''}${label}</button>`;
}

function recordActions(kind, id, editable = false) {
  if (!canManageFarm()) return '';
  return `<div class="table-actions">${editable ? `<button class="button button-small" data-action="edit-record" data-kind="${kind}" data-id="${escapeHtml(id)}" aria-label="Sửa bản ghi">${icon('edit')}</button>` : ''}<button class="button button-small button-danger" data-action="delete-record" data-kind="${kind}" data-id="${escapeHtml(id)}" aria-label="Xóa bản ghi">${icon('trash')}</button></div>`;
}

function statCard(label, value, foot, iconName, accent = 'var(--cyan)', iconBg = 'var(--cyan-soft)') {
  return `<article class="stat-card" style="--accent:${accent};--icon-bg:${iconBg};--glow:${iconBg}"><div class="stat-top"><span class="stat-label">${label}</span><span class="stat-icon">${icon(iconName)}</span></div><div class="stat-value">${value}</div><div class="stat-foot">${foot}</div></article>`;
}

function getAlerts() {
  const alerts = [];
  const limits = data.thresholds;
  data.ponds.forEach((pond) => {
    if (pond.ph < limits.phMin || pond.ph > limits.phMax) alerts.push({ pond, type: 'danger', title: `pH ${pond.ph} vượt ngưỡng an toàn`, desc: `${pond.name} · pH cài đặt ${limits.phMin}–${limits.phMax}. Kiểm tra độ kiềm và đo lại sau xử lý.`, metric: 'pH' });
    if (pond.oxygen < limits.oxygenMin) alerts.push({ pond, type: 'danger', title: `Oxy hòa tan thấp: ${pond.oxygen} mg/L`, desc: `${pond.name} · Ngưỡng cài đặt ≥ ${limits.oxygenMin} mg/L. Tăng cường quạt nước, kiểm tra oxy lúc sáng sớm.`, metric: 'DO' });
    if (pond.temp > limits.tempMax || pond.temp < limits.tempMin) alerts.push({ pond, type: 'warning', title: `Nhiệt độ ${pond.temp}°C cần theo dõi`, desc: `${pond.name} · Ngưỡng cài đặt ${limits.tempMin}–${limits.tempMax}°C. Che nắng hoặc điều chỉnh trao đổi nước khi cần.`, metric: 'Nhiệt độ' });
    if (pond.species.toLowerCase().includes('tôm') && (pond.salinity < limits.salinityMin || pond.salinity > limits.salinityMax)) alerts.push({ pond, type: 'warning', title: `Độ mặn ${pond.salinity} ppt ngoài ngưỡng tham khảo`, desc: `${pond.name} · Ngưỡng cài đặt cho ao tôm: ${limits.salinityMin}–${limits.salinityMax} ppt.`, metric: 'Độ mặn' });
  });
  data.health.filter((record) => record.status === 'Đang theo dõi').forEach((record) => alerts.push({
    pond: data.ponds.find((pond) => pond.id === record.pondId) || { name: pondName(record.pondId) },
    type: 'warning', title: `Theo dõi sức khỏe · ${record.issue}`, desc: `${pondName(record.pondId)} · ${record.treatment}`, metric: 'Sức khỏe',
  }));
  return alerts;
}

function pondHasWaterAlert(pond) {
  const limits = data.thresholds;
  return pond.ph < limits.phMin || pond.ph > limits.phMax || pond.oxygen < limits.oxygenMin ||
    pond.temp < limits.tempMin || pond.temp > limits.tempMax ||
    (pond.species.toLowerCase().includes('tôm') && (pond.salinity < limits.salinityMin || pond.salinity > limits.salinityMax));
}

function growDays(pond) {
  if (!pond.stocked) return 0;
  const start = new Date(`${pond.stocked}T00:00:00`);
  return Math.max(0, Math.floor((Date.now() - start.getTime()) / 86400000));
}

function chartSvg() {
  if (!data.ponds.length) return '<div class="empty-state">Chưa có ao để so sánh chỉ số.</div>';
  const left = 32;
  const right = 300;
  const oxygenThreshold = Math.max(0, Math.min(10, Number(data.thresholds.oxygenMin) || 0));
  const thresholdY = 94 - oxygenThreshold * 7.2;
  const points = data.ponds.map((pond, index) => {
    const x = data.ponds.length === 1 ? (left + right) / 2 : left + (index / (data.ponds.length - 1)) * (right - left);
    const oxygen = Math.max(0, Math.min(10, Number(pond.oxygen) || 0));
    return { x, y: 94 - oxygen * 7.2, id: pond.id };
  });
  const line = points.map((point) => `${point.x},${point.y}`).join(' ');
  const chartArea = `${left},94 ${line} ${right},94`;
  const labelStep = Math.max(1, Math.ceil(points.length / 6));
  return `<svg class="water-chart" viewBox="0 0 320 125" preserveAspectRatio="none" role="img" aria-label="Mức oxy hòa tan hiện tại theo từng ao, đơn vị miligam trên lít">
    <defs><linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#2583f7" stop-opacity=".18"/><stop offset="1" stop-color="#2583f7" stop-opacity="0"/></linearGradient></defs>
    <line class="chart-gridline" x1="${left}" x2="${right}" y1="22" y2="22"/><line class="chart-gridline" x1="${left}" x2="${right}" y1="58" y2="58"/><line class="chart-gridline" x1="${left}" x2="${right}" y1="94" y2="94"/>
    <text class="chart-label" x="2" y="25">10</text><text class="chart-label" x="8" y="61">5</text><text class="chart-label" x="14" y="97">0</text>
    <polygon class="chart-fill" points="${chartArea}"/><polyline class="chart-line" points="${line}"/><line class="chart-threshold" x1="${left}" x2="${right}" y1="${thresholdY}" y2="${thresholdY}"/>
    ${points.map((point, index) => `<circle class="chart-dot" cx="${point.x}" cy="${point.y}" r="2.4"/>${index % labelStep === 0 || index === points.length - 1 ? `<text class="chart-label" x="${point.x}" y="116" text-anchor="middle">${escapeHtml(point.id)}</text>` : ''}`).join('')}
  </svg>`;
}

function waterTrendSvg(pond) {
  const left = 28;
  const right = 352;
  const top = 12;
  const bottom = 116;
  const offsets = [
    { key: 'temp', label: 'Nhiệt độ', color: '#2583f7', values: [-.8, .2, -.3, .7, -.1, .6] },
    { key: 'ph', label: 'pH', color: '#20bd80', values: [-.35, .15, -.1, .25, -.2, .05] },
    { key: 'oxygen', label: 'DO', color: '#f4a51c', values: [-.7, -.2, .25, -.35, .3, .05] },
    { key: 'salinity', label: 'Độ mặn', color: '#8b6ce5', values: [-1, .2, -.4, .9, .35, 0] },
  ];
  const days = Array.from({ length: 6 }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() - (5 - index));
    return `${date.getDate()}/${date.getMonth() + 1}`;
  });
  const x = (index) => left + (index / (days.length - 1)) * (right - left);
  const y = (value) => bottom - (Math.max(0, Math.min(40, value)) / 40) * (bottom - top);
  const grid = [0, 10, 20, 30, 40].map((value) => {
    const lineY = y(value);
    return `<line class="water-trend-gridline" x1="${left}" x2="${right}" y1="${lineY}" y2="${lineY}"/><text class="water-trend-label" x="${left - 7}" y="${lineY + 3}" text-anchor="end">${value}</text>`;
  }).join('');
  const lines = offsets.map((series) => {
    const points = series.values.map((offset, index) => `${x(index)},${y(Number(pond[series.key] || 0) + offset)}`).join(' ');
    const dots = series.values.map((offset, index) => `<circle cx="${x(index)}" cy="${y(Number(pond[series.key] || 0) + offset)}" r="2.2" fill="${series.color}"/>`).join('');
    return `<polyline points="${points}" fill="none" stroke="${series.color}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>${dots}`;
  }).join('');
  const dateLabels = days.map((day, index) => `<text class="water-trend-label" x="${x(index)}" y="138" text-anchor="middle">${day}</text>`).join('');
  return `<svg class="water-trend-chart" viewBox="0 0 360 150" preserveAspectRatio="none" role="img" aria-label="Biểu đồ minh họa các chỉ số nước của ${escapeHtml(pond.name)}; không phải lịch sử đo cảm biến">${grid}${lines}${dateLabels}</svg>`;
}

function pondStatusCards() {
  if (!data.ponds.length) return '<div class="empty-state"><strong>Chưa có ao nuôi</strong>Thêm ao để theo dõi tình trạng và chất lượng nước.</div>';
  const limits = data.thresholds;
  return data.ponds.map((pond) => {
    const ph = Number(pond.ph || 0);
    const temp = Number(pond.temp || 0);
    const oxygen = Number(pond.oxygen || 0);
    const salinity = Number(pond.salinity || 0);
    const phPosition = Math.max(0, Math.min(100, (ph / 14) * 100));
    const phSafeStart = Math.max(0, Math.min(100, (limits.phMin / 14) * 100));
    const phSafeEnd = Math.max(phSafeStart, Math.min(100, (limits.phMax / 14) * 100));
    const tempPosition = Math.max(0, Math.min(100, (temp / 40) * 100));
    const oxygenPosition = Math.max(0, Math.min(100, (oxygen / 10) * 100));
    const phWarning = ph < limits.phMin || ph > limits.phMax;
    const tempWarning = temp < limits.tempMin || temp > limits.tempMax;
    const oxygenWarning = oxygen < limits.oxygenMin;
    const needsAttention = pondHasWaterAlert(pond) || pond.status === 'Cần theo dõi';
    const status = needsAttention ? 'Cần theo dõi' : pond.status;
    return `<article class="pond-status-card">
      <div class="pond-status-card-header">
        <div><h3>${escapeHtml(pond.name)}</h3><div class="pond-card-subtitle">${escapeHtml(pond.id)} · ${escapeHtml(pond.species)}</div></div>
        <span class="status-pill ${needsAttention ? 'warning' : ''}">${escapeHtml(status)}</span>
      </div>
      <div class="pond-tank" aria-hidden="true">
        <span class="pond-tank-id">${escapeHtml(pond.id)}</span>
        <span class="pond-tank-fish">${icon('fish')}</span><span class="pond-tank-fish second">${icon('fish')}</span>
        <span class="pond-tank-stock">${fmt(pond.stock || 0)} con giống</span>
      </div>
      <div class="pond-ph-reading">
        <div class="pond-reading-heading"><span>Độ pH hiện tại</span><strong class="${phWarning ? 'warning-text' : ''}">${ph.toFixed(1)}</strong></div>
        <div class="pond-ph-track" style="--ph-position:${phPosition}%;--ph-safe-start:${phSafeStart}%;--ph-safe-end:${phSafeEnd}%"><span></span></div>
        <div class="pond-ph-scale"><span>0</span><span>Ngưỡng tham khảo ${limits.phMin}–${limits.phMax}</span><span>14</span></div>
      </div>
      <div class="pond-instrument-row">
        <div class="pond-temperature">
          <svg viewBox="0 0 120 72" role="img" aria-label="Nhiệt độ ${temp.toFixed(1)} độ C">
            <path class="temperature-arc" d="M12 60 A48 48 0 0 1 108 60"/>
            <path class="temperature-arc-value ${tempWarning ? 'warning' : ''}" pathLength="100" stroke-dasharray="${tempPosition} 100" d="M12 60 A48 48 0 0 1 108 60"/>
          </svg>
          <div class="pond-temperature-label"><strong class="${tempWarning ? 'warning-text' : ''}">${temp.toFixed(1)}°C</strong><span>Nhiệt độ nước</span></div>
        </div>
        <div class="pond-water-readings">
          <div class="pond-water-reading"><span>Oxy hòa tan</span><strong class="${oxygenWarning ? 'warning-text' : ''}">${oxygen.toFixed(1)} <small>mg/L</small></strong><div class="pond-oxygen-track"><span class="${oxygenWarning ? 'warning' : ''}" style="width:${oxygenPosition}%"></span></div></div>
          <div class="pond-water-reading"><span>Độ mặn</span><strong>${salinity.toFixed(1)} <small>ppt</small></strong></div>
        </div>
      </div>
      <div class="pond-status-card-footer"><span>${fmt(pond.area)} m² · ${growDays(pond)} ngày nuôi</span><div class="table-actions"><button class="button button-small" data-action="edit-pond" data-id="${escapeHtml(pond.id)}" aria-label="Sửa ${escapeHtml(pond.name)}" title="Sửa ao">${icon('edit')}</button>${canManageFarm() ? `<button class="button button-small button-danger" data-action="delete-pond" data-id="${escapeHtml(pond.id)}" aria-label="Xóa ${escapeHtml(pond.name)}" title="Xóa ao">${icon('trash')}</button>` : ''}</div></div>
    </article>`;
  }).join('');
}

function pondQualityDonut(pond) {
  const limits = data.thresholds;
  const readings = [
    { label: 'Nhiệt độ', normal: pond.temp >= limits.tempMin && pond.temp <= limits.tempMax },
    { label: 'pH', normal: pond.ph >= limits.phMin && pond.ph <= limits.phMax },
    { label: 'Oxy hòa tan', normal: pond.oxygen >= limits.oxygenMin },
  ];
  if (pond.species.toLowerCase().includes('tôm')) {
    readings.push({ label: 'Độ mặn', normal: pond.salinity >= limits.salinityMin && pond.salinity <= limits.salinityMax });
  }
  const normalCount = readings.filter((reading) => reading.normal).length;
  const warningCount = readings.length - normalCount;
  const normalPercent = Math.round((normalCount / readings.length) * 100);
  const state = warningCount ? 'Cần kiểm tra' : 'Ổn định';
  return `<article class="pond-quality-card"><div class="pond-quality-card-heading"><div><strong>${escapeHtml(pond.name)}</strong><span>${escapeHtml(pond.species)} · ${escapeHtml(pond.id)}</span></div><span class="status-pill ${warningCount ? 'warning' : ''}">${state}</span></div><div class="pond-quality-card-body"><div class="pond-quality-donut" style="--safe-percent:${normalPercent}%" role="img" aria-label="${escapeHtml(pond.name)}: ${normalCount} trên ${readings.length} chỉ số trong ngưỡng"><span><strong>${normalCount}/${readings.length}</strong><small>trong ngưỡng</small></span></div><div class="pond-quality-counts"><div><i class="pond-quality-key normal"></i><span>Trong ngưỡng</span><strong>${normalCount}</strong></div><div><i class="pond-quality-key warning"></i><span>Cần kiểm tra</span><strong>${warningCount}</strong></div><small>${readings.map((reading) => `${reading.label}: ${reading.normal ? 'ổn định' : 'cần kiểm tra'}`).join(' · ')}</small></div></div></article>`;
}

function overviewView() {
  const area = data.ponds.reduce((sum, pond) => sum + Number(pond.area), 0);
  const stockCount = data.ponds.reduce((sum, pond) => sum + Number(pond.stock || 0), 0);
  const harvestTotal = data.harvests.reduce((sum, record) => sum + Number(record.quantity || 0), 0);
  const revenue = data.harvests.reduce((sum, record) => sum + Number(record.quantity || 0) * Number(record.price || 0), 0);
  const alerts = getAlerts();
  const warningCount = alerts.filter((alert) => alert.metric !== 'Sức khỏe').length;
  const limits = data.thresholds;
  const averageTemperature = avg('temp');
  const averagePh = avg('ph');
  const averageOxygen = avg('oxygen');
  const shrimpPonds = data.ponds.filter((pond) => pond.species.toLowerCase().includes('tôm'));
  const averageSalinity = shrimpPonds.length
    ? shrimpPonds.reduce((sum, pond) => sum + Number(pond.salinity || 0), 0) / shrimpPonds.length
    : 0;
  const temperaturePosition = Math.max(0, Math.min(100, (averageTemperature / 40) * 100));
  const temperatureWarning = averageTemperature < limits.tempMin || averageTemperature > limits.tempMax;
  const phWarning = averagePh < limits.phMin || averagePh > limits.phMax;
  const oxygenWarning = averageOxygen < limits.oxygenMin;
  const activities = [
    ...data.feeds.map((record) => ({ date: record.date, icon: 'feed', tone: 'feeding', title: `Ghi nhận cho ăn tại ${pondName(record.pondId)}`, detail: `${fmt(record.amount)} kg · ${record.food}` })),
    ...data.health.map((record) => ({ date: record.date, icon: 'heart', tone: 'health', title: `Theo dõi sức khỏe tại ${pondName(record.pondId)}`, detail: record.issue })),
    ...data.harvests.map((record) => ({ date: record.date, icon: 'harvest', tone: 'harvest', title: `Ghi nhận thu hoạch tại ${pondName(record.pondId)}`, detail: `${fmt(record.quantity)} kg · ${money(Number(record.quantity) * Number(record.price))}` })),
  ].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 4);
  const speciesProductionMap = new Map();
  data.harvests.forEach((record) => {
    const speciesName = data.ponds.find((pond) => pond.id === record.pondId)?.species || 'Chưa xác định';
    speciesProductionMap.set(speciesName, (speciesProductionMap.get(speciesName) || 0) + Number(record.quantity || 0));
  });
  const speciesProduction = [...speciesProductionMap.entries()].map(([name, quantity]) => ({ name, quantity })).sort((a, b) => b.quantity - a.quantity);
  const colorPalette = ['#2583f7', '#20bd80', '#f4a51c'];
  const shownSpecies = speciesProduction.length > 3
    ? [...speciesProduction.slice(0, 2), { name: 'Các loài khác', quantity: speciesProduction.slice(2).reduce((sum, item) => sum + item.quantity, 0) }]
    : speciesProduction;
  let donutPosition = 0;
  const donutSegments = shownSpecies.map((item, index) => {
    const start = donutPosition;
    donutPosition += harvestTotal ? (item.quantity / harvestTotal) * 100 : 0;
    return `${colorPalette[index % colorPalette.length]} ${start}% ${donutPosition}%`;
  });
  const donutBackground = harvestTotal
    ? `conic-gradient(${donutSegments.join(',')})`
    : 'conic-gradient(#e7edf4 0 100%)';
  return `<section class="overview-hero">
      <img class="overview-hero-image" src="assets/pond-scale.png" alt="Ảnh minh họa khu nuôi thủy sản">
      <div class="overview-hero-shade"></div>
      <div class="overview-hero-copy"><span class="overview-hero-kicker">QUẢN LÝ VÙNG NUÔI THÔNG MINH</span><h1>Aqua<span>Sense</span></h1><h2>Hệ thống quản lý nuôi trồng thủy sản thông minh</h2><p>Giám sát · Quản lý · Cảnh báo · Phát triển bền vững</p>
        <div class="overview-hero-actions"><button class="overview-hero-cta" data-view="ponds">Khám phá ao nuôi <span>→</span></button><button class="overview-hero-secondary" data-action="export">Xuất báo cáo</button>${canManageFarm() ? '<button class="overview-hero-secondary" data-action="add-pond">Thêm ao nuôi</button>' : ''}</div>
      </div>
      <aside class="overview-hero-status"><div class="hero-status-heading"><span class="hero-status-dot"></span><div><span>Trạng thái hệ thống</span><strong>Dữ liệu đang đồng bộ</strong></div></div><div class="hero-status-divider"></div><div class="hero-scale-row"><span>Quy mô vùng nuôi</span><strong>${fmt(data.ponds.length)} ao · ${fmt(area)} m²</strong></div><div class="hero-scale-row"><span>Con giống đã thả</span><strong>${fmt(stockCount)} con</strong></div><small>Số liệu môi trường mang tính minh họa</small></aside>
    </section>
    <div class="grid stats-grid overview-stats">
      ${statCard('Tổng số ao nuôi', `${fmt(data.ponds.length)}<span class="metric-unit"> ao</span>`, `${fmt(area)} m² diện tích mặt nước`, 'pond')}
      ${statCard('Tổng sản lượng', `${fmt(harvestTotal)}<span class="metric-unit"> kg</span>`, `${data.harvests.length} đợt thu hoạch đã ghi nhận`, 'harvest', 'var(--green)', 'rgba(99,214,161,.12)')}
      ${statCard('Doanh thu ghi nhận', `${fmt(revenue)}<span class="metric-unit"> đ</span>`, 'Tính theo sản lượng × đơn giá', 'chart', 'var(--amber)', 'rgba(242,185,104,.12)')}
      ${statCard('Cảnh báo đang hoạt động', `${fmt(alerts.length)}<span class="metric-unit"> mục</span>`, warningCount ? `${warningCount} cảnh báo chất lượng nước` : 'Chất lượng nước trong ngưỡng', 'alert', 'var(--red)', 'rgba(255,119,122,.12)')}
    </div>
    <div class="grid overview-main-grid">
      <article class="panel overview-quality-panel"><div class="panel-header"><div><div class="panel-title">Chất lượng nước</div><div class="panel-caption">Trung bình hiện tại từ các ao</div></div><span class="status-pill ${warningCount ? 'warning' : ''}">${warningCount ? 'Cần kiểm tra' : 'Bình thường'}</span></div>
        <div class="overview-quality-content"><div class="overview-temp-gauge"><svg viewBox="0 0 120 72" role="img" aria-label="Nhiệt độ nước trung bình ${averageTemperature.toFixed(1)} độ C"><path class="temperature-arc" d="M12 60 A48 48 0 0 1 108 60"/><path class="temperature-arc-value ${temperatureWarning ? 'warning' : ''}" pathLength="100" stroke-dasharray="${temperaturePosition} 100" d="M12 60 A48 48 0 0 1 108 60"/></svg><div class="overview-temp-label"><strong>${averageTemperature.toFixed(1)}°C</strong><span>Nhiệt độ nước</span></div></div>
          <div class="overview-quality-list"><div class="overview-quality-item"><span class="quality-symbol">pH</span><span>Độ pH</span><strong class="${phWarning ? 'warning-text' : ''}">${averagePh.toFixed(1)}</strong></div><div class="overview-quality-item"><span class="quality-symbol">DO</span><span>Oxy hòa tan</span><strong class="${oxygenWarning ? 'warning-text' : ''}">${averageOxygen.toFixed(1)} mg/L</strong></div><div class="overview-quality-item"><span class="quality-symbol">‰</span><span>Độ mặn ao tôm</span><strong>${averageSalinity.toFixed(1)} ppt</strong></div></div>
        </div><div class="overview-quality-foot">Các giá trị là trung bình hiện tại, không phải lịch sử đo.</div>
      </article>
      <article class="panel overview-chart-panel"><div class="panel-header"><div><div class="panel-title">Biểu đồ môi trường nước</div><div class="panel-caption">Oxy hòa tan hiện tại theo từng ao · mg/L</div></div><button class="panel-link" data-view="water">Chi tiết →</button></div><div class="panel-body"><div class="water-chart-wrap">${chartSvg()}</div><div class="chart-legend"><span class="legend-key"><i class="legend-dot"></i> Oxy hòa tan</span><span class="legend-key"><i class="legend-dot blue"></i> Ngưỡng tối thiểu ${limits.oxygenMin} mg/L</span></div></div></article>
      <article class="panel overview-alerts-panel"><div class="panel-header"><div><div class="panel-title">Cảnh báo gần đây</div><div class="panel-caption">${alerts.length ? `${alerts.length} cảnh báo cần lưu ý` : 'Chưa có cảnh báo mới'}</div></div><button class="panel-link" data-view="alerts">Xem tất cả →</button></div><div class="panel-body"><div class="alert-list">${alerts.length ? alerts.slice(0, 3).map(alertCard).join('') : '<div class="empty-state"><strong>Môi trường ổn định</strong>Chưa có chỉ số nào vượt ngưỡng minh họa.</div>'}</div></div></article>
    </div>
    <div class="grid overview-secondary-grid">
      <article class="panel overview-activity-panel"><div class="panel-header"><div><div class="panel-title">Hoạt động gần đây</div><div class="panel-caption">Nhật ký vận hành mới nhất</div></div><button class="panel-link" data-view="feeding">Xem thức ăn →</button></div><div class="overview-activity-list">${activities.length ? activities.map((item) => `<div class="overview-activity-item"><span class="activity-symbol ${item.tone}">${icon(item.icon)}</span><div class="activity-copy"><strong>${escapeHtml(item.title)}</strong><span>${escapeHtml(item.detail)}</span></div><time>${dateText(item.date)}</time></div>`).join('') : '<div class="empty-state"><strong>Chưa có hoạt động</strong>Các ghi nhận mới sẽ xuất hiện tại đây.</div>'}</div></article>
      <article class="overview-promo"><div class="overview-promo-copy"><span>NUÔI TRỒNG THỦY SẢN</span><h3>Chăm sóc tốt, vụ nuôi bền vững</h3><p>Theo dõi môi trường và phản hồi sớm khi chỉ số thay đổi.</p><button data-view="water">Theo dõi chất lượng nước <span>→</span></button></div></article>
      <article class="panel overview-quick-panel"><div class="panel-header"><div><div class="panel-title">Thống kê nhanh</div><div class="panel-caption">Sản lượng theo đối tượng nuôi</div></div><span class="quick-period">Tất cả</span></div><div class="overview-quick-content"><div class="quick-donut" style="background:${donutBackground}"><span><strong>${fmt(harvestTotal)}</strong><small>kg thu hoạch</small></span></div><div class="quick-species-list">${shownSpecies.length ? shownSpecies.map((item, index) => `<div class="quick-species-item"><i style="--species-color:${colorPalette[index % colorPalette.length]}"></i><span>${escapeHtml(item.name)}</span><strong>${fmt(item.quantity)} kg</strong></div>`).join('') : '<div class="empty-state">Chưa có sản lượng thu hoạch.</div>'}<div class="quick-revenue"><span>Doanh thu</span><strong>${money(revenue)}</strong></div></div></div></article>
    </div>
    <div class="grid bottom-grid overview-status-grid">
      <article class="panel pond-status-panel"><div class="panel-header"><div><div class="panel-title">Tình trạng ao nuôi</div><div class="panel-caption">Chỉ số mới nhất · ${data.ponds.length} ao nuôi</div></div><button class="panel-link" data-view="ponds">Xem tất cả →</button></div><div class="pond-status-grid">${pondStatusCards()}</div></article>
    </div>`;
}

function avg(key) {
  return data.ponds.length ? data.ponds.reduce((sum, pond) => sum + Number(pond[key] || 0), 0) / data.ponds.length : 0;
}

function metricMini(label, value, unit, status) {
  return `<div class="water-metric"><div class="metric-label">${label}</div><div class="metric-value">${value}<span class="metric-unit"> ${unit}</span></div><div class="metric-status ${status.includes('theo dõi') ? 'warning' : ''}">● ${status}</div></div>`;
}

function alertCard(alert) {
  return `<div class="alert-item ${alert.type}"><span class="alert-marker"></span><div><div class="alert-title">${escapeHtml(alert.title)}</div><div class="alert-desc">${escapeHtml(alert.desc)}</div></div><span class="alert-time">Hôm nay</span></div>`;
}

function pondsView() {
  const totalArea = data.ponds.reduce((sum, pond) => sum + Number(pond.area), 0);
  const fishPonds = data.ponds.filter((pond) => pond.species.toLowerCase().includes('cá')).length;
  const shrimpPonds = data.ponds.filter((pond) => pond.species.toLowerCase().includes('tôm')).length;
  return `${heading('VẬN HÀNH', 'Quản lý ao nuôi', 'Quản lý thông tin ao, đối tượng nuôi và tình trạng sản xuất.', canManageFarm() ? button('Thêm ao nuôi', 'add-pond', true, 'plus') : '')}
    <div class="grid stats-grid">${statCard('Tổng số ao', `${data.ponds.length}<span class="metric-unit"> ao</span>`, 'Các ao trong vùng nuôi', 'pond')}${statCard('Ao cá', `${fishPonds}<span class="metric-unit"> ao</span>`, 'Đang nuôi thủy sản nước ngọt', 'fish', 'var(--green)', 'rgba(99,214,161,.12)')}${statCard('Ao tôm', `${shrimpPonds}<span class="metric-unit"> ao</span>`, 'Đang nuôi thủy sản nước lợ', 'fish', 'var(--amber)', 'rgba(242,185,104,.12)')}${statCard('Diện tích mặt nước', `${fmt(totalArea)}<span class="metric-unit"> m²</span>`, 'Tổng diện tích các ao', 'chart', 'var(--blue)', 'rgba(90,168,255,.12)')}</div>
    <article class="panel pond-quality-panel"><div class="panel-header"><div><div class="panel-title">Tình trạng chỉ số theo ao</div><div class="panel-caption">Biểu đồ tròn thể hiện số chỉ số môi trường trong ngưỡng hiện tại</div></div><div class="pond-quality-legend"><span><i class="pond-quality-key normal"></i>Trong ngưỡng</span><span><i class="pond-quality-key warning"></i>Cần kiểm tra</span></div></div><div class="pond-quality-grid">${data.ponds.length ? data.ponds.map(pondQualityDonut).join('') : '<div class="empty-state">Chưa có ao để thống kê.</div>'}</div></article>
    <div class="toolbar"><div class="toolbar-left"><input class="field-control search-input" id="pond-search" placeholder="Tìm theo tên ao, mã ao..." aria-label="Tìm ao nuôi">${'<select class="field-control" id="pond-filter"><option value="">Tất cả trạng thái</option><option>Đang nuôi</option><option>Cần theo dõi</option></select>'}</div><div class="toolbar-right"><span class="page-subtitle">${data.ponds.length} ao nuôi · ${fmt(data.ponds.reduce((sum, pond) => sum + Number(pond.area), 0))} m²</span></div></div>
    <article class="panel table-panel"><table class="pond-table full-table"><thead><tr><th>TÊN AO</th><th>ĐỐI TƯỢNG NUÔI</th><th>DIỆN TÍCH</th><th>NGÀY THẢ</th><th>NHIỆT ĐỘ</th><th>pH</th><th>OXY (DO)</th><th>TRẠNG THÁI</th><th>THAO TÁC</th></tr></thead><tbody id="pond-table-body">${pondManagementRows()}</tbody></table></article>`;
}

function pondManagementRows(query = '', filter = '') {
  const ponds = data.ponds.filter((pond) => `${pond.name} ${pond.species} ${pond.id}`.toLowerCase().includes(query.toLowerCase()) && (!filter || (pondHasWaterAlert(pond) ? 'Cần theo dõi' : pond.status) === filter));
  if (!ponds.length) return '<tr><td colspan="9"><div class="empty-state"><strong>Không tìm thấy ao nuôi</strong>Hãy thử thay đổi bộ lọc.</div></td></tr>';
  return ponds.map((pond) => {
    const alert = pondHasWaterAlert(pond);
    return `<tr><td><span class="pond-name">${escapeHtml(pond.name)}</span><div class="pond-sub">${escapeHtml(pond.id)} · ${fmt(pond.stock)} con</div></td><td><span class="species-tag">${escapeHtml(pond.species)}</span></td><td>${fmt(pond.area)} m²</td><td>${dateText(pond.stocked)}<div class="pond-sub">${growDays(pond)} ngày nuôi</div></td><td>${pond.temp}°C</td><td>${pond.ph}</td><td>${pond.oxygen} mg/L</td><td><span class="status-pill ${alert ? 'warning' : ''}">${alert ? 'Cần theo dõi' : escapeHtml(pond.status)}</span></td><td><div class="table-actions"><button class="button" data-action="edit-pond" data-id="${escapeHtml(pond.id)}">${icon('edit')} Sửa</button>${canManageFarm() ? `<button class="button button-danger" data-action="delete-pond" data-id="${escapeHtml(pond.id)}">${icon('trash')}</button>` : ''}</div></td></tr>`;
  }).join('');
}

function devicesView() {
  const activeCount = data.devices.filter((device) => device.status === 'Đang hoạt động').length;
  const maintenanceCount = data.devices.filter((device) => device.status === 'Cần bảo trì').length;
  const offlineCount = data.devices.filter((device) => device.status === 'Ngoại tuyến').length;
  return `${heading('VẬN HÀNH', 'Quản lý thiết bị', 'Theo dõi thiết bị theo ao và trạng thái · dữ liệu minh họa, chưa kết nối IoT.', canManageFarm() ? button('Thêm thiết bị', 'add-device', true, 'plus') : '')}
    <article class="panel device-overview-panel"><img class="device-overview-image" src="assets/aquaculture-equipment-overview.png" alt="Minh họa các thiết bị thường dùng trong trang trại nuôi tôm cá"><div class="device-overview-caption">Hình minh họa hệ thống thiết bị trong khu nuôi tôm, cá.</div></article>
    <article class="panel device-category-panel"><div class="panel-header"><div><div class="panel-title">Danh mục thiết bị</div><div class="panel-caption">${data.deviceCategories.length} danh mục · ảnh và trạng thái riêng cho tài khoản</div></div>${canManageFarm() ? button('Thêm danh mục', 'add-device-category', false, 'plus') : ''}</div><div class="device-category-grid">${deviceCategoryCards()}</div></article>
    <div class="grid stats-grid">${statCard('Tổng thiết bị', `${data.devices.length}<span class="metric-unit"> thiết bị</span>`, 'Đã đăng ký trong hệ thống', 'pond')}${statCard('Đang hoạt động', `${activeCount}<span class="metric-unit"> thiết bị</span>`, 'Đang vận hành bình thường', 'check', 'var(--green)', 'rgba(99,214,161,.12)')}${statCard('Cần bảo trì', `${maintenanceCount}<span class="metric-unit"> thiết bị</span>`, 'Cần kiểm tra hoặc bảo dưỡng', 'alert', 'var(--amber)', 'rgba(242,185,104,.12)')}${statCard('Ngoại tuyến', `${offlineCount}<span class="metric-unit"> thiết bị</span>`, 'Chưa sẵn sàng sử dụng', 'water', 'var(--red)', 'rgba(255,119,122,.12)')}</div>
    <div class="toolbar"><div class="toolbar-left"><input class="field-control search-input" id="device-search" placeholder="Tìm tên, loại thiết bị, ao..." aria-label="Tìm thiết bị"><select class="field-control" id="device-filter"><option value="">Tất cả trạng thái</option><option>Đang hoạt động</option><option>Cần bảo trì</option><option>Ngoại tuyến</option></select></div><div class="toolbar-right"><span class="page-subtitle">${data.devices.length} thiết bị · dữ liệu đã đồng bộ</span></div></div>
    <article class="panel table-panel"><table class="pond-table full-table device-table"><thead><tr><th>ẢNH MINH HỌA</th><th>MÃ THIẾT BỊ</th><th>TÊN THIẾT BỊ</th><th>LOẠI</th><th>AO ĐƯỢC GÁN</th><th>KIỂM TRA GẦN NHẤT</th><th>TRẠNG THÁI</th><th>THAO TÁC</th></tr></thead><tbody id="device-table-body">${deviceManagementRows()}</tbody></table></article>`;
}

function deviceCategoryCards() {
  if (!data.deviceCategories.length) return '<div class="empty-state"><strong>Chưa có danh mục</strong>Thêm danh mục để phân loại thiết bị.</div>';
  return data.deviceCategories.map((category) => {
    const paused = category.status === 'Tạm dừng';
    return `<article class="device-category-card ${paused ? 'is-paused' : ''}">
      <img class="device-category-image" src="${escapeHtml(deviceCategoryImage(category.imageUrl))}" alt="Ảnh danh mục ${escapeHtml(category.name)}" loading="lazy">
      <div class="device-category-content"><div class="device-category-title-row"><strong>${escapeHtml(category.name)}</strong><span class="status-pill ${paused ? 'warning' : ''}">${escapeHtml(category.status)}</span></div>
      <p>${escapeHtml(category.description || 'Chưa có mô tả danh mục.')}</p>
      ${canManageFarm() ? `<div class="table-actions"><button class="button button-small" data-action="edit-device-category" data-id="${escapeHtml(category.id)}">${icon('edit')} Sửa</button><button class="button button-small" data-action="toggle-device-category-status" data-id="${escapeHtml(category.id)}">${paused ? 'Kích hoạt' : 'Tạm dừng'}</button></div>` : ''}
      </div>
    </article>`;
  }).join('');
}

function deviceManagementRows(query = '', filter = '') {
  const devices = data.devices.filter((device) => {
    const assignedPond = device.pondId ? pondName(device.pondId) : 'Chưa gán ao';
    return `${device.id} ${device.name} ${device.type} ${assignedPond}`.toLowerCase().includes(query.toLowerCase()) && (!filter || device.status === filter);
  });
  if (!devices.length) return '<tr><td colspan="8"><div class="empty-state"><strong>Không tìm thấy thiết bị</strong>Hãy thử thay đổi nội dung tìm kiếm hoặc bộ lọc.</div></td></tr>';
  return devices.map((device) => {
    const statusClass = device.status === 'Ngoại tuyến' ? 'danger' : device.status === 'Cần bảo trì' ? 'warning' : '';
    const image = deviceImageOptions.find((option) => option.value === deviceImageKey(device)) || deviceImageOptions[deviceImageOptions.length - 1];
    const category = data.deviceCategories.find((item) => item.name === device.type);
    const categoryImage = deviceCategoryImage(category?.imageUrl);
    const imageSrc = deviceImageKey(device) === 'generic' ? categoryImage : image.src;
    return `<tr><td class="device-image-cell"><img class="device-thumbnail" src="${escapeHtml(imageSrc)}" alt="${escapeHtml(device.name)} · ${escapeHtml(image.alt)}"></td><td><span class="pond-name">${escapeHtml(device.id)}</span></td><td>${escapeHtml(device.name)}</td><td>${escapeHtml(device.type)}</td><td>${escapeHtml(device.pondId ? pondName(device.pondId) : 'Chưa gán ao')}</td><td>${dateText(device.lastChecked)}</td><td><span class="status-pill ${statusClass}">${escapeHtml(device.status)}</span></td><td><div class="table-actions">${canManageFarm() ? `<button class="button button-small" data-action="edit-device" data-id="${escapeHtml(device.id)}" aria-label="Sửa ${escapeHtml(device.name)}">${icon('edit')}</button><button class="button button-small button-danger" data-action="delete-device" data-id="${escapeHtml(device.id)}" aria-label="Xóa ${escapeHtml(device.name)}">${icon('trash')}</button>` : '—'}</div></td></tr>`;
  }).join('');
}

function waterView() {
  const limits = data.thresholds;
  const shrimpPonds = data.ponds.filter((pond) => pond.species.toLowerCase().includes('tôm'));
  const averages = {
    temp: avg('temp'),
    ph: avg('ph'),
    oxygen: avg('oxygen'),
    salinity: shrimpPonds.length ? shrimpPonds.reduce((sum, pond) => sum + Number(pond.salinity || 0), 0) / shrimpPonds.length : 0,
  };
  const cards = [
    { key: 'temp', label: 'Nhiệt độ', unit: '°C', range: `${limits.tempMin}–${limits.tempMax}°C`, icon: 'thermometer' },
    { key: 'ph', label: 'pH', unit: '', range: `${limits.phMin}–${limits.phMax}`, icon: 'water' },
    { key: 'oxygen', label: 'DO', unit: 'mg/L', range: `≥ ${limits.oxygenMin} mg/L`, icon: 'water' },
    { key: 'salinity', label: 'Độ mặn', unit: 'ppt', range: `${limits.salinityMin}–${limits.salinityMax} ppt`, icon: 'salinity' },
  ];
  const waterAlerts = getAlerts().filter((alert) => alert.metric !== 'Sức khỏe').slice(0, 3);
  return `${heading('GIÁM SÁT', 'Chất lượng nước', 'Theo dõi chỉ số môi trường theo từng ao · ngưỡng hiển thị mang tính tham khảo.', button('Ghi nhận chỉ số', 'record-water', true, 'plus'))}
    <div class="grid data-grid">${cards.map((item) => { const value = averages[item.key]; const noData = !data.ponds.length || (item.key === 'salinity' && !shrimpPonds.length); const warning = item.key === 'temp' ? value < limits.tempMin || value > limits.tempMax : item.key === 'ph' ? value < limits.phMin || value > limits.phMax : item.key === 'oxygen' ? value < limits.oxygenMin : item.key === 'salinity' && shrimpPonds.length > 0 && (value < limits.salinityMin || value > limits.salinityMax); const status = noData ? 'Chưa có dữ liệu' : warning ? 'Cần kiểm tra' : 'Bình thường'; return `<article class="panel environment-card"><div class="environment-top"><span class="environment-label">${item.label}</span><span class="environment-icon environment-${item.key}">${icon(item.icon)}</span></div><div class="environment-value">${noData ? '—' : value.toFixed(1)} <span class="environment-unit">${item.unit}</span></div><div class="metric-status ${warning && !noData ? 'warning' : ''} ${noData ? 'empty' : ''}"><span class="metric-status-dot"></span>${status}</div><div class="environment-range">(${item.range})</div></article>`; }).join('')}</div>
    <div class="grid water-insights-grid">
      <article class="panel water-trend-panel"><div class="panel-header"><div><div class="panel-title">Biểu đồ chất lượng nước theo ao</div><div class="panel-caption">Xu hướng minh họa 6 ngày dựa trên số đo hiện tại · chưa lưu lịch sử cảm biến</div></div></div><div class="panel-body"><div class="water-pond-chart-grid">${data.ponds.length ? data.ponds.map((pond) => `<section class="water-pond-chart-card"><div class="water-pond-chart-heading"><strong>${escapeHtml(pond.name)}</strong><span>${escapeHtml(pond.species)}</span></div><div class="water-pond-chart-wrap">${waterTrendSvg(pond)}</div></section>`).join('') : '<div class="empty-state">Chưa có ao để hiển thị biểu đồ.</div>'}</div><div class="water-trend-legend">${[
        ['Nhiệt độ', '#2583f7'], ['pH', '#20bd80'], ['DO', '#f4a51c'], ['Độ mặn', '#8b6ce5'],
      ].map(([label, color]) => `<span><i style="--trend-color:${color}"></i>${label}</span>`).join('')}</div></div></article>
      <article class="panel water-recent-alerts"><div class="panel-header"><div><div class="panel-title">Cảnh báo gần đây</div><div class="panel-caption">Từ chỉ số hiện tại của các ao</div></div><button class="panel-link" data-view="alerts">Xem tất cả →</button></div><div class="water-alert-list">${waterAlerts.length ? waterAlerts.map((alert) => `<div class="water-alert-row"><span class="water-alert-icon ${alert.type}">${icon(alert.type === 'danger' ? 'alert' : 'check')}</span><div class="water-alert-copy"><strong>${escapeHtml(alert.title)}</strong><small>${escapeHtml(alert.pond.name)} · ${escapeHtml(alert.metric)}</small></div><span class="water-alert-status ${alert.type}">${alert.type === 'danger' ? 'Cảnh báo' : 'Theo dõi'}</span></div>`).join('') : '<div class="water-alert-empty"><span class="water-alert-icon normal">' + icon('check') + '</span><div><strong>Chỉ số bình thường</strong><small>Chưa có cảnh báo môi trường.</small></div></div>'}</div></article>
    </div>
    <div class="grid two-column water-details-grid"><article class="panel"><div class="panel-header"><div><div class="panel-title">Chỉ số theo ao nuôi</div><div class="panel-caption">Giá trị cập nhật gần nhất · dữ liệu demo</div></div></div><div class="table-panel"><table class="pond-table full-table water-table"><thead><tr><th>AO NUÔI</th><th>NHIỆT ĐỘ</th><th>pH</th><th>OXY (DO)</th><th>ĐỘ MẶN</th><th>ĐÁNH GIÁ</th><th>THAO TÁC</th></tr></thead><tbody>${data.ponds.map((pond) => { const warning = pondHasWaterAlert(pond); return `<tr><td><span class="pond-name">${escapeHtml(pond.name)}</span><div class="pond-sub">${escapeHtml(pond.id)}</div></td><td>${pond.temp}°C</td><td>${pond.ph}</td><td>${pond.oxygen} mg/L</td><td>${pond.salinity} ppt</td><td><span class="status-pill ${warning ? 'warning' : ''}">${warning ? 'Cần kiểm tra' : 'Ổn định'}</span></td><td><button class="button button-small" data-action="edit-water" data-id="${escapeHtml(pond.id)}" aria-label="Sửa chỉ số ${escapeHtml(pond.name)}">${icon('edit')}</button></td></tr>`; }).join('') || '<tr><td colspan="7"><div class="empty-state">Chưa có ao nuôi.</div></td></tr>'}</tbody></table></div></article>
      <article class="panel"><div class="panel-header"><div><div class="panel-title">Ngưỡng đang áp dụng</div><div class="panel-caption">Mốc minh họa, cần điều chỉnh theo loài và giai đoạn nuôi</div></div></div><div class="panel-body"><div class="summary-row"><span>Nhiệt độ nước</span><strong>${limits.tempMin}–${limits.tempMax}°C</strong></div><div class="summary-row"><span>Độ pH</span><strong>${limits.phMin}–${limits.phMax}</strong></div><div class="summary-row"><span>Oxy hòa tan</span><strong>≥ ${limits.oxygenMin} mg/L</strong></div><div class="summary-row"><span>Độ mặn (ao tôm)</span><strong>${limits.salinityMin}–${limits.salinityMax} ppt</strong></div><p class="health-note">Số liệu trong ứng dụng là dữ liệu mô phỏng để minh họa luồng vận hành, không thay thế tư vấn chuyên môn hoặc thiết bị đo thực tế.</p></div></article></div>`;
}

function feedsView() {
  const total = data.feeds.reduce((sum, record) => sum + Number(record.cost), 0);
  return `${heading('VẬN HÀNH', 'Quản lý thức ăn', 'Ghi nhận lịch cho ăn và theo dõi chi phí thức ăn theo ao.', button('Ghi lần cho ăn', 'add-feed', true, 'plus'))}
    <div class="grid stats-grid">${statCard('Tổng thức ăn đã ghi', `${fmt(data.feeds.reduce((sum, row) => sum + Number(row.amount), 0))}<span class="metric-unit"> kg</span>`, 'Tổng lượng theo nhật ký', 'feed')}${statCard('Chi phí thức ăn', money(total), 'Tổng các lần ghi nhận', 'chart', 'var(--blue)', 'rgba(90,168,255,.12)')}${statCard('Lần cho ăn', `${data.feeds.length}<span class="metric-unit"> lần</span>`, 'Trong nhật ký hiện tại', 'water', 'var(--green)', 'rgba(99,214,161,.12)')}${statCard('Ao đang nuôi', `${data.ponds.length}<span class="metric-unit"> ao</span>`, 'Có thể ghi nhận cho ăn', 'pond')}</div>
    <article class="panel"><div class="panel-header"><div><div class="panel-title">Nhật ký cho ăn</div><div class="panel-caption">Lịch sử ghi nhận lượng và chi phí thức ăn</div></div></div><div class="table-panel"><table class="pond-table full-table"><thead><tr><th>NGÀY</th><th>AO NUÔI</th><th>LOẠI THỨC ĂN</th><th>LƯỢNG</th><th>CHI PHÍ</th><th>GHI CHÚ</th><th></th></tr></thead><tbody>${data.feeds.length ? data.feeds.map((row) => `<tr><td>${dateText(row.date)}</td><td><span class="pond-name">${escapeHtml(pondName(row.pondId))}</span></td><td>${escapeHtml(row.food)}</td><td>${fmt(row.amount)} kg</td><td>${money(row.cost)}</td><td>${escapeHtml(row.note || '—')}</td><td>${recordActions('feeds', row.id)}</td></tr>`).join('') : '<tr><td colspan="7"><div class="empty-state"><strong>Chưa có nhật ký cho ăn</strong>Thêm lần cho ăn đầu tiên để theo dõi chi phí.</div></td></tr>'}</tbody></table></div></article>`;
}

function healthView() {
  const pondIds = new Set(data.ponds.map((pond) => pond.id));
  const latestHealthByPond = new Map();
  data.health.forEach((record) => {
    if (!pondIds.has(record.pondId)) return;
    const latest = latestHealthByPond.get(record.pondId);
    if (!latest || record.date > latest.date) latestHealthByPond.set(record.pondId, record);
  });
  const monitoredPonds = new Set([...latestHealthByPond.values()].filter((row) => row.status === 'Đang theo dõi').map((row) => row.pondId));
  const treatmentPonds = new Set([...latestHealthByPond.values()].filter((row) => row.status === 'Đang điều trị').map((row) => row.pondId));
  const activePonds = new Set([...monitoredPonds, ...treatmentPonds]);
  const normalCount = Math.max(0, data.ponds.length - activePonds.size);
  const latestRecord = data.health.reduce((latest, record) => !latest || record.date > latest.date ? record : latest, null);
  const recordPond = latestRecord && data.ponds.find((pond) => pond.id === latestRecord.pondId);
  const isWhitelegShrimp = recordPond?.species === 'Tôm thẻ chân trắng';
  const detailImage = isWhitelegShrimp ? 'assets/whiteleg-shrimp.png' : 'assets/pond-scale.png';
  const detailImageAlt = isWhitelegShrimp ? 'Tôm thẻ chân trắng' : 'Khu nuôi thủy sản';
  const details = latestRecord && recordPond
    ? `<div class="health-detail"><img class="health-detail-image" src="${detailImage}" alt="${detailImageAlt}"><div class="health-detail-copy"><h3>${escapeHtml(recordPond.name)} – ${escapeHtml(recordPond.species)}</h3><p><strong>Dấu hiệu:</strong> ${escapeHtml(latestRecord.issue)}</p><p><strong>Biện pháp:</strong> ${escapeHtml(latestRecord.treatment)}</p><p><strong>Ngày ghi nhận:</strong> ${dateText(latestRecord.date)}</p><span class="status-pill ${latestRecord.status === 'Đang điều trị' ? 'danger' : latestRecord.status === 'Đang theo dõi' ? 'warning' : ''}">${escapeHtml(latestRecord.status)}</span></div></div>`
    : '<div class="empty-state"><strong>Chưa có hồ sơ sức khỏe</strong>Thêm ghi nhận để xem tình trạng chi tiết tại đây.</div>';
  return `${heading('VẬN HÀNH', 'Sức khỏe thủy sản', 'Theo dõi tình trạng vật nuôi và quá trình chăm sóc.', button('Ghi nhận bệnh', 'add-health', true, 'plus'))}
    <div class="grid health-dashboard-grid">
      <article class="panel health-status-panel"><div class="panel-header"><div><div class="panel-title">Tình trạng hiện tại</div></div></div><div class="health-status-list">
        <div class="health-status-row"><span class="health-status-icon normal">${icon('check')}</span><strong>Bình thường</strong><b>${normalCount} ao</b></div>
        <div class="health-status-row"><span class="health-status-icon symptoms">${icon('alert')}</span><strong>Có dấu hiệu bệnh</strong><b>${monitoredPonds.size} ao</b></div>
        <div class="health-status-row"><span class="health-status-icon treatment">${icon('heart')}</span><strong>Đang điều trị</strong><b>${treatmentPonds.size} ao</b></div>
      </div></article>
      <article class="panel health-detail-panel"><div class="panel-header"><div><div class="panel-title">Thông tin chi tiết</div></div></div><div class="panel-body">${details}</div></article>
    </div>
    <article class="panel health-log-panel"><div class="panel-header"><div><div class="panel-title">Nhật ký sức khỏe</div><div class="panel-caption">Dấu hiệu, hướng xử lý và trạng thái theo dõi</div></div></div><div class="table-panel"><table class="pond-table full-table"><thead><tr><th>NGÀY</th><th>AO NUÔI</th><th>GHI NHẬN</th><th>HƯỚNG XỬ LÝ</th><th>CHI PHÍ</th><th>TRẠNG THÁI</th><th>THAO TÁC</th></tr></thead><tbody>${data.health.length ? data.health.map((row) => `<tr><td>${dateText(row.date)}</td><td>${escapeHtml(pondName(row.pondId))}</td><td>${escapeHtml(row.issue)}</td><td>${escapeHtml(row.treatment)}</td><td>${money(row.cost)}</td><td><span class="status-pill ${row.status === 'Đang điều trị' ? 'danger' : row.status === 'Đang theo dõi' ? 'warning' : ''}">${escapeHtml(row.status)}</span></td><td>${recordActions('health', row.id, true)}</td></tr>`).join('') : '<tr><td colspan="7"><div class="empty-state">Chưa có ghi nhận sức khỏe.</div></td></tr>'}</tbody></table></div></article>`;
}

function harvestView() {
  const total = data.harvests.reduce((sum, row) => sum + Number(row.quantity), 0);
  const revenue = data.harvests.reduce((sum, row) => sum + Number(row.quantity) * Number(row.price), 0);
  return `${heading('SẢN XUẤT', 'Thu hoạch', 'Ghi nhận sản lượng, đơn giá và doanh thu theo từng ao.', button('Ghi thu hoạch', 'add-harvest', true, 'plus'))}
    <div class="grid stats-grid">${statCard('Sản lượng thu hoạch', `${fmt(total)}<span class="metric-unit"> kg</span>`, `${data.harvests.length} đợt ghi nhận`, 'harvest')}${statCard('Doanh thu dự kiến', money(revenue), 'Tính theo số lượng × đơn giá', 'chart', 'var(--green)', 'rgba(99,214,161,.12)')}${statCard('Số đợt thu', `${data.harvests.length}<span class="metric-unit"> đợt</span>`, 'Tất cả ao nuôi', 'pond', 'var(--blue)', 'rgba(90,168,255,.12)')}${statCard('Sản lượng bình quân', `${data.harvests.length ? Math.round(total / data.harvests.length) : 0}<span class="metric-unit"> kg/đợt</span>`, 'Theo dữ liệu đang lưu', 'feed')}</div>
    <article class="panel"><div class="panel-header"><div><div class="panel-title">Nhật ký thu hoạch</div><div class="panel-caption">Sản lượng và doanh thu theo lần thu</div></div></div><div class="table-panel"><table class="pond-table full-table"><thead><tr><th>NGÀY</th><th>AO NUÔI</th><th>SẢN LƯỢNG</th><th>ĐƠN GIÁ</th><th>DOANH THU</th><th>GHI CHÚ</th><th>THAO TÁC</th></tr></thead><tbody>${data.harvests.length ? data.harvests.map((row) => `<tr><td>${dateText(row.date)}</td><td>${escapeHtml(pondName(row.pondId))}</td><td>${fmt(row.quantity)} kg</td><td>${money(row.price)}/kg</td><td>${money(row.quantity * row.price)}</td><td>${escapeHtml(row.note || '—')}</td><td>${recordActions('harvests', row.id, true)}</td></tr>`).join('') : '<tr><td colspan="7"><div class="empty-state">Chưa có dữ liệu thu hoạch.</div></td></tr>'}</tbody></table></div></article>`;
}

function reportsView() {
  const revenue = data.harvests.reduce((sum, row) => sum + Number(row.quantity) * Number(row.price), 0);
  const feedCost = data.feeds.reduce((sum, row) => sum + Number(row.cost), 0);
  const careCost = data.health.reduce((sum, row) => sum + Number(row.cost || 0), 0);
  const costs = feedCost + careCost;
  const harvests = data.harvests.reduce((sum, row) => sum + Number(row.quantity), 0);
  const productionByPond = data.ponds.map((pond) => ({
    pond,
    quantity: data.harvests.filter((row) => row.pondId === pond.id).reduce((sum, row) => sum + Number(row.quantity), 0),
  }));
  const speciesProduction = {};
  data.harvests.forEach((row) => {
    const pond = data.ponds.find((item) => item.id === row.pondId);
    if (pond) speciesProduction[pond.species] = (speciesProduction[pond.species] || 0) + Number(row.quantity);
  });
  const speciesEntries = Object.entries(speciesProduction).sort((a, b) => b[1] - a[1]);
  const reportColors = ['#2583f7', '#f59e0b', '#20bd80', '#8b5cf6'];
  const maxPondHarvest = Math.max(1, ...productionByPond.map((item) => item.quantity));
  let chartPosition = 0;
  const compositionBackground = harvests && speciesEntries.length ? `conic-gradient(${speciesEntries.map(([, quantity], index) => {
    const start = chartPosition;
    chartPosition += (quantity / harvests) * 100;
    return `${reportColors[index % reportColors.length]} ${start}% ${chartPosition}%`;
  }).join(', ')})` : '#e8eef4';
  const productionRows = productionByPond.map(({ pond, quantity }, index) => `<div class="report-bar-row"><span>${escapeHtml(pond.name)}</span><div class="report-bar-track"><span style="width:${(quantity / maxPondHarvest) * 100}%;--bar-color:${reportColors[index % reportColors.length]}"></span></div><strong>${fmt(quantity)} kg</strong></div>`).join('');
  const speciesRows = speciesEntries.map(([species, quantity], index) => `<div class="report-species-row"><i style="--species-color:${reportColors[index % reportColors.length]}"></i><span>${escapeHtml(species)}</span><strong>${fmt(quantity)} kg</strong></div>`).join('');
  return `${heading('PHÂN TÍCH', 'Thống kê & báo cáo', 'Tổng hợp sản lượng, doanh thu và các chi phí đã ghi nhận.', button('Tải CSV', 'export', false, 'download'))}
    <div class="grid stats-grid">${statCard('Sản lượng', `${fmt(harvests)}<span class="metric-unit"> kg</span>`, 'Tổng các đợt thu hoạch', 'harvest')}${statCard('Doanh thu', money(revenue), 'Sản lượng × đơn giá bán', 'chart', 'var(--green)', 'rgba(99,214,161,.12)')}${statCard('Tổng chi phí', money(costs), `Thức ăn ${money(feedCost)} · chăm sóc ${money(careCost)}`, 'feed', 'var(--amber)', 'rgba(242,185,104,.12)')}${statCard('Lợi nhuận tạm tính', money(revenue - costs), 'Doanh thu − chi phí đã nhập', 'chart', revenue >= costs ? 'var(--green)' : 'var(--red)', revenue >= costs ? 'rgba(99,214,161,.12)' : 'rgba(255,119,122,.12)')}</div>
    <div class="grid report-visual-grid"><article class="panel"><div class="panel-header"><div><div class="panel-title">Sản lượng theo ao</div><div class="panel-caption">Tổng hợp từ các lần thu hoạch đã ghi nhận</div></div></div><div class="report-bars">${productionRows || '<div class="empty-state">Chưa có dữ liệu thu hoạch.</div>'}</div></article><article class="panel"><div class="panel-header"><div><div class="panel-title">Cơ cấu sản lượng</div><div class="panel-caption">Theo đối tượng nuôi</div></div></div><div class="report-composition"><div class="report-donut" style="background:${compositionBackground}"><span><strong>${fmt(harvests)}</strong><small>kg thu hoạch</small></span></div><div class="report-species-list">${speciesRows || '<div class="empty-state">Chưa có sản lượng.</div>'}</div></div></article></div>
    <div class="grid two-column reports-grid"><article class="panel"><div class="panel-header"><div><div class="panel-title">Hiệu quả theo ao</div><div class="panel-caption">Số liệu dựa trên nhật ký hiện có</div></div></div><div class="table-panel"><table class="pond-table full-table"><thead><tr><th>AO NUÔI</th><th>SẢN LƯỢNG</th><th>DOANH THU</th><th>CHI PHÍ THỨC ĂN</th><th>CHI PHÍ CHĂM SÓC</th><th>LỢI NHUẬN TẠM TÍNH</th></tr></thead><tbody>${data.ponds.map((pond) => { const harvested = data.harvests.filter((row) => row.pondId === pond.id); const feeds = data.feeds.filter((row) => row.pondId === pond.id).reduce((sum, row) => sum + Number(row.cost), 0); const care = data.health.filter((row) => row.pondId === pond.id).reduce((sum, row) => sum + Number(row.cost || 0), 0); const qty = harvested.reduce((sum, row) => sum + Number(row.quantity), 0); const income = harvested.reduce((sum, row) => sum + Number(row.quantity) * Number(row.price), 0); return `<tr><td><span class="pond-name">${escapeHtml(pond.name)}</span><div class="pond-sub">${escapeHtml(pond.species)}</div></td><td>${fmt(qty)} kg</td><td>${money(income)}</td><td>${money(feeds)}</td><td>${money(care)}</td><td>${money(income - feeds - care)}</td></tr>`; }).join('') || '<tr><td colspan="6"><div class="empty-state">Thêm ao để xem báo cáo.</div></td></tr>'}</tbody></table></div></article>
    <article class="panel"><div class="panel-header"><div><div class="panel-title">Tổng hợp chi phí</div><div class="panel-caption">Dựa trên các phiếu đã nhập</div></div></div><div class="panel-body"><div class="summary-big">${money(costs)}</div><div class="summary-caption">Tổng chi phí vận hành ghi nhận</div><div class="summary-row section-spacer"><span>Thức ăn</span><strong>${money(feedCost)}</strong></div><div class="summary-row"><span>Chăm sóc sức khỏe</span><strong>${money(careCost)}</strong></div><div class="summary-row"><span>Số liệu thu hoạch</span><strong>${fmt(harvests)} kg</strong></div><p class="health-note">Báo cáo chỉ tính các khoản đã ghi trong ứng dụng. Chưa bao gồm con giống, nhân công, điện/nước và chi phí khác.</p></div></article></div>`;
}

function alertsView() {
  const alerts = getAlerts();
  const criticalCount = alerts.filter((alert) => alert.type === 'danger').length;
  const controls = `${canManageFarm() ? button('Cài đặt ngưỡng', 'set-thresholds', false, 'edit') : ''}<span class="status-pill">Đang theo dõi tự động</span>`;
  return `${heading('GIÁM SÁT', 'Cảnh báo thông minh', 'Cảnh báo từ ngưỡng môi trường đã cài đặt và nhật ký sức khỏe.', controls)}
    <div class="grid stats-grid">${statCard('Cảnh báo đang hoạt động', `${alerts.length}<span class="metric-unit"> mục</span>`, 'Tự tính từ dữ liệu ao nuôi', 'alert', alerts.length ? 'var(--amber)' : 'var(--green)', alerts.length ? 'rgba(242,185,104,.12)' : 'rgba(99,214,161,.12)')}${statCard('Ao cần chú ý', `${new Set(alerts.map((item) => item.pond.name)).size}<span class="metric-unit"> ao</span>`, 'Bao gồm theo dõi sức khỏe', 'pond')}${statCard('Ngưỡng tham khảo', '4<span class="metric-unit"> chỉ số</span>', 'Nhiệt độ · pH · DO · độ mặn', 'water', 'var(--blue)', 'rgba(90,168,255,.12)')}${statCard('Kết nối cảm biến', 'Demo', 'Chưa kết nối thiết bị thực tế', 'chart', 'var(--amber)', 'rgba(242,185,104,.12)')}</div>
    <div class="alert-summary-banner ${alerts.length ? 'has-alerts' : ''}"><span class="alert-summary-icon">${icon(alerts.length ? 'alert' : 'water')}</span><strong>${alerts.length ? `${alerts.length} cảnh báo cần lưu ý` : 'Chưa có cảnh báo cần xử lý'}</strong><span>${criticalCount ? `${criticalCount} cảnh báo môi trường cần kiểm tra sớm.` : 'Các chỉ số hiện nằm trong ngưỡng minh họa.'}</span></div>
    <article class="panel"><div class="panel-header"><div><div class="panel-title">Danh sách cảnh báo</div><div class="panel-caption">${alerts.length ? 'Ưu tiên kiểm tra các cảnh báo môi trường trước' : 'Chưa phát hiện vấn đề cần xử lý'}</div></div></div><div class="panel-body"><div class="alert-list">${alerts.length ? alerts.map(alertCard).join('') : '<div class="empty-state"><strong>Tất cả đang ổn định</strong>Khi chỉ số vượt ngưỡng minh họa, cảnh báo sẽ xuất hiện tại đây.</div>'}</div></div></article>
    <article class="panel section-spacer"><div class="panel-header"><div><div class="panel-title">Nguyên tắc xử lý</div><div class="panel-caption">Gợi ý an toàn để tham khảo, không thay thế hướng dẫn chuyên môn</div></div></div><div class="panel-body"><div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:14px"><p class="health-note"><strong>pH bất thường:</strong> đo lại, kiểm tra độ kiềm và trao đổi nước theo tư vấn kỹ thuật.</p><p class="health-note"><strong>DO thấp:</strong> tăng quạt nước/sục khí, quan sát vật nuôi và đo lại.</p><p class="health-note"><strong>Sức khỏe:</strong> ghi chép biểu hiện, hạn chế xử lý tùy tiện; liên hệ cán bộ thủy sản.</p></div></div></article>`;
}

function render() {
  if (!activeUser) return renderLogin();
  const views = { overview: overviewView, ponds: pondsView, devices: devicesView, water: waterView, feeding: feedsView, health: healthView, harvest: harvestView, reports: reportsView, alerts: alertsView };
  shell((views[activeView] || overviewView)());
  bindSearch();
}

function renderLogin(error = '') {
  const registering = loginMode === 'register';
  const configured = window.aquasenseBackend.isConfigured();
  const passwordField = (id, name, label, autocomplete, minlength, placeholder) => `<label>${label}<span class="auth-password-wrap"><input class="field-control" id="${id}" name="${name}" type="password" autocomplete="${autocomplete}" minlength="${minlength}" placeholder="${placeholder}" required><button class="auth-password-toggle" type="button" data-action="toggle-password" data-target="${id}" aria-label="Hiện mật khẩu" aria-pressed="false">Hiện</button></span></label>`;
  app.innerHTML = `<main class="login-screen"><div class="login-layout">
    <section class="login-intro"><div class="brand login-brand"><div class="brand-mark">${icon('water')}</div><div><div class="brand-name">AquaSense</div><div class="brand-sub">Aquaculture OS</div></div></div><h1>Nuôi trồng thủy sản<br>thông minh</h1><p>Giám sát môi trường và quản lý vùng nuôi trên cùng một nền tảng.</p><div class="login-highlights"><span>◉ Theo dõi chất lượng nước</span><span>◉ Cảnh báo theo ngưỡng</span><span>◉ Phân tích sản xuất</span></div></section>
    <section class="login-panel"><span class="login-version">AQUASENSE · QUẢN LÝ VÙNG NUÔI</span><div class="login-card">
      <div class="login-title">${registering ? 'Tạo tài khoản' : 'Chào mừng trở lại'}</div><p class="login-copy">${registering ? 'Đăng ký để bắt đầu quản lý vùng nuôi của bạn.' : 'Đăng nhập vào bảng điều khiển AquaSense.'}</p>
      <div class="auth-tabs" role="tablist" aria-label="Đăng nhập hoặc đăng ký"><button class="auth-tab ${!registering ? 'active' : ''}" type="button" role="tab" aria-selected="${!registering}" data-auth-mode="login">Đăng nhập</button><button class="auth-tab ${registering ? 'active' : ''}" type="button" role="tab" aria-selected="${registering}" data-auth-mode="register">Đăng ký</button></div>
      <form class="login-form" id="login-form" data-mode="${registering ? 'register' : 'login'}">
        ${registering ? '<label>Tên đăng nhập<input class="field-control" name="username" autocomplete="username" minlength="3" maxlength="30" pattern="[A-Za-z0-9._\\-]{3,30}" placeholder="Tên đăng nhập" required></label><label>Email (Gmail hoặc email khác)<input class="field-control" name="email" type="email" autocomplete="email" maxlength="254" placeholder="tenban+ao@gmail.com" required></label>' : '<label>Tên đăng nhập hoặc email<input class="field-control" name="login" autocomplete="username" maxlength="254" placeholder="Tên đăng nhập hoặc email@gmail.com" required></label>'}
        ${passwordField('auth-password', 'password', 'Mật khẩu', registering ? 'new-password' : 'current-password', registering ? '8' : '1', registering ? 'Ít nhất 8 ký tự' : 'Nhập mật khẩu')}
        ${registering ? passwordField('auth-confirm-password', 'confirmPassword', 'Xác nhận mật khẩu', 'new-password', '8', 'Nhập lại mật khẩu') : '<div class="auth-options"><label class="remember-label"><input type="checkbox" name="remember" checked> Ghi nhớ đăng nhập</label></div>'}
        <div class="error-message" role="alert">${escapeHtml(error)}</div>
        <button class="button button-primary login-submit" type="submit">${registering ? 'Tạo tài khoản' : 'Đăng nhập'}</button>
      </form>
      ${registering ? '<p class="login-hint">Chấp nhận Gmail và mọi email hợp lệ từ domain khác, gồm alias <strong>tenban+nhan@gmail.com</strong>. Email tạm có thể không dùng được để khôi phục tài khoản. Tài khoản mới có quyền <strong>nhân viên</strong>; để vào ứng dụng ngay, Supabase cần tắt Confirm email.</p>' : ''}
      <p class="auth-security-note">${configured ? 'Đăng nhập bảo mật qua Supabase; dữ liệu được đồng bộ trên máy chủ.' : 'Backend chưa được cấu hình. Hãy nhập URL dự án và khóa công khai Supabase vào supabase-config.js.'}</p>
    </div></section>
  </div></main>`;
}

function bindSearch() {
  const search = document.querySelector('#pond-search');
  if (search) search.addEventListener('input', () => {
    const filter = document.querySelector('#pond-filter');
    document.querySelector('#pond-table-body').innerHTML = pondManagementRows(search.value, filter?.value || '');
  });
  const filter = document.querySelector('#pond-filter');
  if (filter) filter.addEventListener('change', () => {
    document.querySelector('#pond-table-body').innerHTML = pondManagementRows(search?.value || '', filter.value);
  });
  const deviceSearch = document.querySelector('#device-search');
  const deviceFilter = document.querySelector('#device-filter');
  const updateDeviceTable = () => {
    document.querySelector('#device-table-body').innerHTML = deviceManagementRows(deviceSearch?.value || '', deviceFilter?.value || '');
  };
  if (deviceSearch) deviceSearch.addEventListener('input', updateDeviceTable);
  if (deviceFilter) deviceFilter.addEventListener('change', updateDeviceTable);
}

function showModal(title, copy, fields, submitLabel, onSubmit) {
  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop light-modal-backdrop';
  backdrop.innerHTML = `<section class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><header class="modal-header"><div><div class="modal-title" id="modal-title">${title}</div><div class="modal-copy">${copy}</div></div><button class="icon-button" data-close-modal aria-label="Đóng">${icon('close')}</button></header><form class="modal-body" id="data-form"><div class="form-grid">${fields}</div><div class="form-actions"><button type="button" class="button" data-close-modal>Hủy</button><button type="submit" class="button button-primary">${submitLabel}</button></div></form></section>`;
  document.body.append(backdrop);
  const close = () => backdrop.remove();
  backdrop.addEventListener('click', (event) => {
    if (event.target === backdrop || event.target.closest('[data-close-modal]')) close();
  });
  backdrop.querySelector('#data-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget).entries());
    if (onSubmit(values) === false) return;
    close();
  });
  backdrop.querySelector('input,select,textarea')?.focus();
}

function field(name, label, value = '', type = 'text', options = {}) {
  const required = options.required === false ? '' : 'required';
  const min = options.min !== undefined ? `min="${options.min}"` : '';
  const step = options.step !== undefined ? `step="${options.step}"` : '';
  const placeholder = options.placeholder ? `placeholder="${options.placeholder}"` : '';
  let input;
  if (options.values) input = `<select class="field-control" name="${name}" ${required}>${options.values.map((option) => `<option value="${escapeHtml(option.value)}" ${String(option.value) === String(value) ? 'selected' : ''}>${escapeHtml(option.label)}</option>`).join('')}</select>`;
  else input = `<input class="field-control" name="${name}" type="${type}" value="${escapeHtml(value)}" ${required} ${min} ${step} ${placeholder}>`;
  return `<div class="form-field ${options.full ? 'full' : ''}"><label>${label}${input}</label></div>`;
}

function pondFields(pond = {}) {
  return field('name', 'Tên ao nuôi', pond.name || '', 'text', { placeholder: 'VD: Ao Tôm 05' }) +
    field('species', 'Đối tượng nuôi', pond.species || 'Tôm thẻ chân trắng', 'text', { placeholder: 'VD: Tôm thẻ chân trắng' }) +
    field('area', 'Diện tích (m²)', pond.area || '', 'number', { min: 1, step: 1 }) +
    field('stocked', 'Ngày thả giống', pond.stocked || new Date().toISOString().slice(0, 10), 'date') +
    field('stock', 'Số lượng con giống', pond.stock || '', 'number', { min: 0, step: 1 }) +
    field('status', 'Trạng thái', pond.status || 'Đang nuôi', 'text', { values: [{ value: 'Đang nuôi', label: 'Đang nuôi' }, { value: 'Cần theo dõi', label: 'Cần theo dõi' }, { value: 'Đã thu hoạch', label: 'Đã thu hoạch' }] });
}

function openThresholds() {
  if (!canManageFarm()) return notify('Vui lòng đăng nhập để quản lý trang trại.', true);
  const limits = data.thresholds;
  const fields = field('tempMin', 'Nhiệt độ tối thiểu (°C)', limits.tempMin, 'number', { min: 0, step: .1 }) +
    field('tempMax', 'Nhiệt độ tối đa (°C)', limits.tempMax, 'number', { min: 0, step: .1 }) +
    field('phMin', 'pH tối thiểu', limits.phMin, 'number', { min: 0, max: 14, step: .1 }) +
    field('phMax', 'pH tối đa', limits.phMax, 'number', { min: 0, max: 14, step: .1 }) +
    field('oxygenMin', 'Oxy hòa tan tối thiểu (mg/L)', limits.oxygenMin, 'number', { min: 0, step: .1 }) +
    field('salinityMin', 'Độ mặn tối thiểu (ppt)', limits.salinityMin, 'number', { min: 0, step: .1 }) +
    field('salinityMax', 'Độ mặn tối đa (ppt)', limits.salinityMax, 'number', { min: 0, step: .1 });
  showModal('Cài đặt ngưỡng cảnh báo', 'Ngưỡng được đồng bộ lên máy chủ và dùng để tạo cảnh báo minh họa.', fields, 'Lưu ngưỡng', (values) => {
    const updated = Object.fromEntries(Object.entries(values).map(([key, value]) => [key, Number(value)]));
    if (updated.tempMin >= updated.tempMax || updated.phMin >= updated.phMax || updated.salinityMin >= updated.salinityMax) {
      notify('Giá trị tối thiểu phải nhỏ hơn giá trị tối đa.', true);
      return false;
    }
    data.thresholds = updated;
    saveAndRender('Đã cập nhật ngưỡng cảnh báo.');
  });
}

function openFarmForm() {
  if (!canManageFarm()) return notify('Vui lòng đăng nhập để chỉnh sửa trang trại.', true);
  const fields = field('name', 'Tên trang trại', data.farmProfile.name, 'text', { placeholder: 'VD: Thủy sản Minh Phú' }) +
    field('location', 'Địa điểm', data.farmProfile.location, 'text', { placeholder: 'VD: Cà Mau · Việt Nam' });
  showModal('Chỉnh sửa trang trại', 'Cập nhật tên và địa điểm hiển thị trong khu vực trang trại.', fields, 'Lưu thay đổi', (values) => {
    const name = String(values.name || '').trim();
    const location = String(values.location || '').trim();
    if (!name || !location) {
      notify('Vui lòng nhập tên trang trại và địa điểm.', true);
      return false;
    }
    data.farmProfile = { name, location };
    saveAndRender('Đã cập nhật thông tin trang trại.');
  });
}

function openDeviceForm(device = null) {
  if (!canManageFarm()) return notify('Vui lòng đăng nhập để quản lý thiết bị.', true);
  const pondOptions = [{ value: '', label: 'Chưa gán ao' }, ...data.ponds.map((pond) => ({ value: pond.id, label: `${pond.name} (${pond.id})` }))];
  if (device?.pondId && !data.ponds.some((pond) => pond.id === device.pondId)) {
    pondOptions.push({ value: device.pondId, label: 'Ao đã xóa' });
  }
  const typeOptions = data.deviceCategories
    .filter((category) => category.status === 'Đang hoạt động' || category.name === device?.type)
    .map((category) => ({ value: category.name, label: category.name }));
  if (!typeOptions.length) return notify('Hãy kích hoạt hoặc thêm danh mục trước khi thêm thiết bị.', true);
  const statusOptions = [
    { value: 'Đang hoạt động', label: 'Đang hoạt động' },
    { value: 'Cần bảo trì', label: 'Cần bảo trì' },
    { value: 'Ngoại tuyến', label: 'Ngoại tuyến' },
  ];
  const fields = field('name', 'Tên thiết bị', device?.name || '', 'text', { placeholder: 'VD: Cảm biến oxy hòa tan' }) +
    field('type', 'Loại thiết bị', device?.type || typeOptions[0].value, 'text', { values: typeOptions }) +
    field('image', 'Ảnh minh họa', deviceImageKey(device || { type: typeOptions[0].value }), 'text', { values: deviceImageOptions }) +
    field('pondId', 'Ao sử dụng', device?.pondId || '', 'text', { values: pondOptions, required: false }) +
    field('lastChecked', 'Ngày kiểm tra gần nhất', device?.lastChecked || new Date().toISOString().slice(0, 10), 'date') +
    field('status', 'Trạng thái', device?.status || statusOptions[0].value, 'text', { values: statusOptions });
  showModal(device ? 'Cập nhật thiết bị' : 'Thêm thiết bị', 'Thông tin thiết bị được đồng bộ; trạng thái chưa kết nối thiết bị IoT thật.', fields, device ? 'Lưu thay đổi' : 'Thêm thiết bị', (values) => {
    const name = String(values.name || '').trim();
    if (!name) {
      notify('Vui lòng nhập tên thiết bị.', true);
      return false;
    }
    let id = device?.id;
    if (!id) {
      let sequence = data.devices.length + 1;
      id = `DV-${String(sequence).padStart(3, '0')}`;
      while (data.devices.some((item) => item.id === id)) {
        sequence += 1;
        id = `DV-${String(sequence).padStart(3, '0')}`;
      }
    }
    const record = { id, name, type: values.type, image: values.image, pondId: values.pondId, lastChecked: values.lastChecked, status: values.status };
    if (device) Object.assign(device, record);
    else data.devices.unshift(record);
    saveAndRender(device ? 'Đã cập nhật thiết bị.' : 'Đã thêm thiết bị.');
  });
}

function openDeviceCategoryForm(category = null) {
  if (!canManageFarm()) return notify('Vui lòng đăng nhập để quản lý danh mục thiết bị.', true);
  const statusOptions = [
    { value: 'Đang hoạt động', label: 'Đang hoạt động' },
    { value: 'Tạm dừng', label: 'Tạm dừng' },
  ];
  const fields = field('name', 'Tên danh mục', category?.name || '', 'text', { placeholder: 'VD: Thiết bị cho ăn tự động', full: true }) +
    field('description', 'Mô tả nội dung', category?.description || '', 'text', { placeholder: 'Mô tả ngắn về danh mục', required: false, full: true }) +
    field('imageUrl', 'URL hình ảnh (HTTPS)', category?.imageUrl || '', 'text', { placeholder: 'https://example.com/hinh-anh.jpg', required: false, full: true }) +
    field('status', 'Trạng thái', category?.status || statusOptions[0].value, 'text', { values: statusOptions });
  showModal(category ? 'Sửa danh mục thiết bị' : 'Thêm danh mục thiết bị', 'Danh mục, ảnh và trạng thái chỉ áp dụng cho dữ liệu tài khoản đang đăng nhập.', fields, category ? 'Lưu thay đổi' : 'Thêm danh mục', (values) => {
    const name = String(values.name || '').trim();
    const description = String(values.description || '').trim();
    const imageUrl = String(values.imageUrl || '').trim();
    if (!name || name.length > 60) {
      notify('Tên danh mục cần từ 1 đến 60 ký tự.', true);
      return false;
    }
    if (description.length > 250) {
      notify('Mô tả danh mục không được quá 250 ký tự.', true);
      return false;
    }
    if (!isSafeDeviceCategoryImage(imageUrl)) {
      notify('Ảnh cần dùng URL HTTPS hoặc đường dẫn ảnh trong ứng dụng.', true);
      return false;
    }
    const duplicate = data.deviceCategories.some((item) => item !== category && item.name.toLowerCase() === name.toLowerCase());
    if (duplicate) {
      notify('Tên danh mục đã tồn tại.', true);
      return false;
    }
    let id = category?.id;
    if (!id) {
      id = `CAT-${Date.now().toString(36).toUpperCase()}`;
      while (data.deviceCategories.some((item) => item.id === id)) id += 'X';
    }
    const previousName = category?.name;
    const updatedCategory = {
      id,
      name,
      description,
      imageUrl: deviceCategoryImage(imageUrl),
      status: values.status === 'Tạm dừng' ? 'Tạm dừng' : 'Đang hoạt động',
    };
    if (category) Object.assign(category, updatedCategory);
    else data.deviceCategories.unshift(updatedCategory);
    if (category && previousName !== name) {
      data.devices.forEach((device) => {
        if (device.type === previousName) device.type = name;
      });
    }
    saveAndRender(category ? 'Đã cập nhật danh mục thiết bị.' : 'Đã thêm danh mục thiết bị.');
  });
}

function toggleDeviceCategoryStatus(id) {
  if (!canManageFarm()) return notify('Vui lòng đăng nhập để cập nhật danh mục thiết bị.', true);
  const category = data.deviceCategories.find((item) => item.id === id);
  if (!category) return;
  category.status = category.status === 'Đang hoạt động' ? 'Tạm dừng' : 'Đang hoạt động';
  saveAndRender(`Đã chuyển danh mục sang trạng thái ${category.status.toLowerCase()}.`);
}

function openAddPond(pond = null) {
  if (!canManageFarm()) return notify('Vui lòng đăng nhập để quản lý ao nuôi.', true);
  showModal(pond ? 'Cập nhật ao nuôi' : 'Thêm ao nuôi', 'Thông tin ao được lưu cục bộ trên trình duyệt.', pondFields(pond || {}), pond ? 'Lưu thay đổi' : 'Thêm ao', (values) => {
    const record = { ...values, area: Number(values.area), stock: Number(values.stock || 0), temp: pond?.temp ?? 28, ph: pond?.ph ?? 7.6, oxygen: pond?.oxygen ?? 5.5, salinity: pond?.salinity ?? (values.species.toLowerCase().includes('tôm') ? 18 : 0) };
    if (pond) Object.assign(pond, record);
    else data.ponds.unshift({ ...record, id: `P-${String(Date.now()).slice(-4)}` });
    saveAndRender(pond ? 'Đã cập nhật thông tin ao.' : 'Đã thêm ao nuôi.');
  });
}

function openRecordForm(kind, record = null) {
  if (!data.ponds.length) return notify('Hãy thêm ao nuôi trước khi ghi nhận.', true);
  const pondOptions = data.ponds.map((pond) => ({ value: pond.id, label: `${pond.name} (${pond.id})` }));
  const today = new Date().toISOString().slice(0, 10);

  if (kind === 'feeding') showModal('Ghi lần cho ăn', 'Ghi nhận lượng thức ăn và chi phí cho ao nuôi.',
    field('pondId', 'Ao nuôi', pondOptions[0].value, 'text', { values: pondOptions }) +
    field('date', 'Ngày cho ăn', today, 'date') +
    field('food', 'Loại thức ăn', '', 'text', { placeholder: 'VD: Thức ăn viên 40% đạm' }) +
    field('amount', 'Lượng thức ăn (kg)', '', 'number', { min: .1, step: .1 }) +
    field('cost', 'Chi phí (đ)', '', 'number', { min: 0, step: 1000 }) +
    field('note', 'Ghi chú', '', 'text', { required: false, full: true }),
    'Lưu nhật ký', (values) => {
      data.feeds.unshift({ ...values, id: `F-${Date.now().toString().slice(-5)}`, amount: Number(values.amount), cost: Number(values.cost) });
      saveAndRender('Đã lưu nhật ký cho ăn.');
    });

  if (kind === 'health') showModal(record ? 'Sửa ghi nhận sức khỏe' : 'Thêm ghi nhận sức khỏe', 'Ghi dấu hiệu, biện pháp chăm sóc và trạng thái.',
    field('pondId', 'Ao nuôi', record?.pondId || pondOptions[0].value, 'text', { values: pondOptions }) +
    field('date', 'Ngày ghi nhận', record?.date || today, 'date') +
    field('issue', 'Dấu hiệu / tình trạng', record?.issue || '', 'text', { placeholder: 'Mô tả quan sát' }) +
    field('status', 'Trạng thái', record?.status || 'Đang theo dõi', 'text', { values: [{ value: 'Đang theo dõi', label: 'Đang theo dõi' }, { value: 'Đang điều trị', label: 'Đang điều trị' }, { value: 'Đã xử lý', label: 'Đã xử lý' }] }) +
    field('treatment', 'Hướng xử lý / chăm sóc', record?.treatment || '', 'text', { full: true }) +
    field('cost', 'Chi phí (đ)', record?.cost ?? 0, 'number', { min: 0, step: 1000 }),
    record ? 'Lưu thay đổi' : 'Lưu ghi nhận', (values) => {
      const updated = { ...values, id: record?.id || `H-${Date.now().toString().slice(-5)}`, cost: Number(values.cost) };
      if (record) Object.assign(record, updated);
      else data.health.unshift(updated);
      saveAndRender(record ? 'Đã cập nhật ghi nhận sức khỏe.' : 'Đã lưu ghi nhận sức khỏe.');
    });

  if (kind === 'harvest') showModal(record ? 'Sửa đợt thu hoạch' : 'Ghi nhận thu hoạch', 'Nhập sản lượng và đơn giá để tính doanh thu.',
    field('pondId', 'Ao nuôi', record?.pondId || pondOptions[0].value, 'text', { values: pondOptions }) +
    field('date', 'Ngày thu hoạch', record?.date || today, 'date') +
    field('quantity', 'Sản lượng (kg)', record?.quantity ?? '', 'number', { min: .1, step: .1 }) +
    field('price', 'Đơn giá (đ/kg)', record?.price ?? '', 'number', { min: 0, step: 1000 }) +
    field('note', 'Ghi chú', record?.note || '', 'text', { required: false, full: true }),
    record ? 'Lưu thay đổi' : 'Lưu thu hoạch', (values) => {
      const updated = { ...values, id: record?.id || `T-${Date.now().toString().slice(-5)}`, quantity: Number(values.quantity), price: Number(values.price) };
      if (record) Object.assign(record, updated);
      else data.harvests.unshift(updated);
      saveAndRender(record ? 'Đã cập nhật đợt thu hoạch.' : 'Đã lưu đợt thu hoạch.');
    });

  if (kind === 'water') showModal(record ? 'Sửa chỉ số nước' : 'Cập nhật chỉ số nước', 'Nhập số đo thủ công; ứng dụng chưa kết nối cảm biến IoT.',
    field('pondId', 'Ao nuôi', record?.id || pondOptions[0].value, 'text', { values: pondOptions }) +
    field('temp', 'Nhiệt độ (°C)', record?.temp ?? '', 'number', { step: .1 }) +
    field('ph', 'Độ pH', record?.ph ?? '', 'number', { min: 0, max: 14, step: .1 }) +
    field('oxygen', 'Oxy hòa tan (mg/L)', record?.oxygen ?? '', 'number', { min: 0, step: .1 }) +
    field('salinity', 'Độ mặn (ppt)', record?.salinity ?? '', 'number', { min: 0, step: .1 }),
    'Lưu chỉ số', (values) => {
      const pond = data.ponds.find((item) => item.id === values.pondId);
      if (!pond) {
        notify('Không tìm thấy ao nuôi để cập nhật chỉ số.', true);
        return false;
      }
      ['temp', 'ph', 'oxygen', 'salinity'].forEach((key) => { if (values[key] !== '') pond[key] = Number(values[key]); });
      saveAndRender('Đã cập nhật chỉ số môi trường.');
    });
}

function deletePond(id) {
  if (!canManageFarm()) return notify('Vui lòng đăng nhập để xóa ao.', true);
  const pond = data.ponds.find((item) => item.id === id);
  if (!pond || !window.confirm(`Xóa ${pond.name}? Nhật ký cũ được giữ lại; thiết bị gán vào ao sẽ chuyển thành chưa gán.`)) return;
  data.ponds = data.ponds.filter((item) => item.id !== id);
  data.devices.forEach((device) => {
    if (device.pondId === id) device.pondId = '';
  });
  saveAndRender(`Đã xóa ${pond.name} và gỡ thiết bị khỏi ao.`);
}

function deleteDevice(id) {
  if (!canManageFarm()) return notify('Vui lòng đăng nhập để xóa thiết bị.', true);
  const device = data.devices.find((item) => item.id === id);
  if (!device || !window.confirm(`Xóa thiết bị ${device.name}?`)) return;
  data.devices = data.devices.filter((item) => item.id !== id);
  saveAndRender(`Đã xóa thiết bị ${device.name}.`);
}

function deleteRecord(kind, id) {
  if (!canManageFarm()) return notify('Vui lòng đăng nhập để xóa bản ghi.', true);
  const record = data[kind].find((item) => item.id === id);
  if (!record || !window.confirm('Bạn có chắc muốn xóa bản ghi này?')) return;
  data[kind] = data[kind].filter((item) => item.id !== id);
  saveAndRender('Đã xóa bản ghi.');
}

function exportCsv() {
  const rows = [['Mã ao', 'Tên ao', 'Đối tượng nuôi', 'Diện tích (m2)', 'Nhiệt độ (C)', 'pH', 'DO (mg/L)', 'Độ mặn (ppt)', 'Sản lượng thu (kg)', 'Doanh thu (VND)', 'Chi phí thức ăn (VND)', 'Chi phí chăm sóc (VND)']];
  data.ponds.forEach((pond) => {
    const harvests = data.harvests.filter((row) => row.pondId === pond.id);
    const feeds = data.feeds.filter((row) => row.pondId === pond.id).reduce((sum, row) => sum + Number(row.cost), 0);
    const health = data.health.filter((row) => row.pondId === pond.id).reduce((sum, row) => sum + Number(row.cost || 0), 0);
    rows.push([pond.id, pond.name, pond.species, pond.area, pond.temp, pond.ph, pond.oxygen, pond.salinity, harvests.reduce((sum, row) => sum + Number(row.quantity), 0), harvests.reduce((sum, row) => sum + Number(row.quantity) * Number(row.price), 0), feeds, health]);
  });
  const csv = `\uFEFF${rows.map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(',')).join('\r\n')}`;
  const link = document.createElement('a');
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
  link.href = url;
  link.download = 'bao-cao-aquasense.csv';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  notify('Đã tải báo cáo CSV.');
}

function notify(message, error = false) {
  document.querySelector('.toast')?.remove();
  const toast = document.createElement('div');
  toast.className = activeUser ? 'toast light-toast' : 'toast';
  if (error) { toast.style.color = '#ffaaaa'; toast.style.background = '#301e27'; }
  toast.textContent = message;
  document.body.append(toast);
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.remove(), 3000);
}

document.addEventListener('click', (event) => {
  const authModeButton = event.target.closest('[data-auth-mode]');
  if (authModeButton) {
    loginMode = authModeButton.dataset.authMode;
    renderLogin();
    return;
  }
  const viewButton = event.target.closest('[data-view]');
  if (viewButton) {
    activeView = viewButton.dataset.view;
    render();
    document.querySelector('#sidebar')?.classList.remove('open');
    return;
  }
  const actionButton = event.target.closest('[data-action]');
  if (!actionButton) return;
  const { action, id, kind } = actionButton.dataset;
  if (action === 'toggle-password') {
    const passwordInput = document.getElementById(actionButton.dataset.target);
    if (!passwordInput) return;
    const isVisible = passwordInput.type === 'password';
    passwordInput.type = isVisible ? 'text' : 'password';
    actionButton.textContent = isVisible ? 'Ẩn' : 'Hiện';
    actionButton.setAttribute('aria-label', `${isVisible ? 'Ẩn' : 'Hiện'} mật khẩu`);
    actionButton.setAttribute('aria-pressed', String(isVisible));
    return;
  }
  if (action === 'toggle-menu') document.querySelector('#sidebar')?.classList.toggle('open');
  if (action === 'edit-farm') openFarmForm();
  if (action === 'logout') {
    window.aquasenseBackend.signOut().catch((error) => {
      console.error('Không thể kết thúc phiên trên máy chủ:', error);
      notify('Không thể đóng phiên trên máy chủ; phiên đăng nhập trên trình duyệt đã được xóa.', true);
    }).finally(() => {
      activeUser = null;
      loginMode = 'login';
      render();
    });
  }
  if (action === 'add-pond') openAddPond();
  if (action === 'edit-pond') openAddPond(data.ponds.find((pond) => pond.id === id));
  if (action === 'delete-pond') deletePond(id);
  if (action === 'add-device') openDeviceForm();
  if (action === 'edit-device') openDeviceForm(data.devices.find((device) => device.id === id));
  if (action === 'delete-device') deleteDevice(id);
  if (action === 'add-device-category') openDeviceCategoryForm();
  if (action === 'edit-device-category') openDeviceCategoryForm(data.deviceCategories.find((category) => category.id === id));
  if (action === 'toggle-device-category-status') toggleDeviceCategoryStatus(id);
  if (action === 'add-feed') openRecordForm('feeding');
  if (action === 'add-health') openRecordForm('health');
  if (action === 'add-harvest') openRecordForm('harvest');
  if (action === 'record-water') openRecordForm('water');
  if (action === 'edit-water') openRecordForm('water', data.ponds.find((pond) => pond.id === id));
  if (action === 'edit-record') {
    const collection = kind === 'health' ? data.health : kind === 'harvests' ? data.harvests : null;
    const record = collection?.find((item) => item.id === id);
    if (record) openRecordForm(kind === 'health' ? 'health' : 'harvest', record);
  }
  if (action === 'set-thresholds') openThresholds();
  if (action === 'delete-record') deleteRecord(kind, id);
  if (action === 'export') exportCsv();
});

document.addEventListener('submit', (event) => {
  if (event.target.id !== 'login-form') return;
  event.preventDefault();
  const formElement = event.target;
  const form = new FormData(formElement);
  const submitButton = formElement.querySelector('[type="submit"]');
  const mode = formElement.dataset.mode;
  const password = String(form.get('password') || '');
  if (!window.aquasenseBackend.isConfigured()) {
    renderLogin('Chưa kết nối Supabase. Cấu hình dự án trước khi đăng nhập hoặc đăng ký.');
    return;
  }

  const showError = (message) => renderLogin(message);
  submitButton.disabled = true;
  submitButton.textContent = mode === 'register' ? 'Đang tạo tài khoản…' : 'Đang đăng nhập…';
  (async () => {
    try {
      let session;
      if (mode === 'register') {
        const username = String(form.get('username') || '').trim().toLowerCase();
        const email = String(form.get('email') || '').trim().toLowerCase();
        const confirmPassword = String(form.get('confirmPassword') || '');
        if (!/^[a-z0-9._-]{3,30}$/.test(username)) throw new Error('Tên đăng nhập cần 3–30 ký tự: chữ, số, dấu chấm, gạch dưới hoặc gạch ngang.');
        if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error('Vui lòng nhập địa chỉ email hợp lệ.');
        if (password.length < 8) throw new Error('Mật khẩu cần ít nhất 8 ký tự.');
        if (password !== confirmPassword) throw new Error('Mật khẩu xác nhận chưa khớp.');
        const result = await window.aquasenseBackend.signUp(email, password, username);
        if (!result.access_token || !result.refresh_token) {
          throw new Error('Supabase chưa cấp phiên đăng nhập. Hãy tắt xác nhận email trong Authentication settings rồi thử lại.');
        }
        session = result;
        await enterApplication(session, false);
      } else {
        const login = String(form.get('login') || '').trim().toLowerCase();
        session = await window.aquasenseBackend.signIn(login, password, form.get('remember') === 'on');
        await enterApplication(session, form.get('remember') === 'on');
      }
      loginMode = 'login';
      activeView = 'overview';
      render();
    } catch (error) {
      console.error('Xác thực AquaSense thất bại:', error);
      const errorText = String(error.message || '');
      const message = errorText.includes('already registered') || errorText.includes('already been registered')
        ? 'Tên đăng nhập hoặc địa chỉ email này đã được đăng ký.'
        : error.status === 429 || /rate limit/i.test(errorText)
          ? 'Supabase đang giới hạn số lần đăng ký hoặc gửi email. Hãy chờ rồi thử lại; email tạm không bỏ qua giới hạn này.'
          : errorText || 'Không thể xác thực. Vui lòng thử lại.';
      showError(message);
    }
  })();
});

async function enterApplication(session, remember) {
  const backend = window.aquasenseBackend;
  backend.persistSession(session, remember);
  try {
    const profile = await backend.getUserProfile();
    const savedData = await backend.loadFarmData(profile.id);
    const hasSavedData = savedData && Object.keys(savedData).length > 0;
    data = normalizeData(hasSavedData ? savedData : emptyData);
    const dataBeforeSamples = structuredClone(data);
    data = appendSampleDataOnce(data);
    activeUser = {
      id: profile.id,
      username: profile.username,
      name: profile.username,
      role: profile.role,
      emailVerified: profile.email_verified === true,
    };
    const addedSamples = data.sampleDataSeeded && !dataBeforeSamples.sampleDataSeeded;
    if (!hasSavedData || addedSamples) await backend.saveFarmData(profile.id, data);
  } catch (error) {
    backend.clearSession();
    throw error;
  }
}

async function initializeApplication() {
  localStorage.removeItem('aquasense-demo-users-v1');
  localStorage.removeItem('aquasense-demo-session');
  sessionStorage.removeItem('aquasense-demo-session');
  renderLogin();
  if (!window.aquasenseBackend.isConfigured()) return;
  try {
    const stored = await window.aquasenseBackend.validStoredSession();
    if (!stored) return;
    await enterApplication(stored.session, stored.storage === localStorage);
    render();
  } catch (error) {
    console.error('Không thể khôi phục phiên AquaSense:', error);
    renderLogin('Không thể kết nối hoặc khôi phục phiên. Vui lòng đăng nhập lại.');
  }
}

initializeApplication();
const navItems = [
  { id: 'overview', label: 'Tổng quan', icon: '◫' },
  { id: 'ponds', label: 'Quản lý ao', icon: '◉' },
  { id: 'devices', label: 'Thiết bị', icon: '▣' },
  { id: 'water', label: 'Chất lượng nước', icon: '≈' },
  { id: 'feeding', label: 'Thức ăn', icon: '◌' },
  { id: 'health', label: 'Sức khỏe', icon: '✚' },
  { id: 'harvest', label: 'Thu hoạch', icon: '▤' },
  { id: 'reports', label: 'Thống kê & báo cáo', icon: '▥' },
  { id: 'alerts', label: 'Cảnh báo', icon: '◉' },
];

const deviceImageOptions = [
  { value: 'temperature', label: 'Cảm biến pH và nhiệt độ', src: 'assets/device-temperature.svg', alt: 'Minh họa cảm biến pH và nhiệt độ' },
  { value: 'oxygen', label: 'Cảm biến oxy hòa tan', src: 'assets/device-oxygen.svg', alt: 'Minh họa cảm biến oxy hòa tan' },
  { value: 'aerator', label: 'Máy quạt nước', src: 'assets/device-aerator.svg', alt: 'Minh họa máy quạt nước' },
  { value: 'pump', label: 'Máy bơm tuần hoàn', src: 'assets/device-pump.svg', alt: 'Minh họa máy bơm tuần hoàn' },
  { value: 'generic', label: 'Thiết bị khác', src: 'assets/device-generic.svg', alt: 'Minh họa thiết bị thủy sản' },
];

function deviceImageKey(device) {
  const record = device && typeof device === 'object' ? device : {};
  if (deviceImageOptions.some((option) => option.value === record.image)) return record.image;
  const name = String(record.name || '').toLowerCase();
  if (name.includes('oxy') || name.includes('do')) return 'oxygen';
  if (name.includes('quạt')) return 'aerator';
  if (name.includes('bơm')) return 'pump';
  if (String(record.type || '').includes('Cảm biến')) return 'temperature';
  return 'generic';
}

const initialData = {
  farmProfile: { name: 'Thủy sản Minh Phú', location: 'Cà Mau · Việt Nam' },
  ponds: [
    { id: 'P-01', name: 'Ao Sú 01', species: 'Tôm thẻ chân trắng', area: 2400, stocked: '2026-09-18', status: 'Đang nuôi', temp: 29.1, ph: 7.8, oxygen: 5.4, salinity: 18, stock: 120000 },
    { id: 'P-02', name: 'Ao Sú 02', species: 'Tôm thẻ chân trắng', area: 1800, stocked: '2026-10-02', status: 'Cần theo dõi', temp: 30.4, ph: 8.6, oxygen: 4.1, salinity: 20, stock: 90000 },
    { id: 'P-03', name: 'Ao Cá 01', species: 'Cá rô phi', area: 3200, stocked: '2026-08-26', status: 'Đang nuôi', temp: 27.8, ph: 7.2, oxygen: 6.2, salinity: 0, stock: 18000 },
    { id: 'P-04', name: 'Ao Sú 03', species: 'Tôm thẻ chân trắng', area: 2100, stocked: '2026-10-14', status: 'Đang nuôi', temp: 28.6, ph: 7.7, oxygen: 5.7, salinity: 17, stock: 105000 },
  ],
  devices: [
    { id: 'DV-001', name: 'Cảm biến pH và nhiệt độ', type: 'Cảm biến môi trường', image: 'temperature', pondId: 'P-01', status: 'Đang hoạt động', lastChecked: '2026-11-28' },
    { id: 'DV-002', name: 'Cảm biến oxy hòa tan', type: 'Cảm biến môi trường', image: 'oxygen', pondId: 'P-02', status: 'Cần bảo trì', lastChecked: '2026-11-26' },
    { id: 'DV-003', name: 'Máy quạt nước', type: 'Thiết bị vận hành', image: 'aerator', pondId: 'P-03', status: 'Đang hoạt động', lastChecked: '2026-11-27' },
    { id: 'DV-004', name: 'Máy bơm tuần hoàn', type: 'Thiết bị vận hành', image: 'pump', pondId: '', status: 'Ngoại tuyến', lastChecked: '2026-11-24' },
  ],
  feeds: [
    { id: 'F-104', date: '2026-11-28', pondId: 'P-01', food: 'Thức ăn viên 40% đạm', amount: 48, cost: 1248000, note: 'Bữa sáng' },
    { id: 'F-103', date: '2026-11-28', pondId: 'P-02', food: 'Thức ăn viên 42% đạm', amount: 36, cost: 1008000, note: 'Bữa sáng' },
    { id: 'F-102', date: '2026-11-27', pondId: 'P-03', food: 'Cám nổi cá rô phi', amount: 22, cost: 462000, note: 'Bữa chiều' },
  ],
  health: [
    { id: 'H-021', date: '2026-11-28', pondId: 'P-02', issue: 'Tôm giảm ăn nhẹ', treatment: 'Kiểm tra oxy, giảm 10% lượng thức ăn', status: 'Đang theo dõi', cost: 250000 },
    { id: 'H-020', date: '2026-11-26', pondId: 'P-01', issue: 'Kiểm tra sức khỏe định kỳ', treatment: 'Siphon đáy, bổ sung vi sinh', status: 'Đã xử lý', cost: 480000 },
  ],
  harvests: [
    { id: 'T-008', date: '2026-11-20', pondId: 'P-03', quantity: 420, price: 52000, note: 'Thu tỉa đợt 1' },
    { id: 'T-007', date: '2026-11-12', pondId: 'P-01', quantity: 85, price: 138000, note: 'Thu mẫu kiểm tra' },
  ],
  thresholds: { tempMin: 25, tempMax: 32, phMin: 6.5, phMax: 8.5, oxygenMin: 4.5, salinityMin: 5, salinityMax: 30 },
};
const emptyData = {
  ...structuredClone(initialData),
  farmProfile: { name: 'Trang trại của tôi', location: 'Chưa cập nhật' },
  ponds: [],
  devices: [],
  feeds: [],
  health: [],
  harvests: [],
};

let data = structuredClone(emptyData);
let activeView = 'overview';
let activeUser = null;
let loginMode = 'login';
let toastTimer;
const canManageFarm = () => Boolean(activeUser);

function normalizeData(parsed) {
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('Dữ liệu máy chủ không hợp lệ.');
  const savedFarmProfile = parsed.farmProfile && typeof parsed.farmProfile === 'object' && !Array.isArray(parsed.farmProfile)
    ? parsed.farmProfile
    : {};
  return {
    ...structuredClone(initialData),
    ...parsed,
    devices: (Array.isArray(parsed.devices) ? parsed.devices : structuredClone(initialData.devices))
      .map((device) => ({ ...device, image: deviceImageKey(device) })),
    farmProfile: { ...initialData.farmProfile, ...savedFarmProfile },
    thresholds: { ...initialData.thresholds, ...parsed.thresholds },
  };
}

function appendSampleDataOnce(farmData) {
  if (farmData.sampleDataSeeded) return farmData;

  const existingIds = {
    ponds: new Set(farmData.ponds.map((record) => record.id)),
    devices: new Set(farmData.devices.map((record) => record.id)),
    feeds: new Set(farmData.feeds.map((record) => record.id)),
    health: new Set(farmData.health.map((record) => record.id)),
    harvests: new Set(farmData.harvests.map((record) => record.id)),
  };
  const createSampleId = (collection, id) => {
    const ids = existingIds[collection];
    let candidate = `DEMO-${id}`;
    let suffix = 1;
    while (ids.has(candidate)) {
      candidate = `DEMO-${id}-${suffix}`;
      suffix += 1;
    }
    ids.add(candidate);
    return candidate;
  };

  const samplePonds = structuredClone(initialData.ponds).map((pond) => ({
    ...pond,
    id: createSampleId('ponds', pond.id),
  }));
  const pondIdMap = new Map(initialData.ponds.map((pond, index) => [pond.id, samplePonds[index].id]));
  const mapSampleRecords = (collection) => structuredClone(initialData[collection]).map((record) => ({
    ...record,
    id: createSampleId(collection, record.id),
    pondId: pondIdMap.get(record.pondId) || record.pondId,
  }));

  return {
    ...farmData,
    ponds: [...farmData.ponds, ...samplePonds],
    devices: [...farmData.devices, ...structuredClone(initialData.devices).map((device) => ({
      ...device,
      id: createSampleId('devices', device.id),
      pondId: pondIdMap.get(device.pondId) || '',
    }))],
    feeds: [...farmData.feeds, ...mapSampleRecords('feeds')],
    health: [...farmData.health, ...mapSampleRecords('health')],
    harvests: [...farmData.harvests, ...mapSampleRecords('harvests')],
    sampleDataSeeded: true,
  };
}

let pendingCloudSave = Promise.resolve();
function saveAndRender(successMessage) {
  const ownerId = activeUser?.id;
  const snapshot = structuredClone(data);
  render();
  if (!ownerId) {
    notify('Phiên đăng nhập không hợp lệ. Vui lòng đăng nhập lại.', true);
    return;
  }
  const save = pendingCloudSave.catch(() => {}).then(() => window.aquasenseBackend.saveFarmData(ownerId, snapshot));
  pendingCloudSave = save;
  save.then(() => notify(successMessage)).catch((error) => {
    console.error('Không thể đồng bộ dữ liệu lên máy chủ:', error);
    notify('Không đồng bộ được dữ liệu lên máy chủ. Kiểm tra kết nối rồi thử lại.', true);
  });
}

const app = document.querySelector('#app');
const fmt = (value) => new Intl.NumberFormat('vi-VN').format(value || 0);
const money = (value) => `${fmt(value)} đ`;
const dateText = (value) => value ? new Date(`${value}T00:00:00`).toLocaleDateString('vi-VN') : '—';
const pondName = (id) => data.ponds.find((pond) => pond.id === id)?.name || 'Ao đã xóa';
const employee = () => activeUser?.role === 'employee';
const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[char]);

function icon(name) {
  const paths = {
    water: '<path d="M12 3.2s-6.7 7.3-6.7 11.4a6.7 6.7 0 0 0 13.4 0C18.7 10.5 12 3.2 12 3.2Z"/><path d="M9 15.5a3 3 0 0 0 3 3"/>',
    thermometer: '<path d="M14 14.76V5a2 2 0 0 0-4 0v9.76a4 4 0 1 0 4 0Z"/><path d="M12 11V5"/>',
    salinity: '<path d="M3 9c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/><path d="M3 15c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/>',
    fish: '<path d="M3 12c3.4-4.1 8.5-5 13-2l4-3v10l-4-3c-4.5 3-9.6 2.1-13-2Z"/><path d="M9 10.5v.1"/><path d="M3 12H1"/>',
    chart: '<path d="M4 19V5m0 14h17"/><path d="m7 15 4-4 3 2 6-7"/>',
    alert: '<path d="M12 3 2.8 19h18.4L12 3Z"/><path d="M12 9v4m0 3h.01"/>',
    feed: '<path d="M4 5h16M6 9h12m-10 4h8m-6 4h4"/><path d="M3 3h18v18H3z"/>',
    pond: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M5 10c2 2 4 2 6 0s4-2 8 0"/>',
    heart: '<path d="M20.8 8.8c0 5.1-8.8 10-8.8 10s-8.8-4.9-8.8-10a4.8 4.8 0 0 1 8.8-2.6 4.8 4.8 0 0 1 8.8 2.6Z"/><path d="M8 12h2l1-2 2 4 1-2h2"/>',
    harvest: '<path d="M4 20h16M6 20V8l6-4 6 4v12"/><path d="M9 12h6m-6 4h6"/>',
    plus: '<path d="M12 5v14m-7-7h14"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9m-8 12h4"/>',
    search: '<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4 4"/>',
    download: '<path d="M12 3v12m-5-5 5 5 5-5"/><path d="M4 20h16"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    edit: '<path d="m4 16.5-.8 4.3 4.3-.8L19 8.5 15.5 5 4 16.5Z"/><path d="m13.5 7 3.5 3.5"/>',
    trash: '<path d="M4 7h16m-10 4v6m4-6v6M6 7l1 14h10l1-14M9 7V4h6v3"/>',
  };
  return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.water}</svg>`;
}

function shell(content) {
  const alertCount = getAlerts().length;
  const displayName = escapeHtml(activeUser.name || activeUser.username);
  const userInitials = escapeHtml(displayName.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase());
  const roleName = employee() ? 'Nhân viên vận hành' : 'Quản lý trang trại';
  const farmDetails = `<span class="farm-avatar">${icon('pond')}</span><span class="farm-meta"><span class="farm-name">${escapeHtml(data.farmProfile.name)}</span><span class="farm-location">${escapeHtml(data.farmProfile.location)}</span></span>`;
  const farmCard = canManageFarm()
    ? `<button type="button" class="farm-switch farm-switch-editable" data-action="edit-farm" aria-label="Chỉnh sửa thông tin trang trại">${farmDetails}<span class="farm-edit-icon">${icon('edit')}</span></button>`
    : `<div class="farm-switch">${farmDetails}</div>`;
  app.innerHTML = `
    <div class="app-shell light-shell ${activeView === 'overview' ? 'overview-shell' : ''}">
      <aside class="sidebar" id="sidebar">
        <div class="brand"><div class="brand-mark">${icon('water')}</div><div><div class="brand-name">AquaSense</div><div class="brand-sub">Aquaculture OS</div></div></div>
        <div class="nav-caption">Vận hành</div>
        <nav class="nav-list" aria-label="Điều hướng chính">
          ${navItems.map((item) => `<button class="nav-item ${activeView === item.id ? 'active' : ''}" data-view="${item.id}"><span class="nav-icon">${item.icon}</span><span>${item.label}</span>${item.id === 'alerts' && alertCount ? `<span class="nav-count">${alertCount}</span>` : ''}</button>`).join('')}
        </nav>
        <div class="sidebar-bottom">
          <div class="nav-caption">Trang trại</div>
          ${farmCard}
          <div class="sidebar-help">AquaSense · Dữ liệu đồng bộ trực tuyến</div>
        </div>
      </aside>
      <main class="main">
        <header class="topbar">
          <div class="breadcrumbs"><button class="icon-button mobile-menu" data-action="toggle-menu" aria-label="Mở menu">${icon('menu')}</button> Vùng nuôi / <strong>${navItems.find((item) => item.id === activeView)?.label || 'Tổng quan'}</strong></div>
          <div class="topbar-right">
            <div class="connection"><span class="live-dot"></span> Hệ thống đang hoạt động</div>
            <div class="date-label">${new Date().toLocaleDateString('vi-VN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}</div>
            <div class="top-divider"></div>
            <button class="icon-button" data-view="alerts" aria-label="Xem cảnh báo">${icon('bell')}${alertCount ? '<span class="bell-dot"></span>' : ''}</button>
            <button class="user-chip" data-action="logout" title="Đăng xuất"><span class="user-avatar">${userInitials}</span><span class="user-details"><span class="user-name">${displayName}</span><span class="user-role">${roleName} · Đăng xuất</span></span></button>
          </div>
        </header>
        <section class="content">${data.sampleDataSeeded ? '<div class="sample-data-notice">Đây là dữ liệu minh họa. Hãy chỉnh sửa hoặc xóa để thay bằng số liệu trang trại của bạn.</div>' : ''}${content}</section>
      </main>
    </div>`;
}

function heading(kicker, title, subtitle, actions = '') {
  return `<div class="page-heading"><div><div class="eyebrow">${kicker}</div><h1>${title}</h1><p class="page-subtitle">${subtitle}</p></div><div class="heading-actions">${actions}</div></div>`;
}

function button(label, action, primary = false, iconName = '') {
  return `<button class="button ${primary ? 'button-primary' : ''}" data-action="${action}">${iconName ? icon(iconName) : ''}${label}</button>`;
}

function recordActions(kind, id, editable = false) {
  if (!canManageFarm()) return '';
  return `<div class="table-actions">${editable ? `<button class="button button-small" data-action="edit-record" data-kind="${kind}" data-id="${escapeHtml(id)}" aria-label="Sửa bản ghi">${icon('edit')}</button>` : ''}<button class="button button-small button-danger" data-action="delete-record" data-kind="${kind}" data-id="${escapeHtml(id)}" aria-label="Xóa bản ghi">${icon('trash')}</button></div>`;
}

function statCard(label, value, foot, iconName, accent = 'var(--cyan)', iconBg = 'var(--cyan-soft)') {
  return `<article class="stat-card" style="--accent:${accent};--icon-bg:${iconBg};--glow:${iconBg}"><div class="stat-top"><span class="stat-label">${label}</span><span class="stat-icon">${icon(iconName)}</span></div><div class="stat-value">${value}</div><div class="stat-foot">${foot}</div></article>`;
}

function getAlerts() {
  const alerts = [];
  const limits = data.thresholds;
  data.ponds.forEach((pond) => {
    if (pond.ph < limits.phMin || pond.ph > limits.phMax) alerts.push({ pond, type: 'danger', title: `pH ${pond.ph} vượt ngưỡng an toàn`, desc: `${pond.name} · pH cài đặt ${limits.phMin}–${limits.phMax}. Kiểm tra độ kiềm và đo lại sau xử lý.`, metric: 'pH' });
    if (pond.oxygen < limits.oxygenMin) alerts.push({ pond, type: 'danger', title: `Oxy hòa tan thấp: ${pond.oxygen} mg/L`, desc: `${pond.name} · Ngưỡng cài đặt ≥ ${limits.oxygenMin} mg/L. Tăng cường quạt nước, kiểm tra oxy lúc sáng sớm.`, metric: 'DO' });
    if (pond.temp > limits.tempMax || pond.temp < limits.tempMin) alerts.push({ pond, type: 'warning', title: `Nhiệt độ ${pond.temp}°C cần theo dõi`, desc: `${pond.name} · Ngưỡng cài đặt ${limits.tempMin}–${limits.tempMax}°C. Che nắng hoặc điều chỉnh trao đổi nước khi cần.`, metric: 'Nhiệt độ' });
    if (pond.species.toLowerCase().includes('tôm') && (pond.salinity < limits.salinityMin || pond.salinity > limits.salinityMax)) alerts.push({ pond, type: 'warning', title: `Độ mặn ${pond.salinity} ppt ngoài ngưỡng tham khảo`, desc: `${pond.name} · Ngưỡng cài đặt cho ao tôm: ${limits.salinityMin}–${limits.salinityMax} ppt.`, metric: 'Độ mặn' });
  });
  data.health.filter((record) => record.status === 'Đang theo dõi').forEach((record) => alerts.push({
    pond: data.ponds.find((pond) => pond.id === record.pondId) || { name: pondName(record.pondId) },
    type: 'warning', title: `Theo dõi sức khỏe · ${record.issue}`, desc: `${pondName(record.pondId)} · ${record.treatment}`, metric: 'Sức khỏe',
  }));
  return alerts;
}

function pondHasWaterAlert(pond) {
  const limits = data.thresholds;
  return pond.ph < limits.phMin || pond.ph > limits.phMax || pond.oxygen < limits.oxygenMin ||
    pond.temp < limits.tempMin || pond.temp > limits.tempMax ||
    (pond.species.toLowerCase().includes('tôm') && (pond.salinity < limits.salinityMin || pond.salinity > limits.salinityMax));
}

function growDays(pond) {
  if (!pond.stocked) return 0;
  const start = new Date(`${pond.stocked}T00:00:00`);
  return Math.max(0, Math.floor((Date.now() - start.getTime()) / 86400000));
}

function chartSvg() {
  if (!data.ponds.length) return '<div class="empty-state">Chưa có ao để so sánh chỉ số.</div>';
  const left = 32;
  const right = 300;
  const oxygenThreshold = Math.max(0, Math.min(10, Number(data.thresholds.oxygenMin) || 0));
  const thresholdY = 94 - oxygenThreshold * 7.2;
  const points = data.ponds.map((pond, index) => {
    const x = data.ponds.length === 1 ? (left + right) / 2 : left + (index / (data.ponds.length - 1)) * (right - left);
    const oxygen = Math.max(0, Math.min(10, Number(pond.oxygen) || 0));
    return { x, y: 94 - oxygen * 7.2, id: pond.id };
  });
  const line = points.map((point) => `${point.x},${point.y}`).join(' ');
  const chartArea = `${left},94 ${line} ${right},94`;
  const labelStep = Math.max(1, Math.ceil(points.length / 6));
  return `<svg class="water-chart" viewBox="0 0 320 125" preserveAspectRatio="none" role="img" aria-label="Mức oxy hòa tan hiện tại theo từng ao, đơn vị miligam trên lít">
    <defs><linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#2583f7" stop-opacity=".18"/><stop offset="1" stop-color="#2583f7" stop-opacity="0"/></linearGradient></defs>
    <line class="chart-gridline" x1="${left}" x2="${right}" y1="22" y2="22"/><line class="chart-gridline" x1="${left}" x2="${right}" y1="58" y2="58"/><line class="chart-gridline" x1="${left}" x2="${right}" y1="94" y2="94"/>
    <text class="chart-label" x="2" y="25">10</text><text class="chart-label" x="8" y="61">5</text><text class="chart-label" x="14" y="97">0</text>
    <polygon class="chart-fill" points="${chartArea}"/><polyline class="chart-line" points="${line}"/><line class="chart-threshold" x1="${left}" x2="${right}" y1="${thresholdY}" y2="${thresholdY}"/>
    ${points.map((point, index) => `<circle class="chart-dot" cx="${point.x}" cy="${point.y}" r="2.4"/>${index % labelStep === 0 || index === points.length - 1 ? `<text class="chart-label" x="${point.x}" y="116" text-anchor="middle">${escapeHtml(point.id)}</text>` : ''}`).join('')}
  </svg>`;
}

function waterTrendSvg(pond) {
  const left = 28;
  const right = 352;
  const top = 12;
  const bottom = 116;
  const offsets = [
    { key: 'temp', label: 'Nhiệt độ', color: '#2583f7', values: [-.8, .2, -.3, .7, -.1, .6] },
    { key: 'ph', label: 'pH', color: '#20bd80', values: [-.35, .15, -.1, .25, -.2, .05] },
    { key: 'oxygen', label: 'DO', color: '#f4a51c', values: [-.7, -.2, .25, -.35, .3, .05] },
    { key: 'salinity', label: 'Độ mặn', color: '#8b6ce5', values: [-1, .2, -.4, .9, .35, 0] },
  ];
  const days = Array.from({ length: 6 }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() - (5 - index));
    return `${date.getDate()}/${date.getMonth() + 1}`;
  });
  const x = (index) => left + (index / (days.length - 1)) * (right - left);
  const y = (value) => bottom - (Math.max(0, Math.min(40, value)) / 40) * (bottom - top);
  const grid = [0, 10, 20, 30, 40].map((value) => {
    const lineY = y(value);
    return `<line class="water-trend-gridline" x1="${left}" x2="${right}" y1="${lineY}" y2="${lineY}"/><text class="water-trend-label" x="${left - 7}" y="${lineY + 3}" text-anchor="end">${value}</text>`;
  }).join('');
  const lines = offsets.map((series) => {
    const points = series.values.map((offset, index) => `${x(index)},${y(Number(pond[series.key] || 0) + offset)}`).join(' ');
    const dots = series.values.map((offset, index) => `<circle cx="${x(index)}" cy="${y(Number(pond[series.key] || 0) + offset)}" r="2.2" fill="${series.color}"/>`).join('');
    return `<polyline points="${points}" fill="none" stroke="${series.color}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>${dots}`;
  }).join('');
  const dateLabels = days.map((day, index) => `<text class="water-trend-label" x="${x(index)}" y="138" text-anchor="middle">${day}</text>`).join('');
  return `<svg class="water-trend-chart" viewBox="0 0 360 150" preserveAspectRatio="none" role="img" aria-label="Biểu đồ minh họa các chỉ số nước của ${escapeHtml(pond.name)}; không phải lịch sử đo cảm biến">${grid}${lines}${dateLabels}</svg>`;
}

function pondStatusCards() {
  if (!data.ponds.length) return '<div class="empty-state"><strong>Chưa có ao nuôi</strong>Thêm ao để theo dõi tình trạng và chất lượng nước.</div>';
  const limits = data.thresholds;
  return data.ponds.map((pond) => {
    const ph = Number(pond.ph || 0);
    const temp = Number(pond.temp || 0);
    const oxygen = Number(pond.oxygen || 0);
    const salinity = Number(pond.salinity || 0);
    const phPosition = Math.max(0, Math.min(100, (ph / 14) * 100));
    const phSafeStart = Math.max(0, Math.min(100, (limits.phMin / 14) * 100));
    const phSafeEnd = Math.max(phSafeStart, Math.min(100, (limits.phMax / 14) * 100));
    const tempPosition = Math.max(0, Math.min(100, (temp / 40) * 100));
    const oxygenPosition = Math.max(0, Math.min(100, (oxygen / 10) * 100));
    const phWarning = ph < limits.phMin || ph > limits.phMax;
    const tempWarning = temp < limits.tempMin || temp > limits.tempMax;
    const oxygenWarning = oxygen < limits.oxygenMin;
    const needsAttention = pondHasWaterAlert(pond) || pond.status === 'Cần theo dõi';
    const status = needsAttention ? 'Cần theo dõi' : pond.status;
    return `<article class="pond-status-card">
      <div class="pond-status-card-header">
        <div><h3>${escapeHtml(pond.name)}</h3><div class="pond-card-subtitle">${escapeHtml(pond.id)} · ${escapeHtml(pond.species)}</div></div>
        <span class="status-pill ${needsAttention ? 'warning' : ''}">${escapeHtml(status)}</span>
      </div>
      <div class="pond-tank" aria-hidden="true">
        <span class="pond-tank-id">${escapeHtml(pond.id)}</span>
        <span class="pond-tank-fish">${icon('fish')}</span><span class="pond-tank-fish second">${icon('fish')}</span>
        <span class="pond-tank-stock">${fmt(pond.stock || 0)} con giống</span>
      </div>
      <div class="pond-ph-reading">
        <div class="pond-reading-heading"><span>Độ pH hiện tại</span><strong class="${phWarning ? 'warning-text' : ''}">${ph.toFixed(1)}</strong></div>
        <div class="pond-ph-track" style="--ph-position:${phPosition}%;--ph-safe-start:${phSafeStart}%;--ph-safe-end:${phSafeEnd}%"><span></span></div>
        <div class="pond-ph-scale"><span>0</span><span>Ngưỡng tham khảo ${limits.phMin}–${limits.phMax}</span><span>14</span></div>
      </div>
      <div class="pond-instrument-row">
        <div class="pond-temperature">
          <svg viewBox="0 0 120 72" role="img" aria-label="Nhiệt độ ${temp.toFixed(1)} độ C">
            <path class="temperature-arc" d="M12 60 A48 48 0 0 1 108 60"/>
            <path class="temperature-arc-value ${tempWarning ? 'warning' : ''}" pathLength="100" stroke-dasharray="${tempPosition} 100" d="M12 60 A48 48 0 0 1 108 60"/>
          </svg>
          <div class="pond-temperature-label"><strong class="${tempWarning ? 'warning-text' : ''}">${temp.toFixed(1)}°C</strong><span>Nhiệt độ nước</span></div>
        </div>
        <div class="pond-water-readings">
          <div class="pond-water-reading"><span>Oxy hòa tan</span><strong class="${oxygenWarning ? 'warning-text' : ''}">${oxygen.toFixed(1)} <small>mg/L</small></strong><div class="pond-oxygen-track"><span class="${oxygenWarning ? 'warning' : ''}" style="width:${oxygenPosition}%"></span></div></div>
          <div class="pond-water-reading"><span>Độ mặn</span><strong>${salinity.toFixed(1)} <small>ppt</small></strong></div>
        </div>
      </div>
      <div class="pond-status-card-footer"><span>${fmt(pond.area)} m² · ${growDays(pond)} ngày nuôi</span><div class="table-actions"><button class="button button-small" data-action="edit-pond" data-id="${escapeHtml(pond.id)}" aria-label="Sửa ${escapeHtml(pond.name)}" title="Sửa ao">${icon('edit')}</button>${canManageFarm() ? `<button class="button button-small button-danger" data-action="delete-pond" data-id="${escapeHtml(pond.id)}" aria-label="Xóa ${escapeHtml(pond.name)}" title="Xóa ao">${icon('trash')}</button>` : ''}</div></div>
    </article>`;
  }).join('');
}

function pondQualityDonut(pond) {
  const limits = data.thresholds;
  const readings = [
    { label: 'Nhiệt độ', normal: pond.temp >= limits.tempMin && pond.temp <= limits.tempMax },
    { label: 'pH', normal: pond.ph >= limits.phMin && pond.ph <= limits.phMax },
    { label: 'Oxy hòa tan', normal: pond.oxygen >= limits.oxygenMin },
  ];
  if (pond.species.toLowerCase().includes('tôm')) {
    readings.push({ label: 'Độ mặn', normal: pond.salinity >= limits.salinityMin && pond.salinity <= limits.salinityMax });
  }
  const normalCount = readings.filter((reading) => reading.normal).length;
  const warningCount = readings.length - normalCount;
  const normalPercent = Math.round((normalCount / readings.length) * 100);
  const state = warningCount ? 'Cần kiểm tra' : 'Ổn định';
  return `<article class="pond-quality-card"><div class="pond-quality-card-heading"><div><strong>${escapeHtml(pond.name)}</strong><span>${escapeHtml(pond.species)} · ${escapeHtml(pond.id)}</span></div><span class="status-pill ${warningCount ? 'warning' : ''}">${state}</span></div><div class="pond-quality-card-body"><div class="pond-quality-donut" style="--safe-percent:${normalPercent}%" role="img" aria-label="${escapeHtml(pond.name)}: ${normalCount} trên ${readings.length} chỉ số trong ngưỡng"><span><strong>${normalCount}/${readings.length}</strong><small>trong ngưỡng</small></span></div><div class="pond-quality-counts"><div><i class="pond-quality-key normal"></i><span>Trong ngưỡng</span><strong>${normalCount}</strong></div><div><i class="pond-quality-key warning"></i><span>Cần kiểm tra</span><strong>${warningCount}</strong></div><small>${readings.map((reading) => `${reading.label}: ${reading.normal ? 'ổn định' : 'cần kiểm tra'}`).join(' · ')}</small></div></div></article>`;
}

function overviewView() {
  const area = data.ponds.reduce((sum, pond) => sum + Number(pond.area), 0);
  const stockCount = data.ponds.reduce((sum, pond) => sum + Number(pond.stock || 0), 0);
  const harvestTotal = data.harvests.reduce((sum, record) => sum + Number(record.quantity || 0), 0);
  const revenue = data.harvests.reduce((sum, record) => sum + Number(record.quantity || 0) * Number(record.price || 0), 0);
  const alerts = getAlerts();
  const warningCount = alerts.filter((alert) => alert.metric !== 'Sức khỏe').length;
  const limits = data.thresholds;
  const averageTemperature = avg('temp');
  const averagePh = avg('ph');
  const averageOxygen = avg('oxygen');
  const shrimpPonds = data.ponds.filter((pond) => pond.species.toLowerCase().includes('tôm'));
  const averageSalinity = shrimpPonds.length
    ? shrimpPonds.reduce((sum, pond) => sum + Number(pond.salinity || 0), 0) / shrimpPonds.length
    : 0;
  const temperaturePosition = Math.max(0, Math.min(100, (averageTemperature / 40) * 100));
  const temperatureWarning = averageTemperature < limits.tempMin || averageTemperature > limits.tempMax;
  const phWarning = averagePh < limits.phMin || averagePh > limits.phMax;
  const oxygenWarning = averageOxygen < limits.oxygenMin;
  const activities = [
    ...data.feeds.map((record) => ({ date: record.date, icon: 'feed', tone: 'feeding', title: `Ghi nhận cho ăn tại ${pondName(record.pondId)}`, detail: `${fmt(record.amount)} kg · ${record.food}` })),
    ...data.health.map((record) => ({ date: record.date, icon: 'heart', tone: 'health', title: `Theo dõi sức khỏe tại ${pondName(record.pondId)}`, detail: record.issue })),
    ...data.harvests.map((record) => ({ date: record.date, icon: 'harvest', tone: 'harvest', title: `Ghi nhận thu hoạch tại ${pondName(record.pondId)}`, detail: `${fmt(record.quantity)} kg · ${money(Number(record.quantity) * Number(record.price))}` })),
  ].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 4);
  const speciesProductionMap = new Map();
  data.harvests.forEach((record) => {
    const speciesName = data.ponds.find((pond) => pond.id === record.pondId)?.species || 'Chưa xác định';
    speciesProductionMap.set(speciesName, (speciesProductionMap.get(speciesName) || 0) + Number(record.quantity || 0));
  });
  const speciesProduction = [...speciesProductionMap.entries()].map(([name, quantity]) => ({ name, quantity })).sort((a, b) => b.quantity - a.quantity);
  const colorPalette = ['#2583f7', '#20bd80', '#f4a51c'];
  const shownSpecies = speciesProduction.length > 3
    ? [...speciesProduction.slice(0, 2), { name: 'Các loài khác', quantity: speciesProduction.slice(2).reduce((sum, item) => sum + item.quantity, 0) }]
    : speciesProduction;
  let donutPosition = 0;
  const donutSegments = shownSpecies.map((item, index) => {
    const start = donutPosition;
    donutPosition += harvestTotal ? (item.quantity / harvestTotal) * 100 : 0;
    return `${colorPalette[index % colorPalette.length]} ${start}% ${donutPosition}%`;
  });
  const donutBackground = harvestTotal
    ? `conic-gradient(${donutSegments.join(',')})`
    : 'conic-gradient(#e7edf4 0 100%)';
  return `<section class="overview-hero">
      <img class="overview-hero-image" src="assets/pond-scale.png" alt="Ảnh minh họa khu nuôi thủy sản">
      <div class="overview-hero-shade"></div>
      <div class="overview-hero-copy"><span class="overview-hero-kicker">QUẢN LÝ VÙNG NUÔI THÔNG MINH</span><h1>Aqua<span>Sense</span></h1><h2>Hệ thống quản lý nuôi trồng thủy sản thông minh</h2><p>Giám sát · Quản lý · Cảnh báo · Phát triển bền vững</p>
        <div class="overview-hero-actions"><button class="overview-hero-cta" data-view="ponds">Khám phá ao nuôi <span>→</span></button><button class="overview-hero-secondary" data-action="export">Xuất báo cáo</button>${canManageFarm() ? '<button class="overview-hero-secondary" data-action="add-pond">Thêm ao nuôi</button>' : ''}</div>
      </div>
      <aside class="overview-hero-status"><div class="hero-status-heading"><span class="hero-status-dot"></span><div><span>Trạng thái hệ thống</span><strong>Dữ liệu đang đồng bộ</strong></div></div><div class="hero-status-divider"></div><div class="hero-scale-row"><span>Quy mô vùng nuôi</span><strong>${fmt(data.ponds.length)} ao · ${fmt(area)} m²</strong></div><div class="hero-scale-row"><span>Con giống đã thả</span><strong>${fmt(stockCount)} con</strong></div><small>Số liệu môi trường mang tính minh họa</small></aside>
    </section>
    <div class="grid stats-grid overview-stats">
      ${statCard('Tổng số ao nuôi', `${fmt(data.ponds.length)}<span class="metric-unit"> ao</span>`, `${fmt(area)} m² diện tích mặt nước`, 'pond')}
      ${statCard('Tổng sản lượng', `${fmt(harvestTotal)}<span class="metric-unit"> kg</span>`, `${data.harvests.length} đợt thu hoạch đã ghi nhận`, 'harvest', 'var(--green)', 'rgba(99,214,161,.12)')}
      ${statCard('Doanh thu ghi nhận', `${fmt(revenue)}<span class="metric-unit"> đ</span>`, 'Tính theo sản lượng × đơn giá', 'chart', 'var(--amber)', 'rgba(242,185,104,.12)')}
      ${statCard('Cảnh báo đang hoạt động', `${fmt(alerts.length)}<span class="metric-unit"> mục</span>`, warningCount ? `${warningCount} cảnh báo chất lượng nước` : 'Chất lượng nước trong ngưỡng', 'alert', 'var(--red)', 'rgba(255,119,122,.12)')}
    </div>
    <div class="grid overview-main-grid">
      <article class="panel overview-quality-panel"><div class="panel-header"><div><div class="panel-title">Chất lượng nước</div><div class="panel-caption">Trung bình hiện tại từ các ao</div></div><span class="status-pill ${warningCount ? 'warning' : ''}">${warningCount ? 'Cần kiểm tra' : 'Bình thường'}</span></div>
        <div class="overview-quality-content"><div class="overview-temp-gauge"><svg viewBox="0 0 120 72" role="img" aria-label="Nhiệt độ nước trung bình ${averageTemperature.toFixed(1)} độ C"><path class="temperature-arc" d="M12 60 A48 48 0 0 1 108 60"/><path class="temperature-arc-value ${temperatureWarning ? 'warning' : ''}" pathLength="100" stroke-dasharray="${temperaturePosition} 100" d="M12 60 A48 48 0 0 1 108 60"/></svg><div class="overview-temp-label"><strong>${averageTemperature.toFixed(1)}°C</strong><span>Nhiệt độ nước</span></div></div>
          <div class="overview-quality-list"><div class="overview-quality-item"><span class="quality-symbol">pH</span><span>Độ pH</span><strong class="${phWarning ? 'warning-text' : ''}">${averagePh.toFixed(1)}</strong></div><div class="overview-quality-item"><span class="quality-symbol">DO</span><span>Oxy hòa tan</span><strong class="${oxygenWarning ? 'warning-text' : ''}">${averageOxygen.toFixed(1)} mg/L</strong></div><div class="overview-quality-item"><span class="quality-symbol">‰</span><span>Độ mặn ao tôm</span><strong>${averageSalinity.toFixed(1)} ppt</strong></div></div>
        </div><div class="overview-quality-foot">Các giá trị là trung bình hiện tại, không phải lịch sử đo.</div>
      </article>
      <article class="panel overview-chart-panel"><div class="panel-header"><div><div class="panel-title">Biểu đồ môi trường nước</div><div class="panel-caption">Oxy hòa tan hiện tại theo từng ao · mg/L</div></div><button class="panel-link" data-view="water">Chi tiết →</button></div><div class="panel-body"><div class="water-chart-wrap">${chartSvg()}</div><div class="chart-legend"><span class="legend-key"><i class="legend-dot"></i> Oxy hòa tan</span><span class="legend-key"><i class="legend-dot blue"></i> Ngưỡng tối thiểu ${limits.oxygenMin} mg/L</span></div></div></article>
      <article class="panel overview-alerts-panel"><div class="panel-header"><div><div class="panel-title">Cảnh báo gần đây</div><div class="panel-caption">${alerts.length ? `${alerts.length} cảnh báo cần lưu ý` : 'Chưa có cảnh báo mới'}</div></div><button class="panel-link" data-view="alerts">Xem tất cả →</button></div><div class="panel-body"><div class="alert-list">${alerts.length ? alerts.slice(0, 3).map(alertCard).join('') : '<div class="empty-state"><strong>Môi trường ổn định</strong>Chưa có chỉ số nào vượt ngưỡng minh họa.</div>'}</div></div></article>
    </div>
    <div class="grid overview-secondary-grid">
      <article class="panel overview-activity-panel"><div class="panel-header"><div><div class="panel-title">Hoạt động gần đây</div><div class="panel-caption">Nhật ký vận hành mới nhất</div></div><button class="panel-link" data-view="feeding">Xem thức ăn →</button></div><div class="overview-activity-list">${activities.length ? activities.map((item) => `<div class="overview-activity-item"><span class="activity-symbol ${item.tone}">${icon(item.icon)}</span><div class="activity-copy"><strong>${escapeHtml(item.title)}</strong><span>${escapeHtml(item.detail)}</span></div><time>${dateText(item.date)}</time></div>`).join('') : '<div class="empty-state"><strong>Chưa có hoạt động</strong>Các ghi nhận mới sẽ xuất hiện tại đây.</div>'}</div></article>
      <article class="overview-promo"><div class="overview-promo-copy"><span>NUÔI TRỒNG THỦY SẢN</span><h3>Chăm sóc tốt, vụ nuôi bền vững</h3><p>Theo dõi môi trường và phản hồi sớm khi chỉ số thay đổi.</p><button data-view="water">Theo dõi chất lượng nước <span>→</span></button></div></article>
      <article class="panel overview-quick-panel"><div class="panel-header"><div><div class="panel-title">Thống kê nhanh</div><div class="panel-caption">Sản lượng theo đối tượng nuôi</div></div><span class="quick-period">Tất cả</span></div><div class="overview-quick-content"><div class="quick-donut" style="background:${donutBackground}"><span><strong>${fmt(harvestTotal)}</strong><small>kg thu hoạch</small></span></div><div class="quick-species-list">${shownSpecies.length ? shownSpecies.map((item, index) => `<div class="quick-species-item"><i style="--species-color:${colorPalette[index % colorPalette.length]}"></i><span>${escapeHtml(item.name)}</span><strong>${fmt(item.quantity)} kg</strong></div>`).join('') : '<div class="empty-state">Chưa có sản lượng thu hoạch.</div>'}<div class="quick-revenue"><span>Doanh thu</span><strong>${money(revenue)}</strong></div></div></div></article>
    </div>
    <div class="grid bottom-grid overview-status-grid">
      <article class="panel pond-status-panel"><div class="panel-header"><div><div class="panel-title">Tình trạng ao nuôi</div><div class="panel-caption">Chỉ số mới nhất · ${data.ponds.length} ao nuôi</div></div><button class="panel-link" data-view="ponds">Xem tất cả →</button></div><div class="pond-status-grid">${pondStatusCards()}</div></article>
    </div>`;
}

function avg(key) {
  return data.ponds.length ? data.ponds.reduce((sum, pond) => sum + Number(pond[key] || 0), 0) / data.ponds.length : 0;
}

function metricMini(label, value, unit, status) {
  return `<div class="water-metric"><div class="metric-label">${label}</div><div class="metric-value">${value}<span class="metric-unit"> ${unit}</span></div><div class="metric-status ${status.includes('theo dõi') ? 'warning' : ''}">● ${status}</div></div>`;
}

function alertCard(alert) {
  return `<div class="alert-item ${alert.type}"><span class="alert-marker"></span><div><div class="alert-title">${escapeHtml(alert.title)}</div><div class="alert-desc">${escapeHtml(alert.desc)}</div></div><span class="alert-time">Hôm nay</span></div>`;
}

function pondsView() {
  const totalArea = data.ponds.reduce((sum, pond) => sum + Number(pond.area), 0);
  const fishPonds = data.ponds.filter((pond) => pond.species.toLowerCase().includes('cá')).length;
  const shrimpPonds = data.ponds.filter((pond) => pond.species.toLowerCase().includes('tôm')).length;
  return `${heading('VẬN HÀNH', 'Quản lý ao nuôi', 'Quản lý thông tin ao, đối tượng nuôi và tình trạng sản xuất.', canManageFarm() ? button('Thêm ao nuôi', 'add-pond', true, 'plus') : '')}
    <div class="grid stats-grid">${statCard('Tổng số ao', `${data.ponds.length}<span class="metric-unit"> ao</span>`, 'Các ao trong vùng nuôi', 'pond')}${statCard('Ao cá', `${fishPonds}<span class="metric-unit"> ao</span>`, 'Đang nuôi thủy sản nước ngọt', 'fish', 'var(--green)', 'rgba(99,214,161,.12)')}${statCard('Ao tôm', `${shrimpPonds}<span class="metric-unit"> ao</span>`, 'Đang nuôi thủy sản nước lợ', 'fish', 'var(--amber)', 'rgba(242,185,104,.12)')}${statCard('Diện tích mặt nước', `${fmt(totalArea)}<span class="metric-unit"> m²</span>`, 'Tổng diện tích các ao', 'chart', 'var(--blue)', 'rgba(90,168,255,.12)')}</div>
    <article class="panel pond-quality-panel"><div class="panel-header"><div><div class="panel-title">Tình trạng chỉ số theo ao</div><div class="panel-caption">Biểu đồ tròn thể hiện số chỉ số môi trường trong ngưỡng hiện tại</div></div><div class="pond-quality-legend"><span><i class="pond-quality-key normal"></i>Trong ngưỡng</span><span><i class="pond-quality-key warning"></i>Cần kiểm tra</span></div></div><div class="pond-quality-grid">${data.ponds.length ? data.ponds.map(pondQualityDonut).join('') : '<div class="empty-state">Chưa có ao để thống kê.</div>'}</div></article>
    <div class="toolbar"><div class="toolbar-left"><input class="field-control search-input" id="pond-search" placeholder="Tìm theo tên ao, mã ao..." aria-label="Tìm ao nuôi">${'<select class="field-control" id="pond-filter"><option value="">Tất cả trạng thái</option><option>Đang nuôi</option><option>Cần theo dõi</option></select>'}</div><div class="toolbar-right"><span class="page-subtitle">${data.ponds.length} ao nuôi · ${fmt(data.ponds.reduce((sum, pond) => sum + Number(pond.area), 0))} m²</span></div></div>
    <article class="panel table-panel"><table class="pond-table full-table"><thead><tr><th>TÊN AO</th><th>ĐỐI TƯỢNG NUÔI</th><th>DIỆN TÍCH</th><th>NGÀY THẢ</th><th>NHIỆT ĐỘ</th><th>pH</th><th>OXY (DO)</th><th>TRẠNG THÁI</th><th>THAO TÁC</th></tr></thead><tbody id="pond-table-body">${pondManagementRows()}</tbody></table></article>`;
}

function pondManagementRows(query = '', filter = '') {
  const ponds = data.ponds.filter((pond) => `${pond.name} ${pond.species} ${pond.id}`.toLowerCase().includes(query.toLowerCase()) && (!filter || (pondHasWaterAlert(pond) ? 'Cần theo dõi' : pond.status) === filter));
  if (!ponds.length) return '<tr><td colspan="9"><div class="empty-state"><strong>Không tìm thấy ao nuôi</strong>Hãy thử thay đổi bộ lọc.</div></td></tr>';
  return ponds.map((pond) => {
    const alert = pondHasWaterAlert(pond);
    return `<tr><td><span class="pond-name">${escapeHtml(pond.name)}</span><div class="pond-sub">${escapeHtml(pond.id)} · ${fmt(pond.stock)} con</div></td><td><span class="species-tag">${escapeHtml(pond.species)}</span></td><td>${fmt(pond.area)} m²</td><td>${dateText(pond.stocked)}<div class="pond-sub">${growDays(pond)} ngày nuôi</div></td><td>${pond.temp}°C</td><td>${pond.ph}</td><td>${pond.oxygen} mg/L</td><td><span class="status-pill ${alert ? 'warning' : ''}">${alert ? 'Cần theo dõi' : escapeHtml(pond.status)}</span></td><td><div class="table-actions"><button class="button" data-action="edit-pond" data-id="${escapeHtml(pond.id)}">${icon('edit')} Sửa</button>${canManageFarm() ? `<button class="button button-danger" data-action="delete-pond" data-id="${escapeHtml(pond.id)}">${icon('trash')}</button>` : ''}</div></td></tr>`;
  }).join('');
}

function devicesView() {
  const activeCount = data.devices.filter((device) => device.status === 'Đang hoạt động').length;
  const maintenanceCount = data.devices.filter((device) => device.status === 'Cần bảo trì').length;
  const offlineCount = data.devices.filter((device) => device.status === 'Ngoại tuyến').length;
  return `${heading('VẬN HÀNH', 'Quản lý thiết bị', 'Theo dõi thiết bị theo ao và trạng thái · dữ liệu minh họa, chưa kết nối IoT.', canManageFarm() ? button('Thêm thiết bị', 'add-device', true, 'plus') : '')}
    <article class="panel device-overview-panel"><img class="device-overview-image" src="assets/aquaculture-equipment-overview.png" alt="Minh họa các thiết bị thường dùng trong trang trại nuôi tôm cá"><div class="device-overview-caption">Hình minh họa hệ thống thiết bị trong khu nuôi tôm, cá.</div></article>
    <div class="grid stats-grid">${statCard('Tổng thiết bị', `${data.devices.length}<span class="metric-unit"> thiết bị</span>`, 'Đã đăng ký trong hệ thống', 'pond')}${statCard('Đang hoạt động', `${activeCount}<span class="metric-unit"> thiết bị</span>`, 'Đang vận hành bình thường', 'check', 'var(--green)', 'rgba(99,214,161,.12)')}${statCard('Cần bảo trì', `${maintenanceCount}<span class="metric-unit"> thiết bị</span>`, 'Cần kiểm tra hoặc bảo dưỡng', 'alert', 'var(--amber)', 'rgba(242,185,104,.12)')}${statCard('Ngoại tuyến', `${offlineCount}<span class="metric-unit"> thiết bị</span>`, 'Chưa sẵn sàng sử dụng', 'water', 'var(--red)', 'rgba(255,119,122,.12)')}</div>
    <div class="toolbar"><div class="toolbar-left"><input class="field-control search-input" id="device-search" placeholder="Tìm tên, loại thiết bị, ao..." aria-label="Tìm thiết bị"><select class="field-control" id="device-filter"><option value="">Tất cả trạng thái</option><option>Đang hoạt động</option><option>Cần bảo trì</option><option>Ngoại tuyến</option></select></div><div class="toolbar-right"><span class="page-subtitle">${data.devices.length} thiết bị · dữ liệu đã đồng bộ</span></div></div>
    <article class="panel table-panel"><table class="pond-table full-table device-table"><thead><tr><th>ẢNH MINH HỌA</th><th>MÃ THIẾT BỊ</th><th>TÊN THIẾT BỊ</th><th>LOẠI</th><th>AO ĐƯỢC GÁN</th><th>KIỂM TRA GẦN NHẤT</th><th>TRẠNG THÁI</th><th>THAO TÁC</th></tr></thead><tbody id="device-table-body">${deviceManagementRows()}</tbody></table></article>`;
}

function deviceManagementRows(query = '', filter = '') {
  const devices = data.devices.filter((device) => {
    const assignedPond = device.pondId ? pondName(device.pondId) : 'Chưa gán ao';
    return `${device.id} ${device.name} ${device.type} ${assignedPond}`.toLowerCase().includes(query.toLowerCase()) && (!filter || device.status === filter);
  });
  if (!devices.length) return '<tr><td colspan="8"><div class="empty-state"><strong>Không tìm thấy thiết bị</strong>Hãy thử thay đổi nội dung tìm kiếm hoặc bộ lọc.</div></td></tr>';
  return devices.map((device) => {
    const statusClass = device.status === 'Ngoại tuyến' ? 'danger' : device.status === 'Cần bảo trì' ? 'warning' : '';
    const image = deviceImageOptions.find((option) => option.value === deviceImageKey(device)) || deviceImageOptions[deviceImageOptions.length - 1];
    return `<tr><td class="device-image-cell"><img class="device-thumbnail" src="${image.src}" alt="${escapeHtml(device.name)} · ${escapeHtml(image.alt)}"></td><td><span class="pond-name">${escapeHtml(device.id)}</span></td><td>${escapeHtml(device.name)}</td><td>${escapeHtml(device.type)}</td><td>${escapeHtml(device.pondId ? pondName(device.pondId) : 'Chưa gán ao')}</td><td>${dateText(device.lastChecked)}</td><td><span class="status-pill ${statusClass}">${escapeHtml(device.status)}</span></td><td><div class="table-actions">${canManageFarm() ? `<button class="button button-small" data-action="edit-device" data-id="${escapeHtml(device.id)}" aria-label="Sửa ${escapeHtml(device.name)}">${icon('edit')}</button><button class="button button-small button-danger" data-action="delete-device" data-id="${escapeHtml(device.id)}" aria-label="Xóa ${escapeHtml(device.name)}">${icon('trash')}</button>` : '—'}</div></td></tr>`;
  }).join('');
}

function waterView() {
  const limits = data.thresholds;
  const shrimpPonds = data.ponds.filter((pond) => pond.species.toLowerCase().includes('tôm'));
  const averages = {
    temp: avg('temp'),
    ph: avg('ph'),
    oxygen: avg('oxygen'),
    salinity: shrimpPonds.length ? shrimpPonds.reduce((sum, pond) => sum + Number(pond.salinity || 0), 0) / shrimpPonds.length : 0,
  };
  const cards = [
    { key: 'temp', label: 'Nhiệt độ', unit: '°C', range: `${limits.tempMin}–${limits.tempMax}°C`, icon: 'thermometer' },
    { key: 'ph', label: 'pH', unit: '', range: `${limits.phMin}–${limits.phMax}`, icon: 'water' },
    { key: 'oxygen', label: 'DO', unit: 'mg/L', range: `≥ ${limits.oxygenMin} mg/L`, icon: 'water' },
    { key: 'salinity', label: 'Độ mặn', unit: 'ppt', range: `${limits.salinityMin}–${limits.salinityMax} ppt`, icon: 'salinity' },
  ];
  const waterAlerts = getAlerts().filter((alert) => alert.metric !== 'Sức khỏe').slice(0, 3);
  return `${heading('GIÁM SÁT', 'Chất lượng nước', 'Theo dõi chỉ số môi trường theo từng ao · ngưỡng hiển thị mang tính tham khảo.', button('Ghi nhận chỉ số', 'record-water', true, 'plus'))}
    <div class="grid data-grid">${cards.map((item) => { const value = averages[item.key]; const noData = !data.ponds.length || (item.key === 'salinity' && !shrimpPonds.length); const warning = item.key === 'temp' ? value < limits.tempMin || value > limits.tempMax : item.key === 'ph' ? value < limits.phMin || value > limits.phMax : item.key === 'oxygen' ? value < limits.oxygenMin : item.key === 'salinity' && shrimpPonds.length > 0 && (value < limits.salinityMin || value > limits.salinityMax); const status = noData ? 'Chưa có dữ liệu' : warning ? 'Cần kiểm tra' : 'Bình thường'; return `<article class="panel environment-card"><div class="environment-top"><span class="environment-label">${item.label}</span><span class="environment-icon environment-${item.key}">${icon(item.icon)}</span></div><div class="environment-value">${noData ? '—' : value.toFixed(1)} <span class="environment-unit">${item.unit}</span></div><div class="metric-status ${warning && !noData ? 'warning' : ''} ${noData ? 'empty' : ''}"><span class="metric-status-dot"></span>${status}</div><div class="environment-range">(${item.range})</div></article>`; }).join('')}</div>
    <div class="grid water-insights-grid">
      <article class="panel water-trend-panel"><div class="panel-header"><div><div class="panel-title">Biểu đồ chất lượng nước theo ao</div><div class="panel-caption">Xu hướng minh họa 6 ngày dựa trên số đo hiện tại · chưa lưu lịch sử cảm biến</div></div></div><div class="panel-body"><div class="water-pond-chart-grid">${data.ponds.length ? data.ponds.map((pond) => `<section class="water-pond-chart-card"><div class="water-pond-chart-heading"><strong>${escapeHtml(pond.name)}</strong><span>${escapeHtml(pond.species)}</span></div><div class="water-pond-chart-wrap">${waterTrendSvg(pond)}</div></section>`).join('') : '<div class="empty-state">Chưa có ao để hiển thị biểu đồ.</div>'}</div><div class="water-trend-legend">${[
        ['Nhiệt độ', '#2583f7'], ['pH', '#20bd80'], ['DO', '#f4a51c'], ['Độ mặn', '#8b6ce5'],
      ].map(([label, color]) => `<span><i style="--trend-color:${color}"></i>${label}</span>`).join('')}</div></div></article>
      <article class="panel water-recent-alerts"><div class="panel-header"><div><div class="panel-title">Cảnh báo gần đây</div><div class="panel-caption">Từ chỉ số hiện tại của các ao</div></div><button class="panel-link" data-view="alerts">Xem tất cả →</button></div><div class="water-alert-list">${waterAlerts.length ? waterAlerts.map((alert) => `<div class="water-alert-row"><span class="water-alert-icon ${alert.type}">${icon(alert.type === 'danger' ? 'alert' : 'check')}</span><div class="water-alert-copy"><strong>${escapeHtml(alert.title)}</strong><small>${escapeHtml(alert.pond.name)} · ${escapeHtml(alert.metric)}</small></div><span class="water-alert-status ${alert.type}">${alert.type === 'danger' ? 'Cảnh báo' : 'Theo dõi'}</span></div>`).join('') : '<div class="water-alert-empty"><span class="water-alert-icon normal">' + icon('check') + '</span><div><strong>Chỉ số bình thường</strong><small>Chưa có cảnh báo môi trường.</small></div></div>'}</div></article>
    </div>
    <div class="grid two-column water-details-grid"><article class="panel"><div class="panel-header"><div><div class="panel-title">Chỉ số theo ao nuôi</div><div class="panel-caption">Giá trị cập nhật gần nhất · dữ liệu demo</div></div></div><div class="table-panel"><table class="pond-table full-table water-table"><thead><tr><th>AO NUÔI</th><th>NHIỆT ĐỘ</th><th>pH</th><th>OXY (DO)</th><th>ĐỘ MẶN</th><th>ĐÁNH GIÁ</th><th>THAO TÁC</th></tr></thead><tbody>${data.ponds.map((pond) => { const warning = pondHasWaterAlert(pond); return `<tr><td><span class="pond-name">${escapeHtml(pond.name)}</span><div class="pond-sub">${escapeHtml(pond.id)}</div></td><td>${pond.temp}°C</td><td>${pond.ph}</td><td>${pond.oxygen} mg/L</td><td>${pond.salinity} ppt</td><td><span class="status-pill ${warning ? 'warning' : ''}">${warning ? 'Cần kiểm tra' : 'Ổn định'}</span></td><td><button class="button button-small" data-action="edit-water" data-id="${escapeHtml(pond.id)}" aria-label="Sửa chỉ số ${escapeHtml(pond.name)}">${icon('edit')}</button></td></tr>`; }).join('') || '<tr><td colspan="7"><div class="empty-state">Chưa có ao nuôi.</div></td></tr>'}</tbody></table></div></article>
      <article class="panel"><div class="panel-header"><div><div class="panel-title">Ngưỡng đang áp dụng</div><div class="panel-caption">Mốc minh họa, cần điều chỉnh theo loài và giai đoạn nuôi</div></div></div><div class="panel-body"><div class="summary-row"><span>Nhiệt độ nước</span><strong>${limits.tempMin}–${limits.tempMax}°C</strong></div><div class="summary-row"><span>Độ pH</span><strong>${limits.phMin}–${limits.phMax}</strong></div><div class="summary-row"><span>Oxy hòa tan</span><strong>≥ ${limits.oxygenMin} mg/L</strong></div><div class="summary-row"><span>Độ mặn (ao tôm)</span><strong>${limits.salinityMin}–${limits.salinityMax} ppt</strong></div><p class="health-note">Số liệu trong ứng dụng là dữ liệu mô phỏng để minh họa luồng vận hành, không thay thế tư vấn chuyên môn hoặc thiết bị đo thực tế.</p></div></article></div>`;
}

function feedsView() {
  const total = data.feeds.reduce((sum, record) => sum + Number(record.cost), 0);
  return `${heading('VẬN HÀNH', 'Quản lý thức ăn', 'Ghi nhận lịch cho ăn và theo dõi chi phí thức ăn theo ao.', button('Ghi lần cho ăn', 'add-feed', true, 'plus'))}
    <div class="grid stats-grid">${statCard('Tổng thức ăn đã ghi', `${fmt(data.feeds.reduce((sum, row) => sum + Number(row.amount), 0))}<span class="metric-unit"> kg</span>`, 'Tổng lượng theo nhật ký', 'feed')}${statCard('Chi phí thức ăn', money(total), 'Tổng các lần ghi nhận', 'chart', 'var(--blue)', 'rgba(90,168,255,.12)')}${statCard('Lần cho ăn', `${data.feeds.length}<span class="metric-unit"> lần</span>`, 'Trong nhật ký hiện tại', 'water', 'var(--green)', 'rgba(99,214,161,.12)')}${statCard('Ao đang nuôi', `${data.ponds.length}<span class="metric-unit"> ao</span>`, 'Có thể ghi nhận cho ăn', 'pond')}</div>
    <article class="panel"><div class="panel-header"><div><div class="panel-title">Nhật ký cho ăn</div><div class="panel-caption">Lịch sử ghi nhận lượng và chi phí thức ăn</div></div></div><div class="table-panel"><table class="pond-table full-table"><thead><tr><th>NGÀY</th><th>AO NUÔI</th><th>LOẠI THỨC ĂN</th><th>LƯỢNG</th><th>CHI PHÍ</th><th>GHI CHÚ</th><th></th></tr></thead><tbody>${data.feeds.length ? data.feeds.map((row) => `<tr><td>${dateText(row.date)}</td><td><span class="pond-name">${escapeHtml(pondName(row.pondId))}</span></td><td>${escapeHtml(row.food)}</td><td>${fmt(row.amount)} kg</td><td>${money(row.cost)}</td><td>${escapeHtml(row.note || '—')}</td><td>${recordActions('feeds', row.id)}</td></tr>`).join('') : '<tr><td colspan="7"><div class="empty-state"><strong>Chưa có nhật ký cho ăn</strong>Thêm lần cho ăn đầu tiên để theo dõi chi phí.</div></td></tr>'}</tbody></table></div></article>`;
}

function healthView() {
  const pondIds = new Set(data.ponds.map((pond) => pond.id));
  const latestHealthByPond = new Map();
  data.health.forEach((record) => {
    if (!pondIds.has(record.pondId)) return;
    const latest = latestHealthByPond.get(record.pondId);
    if (!latest || record.date > latest.date) latestHealthByPond.set(record.pondId, record);
  });
  const monitoredPonds = new Set([...latestHealthByPond.values()].filter((row) => row.status === 'Đang theo dõi').map((row) => row.pondId));
  const treatmentPonds = new Set([...latestHealthByPond.values()].filter((row) => row.status === 'Đang điều trị').map((row) => row.pondId));
  const activePonds = new Set([...monitoredPonds, ...treatmentPonds]);
  const normalCount = Math.max(0, data.ponds.length - activePonds.size);
  const latestRecord = data.health.reduce((latest, record) => !latest || record.date > latest.date ? record : latest, null);
  const recordPond = latestRecord && data.ponds.find((pond) => pond.id === latestRecord.pondId);
  const isWhitelegShrimp = recordPond?.species === 'Tôm thẻ chân trắng';
  const detailImage = isWhitelegShrimp ? 'assets/whiteleg-shrimp.png' : 'assets/pond-scale.png';
  const detailImageAlt = isWhitelegShrimp ? 'Tôm thẻ chân trắng' : 'Khu nuôi thủy sản';
  const details = latestRecord && recordPond
    ? `<div class="health-detail"><img class="health-detail-image" src="${detailImage}" alt="${detailImageAlt}"><div class="health-detail-copy"><h3>${escapeHtml(recordPond.name)} – ${escapeHtml(recordPond.species)}</h3><p><strong>Dấu hiệu:</strong> ${escapeHtml(latestRecord.issue)}</p><p><strong>Biện pháp:</strong> ${escapeHtml(latestRecord.treatment)}</p><p><strong>Ngày ghi nhận:</strong> ${dateText(latestRecord.date)}</p><span class="status-pill ${latestRecord.status === 'Đang điều trị' ? 'danger' : latestRecord.status === 'Đang theo dõi' ? 'warning' : ''}">${escapeHtml(latestRecord.status)}</span></div></div>`
    : '<div class="empty-state"><strong>Chưa có hồ sơ sức khỏe</strong>Thêm ghi nhận để xem tình trạng chi tiết tại đây.</div>';
  return `${heading('VẬN HÀNH', 'Sức khỏe thủy sản', 'Theo dõi tình trạng vật nuôi và quá trình chăm sóc.', button('Ghi nhận bệnh', 'add-health', true, 'plus'))}
    <div class="grid health-dashboard-grid">
      <article class="panel health-status-panel"><div class="panel-header"><div><div class="panel-title">Tình trạng hiện tại</div></div></div><div class="health-status-list">
        <div class="health-status-row"><span class="health-status-icon normal">${icon('check')}</span><strong>Bình thường</strong><b>${normalCount} ao</b></div>
        <div class="health-status-row"><span class="health-status-icon symptoms">${icon('alert')}</span><strong>Có dấu hiệu bệnh</strong><b>${monitoredPonds.size} ao</b></div>
        <div class="health-status-row"><span class="health-status-icon treatment">${icon('heart')}</span><strong>Đang điều trị</strong><b>${treatmentPonds.size} ao</b></div>
      </div></article>
      <article class="panel health-detail-panel"><div class="panel-header"><div><div class="panel-title">Thông tin chi tiết</div></div></div><div class="panel-body">${details}</div></article>
    </div>
    <article class="panel health-log-panel"><div class="panel-header"><div><div class="panel-title">Nhật ký sức khỏe</div><div class="panel-caption">Dấu hiệu, hướng xử lý và trạng thái theo dõi</div></div></div><div class="table-panel"><table class="pond-table full-table"><thead><tr><th>NGÀY</th><th>AO NUÔI</th><th>GHI NHẬN</th><th>HƯỚNG XỬ LÝ</th><th>CHI PHÍ</th><th>TRẠNG THÁI</th><th>THAO TÁC</th></tr></thead><tbody>${data.health.length ? data.health.map((row) => `<tr><td>${dateText(row.date)}</td><td>${escapeHtml(pondName(row.pondId))}</td><td>${escapeHtml(row.issue)}</td><td>${escapeHtml(row.treatment)}</td><td>${money(row.cost)}</td><td><span class="status-pill ${row.status === 'Đang điều trị' ? 'danger' : row.status === 'Đang theo dõi' ? 'warning' : ''}">${escapeHtml(row.status)}</span></td><td>${recordActions('health', row.id, true)}</td></tr>`).join('') : '<tr><td colspan="7"><div class="empty-state">Chưa có ghi nhận sức khỏe.</div></td></tr>'}</tbody></table></div></article>`;
}

function harvestView() {
  const total = data.harvests.reduce((sum, row) => sum + Number(row.quantity), 0);
  const revenue = data.harvests.reduce((sum, row) => sum + Number(row.quantity) * Number(row.price), 0);
  return `${heading('SẢN XUẤT', 'Thu hoạch', 'Ghi nhận sản lượng, đơn giá và doanh thu theo từng ao.', button('Ghi thu hoạch', 'add-harvest', true, 'plus'))}
    <div class="grid stats-grid">${statCard('Sản lượng thu hoạch', `${fmt(total)}<span class="metric-unit"> kg</span>`, `${data.harvests.length} đợt ghi nhận`, 'harvest')}${statCard('Doanh thu dự kiến', money(revenue), 'Tính theo số lượng × đơn giá', 'chart', 'var(--green)', 'rgba(99,214,161,.12)')}${statCard('Số đợt thu', `${data.harvests.length}<span class="metric-unit"> đợt</span>`, 'Tất cả ao nuôi', 'pond', 'var(--blue)', 'rgba(90,168,255,.12)')}${statCard('Sản lượng bình quân', `${data.harvests.length ? Math.round(total / data.harvests.length) : 0}<span class="metric-unit"> kg/đợt</span>`, 'Theo dữ liệu đang lưu', 'feed')}</div>
    <article class="panel"><div class="panel-header"><div><div class="panel-title">Nhật ký thu hoạch</div><div class="panel-caption">Sản lượng và doanh thu theo lần thu</div></div></div><div class="table-panel"><table class="pond-table full-table"><thead><tr><th>NGÀY</th><th>AO NUÔI</th><th>SẢN LƯỢNG</th><th>ĐƠN GIÁ</th><th>DOANH THU</th><th>GHI CHÚ</th><th>THAO TÁC</th></tr></thead><tbody>${data.harvests.length ? data.harvests.map((row) => `<tr><td>${dateText(row.date)}</td><td>${escapeHtml(pondName(row.pondId))}</td><td>${fmt(row.quantity)} kg</td><td>${money(row.price)}/kg</td><td>${money(row.quantity * row.price)}</td><td>${escapeHtml(row.note || '—')}</td><td>${recordActions('harvests', row.id, true)}</td></tr>`).join('') : '<tr><td colspan="7"><div class="empty-state">Chưa có dữ liệu thu hoạch.</div></td></tr>'}</tbody></table></div></article>`;
}

function reportsView() {
  const revenue = data.harvests.reduce((sum, row) => sum + Number(row.quantity) * Number(row.price), 0);
  const feedCost = data.feeds.reduce((sum, row) => sum + Number(row.cost), 0);
  const careCost = data.health.reduce((sum, row) => sum + Number(row.cost || 0), 0);
  const costs = feedCost + careCost;
  const harvests = data.harvests.reduce((sum, row) => sum + Number(row.quantity), 0);
  const productionByPond = data.ponds.map((pond) => ({
    pond,
    quantity: data.harvests.filter((row) => row.pondId === pond.id).reduce((sum, row) => sum + Number(row.quantity), 0),
  }));
  const speciesProduction = {};
  data.harvests.forEach((row) => {
    const pond = data.ponds.find((item) => item.id === row.pondId);
    if (pond) speciesProduction[pond.species] = (speciesProduction[pond.species] || 0) + Number(row.quantity);
  });
  const speciesEntries = Object.entries(speciesProduction).sort((a, b) => b[1] - a[1]);
  const reportColors = ['#2583f7', '#f59e0b', '#20bd80', '#8b5cf6'];
  const maxPondHarvest = Math.max(1, ...productionByPond.map((item) => item.quantity));
  let chartPosition = 0;
  const compositionBackground = harvests && speciesEntries.length ? `conic-gradient(${speciesEntries.map(([, quantity], index) => {
    const start = chartPosition;
    chartPosition += (quantity / harvests) * 100;
    return `${reportColors[index % reportColors.length]} ${start}% ${chartPosition}%`;
  }).join(', ')})` : '#e8eef4';
  const productionRows = productionByPond.map(({ pond, quantity }, index) => `<div class="report-bar-row"><span>${escapeHtml(pond.name)}</span><div class="report-bar-track"><span style="width:${(quantity / maxPondHarvest) * 100}%;--bar-color:${reportColors[index % reportColors.length]}"></span></div><strong>${fmt(quantity)} kg</strong></div>`).join('');
  const speciesRows = speciesEntries.map(([species, quantity], index) => `<div class="report-species-row"><i style="--species-color:${reportColors[index % reportColors.length]}"></i><span>${escapeHtml(species)}</span><strong>${fmt(quantity)} kg</strong></div>`).join('');
  return `${heading('PHÂN TÍCH', 'Thống kê & báo cáo', 'Tổng hợp sản lượng, doanh thu và các chi phí đã ghi nhận.', button('Tải CSV', 'export', false, 'download'))}
    <div class="grid stats-grid">${statCard('Sản lượng', `${fmt(harvests)}<span class="metric-unit"> kg</span>`, 'Tổng các đợt thu hoạch', 'harvest')}${statCard('Doanh thu', money(revenue), 'Sản lượng × đơn giá bán', 'chart', 'var(--green)', 'rgba(99,214,161,.12)')}${statCard('Tổng chi phí', money(costs), `Thức ăn ${money(feedCost)} · chăm sóc ${money(careCost)}`, 'feed', 'var(--amber)', 'rgba(242,185,104,.12)')}${statCard('Lợi nhuận tạm tính', money(revenue - costs), 'Doanh thu − chi phí đã nhập', 'chart', revenue >= costs ? 'var(--green)' : 'var(--red)', revenue >= costs ? 'rgba(99,214,161,.12)' : 'rgba(255,119,122,.12)')}</div>
    <div class="grid report-visual-grid"><article class="panel"><div class="panel-header"><div><div class="panel-title">Sản lượng theo ao</div><div class="panel-caption">Tổng hợp từ các lần thu hoạch đã ghi nhận</div></div></div><div class="report-bars">${productionRows || '<div class="empty-state">Chưa có dữ liệu thu hoạch.</div>'}</div></article><article class="panel"><div class="panel-header"><div><div class="panel-title">Cơ cấu sản lượng</div><div class="panel-caption">Theo đối tượng nuôi</div></div></div><div class="report-composition"><div class="report-donut" style="background:${compositionBackground}"><span><strong>${fmt(harvests)}</strong><small>kg thu hoạch</small></span></div><div class="report-species-list">${speciesRows || '<div class="empty-state">Chưa có sản lượng.</div>'}</div></div></article></div>
    <div class="grid two-column reports-grid"><article class="panel"><div class="panel-header"><div><div class="panel-title">Hiệu quả theo ao</div><div class="panel-caption">Số liệu dựa trên nhật ký hiện có</div></div></div><div class="table-panel"><table class="pond-table full-table"><thead><tr><th>AO NUÔI</th><th>SẢN LƯỢNG</th><th>DOANH THU</th><th>CHI PHÍ THỨC ĂN</th><th>CHI PHÍ CHĂM SÓC</th><th>LỢI NHUẬN TẠM TÍNH</th></tr></thead><tbody>${data.ponds.map((pond) => { const harvested = data.harvests.filter((row) => row.pondId === pond.id); const feeds = data.feeds.filter((row) => row.pondId === pond.id).reduce((sum, row) => sum + Number(row.cost), 0); const care = data.health.filter((row) => row.pondId === pond.id).reduce((sum, row) => sum + Number(row.cost || 0), 0); const qty = harvested.reduce((sum, row) => sum + Number(row.quantity), 0); const income = harvested.reduce((sum, row) => sum + Number(row.quantity) * Number(row.price), 0); return `<tr><td><span class="pond-name">${escapeHtml(pond.name)}</span><div class="pond-sub">${escapeHtml(pond.species)}</div></td><td>${fmt(qty)} kg</td><td>${money(income)}</td><td>${money(feeds)}</td><td>${money(care)}</td><td>${money(income - feeds - care)}</td></tr>`; }).join('') || '<tr><td colspan="6"><div class="empty-state">Thêm ao để xem báo cáo.</div></td></tr>'}</tbody></table></div></article>
    <article class="panel"><div class="panel-header"><div><div class="panel-title">Tổng hợp chi phí</div><div class="panel-caption">Dựa trên các phiếu đã nhập</div></div></div><div class="panel-body"><div class="summary-big">${money(costs)}</div><div class="summary-caption">Tổng chi phí vận hành ghi nhận</div><div class="summary-row section-spacer"><span>Thức ăn</span><strong>${money(feedCost)}</strong></div><div class="summary-row"><span>Chăm sóc sức khỏe</span><strong>${money(careCost)}</strong></div><div class="summary-row"><span>Số liệu thu hoạch</span><strong>${fmt(harvests)} kg</strong></div><p class="health-note">Báo cáo chỉ tính các khoản đã ghi trong ứng dụng. Chưa bao gồm con giống, nhân công, điện/nước và chi phí khác.</p></div></article></div>`;
}

function alertsView() {
  const alerts = getAlerts();
  const criticalCount = alerts.filter((alert) => alert.type === 'danger').length;
  const controls = `${canManageFarm() ? button('Cài đặt ngưỡng', 'set-thresholds', false, 'edit') : ''}<span class="status-pill">Đang theo dõi tự động</span>`;
  return `${heading('GIÁM SÁT', 'Cảnh báo thông minh', 'Cảnh báo từ ngưỡng môi trường đã cài đặt và nhật ký sức khỏe.', controls)}
    <div class="grid stats-grid">${statCard('Cảnh báo đang hoạt động', `${alerts.length}<span class="metric-unit"> mục</span>`, 'Tự tính từ dữ liệu ao nuôi', 'alert', alerts.length ? 'var(--amber)' : 'var(--green)', alerts.length ? 'rgba(242,185,104,.12)' : 'rgba(99,214,161,.12)')}${statCard('Ao cần chú ý', `${new Set(alerts.map((item) => item.pond.name)).size}<span class="metric-unit"> ao</span>`, 'Bao gồm theo dõi sức khỏe', 'pond')}${statCard('Ngưỡng tham khảo', '4<span class="metric-unit"> chỉ số</span>', 'Nhiệt độ · pH · DO · độ mặn', 'water', 'var(--blue)', 'rgba(90,168,255,.12)')}${statCard('Kết nối cảm biến', 'Demo', 'Chưa kết nối thiết bị thực tế', 'chart', 'var(--amber)', 'rgba(242,185,104,.12)')}</div>
    <div class="alert-summary-banner ${alerts.length ? 'has-alerts' : ''}"><span class="alert-summary-icon">${icon(alerts.length ? 'alert' : 'water')}</span><strong>${alerts.length ? `${alerts.length} cảnh báo cần lưu ý` : 'Chưa có cảnh báo cần xử lý'}</strong><span>${criticalCount ? `${criticalCount} cảnh báo môi trường cần kiểm tra sớm.` : 'Các chỉ số hiện nằm trong ngưỡng minh họa.'}</span></div>
    <article class="panel"><div class="panel-header"><div><div class="panel-title">Danh sách cảnh báo</div><div class="panel-caption">${alerts.length ? 'Ưu tiên kiểm tra các cảnh báo môi trường trước' : 'Chưa phát hiện vấn đề cần xử lý'}</div></div></div><div class="panel-body"><div class="alert-list">${alerts.length ? alerts.map(alertCard).join('') : '<div class="empty-state"><strong>Tất cả đang ổn định</strong>Khi chỉ số vượt ngưỡng minh họa, cảnh báo sẽ xuất hiện tại đây.</div>'}</div></div></article>
    <article class="panel section-spacer"><div class="panel-header"><div><div class="panel-title">Nguyên tắc xử lý</div><div class="panel-caption">Gợi ý an toàn để tham khảo, không thay thế hướng dẫn chuyên môn</div></div></div><div class="panel-body"><div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:14px"><p class="health-note"><strong>pH bất thường:</strong> đo lại, kiểm tra độ kiềm và trao đổi nước theo tư vấn kỹ thuật.</p><p class="health-note"><strong>DO thấp:</strong> tăng quạt nước/sục khí, quan sát vật nuôi và đo lại.</p><p class="health-note"><strong>Sức khỏe:</strong> ghi chép biểu hiện, hạn chế xử lý tùy tiện; liên hệ cán bộ thủy sản.</p></div></div></article>`;
}

function render() {
  if (!activeUser) return renderLogin();
  const views = { overview: overviewView, ponds: pondsView, devices: devicesView, water: waterView, feeding: feedsView, health: healthView, harvest: harvestView, reports: reportsView, alerts: alertsView };
  shell((views[activeView] || overviewView)());
  bindSearch();
}

function renderLogin(error = '') {
  const registering = loginMode === 'register';
  const configured = window.aquasenseBackend.isConfigured();
  app.innerHTML = `<main class="login-screen"><div class="login-layout">
    <section class="login-intro"><div class="brand login-brand"><div class="brand-mark">${icon('water')}</div><div><div class="brand-name">AquaSense</div><div class="brand-sub">Aquaculture OS</div></div></div><h1>Nuôi trồng thủy sản<br>thông minh</h1><p>Giám sát môi trường và quản lý vùng nuôi trên cùng một nền tảng.</p><div class="login-highlights"><span>◉ Theo dõi chất lượng nước</span><span>◉ Cảnh báo theo ngưỡng</span><span>◉ Phân tích sản xuất</span></div></section>
    <section class="login-panel"><span class="login-version">AQUASENSE · QUẢN LÝ VÙNG NUÔI</span><div class="login-card">
      <div class="login-title">${registering ? 'Tạo tài khoản' : 'Chào mừng trở lại'}</div><p class="login-copy">${registering ? 'Đăng ký để bắt đầu quản lý vùng nuôi của bạn.' : 'Đăng nhập vào bảng điều khiển AquaSense.'}</p>
      <div class="auth-tabs" role="tablist" aria-label="Đăng nhập hoặc đăng ký"><button class="auth-tab ${!registering ? 'active' : ''}" type="button" role="tab" aria-selected="${!registering}" data-auth-mode="login">Đăng nhập</button><button class="auth-tab ${registering ? 'active' : ''}" type="button" role="tab" aria-selected="${registering}" data-auth-mode="register">Đăng ký</button></div>
      <form class="login-form" id="login-form" data-mode="${registering ? 'register' : 'login'}">
        ${registering ? '<label>Tên đăng nhập<input class="field-control" name="username" autocomplete="username" minlength="3" maxlength="30" pattern="[A-Za-z0-9._\\-]{3,30}" placeholder="Tên đăng nhập" required></label><label>Email bất kỳ<input class="field-control" name="email" type="email" autocomplete="email" maxlength="254" placeholder="tenban@gmail.com" required></label>' : '<label>Tên đăng nhập hoặc email<input class="field-control" name="login" autocomplete="username" maxlength="254" placeholder="Tên đăng nhập hoặc email" required></label>'}
        <label>Mật khẩu<input class="field-control" name="password" type="password" autocomplete="${registering ? 'new-password' : 'current-password'}" minlength="${registering ? '8' : '1'}" placeholder="${registering ? 'Ít nhất 8 ký tự' : 'Nhập mật khẩu'}" required></label>
        ${registering ? '<label>Xác nhận mật khẩu<input class="field-control" name="confirmPassword" type="password" autocomplete="new-password" minlength="8" placeholder="Nhập lại mật khẩu" required></label>' : '<div class="auth-options"><label class="remember-label"><input type="checkbox" name="remember" checked> Ghi nhớ đăng nhập</label></div>'}
        <div class="error-message" role="alert">${escapeHtml(error)}</div>
        <button class="button button-primary login-submit" type="submit">${registering ? 'Tạo tài khoản' : 'Đăng nhập'}</button>
      </form>
      ${registering ? '<p class="login-hint">Chấp nhận Gmail, Gmail alias dạng <strong>tenban+nhan@gmail.com</strong> hoặc email tạm hợp lệ. Tài khoản mới được cấp quyền <strong>nhân viên</strong>.</p>' : ''}
      <p class="auth-security-note">${configured ? 'Đăng nhập bảo mật qua Supabase; dữ liệu được đồng bộ trên máy chủ.' : 'Backend chưa được cấu hình. Hãy nhập URL dự án và khóa công khai Supabase vào supabase-config.js.'}</p>
    </div></section>
  </div></main>`;
}

function bindSearch() {
  const search = document.querySelector('#pond-search');
  if (search) search.addEventListener('input', () => {
    const filter = document.querySelector('#pond-filter');
    document.querySelector('#pond-table-body').innerHTML = pondManagementRows(search.value, filter?.value || '');
  });
  const filter = document.querySelector('#pond-filter');
  if (filter) filter.addEventListener('change', () => {
    document.querySelector('#pond-table-body').innerHTML = pondManagementRows(search?.value || '', filter.value);
  });
  const deviceSearch = document.querySelector('#device-search');
  const deviceFilter = document.querySelector('#device-filter');
  const updateDeviceTable = () => {
    document.querySelector('#device-table-body').innerHTML = deviceManagementRows(deviceSearch?.value || '', deviceFilter?.value || '');
  };
  if (deviceSearch) deviceSearch.addEventListener('input', updateDeviceTable);
  if (deviceFilter) deviceFilter.addEventListener('change', updateDeviceTable);
}

function showModal(title, copy, fields, submitLabel, onSubmit) {
  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop light-modal-backdrop';
  backdrop.innerHTML = `<section class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><header class="modal-header"><div><div class="modal-title" id="modal-title">${title}</div><div class="modal-copy">${copy}</div></div><button class="icon-button" data-close-modal aria-label="Đóng">${icon('close')}</button></header><form class="modal-body" id="data-form"><div class="form-grid">${fields}</div><div class="form-actions"><button type="button" class="button" data-close-modal>Hủy</button><button type="submit" class="button button-primary">${submitLabel}</button></div></form></section>`;
  document.body.append(backdrop);
  const close = () => backdrop.remove();
  backdrop.addEventListener('click', (event) => {
    if (event.target === backdrop || event.target.closest('[data-close-modal]')) close();
  });
  backdrop.querySelector('#data-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget).entries());
    if (onSubmit(values) === false) return;
    close();
  });
  backdrop.querySelector('input,select,textarea')?.focus();
}

function field(name, label, value = '', type = 'text', options = {}) {
  const required = options.required === false ? '' : 'required';
  const min = options.min !== undefined ? `min="${options.min}"` : '';
  const step = options.step !== undefined ? `step="${options.step}"` : '';
  const placeholder = options.placeholder ? `placeholder="${options.placeholder}"` : '';
  let input;
  if (options.values) input = `<select class="field-control" name="${name}" ${required}>${options.values.map((option) => `<option value="${escapeHtml(option.value)}" ${String(option.value) === String(value) ? 'selected' : ''}>${escapeHtml(option.label)}</option>`).join('')}</select>`;
  else input = `<input class="field-control" name="${name}" type="${type}" value="${escapeHtml(value)}" ${required} ${min} ${step} ${placeholder}>`;
  return `<div class="form-field ${options.full ? 'full' : ''}"><label>${label}${input}</label></div>`;
}

function pondFields(pond = {}) {
  return field('name', 'Tên ao nuôi', pond.name || '', 'text', { placeholder: 'VD: Ao Tôm 05' }) +
    field('species', 'Đối tượng nuôi', pond.species || 'Tôm thẻ chân trắng', 'text', { placeholder: 'VD: Tôm thẻ chân trắng' }) +
    field('area', 'Diện tích (m²)', pond.area || '', 'number', { min: 1, step: 1 }) +
    field('stocked', 'Ngày thả giống', pond.stocked || new Date().toISOString().slice(0, 10), 'date') +
    field('stock', 'Số lượng con giống', pond.stock || '', 'number', { min: 0, step: 1 }) +
    field('status', 'Trạng thái', pond.status || 'Đang nuôi', 'text', { values: [{ value: 'Đang nuôi', label: 'Đang nuôi' }, { value: 'Cần theo dõi', label: 'Cần theo dõi' }, { value: 'Đã thu hoạch', label: 'Đã thu hoạch' }] });
}

function openThresholds() {
  if (!canManageFarm()) return notify('Vui lòng đăng nhập để quản lý trang trại.', true);
  const limits = data.thresholds;
  const fields = field('tempMin', 'Nhiệt độ tối thiểu (°C)', limits.tempMin, 'number', { min: 0, step: .1 }) +
    field('tempMax', 'Nhiệt độ tối đa (°C)', limits.tempMax, 'number', { min: 0, step: .1 }) +
    field('phMin', 'pH tối thiểu', limits.phMin, 'number', { min: 0, max: 14, step: .1 }) +
    field('phMax', 'pH tối đa', limits.phMax, 'number', { min: 0, max: 14, step: .1 }) +
    field('oxygenMin', 'Oxy hòa tan tối thiểu (mg/L)', limits.oxygenMin, 'number', { min: 0, step: .1 }) +
    field('salinityMin', 'Độ mặn tối thiểu (ppt)', limits.salinityMin, 'number', { min: 0, step: .1 }) +
    field('salinityMax', 'Độ mặn tối đa (ppt)', limits.salinityMax, 'number', { min: 0, step: .1 });
  showModal('Cài đặt ngưỡng cảnh báo', 'Ngưỡng được đồng bộ lên máy chủ và dùng để tạo cảnh báo minh họa.', fields, 'Lưu ngưỡng', (values) => {
    const updated = Object.fromEntries(Object.entries(values).map(([key, value]) => [key, Number(value)]));
    if (updated.tempMin >= updated.tempMax || updated.phMin >= updated.phMax || updated.salinityMin >= updated.salinityMax) {
      notify('Giá trị tối thiểu phải nhỏ hơn giá trị tối đa.', true);
      return false;
    }
    data.thresholds = updated;
    saveAndRender('Đã cập nhật ngưỡng cảnh báo.');
  });
}

function openFarmForm() {
  if (!canManageFarm()) return notify('Vui lòng đăng nhập để chỉnh sửa trang trại.', true);
  const fields = field('name', 'Tên trang trại', data.farmProfile.name, 'text', { placeholder: 'VD: Thủy sản Minh Phú' }) +
    field('location', 'Địa điểm', data.farmProfile.location, 'text', { placeholder: 'VD: Cà Mau · Việt Nam' });
  showModal('Chỉnh sửa trang trại', 'Cập nhật tên và địa điểm hiển thị trong khu vực trang trại.', fields, 'Lưu thay đổi', (values) => {
    const name = String(values.name || '').trim();
    const location = String(values.location || '').trim();
    if (!name || !location) {
      notify('Vui lòng nhập tên trang trại và địa điểm.', true);
      return false;
    }
    data.farmProfile = { name, location };
    saveAndRender('Đã cập nhật thông tin trang trại.');
  });
}

function openDeviceForm(device = null) {
  if (!canManageFarm()) return notify('Vui lòng đăng nhập để quản lý thiết bị.', true);
  const pondOptions = [{ value: '', label: 'Chưa gán ao' }, ...data.ponds.map((pond) => ({ value: pond.id, label: `${pond.name} (${pond.id})` }))];
  if (device?.pondId && !data.ponds.some((pond) => pond.id === device.pondId)) {
    pondOptions.push({ value: device.pondId, label: 'Ao đã xóa' });
  }
  const typeOptions = [
    { value: 'Cảm biến môi trường', label: 'Cảm biến môi trường' },
    { value: 'Thiết bị vận hành', label: 'Thiết bị vận hành' },
    { value: 'Khác', label: 'Khác' },
  ];
  const statusOptions = [
    { value: 'Đang hoạt động', label: 'Đang hoạt động' },
    { value: 'Cần bảo trì', label: 'Cần bảo trì' },
    { value: 'Ngoại tuyến', label: 'Ngoại tuyến' },
  ];
  const fields = field('name', 'Tên thiết bị', device?.name || '', 'text', { placeholder: 'VD: Cảm biến oxy hòa tan' }) +
    field('type', 'Loại thiết bị', device?.type || typeOptions[0].value, 'text', { values: typeOptions }) +
    field('image', 'Ảnh minh họa', deviceImageKey(device || { type: typeOptions[0].value }), 'text', { values: deviceImageOptions }) +
    field('pondId', 'Ao sử dụng', device?.pondId || '', 'text', { values: pondOptions, required: false }) +
    field('lastChecked', 'Ngày kiểm tra gần nhất', device?.lastChecked || new Date().toISOString().slice(0, 10), 'date') +
    field('status', 'Trạng thái', device?.status || statusOptions[0].value, 'text', { values: statusOptions });
  showModal(device ? 'Cập nhật thiết bị' : 'Thêm thiết bị', 'Thông tin thiết bị được đồng bộ; trạng thái chưa kết nối thiết bị IoT thật.', fields, device ? 'Lưu thay đổi' : 'Thêm thiết bị', (values) => {
    const name = String(values.name || '').trim();
    if (!name) {
      notify('Vui lòng nhập tên thiết bị.', true);
      return false;
    }
    let id = device?.id;
    if (!id) {
      let sequence = data.devices.length + 1;
      id = `DV-${String(sequence).padStart(3, '0')}`;
      while (data.devices.some((item) => item.id === id)) {
        sequence += 1;
        id = `DV-${String(sequence).padStart(3, '0')}`;
      }
    }
    const record = { id, name, type: values.type, image: values.image, pondId: values.pondId, lastChecked: values.lastChecked, status: values.status };
    if (device) Object.assign(device, record);
    else data.devices.unshift(record);
    saveAndRender(device ? 'Đã cập nhật thiết bị.' : 'Đã thêm thiết bị.');
  });
}

function openAddPond(pond = null) {
  if (!canManageFarm()) return notify('Vui lòng đăng nhập để quản lý ao nuôi.', true);
  showModal(pond ? 'Cập nhật ao nuôi' : 'Thêm ao nuôi', 'Thông tin ao được lưu cục bộ trên trình duyệt.', pondFields(pond || {}), pond ? 'Lưu thay đổi' : 'Thêm ao', (values) => {
    const record = { ...values, area: Number(values.area), stock: Number(values.stock || 0), temp: pond?.temp ?? 28, ph: pond?.ph ?? 7.6, oxygen: pond?.oxygen ?? 5.5, salinity: pond?.salinity ?? (values.species.toLowerCase().includes('tôm') ? 18 : 0) };
    if (pond) Object.assign(pond, record);
    else data.ponds.unshift({ ...record, id: `P-${String(Date.now()).slice(-4)}` });
    saveAndRender(pond ? 'Đã cập nhật thông tin ao.' : 'Đã thêm ao nuôi.');
  });
}

function openRecordForm(kind, record = null) {
  if (!data.ponds.length) return notify('Hãy thêm ao nuôi trước khi ghi nhận.', true);
  const pondOptions = data.ponds.map((pond) => ({ value: pond.id, label: `${pond.name} (${pond.id})` }));
  const today = new Date().toISOString().slice(0, 10);

  if (kind === 'feeding') showModal('Ghi lần cho ăn', 'Ghi nhận lượng thức ăn và chi phí cho ao nuôi.',
    field('pondId', 'Ao nuôi', pondOptions[0].value, 'text', { values: pondOptions }) +
    field('date', 'Ngày cho ăn', today, 'date') +
    field('food', 'Loại thức ăn', '', 'text', { placeholder: 'VD: Thức ăn viên 40% đạm' }) +
    field('amount', 'Lượng thức ăn (kg)', '', 'number', { min: .1, step: .1 }) +
    field('cost', 'Chi phí (đ)', '', 'number', { min: 0, step: 1000 }) +
    field('note', 'Ghi chú', '', 'text', { required: false, full: true }),
    'Lưu nhật ký', (values) => {
      data.feeds.unshift({ ...values, id: `F-${Date.now().toString().slice(-5)}`, amount: Number(values.amount), cost: Number(values.cost) });
      saveAndRender('Đã lưu nhật ký cho ăn.');
    });

  if (kind === 'health') showModal(record ? 'Sửa ghi nhận sức khỏe' : 'Thêm ghi nhận sức khỏe', 'Ghi dấu hiệu, biện pháp chăm sóc và trạng thái.',
    field('pondId', 'Ao nuôi', record?.pondId || pondOptions[0].value, 'text', { values: pondOptions }) +
    field('date', 'Ngày ghi nhận', record?.date || today, 'date') +
    field('issue', 'Dấu hiệu / tình trạng', record?.issue || '', 'text', { placeholder: 'Mô tả quan sát' }) +
    field('status', 'Trạng thái', record?.status || 'Đang theo dõi', 'text', { values: [{ value: 'Đang theo dõi', label: 'Đang theo dõi' }, { value: 'Đang điều trị', label: 'Đang điều trị' }, { value: 'Đã xử lý', label: 'Đã xử lý' }] }) +
    field('treatment', 'Hướng xử lý / chăm sóc', record?.treatment || '', 'text', { full: true }) +
    field('cost', 'Chi phí (đ)', record?.cost ?? 0, 'number', { min: 0, step: 1000 }),
    record ? 'Lưu thay đổi' : 'Lưu ghi nhận', (values) => {
      const updated = { ...values, id: record?.id || `H-${Date.now().toString().slice(-5)}`, cost: Number(values.cost) };
      if (record) Object.assign(record, updated);
      else data.health.unshift(updated);
      saveAndRender(record ? 'Đã cập nhật ghi nhận sức khỏe.' : 'Đã lưu ghi nhận sức khỏe.');
    });

  if (kind === 'harvest') showModal(record ? 'Sửa đợt thu hoạch' : 'Ghi nhận thu hoạch', 'Nhập sản lượng và đơn giá để tính doanh thu.',
    field('pondId', 'Ao nuôi', record?.pondId || pondOptions[0].value, 'text', { values: pondOptions }) +
    field('date', 'Ngày thu hoạch', record?.date || today, 'date') +
    field('quantity', 'Sản lượng (kg)', record?.quantity ?? '', 'number', { min: .1, step: .1 }) +
    field('price', 'Đơn giá (đ/kg)', record?.price ?? '', 'number', { min: 0, step: 1000 }) +
    field('note', 'Ghi chú', record?.note || '', 'text', { required: false, full: true }),
    record ? 'Lưu thay đổi' : 'Lưu thu hoạch', (values) => {
      const updated = { ...values, id: record?.id || `T-${Date.now().toString().slice(-5)}`, quantity: Number(values.quantity), price: Number(values.price) };
      if (record) Object.assign(record, updated);
      else data.harvests.unshift(updated);
      saveAndRender(record ? 'Đã cập nhật đợt thu hoạch.' : 'Đã lưu đợt thu hoạch.');
    });

  if (kind === 'water') showModal(record ? 'Sửa chỉ số nước' : 'Cập nhật chỉ số nước', 'Nhập số đo thủ công; ứng dụng chưa kết nối cảm biến IoT.',
    field('pondId', 'Ao nuôi', record?.id || pondOptions[0].value, 'text', { values: pondOptions }) +
    field('temp', 'Nhiệt độ (°C)', record?.temp ?? '', 'number', { step: .1 }) +
    field('ph', 'Độ pH', record?.ph ?? '', 'number', { min: 0, max: 14, step: .1 }) +
    field('oxygen', 'Oxy hòa tan (mg/L)', record?.oxygen ?? '', 'number', { min: 0, step: .1 }) +
    field('salinity', 'Độ mặn (ppt)', record?.salinity ?? '', 'number', { min: 0, step: .1 }),
    'Lưu chỉ số', (values) => {
      const pond = data.ponds.find((item) => item.id === values.pondId);
      if (!pond) {
        notify('Không tìm thấy ao nuôi để cập nhật chỉ số.', true);
        return false;
      }
      ['temp', 'ph', 'oxygen', 'salinity'].forEach((key) => { if (values[key] !== '') pond[key] = Number(values[key]); });
      saveAndRender('Đã cập nhật chỉ số môi trường.');
    });
}

function deletePond(id) {
  if (!canManageFarm()) return notify('Vui lòng đăng nhập để xóa ao.', true);
  const pond = data.ponds.find((item) => item.id === id);
  if (!pond || !window.confirm(`Xóa ${pond.name}? Nhật ký cũ được giữ lại; thiết bị gán vào ao sẽ chuyển thành chưa gán.`)) return;
  data.ponds = data.ponds.filter((item) => item.id !== id);
  data.devices.forEach((device) => {
    if (device.pondId === id) device.pondId = '';
  });
  saveAndRender(`Đã xóa ${pond.name} và gỡ thiết bị khỏi ao.`);
}

function deleteDevice(id) {
  if (!canManageFarm()) return notify('Vui lòng đăng nhập để xóa thiết bị.', true);
  const device = data.devices.find((item) => item.id === id);
  if (!device || !window.confirm(`Xóa thiết bị ${device.name}?`)) return;
  data.devices = data.devices.filter((item) => item.id !== id);
  saveAndRender(`Đã xóa thiết bị ${device.name}.`);
}

function deleteRecord(kind, id) {
  if (!canManageFarm()) return notify('Vui lòng đăng nhập để xóa bản ghi.', true);
  const record = data[kind].find((item) => item.id === id);
  if (!record || !window.confirm('Bạn có chắc muốn xóa bản ghi này?')) return;
  data[kind] = data[kind].filter((item) => item.id !== id);
  saveAndRender('Đã xóa bản ghi.');
}

function exportCsv() {
  const rows = [['Mã ao', 'Tên ao', 'Đối tượng nuôi', 'Diện tích (m2)', 'Nhiệt độ (C)', 'pH', 'DO (mg/L)', 'Độ mặn (ppt)', 'Sản lượng thu (kg)', 'Doanh thu (VND)', 'Chi phí thức ăn (VND)', 'Chi phí chăm sóc (VND)']];
  data.ponds.forEach((pond) => {
    const harvests = data.harvests.filter((row) => row.pondId === pond.id);
    const feeds = data.feeds.filter((row) => row.pondId === pond.id).reduce((sum, row) => sum + Number(row.cost), 0);
    const health = data.health.filter((row) => row.pondId === pond.id).reduce((sum, row) => sum + Number(row.cost || 0), 0);
    rows.push([pond.id, pond.name, pond.species, pond.area, pond.temp, pond.ph, pond.oxygen, pond.salinity, harvests.reduce((sum, row) => sum + Number(row.quantity), 0), harvests.reduce((sum, row) => sum + Number(row.quantity) * Number(row.price), 0), feeds, health]);
  });
  const csv = `\uFEFF${rows.map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(',')).join('\r\n')}`;
  const link = document.createElement('a');
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
  link.href = url;
  link.download = 'bao-cao-aquasense.csv';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  notify('Đã tải báo cáo CSV.');
}

function notify(message, error = false) {
  document.querySelector('.toast')?.remove();
  const toast = document.createElement('div');
  toast.className = activeUser ? 'toast light-toast' : 'toast';
  if (error) { toast.style.color = '#ffaaaa'; toast.style.background = '#301e27'; }
  toast.textContent = message;
  document.body.append(toast);
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.remove(), 3000);
}

document.addEventListener('click', (event) => {
  const authModeButton = event.target.closest('[data-auth-mode]');
  if (authModeButton) {
    loginMode = authModeButton.dataset.authMode;
    renderLogin();
    return;
  }
  const viewButton = event.target.closest('[data-view]');
  if (viewButton) {
    activeView = viewButton.dataset.view;
    render();
    document.querySelector('#sidebar')?.classList.remove('open');
    return;
  }
  const actionButton = event.target.closest('[data-action]');
  if (!actionButton) return;
  const { action, id, kind } = actionButton.dataset;
  if (action === 'toggle-menu') document.querySelector('#sidebar')?.classList.toggle('open');
  if (action === 'edit-farm') openFarmForm();
  if (action === 'logout') {
    window.aquasenseBackend.signOut().catch((error) => {
      console.error('Không thể kết thúc phiên trên máy chủ:', error);
      notify('Không thể đóng phiên trên máy chủ; phiên đăng nhập trên trình duyệt đã được xóa.', true);
    }).finally(() => {
      activeUser = null;
      loginMode = 'login';
      render();
    });
  }
  if (action === 'add-pond') openAddPond();
  if (action === 'edit-pond') openAddPond(data.ponds.find((pond) => pond.id === id));
  if (action === 'delete-pond') deletePond(id);
  if (action === 'add-device') openDeviceForm();
  if (action === 'edit-device') openDeviceForm(data.devices.find((device) => device.id === id));
  if (action === 'delete-device') deleteDevice(id);
  if (action === 'add-feed') openRecordForm('feeding');
  if (action === 'add-health') openRecordForm('health');
  if (action === 'add-harvest') openRecordForm('harvest');
  if (action === 'record-water') openRecordForm('water');
  if (action === 'edit-water') openRecordForm('water', data.ponds.find((pond) => pond.id === id));
  if (action === 'edit-record') {
    const collection = kind === 'health' ? data.health : kind === 'harvests' ? data.harvests : null;
    const record = collection?.find((item) => item.id === id);
    if (record) openRecordForm(kind === 'health' ? 'health' : 'harvest', record);
  }
  if (action === 'set-thresholds') openThresholds();
  if (action === 'delete-record') deleteRecord(kind, id);
  if (action === 'export') exportCsv();
});

document.addEventListener('submit', (event) => {
  if (event.target.id !== 'login-form') return;
  event.preventDefault();
  const formElement = event.target;
  const form = new FormData(formElement);
  const submitButton = formElement.querySelector('[type="submit"]');
  const mode = formElement.dataset.mode;
  const password = String(form.get('password') || '');
  if (!window.aquasenseBackend.isConfigured()) {
    renderLogin('Chưa kết nối Supabase. Cấu hình dự án trước khi đăng nhập hoặc đăng ký.');
    return;
  }

  const showError = (message) => renderLogin(message);
  submitButton.disabled = true;
  submitButton.textContent = mode === 'register' ? 'Đang tạo tài khoản…' : 'Đang đăng nhập…';
  (async () => {
    try {
      let session;
      if (mode === 'register') {
        const username = String(form.get('username') || '').trim().toLowerCase();
        const email = String(form.get('email') || '').trim().toLowerCase();
        const confirmPassword = String(form.get('confirmPassword') || '');
        if (!/^[a-z0-9._-]{3,30}$/.test(username)) throw new Error('Tên đăng nhập cần 3–30 ký tự: chữ, số, dấu chấm, gạch dưới hoặc gạch ngang.');
        if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error('Vui lòng nhập địa chỉ email hợp lệ.');
        if (password.length < 8) throw new Error('Mật khẩu cần ít nhất 8 ký tự.');
        if (password !== confirmPassword) throw new Error('Mật khẩu xác nhận chưa khớp.');
        const result = await window.aquasenseBackend.signUp(email, password, username);
        if (!result.access_token || !result.refresh_token) {
          throw new Error('Supabase chưa cấp phiên đăng nhập. Hãy tắt xác nhận email trong Authentication settings rồi thử lại.');
        }
        session = result;
        await enterApplication(session, false);
      } else {
        const login = String(form.get('login') || '').trim().toLowerCase();
        session = await window.aquasenseBackend.signIn(login, password, form.get('remember') === 'on');
        await enterApplication(session, form.get('remember') === 'on');
      }
      loginMode = 'login';
      activeView = 'overview';
      render();
    } catch (error) {
      console.error('Xác thực AquaSense thất bại:', error);
      const errorText = String(error.message || '');
      const message = errorText.includes('already registered') || errorText.includes('already been registered')
        ? 'Tên đăng nhập hoặc địa chỉ email này đã được đăng ký.'
        : error.status === 429 || /rate limit/i.test(errorText)
          ? 'Supabase đang giới hạn số lần đăng ký hoặc gửi email. Hãy chờ rồi thử lại; email tạm không bỏ qua giới hạn này.'
          : errorText || 'Không thể xác thực. Vui lòng thử lại.';
      showError(message);
    }
  })();
});

async function enterApplication(session, remember) {
  const backend = window.aquasenseBackend;
  backend.persistSession(session, remember);
  try {
    const profile = await backend.getUserProfile();
    const savedData = await backend.loadFarmData(profile.id);
    const hasSavedData = savedData && Object.keys(savedData).length > 0;
    data = normalizeData(hasSavedData ? savedData : emptyData);
    const dataBeforeSamples = structuredClone(data);
    data = appendSampleDataOnce(data);
    activeUser = {
      id: profile.id,
      username: profile.username,
      name: profile.username,
      role: profile.role,
      emailVerified: profile.email_verified === true,
    };
    const addedSamples = data.sampleDataSeeded && !dataBeforeSamples.sampleDataSeeded;
    if (!hasSavedData || addedSamples) await backend.saveFarmData(profile.id, data);
  } catch (error) {
    backend.clearSession();
    throw error;
  }
}

async function initializeApplication() {
  localStorage.removeItem('aquasense-demo-users-v1');
  localStorage.removeItem('aquasense-demo-session');
  sessionStorage.removeItem('aquasense-demo-session');
  renderLogin();
  if (!window.aquasenseBackend.isConfigured()) return;
  try {
    const stored = await window.aquasenseBackend.validStoredSession();
    if (!stored) return;
    await enterApplication(stored.session, stored.storage === localStorage);
    render();
  } catch (error) {
    console.error('Không thể khôi phục phiên AquaSense:', error);
    renderLogin('Không thể kết nối hoặc khôi phục phiên. Vui lòng đăng nhập lại.');
  }
}

initializeApplication();
