const MISSIONS = [
  { id: 'nat', icon: '🌐', name: '#001 - NAT Overload VP Kế Toán', giver: 'Chị Lan', loc: 'VP Kế Toán', reward: '+100 XP, +2,000 Coin', skill: 'networking',
    desc: 'Máy chị Lan ping gateway OK nhưng không vào được mạng. Cần cấu hình NAT Overload trên Router R1.',
    steps: ['Nói chuyện với Chị Lan', 'Vào Network Room', 'Cấu hình NAT Overload trên R1', 'Test Ping 8.8.8.8 OK', 'Báo cáo Chị Lan'] },
  { id: 'pcBuild', icon: '🛠️', name: '#002 - Lắp ráp Workstation', giver: 'Chị Hương', loc: 'Lab Phần Cứng', reward: '+150 XP, +1,500 Coin, +1 Hardware Skill', skill: 'hardware',
    desc: 'Lắp ráp 1 máy trạm từ 8 linh kiện theo đúng thứ tự kỹ thuật. Bắt đầu từ PSU.',
    steps: ['Đến Lab Phần Cứng', 'Bấm [E] vào bàn Lắp Ráp', 'Đặt 8 linh kiện đúng thứ tự', 'Nhấn HOÀN THÀNH'] },
  { id: 'crimp', icon: '🔨', name: '#003 - Bấm cáp mạng T568B', giver: 'Chị Hương', loc: 'Lab Phần Cứng', reward: '+120 XP, +800 Coin, +1 Crimping Skill', skill: 'crimping',
    desc: 'Bấm 1 sợi cáp mạng chuẩn T568B: đưa 8 màu dây vào đúng vị trí PIN RJ45.',
    steps: ['Đến Lab Phần Cứng', 'Bấm [E] vào trạm Bấm Cáp', 'Chọn màu dây → chọn PIN đúng', 'Nhấn HOÀN THÀNH'] },
  { id: 'diag', icon: '🩺', name: '#004 - Sửa PC không lên nguồn', giver: 'Chị Hương', loc: 'Lab Phần Cứng', reward: '+180 XP, +1,200 Coin, +1 Troubleshooting Skill', skill: 'troubleshooting',
    desc: 'PC của anh Hùng không lên nguồn. Chẩn đoán theo thứ tự từ đơn giản đến phức tạp.',
    steps: ['Đến Lab Phần Cứng', 'Bấm [E] vào trạm Chẩn Đoán', 'Chọn 6 bước đúng thứ tự', 'Nhấn HOÀN THÀNH'] },
  { id: 'quiz', icon: '🎓', name: '#005 - Thi thử chứng chỉ CCNA', giver: 'Thầy Đức', loc: 'Học viện CCNA', reward: '+200 XP, +1,800 Coin, +1 Networking Skill', skill: 'networking',
    desc: 'Học viện CCNA mở kỳ thi thử. Trả lời 8 câu trắc nghiệm, đúng từ 6 câu để nhận chứng chỉ 200-301.',
    steps: ['Đến Học viện CCNA', 'Bấm [E] vào bàn thi', 'Trả lời 8 câu trắc nghiệm', 'Đúng ≥ 6 câu và nhận chứng chỉ'] },
  { id: 'helpdesk', icon: '🎫', name: '#006 - Phân loại ticket Helpdesk', giver: 'Chị Linh', loc: 'Trụ sở IT', reward: '+160 XP, +1,400 Coin, +1 Troubleshooting Skill', skill: 'troubleshooting',
    desc: 'Hàng đợi Helpdesk đang đầy. Phân loại 6 ticket vào đúng nhóm: Network / Hardware / Software / Account.',
    steps: ['Đến Trụ sở IT', 'Bấm [E] vào bàn Helpdesk', 'Phân loại 6 ticket', 'Đúng ≥ 5 ticket và HOÀN THÀNH'] },
  { id: 'patch', icon: '🔌', name: '#007 - Đấu cáp Patch Panel', giver: 'Anh Khoa', loc: 'Data Center', reward: '+170 XP, +1,600 Coin, +1 Data Center Skill', skill: 'datacenter',
    desc: '5 server trong Data Center chưa được đấu cáp. Nối đúng từng cổng server với cổng switch theo sơ đồ.',
    steps: ['Đến Data Center', 'Bấm [E] vào Patch Panel', 'Đấu đúng 5 cặp cổng theo sơ đồ', 'Nhấn HOÀN THÀNH'] },
  { id: 'wifi', icon: '📶', name: '#008 - Chống nhiễu sóng Wifi', giver: 'Chị Mai', loc: 'VP Kinh doanh', reward: '+140 XP, +1,200 Coin, +1 Wireless Skill', skill: 'wireless',
    desc: 'Wifi sàn kinh doanh chập chờn do 3 AP chồng kênh. Quy hoạch lại kênh 1 – 6 – 11 cho 3 Access Point.',
    steps: ['Đến VP Kinh doanh', 'Bấm [E] vào bàn quy hoạch', 'Chọn kênh cho 3 AP', 'Không còn AP chồng kênh'] },
  { id: 'trace', icon: '🛰️', name: '#009 - Phân tích Traceroute', giver: 'Anh Sơn', loc: 'Trạm mạng ISP', reward: '+150 XP, +1,300 Coin, +1 Networking Skill', skill: 'networking',
    desc: 'Khách báo mạng chậm. Xác định đúng thứ tự 5 hop mà gói tin đi qua từ máy khách ra tới Internet.',
    steps: ['Đến Trạm mạng ISP', 'Bấm [E] vào bàn phân tích', 'Sắp xếp 5 hop đúng thứ tự', 'Nhấn HOÀN THÀNH'] },
  { id: 'boss', icon: '🔥', name: '#010 - ĐẠI SỰ CỐ (Ải cuối)', giver: 'Chị Lan', loc: 'Toàn thành phố', reward: '+300 XP, +3,000 Coin, TẤT CẢ kỹ năng +1', skill: null,
    desc: 'Sự cố tổng hợp toàn thành phố! 8 câu hỏi từ mọi lĩnh vực, 3 mạng, 100 giây. Đúng từ 6 câu để vượt ải cuối.',
    steps: ['Hoàn thành Ải 1 → Ải 9', 'Bấm [M] mở bảng nhiệm vụ', 'Chọn "#010 - ĐẠI SỰ CỐ"', 'Bấm "BẮT ĐẦU ĐẠI SỰ CỐ"', 'Vượt qua 8 câu trong 100 giây'] }
];

function renderMissions() {
  const listEl = document.getElementById('mission-list');
  const head = document.getElementById('mis-head');
  if (head) head.innerHTML = '📋 MISSION BOARD — ẢI ' + (stagesDone() + (currentStage() ? 1 : 0)) + '/' + STAGES.length + ' · Đã xong ' + stagesDone() + ' ải';
  listEl.innerHTML = '';
  MISSIONS.forEach(m => {
    const done = S.missionsDone[m.id];
    const lk = lockedBy(m.id);
    const no = stageIndexOf(m.id) + 1;
    const div = document.createElement('div');
    div.className = 'mission-item' + (done ? ' done' : '') + (lk ? ' locked' : '');
    div.innerHTML = `<b style="color:${done?'#22c55e':(lk?'#64748b':'#38bdf8')}; font-size:11px;">${lk?'🔒':m.icon} ${m.name.split(' - ')[0]}</b>
      <div style="font-size:10px; color:#94a3b8; margin-top:2px;">Ải ${no}/${STAGES.length} · ${m.giver}</div>
      <div style="font-size:10px; color:${done?'#22c55e':(lk?'#94a3b8':'#facc15')}; margin-top:4px;">${done?'✅ Hoàn thành':(lk?'🔒 Cần xong Ải '+stageIndexOf(m.id):'🔄 Chưa xong')}</div>`;
    div.onclick = () => {
      document.querySelectorAll('.mission-item').forEach(el => el.classList.remove('active'));
      div.classList.add('active');
      renderMissionDetail(m);
      beep(550, 'sine', 0.04);
    };
    listEl.appendChild(div);
  });
  listEl.firstChild.classList.add('active');
  const cur = currentStage();
  const first = cur ? MISSIONS.filter(m => m.id === cur.s.id)[0] : null;
  const activeItem = first ? listEl.children[MISSIONS.indexOf(first)] : listEl.firstChild;
  document.querySelectorAll('.mission-item').forEach(el => el.classList.remove('active'));
  activeItem.classList.add('active');
  renderMissionDetail(first || MISSIONS[0]);
}

function renderMissionDetail(m) {
  const done = S.missionsDone[m.id];
  const lk = lockedBy(m.id);
  const no = stageIndexOf(m.id) + 1;
  const stepsHtml = m.steps.map((s, i) => {
    const done_ = done ? true : (m.id === 'nat' && i < S.qStep - 1) || (m.id === 'pcBuild' && S.missionsDone.pcBuild) || false;
    return `<div style="margin:3px 0;">${done_ ? '✔' : '▫'} ${i+1}. ${s}</div>`;
  }).join('');
  document.getElementById('mission-detail').innerHTML = `
    <h3 style="color:var(--cyan); font-size:14px;">${m.name}</h3>
    <p style="color:#94a3b8; font-size:11px; margin:4px 0 10px 0;">Ải <b style="color:#fde047">${no}/${STAGES.length}</b> · Người giao: <b>${m.giver}</b> | Địa điểm: <b>${m.loc}</b></p>
    <div style="background:#090f1d; border-left:3px solid var(--yellow); padding:8px 12px; margin-bottom:12px; line-height:1.5; font-size:12px;">"${m.desc}"</div>
    ${lk ? `<div style="background:rgba(239,68,68,.12); border:1px solid rgba(239,68,68,.45); border-radius:8px; padding:9px 12px; margin-bottom:12px; font-size:11.5px; color:#fca5a5;">
      🔒 <b>ẢI CHƯA MỞ</b> — cần hoàn thành <b>Ải ${stageIndexOf(m.id)} · ${lk.name}</b> trước.</div>` : ''}
    <b>MỤC TIÊU:</b>
    <div style="margin:6px 0;">${stepsHtml}</div>
    <p style="margin-top:14px; color:var(--yellow);">🎁 Phần thưởng: ${m.reward}</p>
    <p style="margin-top:10px; color:${done?'var(--green)':(lk?'#64748b':'var(--red)')}; font-weight:bold; font-size:13px;">
      ${done ? '✅ ĐÃ HOÀN THÀNH' : (lk ? '🔒 CHƯA MỞ KHOÁ' : '🔄 ĐANG THỰC HIỆN')}
    </p>
    ${m.id === 'boss' ? `<button class="hud-btn ${lk ? '' : 'success'}" style="width:100%; justify-content:center; padding:12px; margin-top:14px; font-size:12.5px;"
        onclick="${lk ? `showToast('🔒 Cần hoàn thành Ải ${stageIndexOf(m.id)} — ${lk.name} trước!')` : 'openBoss()'}">
        ${lk ? '🔒 CHƯA MỞ ẢI CUỐI' : '🔥 BẮT ĐẦU ĐẠI SỰ CỐ'}</button>` : ''}`;
}

/* ============ INVENTORY ============ */
const items = [
  { i: '📟', n: 'Cable Tester', d: 'Kiểm tra 8 sợi dây mạng chuẩn T568A / T568B.' },
  { i: '🔌', n: 'Console Cable', d: 'Cáp Cisco RJ45 sang USB kết nối cổng quản trị Console.' },
  { i: '💻', n: 'ThinkPad Laptop', d: 'Cài sẵn PuTTY, Wireshark và Packet Tracer.' },
  { i: '✂️', n: 'Kìm Bấm Mạng', d: 'Kìm bấm hạt mạng RJ45 Cat6.' },
  { i: '📦', n: 'Hộp Hạt RJ45', d: 'Hạt mạng Cat6 bọc kim chống nhiễu.' },
  { i: '🖲️', n: 'Module SFP+', d: 'Transceiver quang 10Gbps kết nối Uplink.' },
  { i: '📜', n: 'Cheatsheet', d: 'Bảng chia IP Subnet VLSM & CIDR.' },
  { i: '💾', n: 'USB IOS Boot', d: 'USB chứa file IOS khôi phục khi lỗi rommon.' }
];
function openInventory() {
  closeAll();
  const b = document.getElementById('inv-box'); b.innerHTML = '';
  items.forEach((it, idx) => {
    const sl = document.createElement('div');
    sl.className = `slot ${idx === 0 ? 'active' : ''}`;
    sl.innerHTML = `<span style="font-size:22px;">${it.i}</span><span style="font-size:9px; color:#94a3b8; margin-top:2px; text-align:center;">${it.n}</span>`;
    sl.onclick = () => {
      document.querySelectorAll('.slot').forEach(s => s.classList.remove('active'));
      sl.classList.add('active');
      document.getElementById('item-title').innerText = it.n;
      document.getElementById('item-desc').innerText = it.d;
      beep(550, 'sine', 0.04);
    };
    b.appendChild(sl);
  });
  document.getElementById('inv-modal').style.display = 'flex';
  syncHUD();
  beep(500);
}

/* ============ CLI ============ */
const tIn = document.getElementById('term-in'), tScr = document.getElementById('term-screen');
function logCLI(t) { tScr.innerText += "\n" + t; tScr.scrollTop = tScr.scrollHeight; beep(520, 'sine', 0.025, 0.02); }

tIn.onkeydown = e => {
  if (e.key === 'Enter') {
    const c = tIn.value.trim(); tIn.value = '';
    logCLI("R1# " + c);
    const low = c.toLowerCase();
    if (low === 'help') logCLI("Lệnh: show run | ping 8.8.8.8 | exit\nSửa: ip nat inside source list 1 interface g0/1 overload");
    else if (low === 'show run') logCLI(
`interface g0/0
 ip address 192.168.10.1 255.255.255.0
 ip nat inside
!
interface g0/1
 ip address 203.0.113.2 255.255.255.252
 ip nat outside
!
access-list 1 permit 192.168.10.0 0.0.0.255
${S.isFixed ? 'ip nat inside source list 1 interface g0/1 overload' : '! [LỖI]: Chưa nạp NAT Overload!'}`);
    else if (low.includes('overload') || low === 'fix nat') quickFixNAT();
    else if (low === 'ping 8.8.8.8') runPingTest();
    else if (low === 'exit') closeAll();
    else logCLI("% Lệnh không nhận diện. Gõ 'help'.");
  }
};

function quickFixNAT() {
  S.isFixed = true; S.qStep = Math.max(S.qStep, 3);
  const c3 = document.getElementById('chk3'); if (c3) c3.innerHTML = '✔ 3. Đã nạp NAT Overload';
  document.getElementById('w-wan').className = 'wire green';
  document.getElementById('flow-status').innerText = 'ĐÃ SỬA XONG (READY)';
  document.getElementById('flow-status').style.color = '#22c55e';
  logCLI("[SUCCESS] Đã nạp: ip nat inside source list 1 interface g0/1 overload");
  logCLI("NAT Table đã kích hoạt. Chạy test Ping!");
  beep(700, 'triangle', 0.15, 0.04);
}

function runPingTest() {
  logCLI("Sending 5, 100-byte ICMP Echos to 8.8.8.8:");
  const d1 = document.getElementById('d1'), d2 = document.getElementById('d2'), d3 = document.getElementById('d3');
  d1.style.display = 'block'; d1.style.left = '0%';
  let step = 0;
  const a = setInterval(() => {
    step++;
    if (step <= 10) d1.style.left = (step * 10) + '%';
    else if (step <= 20) { d1.style.display = 'none'; d2.style.display = 'block'; d2.style.left = ((step - 10) * 10) + '%'; }
    else if (step <= 30) { d2.style.display = 'none'; d3.style.display = 'block'; d3.style.left = ((step - 20) * 10) + '%'; }
    else {
      clearInterval(a); d3.style.display = 'none';
      if (S.isFixed) {
        logCLI("!!!!!\nSuccess rate is 100 percent (5/5), RTT min/avg/max = 12/22/35 ms");
        document.getElementById('ping-res').innerText = '✔ Ping 8.8.8.8 ... OK (22ms)';
        document.getElementById('ping-res').style.color = '#22c55e';
        document.getElementById('ping-note').innerText = '👉 Đã thông mạng! Quay lại báo cáo Chị Lan.';
        const c4 = document.getElementById('chk4'); if (c4) c4.innerHTML = '✔ 4. Ping Internet OK';
        S.qStep = Math.max(S.qStep, 4);
        beep(880, 'triangle', 0.2, 0.045);
      } else {
        logCLI(".....\nSuccess rate is 0 percent (0/5)\nLỗi: Request timed out do thiếu NAT Overload!");
        beep(160, 'sawtooth', 0.25, 0.04);
      }
    }
  }, 40);
}

/* ====================================================
   🛠️ MINI-GAME 1: PC BUILD
   ==================================================== */
const PC_PARTS = [
  { id: 'psu',       icon: '🔌', name: 'Bộ nguồn PSU',       hint: 'Nguồn cấp điện cho toàn bộ hệ thống - phải lắp đầu tiên vào case.' },
  { id: 'mobo',      icon: '🟩', name: 'Bo mạch chủ',        hint: 'Nền tảng gắn mọi linh kiện khác lên trên.' },
  { id: 'cpu',       icon: '🧠', name: 'CPU',                hint: 'Bộ xử lý - cắm vào socket trên mainboard.' },
  { id: 'paste',     icon: '🧴', name: 'Keo tản nhiệt',      hint: 'Bôi 1 hạt đậu lên mặt CPU trước khi gắn tản nhiệt.' },
  { id: 'cooler',    icon: '❄️', name: 'Tản nhiệt CPU',      hint: 'Gắn lên CPU sau khi bôi keo.' },
  { id: 'ram',       icon: '🎞️', name: 'RAM (2 thanh)',     hint: 'Cắm vào khe DIMM A2 + B2 để chạy dual-channel.' },
  { id: 'gpu',       icon: '🎮', name: 'Card đồ họa GPU',    hint: 'Cắm vào khe PCIe x16, khóa chốt lại.' },
  { id: 'storage',   icon: '💾', name: 'SSD NVMe',           hint: 'Cắm vào khe M.2, vít chặt lại.' }
];

let pcState = { placed: [], step: 0 };

function openPCBuild() {
  closeAll();
  resetPCBuild();
  document.getElementById('pc-modal').style.display = 'flex';
  beep(600);
}

function resetPCBuild() {
  pcState = { placed: [], step: 0 };
  renderPCBuild();
}

function renderPCBuild() {
  const slotsEl = document.getElementById('pc-slots');
  slotsEl.innerHTML = '';
  PC_PARTS.forEach((p, i) => {
    const placed = pcState.placed[i];
    const isTarget = (i === pcState.step) && !placed;
    const div = document.createElement('div');
    div.className = 'pc-slot' + (placed ? ' filled' : '') + (isTarget ? ' target' : '');
    div.innerHTML = `<span class="num">${i+1}</span>
      ${placed ? `<span class="icon">${p.icon}</span><span class="name">${p.name}</span>` : '<span class="icon" style="opacity:0.3;">❓</span><span class="name" style="color:#475569;">Trống</span>'}`;
    slotsEl.appendChild(div);
  });

  const partsEl = document.getElementById('pc-parts');
  partsEl.innerHTML = '';
  const shuffled = [...PC_PARTS].map((p, i) => ({ p, i })).sort(() => Math.random() - 0.5);
  shuffled.forEach(({ p, i }) => {
    const used = pcState.placed[i];
    const div = document.createElement('div');
    div.className = 'pc-part' + (used ? ' used' : '');
    div.innerHTML = `<span class="icon">${p.icon}</span><span class="name">${p.name}</span>`;
    div.onclick = () => clickPCPart(i);
    partsEl.appendChild(div);
  });

  const pct = (pcState.placed.filter(Boolean).length / 8) * 100;
  document.getElementById('pc-bar').style.width = pct + '%';
  document.getElementById('pc-count').innerText = `${pcState.placed.filter(Boolean).length}/8`;

  const hintEl = document.getElementById('pc-hint');
  if (pcState.step < 8) hintEl.innerHTML = `💡 <b>Bước ${pcState.step+1}/8:</b> ${PC_PARTS[pcState.step].hint}`;
  else hintEl.innerHTML = '✅ Đã lắp xong! Nhấn HOÀN THÀNH để kết thúc.';

  document.getElementById('pc-finish-btn').disabled = pcState.placed.filter(Boolean).length !== 8;
}

function clickPCPart(idx) {
  if (pcState.placed[idx]) { beep(200, 'square', 0.1, 0.03); return; }
  if (idx === pcState.step) {
    // correct
    pcState.placed[idx] = true;
    pcState.step++;
    beep(660, 'sine', 0.1, 0.05);
    chord([660, 880]);
    renderPCBuild();
    if (pcState.step === 8) {
      setTimeout(() => { chord([660, 880, 1100, 1320]); showToast('🎉 Lắp ráp hoàn tất!'); }, 200);
    }
  } else {
    // wrong
    const slot = document.querySelectorAll('.pc-slot')[pcState.step];
    if (slot) { slot.classList.add('error'); setTimeout(() => slot.classList.remove('error'), 400); }
    beep(160, 'sawtooth', 0.2, 0.04);
    showToast(`❌ Sai thứ tự! Cần lắp "${PC_PARTS[pcState.step].name}" trước.`);
  }
}

function pcBuildFinish() {
  if (pcState.placed.filter(Boolean).length !== 8) return;
  if (S.missionsDone.pcBuild) {
    showToast('Bạn đã hoàn thành nhiệm vụ này rồi!');
    closeAll(); return;
  }
  S.missionsDone.pcBuild = true;
  S.skills.hardware = Math.min(5, S.skills.hardware + 1);
  addXP(150); addCoin(1500);
  closeAll();
  setTimeout(() => showDlg("Chị Hương", "IT Support Lead",
    `🎉 Xuất sắc! Em đã lắp ráp hoàn chỉnh 1 workstation đúng chuẩn kỹ thuật!\n🎁 Nhận: <b>+150 EXP | +1,500 Coin | Hardware Skill +1</b>`), 200);
}

/* ====================================================
   🔨 MINI-GAME 2: CABLE CRIMPING T568B
   ==================================================== */
const T568B = [
  { name: 'Trắng-Cam',      main: '#f59e0b', stripe: '#ffffff' },
  { name: 'Cam',            main: '#f59e0b', stripe: null },
  { name: 'Trắng-Xanh lá',  main: '#16a34a', stripe: '#ffffff' },
  { name: 'Xanh dương',     main: '#0284c7', stripe: null },
  { name: 'Trắng-Xanh dương', main: '#0284c7', stripe: '#ffffff' },
  { name: 'Xanh lá',        main: '#16a34a', stripe: null },
  { name: 'Trắng-Nâu',      main: '#78350f', stripe: '#ffffff' },
  { name: 'Nâu',            main: '#78350f', stripe: null }
];

let crimpState = { pins: Array(8).fill(null), nextPin: 0, selectedWire: null };

function openCrimp() {
  closeAll();
  resetCrimp();
  document.getElementById('crimp-modal').style.display = 'flex';
  beep(600);
}

function resetCrimp() {
  crimpState = { pins: Array(8).fill(null), nextPin: 0, selectedWire: null };
  renderCrimp();
}

function wireBG(w) {
  if (w.stripe) return `repeating-linear-gradient(90deg, ${w.main} 0 6px, ${w.stripe} 6px 12px)`;
  return w.main;
}

function renderCrimp() {
  const pinsEl = document.getElementById('crimp-pins');
  pinsEl.innerHTML = '';
  for (let i = 0; i < 8; i++) {
    const pin = document.createElement('div');
    pin.className = 'crimp-pin';
    const w = crimpState.pins[i];
    const isTarget = (i === crimpState.nextPin) && !w;
    if (isTarget) pin.style.borderColor = '#facc15';
    if (w) pin.classList.add('correct');
    pin.innerHTML = `<span class="pin-num">PIN ${i+1}</span>
      ${w ? `<div class="wire-in" style="background:${wireBG(w)};"></div>` : ''}`;
    pin.onclick = () => clickPin(i);
    pinsEl.appendChild(pin);
  }

  const colorsEl = document.getElementById('crimp-colors');
  colorsEl.innerHTML = '<div style="color:#94a3b8; font-size:11px; font-weight:bold; margin-bottom:4px;">🎨 CHỌN MÀU DÂY:</div>';
  T568B.forEach((w, i) => {
    const used = crimpState.pins.some(p => p && p.name === w.name);
    const div = document.createElement('div');
    div.className = 'crimp-wire' + (used ? ' used' : '');
    div.style.background = wireBG(w);
    div.style.color = (w.main === '#ffffff' || w.name.includes('Trắng')) ? '#000' : '#fff';
    div.innerHTML = `<span style="background:${w.main}; width:14px; height:14px; border-radius:3px; border:1px solid #000; display:inline-block; ${w.stripe ? 'background-image: repeating-linear-gradient(90deg, #fff 0 3px, transparent 3px 6px);' : ''}"></span> ${w.name}`;
    div.onclick = () => selectWire(w);
    colorsEl.appendChild(div);
  });

  const pct = (crimpState.pins.filter(Boolean).length / 8) * 100;
  document.getElementById('crimp-bar').style.width = pct + '%';
  document.getElementById('crimp-count').innerText = `${crimpState.pins.filter(Boolean).length}/8`;
  document.getElementById('crimp-finish-btn').disabled = crimpState.pins.filter(Boolean).length !== 8;

  const refEl = document.getElementById('crimp-ref-list');
  refEl.innerHTML = T568B.map((w, i) => `<div>${i+1}. ${w.name}</div>`).join('');

  const hintEl = document.getElementById('crimp-hint');
  if (crimpState.selectedWire) hintEl.innerHTML = `🎯 Đã chọn <b>${crimpState.selectedWire.name}</b>. Giờ click vào PIN ${crimpState.nextPin+1}.`;
  else if (crimpState.nextPin < 8) hintEl.innerHTML = `💡 Bước ${crimpState.nextPin+1}/8: Chọn dây cho <b>PIN ${crimpState.nextPin+1}</b>. Gợi ý: <b>${T568B[crimpState.nextPin].name}</b>.`;
  else hintEl.innerHTML = '✅ Đã bấm xong! Nhấn HOÀN THÀNH.';
}

function selectWire(w) {
  if (crimpState.pins.some(p => p && p.name === w.name)) return;
  crimpState.selectedWire = w;
  beep(660, 'sine', 0.06, 0.03);
  renderCrimp();
}

function clickPin(i) {
  if (crimpState.pins[i]) return;
  if (i !== crimpState.nextPin) {
    document.querySelectorAll('.crimp-pin')[i].classList.add('wrong');
    setTimeout(() => document.querySelectorAll('.crimp-pin')[i].classList.remove('wrong'), 400);
    beep(160, 'sawtooth', 0.15, 0.03);
    return;
  }
  if (!crimpState.selectedWire) {
    showToast('⚠️ Hãy chọn 1 màu dây ở cột bên phải trước!');
    beep(300, 'square', 0.1, 0.03);
    return;
  }
  const expected = T568B[crimpState.nextPin];
  if (crimpState.selectedWire.name !== expected.name) {
    const pin = document.querySelectorAll('.crimp-pin')[i];
    pin.classList.add('wrong');
    setTimeout(() => pin.classList.remove('wrong'), 400);
    showToast(`❌ Sai! PIN ${i+1} phải là "${expected.name}".`);
    beep(160, 'sawtooth', 0.2, 0.04);
    return;
  }
  // correct
  crimpState.pins[i] = crimpState.selectedWire;
  crimpState.nextPin++;
  crimpState.selectedWire = null;
  beep(880, 'sine', 0.08, 0.04);
  renderCrimp();
  if (crimpState.nextPin === 8) setTimeout(() => chord([660, 880, 1100]), 150);
}

function crimpFinish() {
  if (crimpState.pins.filter(Boolean).length !== 8) return;
  if (S.missionsDone.crimp) { showToast('Bạn đã hoàn thành nhiệm vụ này rồi!'); closeAll(); return; }
  S.missionsDone.crimp = true;
  S.skills.crimping = Math.min(5, S.skills.crimping + 1);
  addXP(120); addCoin(800);
  closeAll();
  setTimeout(() => showDlg("Chị Hương", "IT Support Lead",
    `🎉 Chuẩn luôn! Sợi cáp T568B của em đã đạt chuẩn quốc tế!\n🎁 Nhận: <b>+120 EXP | +800 Coin | Crimping Skill +1</b>`), 200);
}

/* ====================================================
   🩺 MINI-GAME 3: HARDWARE DIAGNOSTICS
   ==================================================== */
const DIAG_STEPS = [
  { id: 0, text: 'Kiểm tra dây nguồn có cắm chặt vào ổ điện và case không?', log: '> [OK] Dây nguồn đã cắm chặt.' },
  { id: 1, text: 'Kiểm tra công tắc I/O trên PSU đang ở vị trí I (ON)?', log: '> [OK] Công tắc PSU đang ở vị trí I (ON).' },
  { id: 2, text: 'Kiểm tra dây 24-pin đã cắm vào mainboard chưa?', log: '> [!!] Dây 24-pin bị lỏng! Đã cắm lại.' },
  { id: 3, text: 'Kiểm tra dây 8-pin CPU đã cắm vào mainboard chưa?', log: '> [OK] Dây 8-pin CPU đã cắm đúng.' },
  { id: 4, text: 'Kiểm tra nút nguồn trên case có bị kẹt không?', log: '> [OK] Nút nguồn hoạt động bình thường.' },
  { id: 5, text: 'Test PSU bằng Paperclip Test (kẹp giấy) để xác minh PSU sống.', log: '> [OK] PSU quạt quay → PSU còn hoạt động.' }
];

let diagState = { done: [], nextStep: 0 };

function openDiag() {
  closeAll();
  resetDiag();
  document.getElementById('diag-modal').style.display = 'flex';
  beep(600);
}

function resetDiag() {
  diagState = { done: [], nextStep: 0 };
  renderDiag();
}

function renderDiag() {
  const el = document.getElementById('diag-steps');
  el.innerHTML = '';
  const shuffled = [...DIAG_STEPS].sort(() => Math.random() - 0.5);
  shuffled.forEach(s => {
    const done = diagState.done.includes(s.id);
    const div = document.createElement('div');
    div.className = 'diag-step' + (done ? ' done' : '');
    div.innerHTML = `<div class="step-num">${done ? '✓' : '?'}</div><div>${s.text}</div>`;
    div.onclick = () => clickDiagStep(s.id, div);
    el.appendChild(div);
  });
  const pct = (diagState.done.length / 6) * 100;
  document.getElementById('diag-bar').style.width = pct + '%';
  document.getElementById('diag-count').innerText = `${diagState.done.length}/6`;
  document.getElementById('diag-finish-btn').disabled = diagState.done.length !== 6;
}

function clickDiagStep(id, div) {
  if (diagState.done.includes(id)) return;
  const expectedNext = diagState.nextStep;
  if (id !== expectedNext) {
    div.classList.add('wrong');
    setTimeout(() => div.classList.remove('wrong'), 400);
    document.getElementById('diag-log').innerText += `\n> [X] Sai thứ tự! Bước ${expectedNext+1} mới đúng.`;
    document.getElementById('diag-log').scrollTop = 9999;
    beep(160, 'sawtooth', 0.15, 0.03);
    return;
  }
  diagState.done.push(id);
  diagState.nextStep++;
  document.getElementById('diag-log').innerText += `\n${DIAG_STEPS[id].log}`;
  document.getElementById('diag-log').scrollTop = 9999;
  beep(660, 'sine', 0.08, 0.04);
  renderDiag();
  if (diagState.done.length === 6) {
    document.getElementById('diag-log').innerText += `\n> ✅ [DONE] Dây 24-pin lỏng là nguyên nhân chính → đã fix!`;
    setTimeout(() => chord([660, 880, 1100, 1320]), 300);
  }
}

function diagFinish() {
  if (diagState.done.length !== 6) return;
  if (S.missionsDone.diag) { showToast('Bạn đã hoàn thành nhiệm vụ này rồi!'); closeAll(); return; }
  S.missionsDone.diag = true;
  S.skills.troubleshooting = Math.min(5, S.skills.troubleshooting + 1);
  addXP(180); addCoin(1200);
  closeAll();
  setTimeout(() => showDlg("Chị Hương", "IT Support Lead",
    `🎉 Giỏi lắm! Em đã chẩn đoán đúng nguyên nhân (dây 24-pin lỏng) và sửa xong!\n🎁 Nhận: <b>+180 EXP | +1,200 Coin | Troubleshooting Skill +1</b>`), 200);
}

/* ====================================================
   🏁 HỆ THỐNG ẢI (STAGE) — MỞ KHOÁ DẦN THEO TIẾN TRÌNH
   ==================================================== */
const STAGES = [
  { id: 'nat',      icon: '🌐', name: 'Sự cố mạng VP Kế toán',    bld: 'OFFICE' },
  { id: 'pcBuild',  icon: '🛠️', name: 'Lắp ráp Workstation',       bld: 'HARDWARE' },
  { id: 'crimp',    icon: '🔨', name: 'Bấm cáp mạng T568B',        bld: 'HARDWARE' },
  { id: 'diag',     icon: '🩺', name: 'Sửa PC không lên nguồn',    bld: 'HARDWARE' },
  { id: 'quiz',     icon: '🎓', name: 'Thi thử chứng chỉ CCNA',    bld: 'ACADEMY' },
  { id: 'helpdesk', icon: '🎫', name: 'Phân loại ticket Helpdesk', bld: 'IT' },
  { id: 'patch',    icon: '🔌', name: 'Đấu cáp Patch Panel',       bld: 'DC' },
  { id: 'wifi',     icon: '📶', name: 'Chống nhiễu sóng Wifi',     bld: 'SALES' },
  { id: 'trace',    icon: '🛰️', name: 'Phân tích Traceroute',      bld: 'ISP' },
  { id: 'boss',     icon: '🔥', name: 'ĐẠI SỰ CỐ — Đêm trực chiến', bld: 'OFFICE', boss: true }
];
const BLD_NAME = {
  OFFICE: 'VP Kế toán', HARDWARE: 'Lab Phần cứng', ACADEMY: 'Học viện CCNA',
  IT: 'Trụ sở IT', DC: 'Data Center', SALES: 'VP Kinh doanh', ISP: 'Trạm mạng ISP'
};
const RANKS = [
  { lv: 1,  title: 'IT Support Intern' },
  { lv: 3,  title: 'Helpdesk Staff' },
  { lv: 5,  title: 'Junior Network Engineer' },
  { lv: 7,  title: 'Network Engineer' },
  { lv: 9,  title: 'Senior Network Engineer' },
  { lv: 12, title: 'Network Architect' },
  { lv: 15, title: 'CCIE — Network Expert' }
];
function rankFor(lv) { let t = RANKS[0].title; RANKS.forEach(r => { if (lv >= r.lv) t = r.title; }); return t; }

function stageIndexOf(mid) {
  for (let i = 0; i < STAGES.length; i++) if (STAGES[i].id === mid) return i;
  return -1;
}
function stageUnlocked(i) { return i <= 0 || !!S.missionsDone[STAGES[i - 1].id]; }
// Trả về ải đang chặn (nếu có) của 1 nhiệm vụ
function lockedBy(mid) {
  const i = stageIndexOf(mid);
  if (i <= 0) return null;
  return S.missionsDone[STAGES[i - 1].id] ? null : STAGES[i - 1];
}
function stagesOfBuilding(bld) {
  const out = [];
  STAGES.forEach((s, i) => { if (s.bld === bld) out.push(i); });
  return out;
}
function buildingOpen(bld) {
  const idx = stagesOfBuilding(bld);
  return idx.length === 0 || idx.some(i => stageUnlocked(i));
}
function buildingLock(bld) {
  if (buildingOpen(bld)) return null;   // chỉ cần 1 ải của toà đã mở là vào được
  const idx = stagesOfBuilding(bld);
  for (const i of idx) {
    if (!stageUnlocked(i)) return { no: i + 1, stage: STAGES[i], need: STAGES[i - 1] };
  }
  return null;
}
function currentStage() {
  for (let i = 0; i < STAGES.length; i++) if (!S.missionsDone[STAGES[i].id]) return { i, s: STAGES[i] };
  return null;
}
function stagesDone() { return STAGES.filter(s => S.missionsDone[s.id]).length; }
function gateMission(mid, fn) {
  const lk = lockedBy(mid);
  if (lk) {
    showToast('🔒 Cần hoàn thành Ải ' + (stageIndexOf(mid)) + ' — ' + lk.name + ' trước!');
    beep(200, 'square', 0.16, 0.035);
    return false;
  }
  fn();
  return true;
}

/* ==================== BANNER ==================== */
var bannerTimer = null;
function showBanner(top, main, sub, cls) {
  const el = document.getElementById('banner');
  if (!el) return;
  document.getElementById('b-top').innerText = top;
  document.getElementById('b-main').innerHTML = main;
  document.getElementById('b-sub').innerHTML = sub || '';
  el.className = 'show' + (cls ? ' ' + cls : '');
  beep(880, 'triangle', 0.14, 0.045);
  clearTimeout(bannerTimer);
  bannerTimer = setTimeout(() => { el.className = ''; }, 3200);
}
function announceStage(mid) {
  const i = stageIndexOf(mid);
  const nx = STAGES[i + 1];
  const done = stagesDone();
  updateQuestHUD();
  if (nx) {
    const sub = nx.boss
      ? '🔓 <b>MỞ KHOÁ ẢI CUỐI</b> · Bấm <b>M</b> để bắt đầu Đại Sự Cố'
      : '🔓 <b>MỞ KHOÁ ẢI ' + (i + 2) + '</b> · 📍 ' + (BLD_NAME[nx.bld] || '');
    showBanner('ẢI ' + (i + 1) + '/' + STAGES.length + ' HOÀN THÀNH', nx.icon + ' ' + nx.name, sub + '  ·  (' + done + '/' + STAGES.length + ' ải)', 'green');
  } else {
    showBanner('HOÀN THÀNH TOÀN BỘ', '🏆 ' + STAGES.length + '/' + STAGES.length + ' ẢI', 'Bạn đã cứu cả Network City — ' + S.title + '!', 'violet');
  }
}
function updateQuestHUD() {
  const qn = document.getElementById('q-num');
  if (!qn) return;
  document.getElementById('q-total').innerText = STAGES.length;
  const cur = currentStage();
  const qnm = document.getElementById('q-name');
  const ql = document.getElementById('q-loc');
  if (!cur) {
    qn.innerText = STAGES.length;
    qnm.innerHTML = '🏆 Đã vượt toàn bộ ải';
    ql.innerText = 'Network City';
    return;
  }
  qn.innerText = cur.i + 1;
  qnm.innerHTML = cur.s.icon + ' ' + cur.s.name;
  ql.innerText = cur.s.boss ? 'Bấm M để bắt đầu' : (BLD_NAME[cur.s.bld] || 'Thành phố');
}

/* ==================== LƯU / TẢI TIẾN TRÌNH ==================== */
const SAVE_KEY = 'network_city_it_support_rpg_v1';
function saveGame() {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify({
      v: 1, level: S.level, xp: S.xp, xpMax: S.xpMax, coin: S.coin, title: S.title,
      skills: S.skills, missionsDone: S.missionsDone, qStep: S.qStep, isFixed: S.isFixed
    }));
  } catch (e) { /* trình duyệt chặn localStorage (file://) → bỏ qua */ }
}
function loadGame() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return false;
    const d = JSON.parse(raw);
    if (!d || typeof d !== 'object') return false;
    ['level', 'xp', 'xpMax', 'coin', 'title', 'qStep', 'isFixed'].forEach(k => {
      if (d[k] !== undefined && d[k] !== null) S[k] = d[k];
    });
    if (d.skills) Object.keys(S.skills).forEach(k => { if (typeof d.skills[k] === 'number') S.skills[k] = d.skills[k]; });
    if (d.missionsDone) Object.keys(S.missionsDone).forEach(k => { S.missionsDone[k] = !!d.missionsDone[k]; });
    if (!S.title) S.title = rankFor(S.level);
    return true;
  } catch (e) { return false; }
}
function resetGame() {
  const xacNhan = confirm("⚠️ CẢNH BÁO:\nBạn có chắc chắn muốn xóa toàn bộ tiến trình (Ải, Cấp độ, Coin, Kỹ năng) để chơi lại từ đầu không?");
  if (xacNhan) {
    try {
      localStorage.removeItem(SAVE_KEY);
    } catch (e) {}
    location.reload();
  }
}
window.addEventListener('beforeunload', saveGame);
document.addEventListener('visibilitychange', () => { if (document.hidden) saveGame(); });

/* ====================================================
   🔥 ẢI CUỐI: ĐẠI SỰ CỐ (BOSS)
   ==================================================== */
const BOSS_Q = [
  { tag: 'NETWORK', q: 'Máy kế toán ping được gateway nhưng KHÔNG ra được Internet. Lỗi nằm ở đâu?',
    a: ['Đứt cáp mạng LAN', 'Thiếu NAT Overload trên router', 'Hỏng card mạng', 'Sai mật khẩu wifi'], c: 1 },
  { tag: 'HELPDESK', q: 'Khách báo máy in không in được, đèn báo lỗi nháy đỏ liên tục. Xếp vào nhóm nào?',
    a: ['Network', 'Hardware', 'Software', 'Account'], c: 1 },
  { tag: 'DATA CENTER', q: 'Theo sơ đồ đấu cáp, SRV-DB01 phải nối vào cổng switch nào?',
    a: ['Gi0/1', 'Gi0/2', 'Gi0/4', 'Gi0/9'], c: 2 },
  { tag: 'WIRELESS', q: 'AP-01 đang phát ở kênh 1. Chọn kênh nào cho AP-02 để KHÔNG chồng lấn?',
    a: ['Kênh 2', 'Kênh 4', 'Kênh 6', 'Kênh 1'], c: 2 },
  { tag: 'ISP', q: 'Trong kết quả traceroute, hop nào đi NGAY SAU "ISP BRAS"?',
    a: ['PC của bạn', 'Router nhà', 'Core Router ISP', 'DNS Google'], c: 2 },
  { tag: 'CCNA', q: 'Subnet /27 có bao nhiêu địa chỉ host sử dụng được?',
    a: ['30', '32', '14', '62'], c: 0 },
  { tag: 'NETWORK', q: 'Lệnh nào dùng để kiểm tra bảng NAT đang hoạt động trên Cisco IOS?',
    a: ['show ip nat translations', 'show arp', 'show vlan brief', 'show version'], c: 0 },
  { tag: 'HARDWARE', q: 'Ổ cứng kêu lạch cạch, máy khởi động rất chậm. Xử lý đúng nhất là gì?',
    a: ['Cài lại Windows ngay', 'Sao lưu dữ liệu rồi thay ổ cứng', 'Tăng thêm RAM', 'Đổi mật khẩu user'], c: 1 },
  { tag: 'CCNA', q: 'Thiết bị nào nối 2 mạng IP khác nhau và chọn đường đi cho gói tin?',
    a: ['Switch Layer 2', 'Hub', 'Router', 'Access Point'], c: 2 },
  { tag: 'WIRELESS', q: 'Wifi yếu ở phòng họp trong khi AP đặt tận sảnh. Cách xử lý hợp lý nhất?',
    a: ['Đổi mật khẩu wifi', 'Thêm AP hoặc chỉnh lại vị trí/kênh', 'Đổi tên SSID', 'Tắt băng tần 5GHz'], c: 1 },
  { tag: 'CCNA', q: 'Cổng (port) mặc định của SSH là bao nhiêu?',
    a: ['21', '22', '23', '443'], c: 1 },
  { tag: 'WIRELESS', q: 'Hai Access Point cùng phát trên kênh 6 sẽ gây ra hiện tượng gì?',
    a: ['Không ảnh hưởng gì', 'Nhiễu sóng, mạng chập chờn', 'Tăng gấp đôi tốc độ', 'AP tự đổi kênh'], c: 1 }
];
var bossTimer = null;
var bossState = { qs: [], i: 0, score: 0, hp: 3, time: 100, locked: false, over: false };

function openBoss() {
  const cur = currentStage();
  if (cur && cur.s.id !== 'boss') {
    showToast('🔒 Cần hoàn thành Ải ' + (cur.i + 1) + ' — ' + cur.s.name + ' trước!');
    beep(200, 'square', 0.16, 0.035);
    return;
  }
  closeAll();
  document.getElementById('boss-modal').style.display = 'flex';
  resetBoss();
  beep(240, 'sawtooth', 0.3, 0.05);
}
function resetBoss() {
  if (bossTimer) { clearInterval(bossTimer); bossTimer = null; }
  bossState = {
    qs: BOSS_Q.slice().sort(() => Math.random() - 0.5).slice(0, 8),
    i: 0, score: 0, hp: 3, time: 100, locked: false, over: false
  };
  const tm = document.getElementById('boss-time');
  tm.innerText = bossState.time; tm.className = 'boss-timer';
  renderBoss();
  bossTimer = setInterval(bossTick, 1000);
}
function bossTick() {
  if (bossState.over || bossState.i >= bossState.qs.length) {
    if (bossTimer) { clearInterval(bossTimer); bossTimer = null; }
    return;
  }
  bossState.time--;
  const tm = document.getElementById('boss-time');
  tm.innerText = Math.max(0, bossState.time);
  tm.className = 'boss-timer' + (bossState.time <= 20 ? ' low' : '');
  if (bossState.time <= 0) {
    bossState.over = true;
    if (bossTimer) { clearInterval(bossTimer); bossTimer = null; }
    renderBoss();
  }
}
function renderBoss() {
  const st = bossState;
  const body = document.getElementById('boss-body');
  document.getElementById('boss-hearts').innerText = '❤️'.repeat(Math.max(0, st.hp)) + '🖤'.repeat(Math.max(0, 3 - st.hp));
  const bar = document.getElementById('boss-bar'), cnt = document.getElementById('boss-count'), fin = document.getElementById('boss-finish-btn');
  if (st.i >= st.qs.length || st.over) {
    const pass = st.score >= 6 && st.hp > 0;
    const why = st.hp <= 0 ? 'HẾT MẠNG — TRƯỢT ẢI' : (st.time <= 0 ? 'HẾT THỜI GIAN' : (pass ? 'VƯỢT ẢI CUỐI THÀNH CÔNG!' : 'CHƯA ĐỦ ĐIỂM — CẦN 6/8'));
    body.innerHTML = `<div class="quiz-result">
      <div style="font-size:44px;">${pass ? '🏆' : '💥'}</div>
      <div class="quiz-score">${st.score}/${st.qs.length}</div>
      <div style="margin-top:10px; font-size:13px; font-weight:700; color:${pass ? '#4ade80' : '#fca5a5'};">${why}</div>
      <div style="margin-top:6px; font-size:11px; color:#93a4bd;">${pass ? 'Bấm "VƯỢT ẢI CUỐI" để nhận thưởng.' : 'Bấm "LÀM LẠI" để thử lại — bạn đã hiểu vấn đề ở đâu rồi.'}</div>
    </div>`;
    bar.style.width = '100%';
    cnt.innerText = st.score + '/' + st.qs.length;
    fin.disabled = !pass;
    return;
  }
  const q = st.qs[st.i];
  body.innerHTML = `<div class="boss-tag">${q.tag}</div>
    <div class="boss-q">Câu ${st.i + 1}: ${q.q}</div>` +
    q.a.map((t, k) => `<div class="boss-opt" onclick="answerBoss(${k})">
        <span class="hop-num">${String.fromCharCode(65 + k)}</span><span>${t}</span></div>`).join('');
  bar.style.width = (st.i / st.qs.length * 100) + '%';
  cnt.innerText = st.i + '/' + st.qs.length;
  fin.disabled = true;
  document.getElementById('boss-hint').innerHTML = '💡 Sự cố #' + (st.i + 1) + ' — chọn phương án xử lý đúng nhất.';
}
function answerBoss(k) {
  const st = bossState;
  if (st.locked || st.over || st.i >= st.qs.length) return;
  st.locked = true;
  const q = st.qs[st.i];
  const opts = document.querySelectorAll('#boss-body .boss-opt');
  if (opts[q.c]) opts[q.c].classList.add('correct');
  if (k === q.c) {
    st.score++;
    beep(880, 'sine', 0.09, 0.04);
  } else {
    st.hp--;
    if (opts[k]) opts[k].classList.add('wrong');
    beep(160, 'sawtooth', 0.24, 0.045);
    if (st.hp <= 0) st.over = true;
  }
  document.getElementById('boss-hearts').innerText = '❤️'.repeat(Math.max(0, st.hp)) + '🖤'.repeat(Math.max(0, 3 - st.hp));
  setTimeout(bossNext, 950);
}
function bossNext() {
  bossState.i++;
  bossState.locked = false;
  renderBoss();
}
function bossFinish() {
  if (bossState.score < 6 || bossState.hp <= 0) { showToast('⚠️ Cần đúng ít nhất 6/8 câu để vượt ải cuối!'); return; }
  if (bossTimer) { clearInterval(bossTimer); bossTimer = null; }
  const ok = finishMission('boss', 300, 3000, null, 'Chị Lan', 'Điều phối sự cố',
    `🔥 <b>ĐẠI SỰ CỐ ĐÃ ĐƯỢC XỬ LÝ!</b>\nEm xử lý ${bossState.score}/8 sự cố, cả thành phố thông mạng trở lại!\n🎁 Nhận: <b>+300 EXP | +3,000 Coin | TẤT CẢ KỸ NĂNG +1</b>`);
  if (ok) {
    Object.keys(S.skills).forEach(k => { S.skills[k] = Math.min(5, S.skills[k] + 1); });
    syncHUD();
    setTimeout(() => showBanner('HOÀN THÀNH TOÀN BỘ', '🏆 ' + STAGES.length + '/' + STAGES.length + ' ẢI', 'Bạn là anh hùng của Network City!', 'violet'), 800);
  }
}

/* ====================================================
   🎯 HỆ THỐNG NHIỆM VỤ CHO 5 TOÀ NHÀ MỚI
   ==================================================== */
function finishMission(key, xp, coin, skill, speaker, role, text) {
  if (S.missionsDone[key]) { showToast('Bạn đã hoàn thành nhiệm vụ này rồi!'); closeAll(); return false; }
  S.missionsDone[key] = true;
  if (skill) S.skills[skill] = Math.min(5, (S.skills[skill] || 0) + 1);
  addXP(xp); addCoin(coin);
  closeAll();
  setTimeout(() => showDlg(speaker, role, text), 200);
  if (key !== 'boss') setTimeout(() => announceStage(key), 750);
  saveGame();
  return true;
}
function openBuildingGame(id) {
  const g = INTERIORS[id] && INTERIORS[id].station.game;
  if (g === 'QUIZ') openQuiz();
  else if (g === 'TICKET') openTk();
  else if (g === 'PATCH') openPt();
  else if (g === 'WIFI') openWf();
  else if (g === 'TRACE') openTr();
}
function npcDialog(id) {
  const cfg = INTERIORS[id];
  const done = buildingStatus(id) === 'done';
  showDlg(cfg.npc.name, cfg.npc.role, done ? cfg.npc.done : cfg.npc.intro);
}

/* ====================================================
   🎓 MINI-GAME 4: THI THỬ CCNA (HỌC VIỆN)
   ==================================================== */
const QUIZ = [
  { q: 'Router hoạt động ở tầng nào của mô hình OSI?',
    a: ['Tầng 1 — Physical', 'Tầng 2 — Data Link', 'Tầng 3 — Network', 'Tầng 4 — Transport'], c: 2,
    hint: 'Router làm việc với địa chỉ IP nên thuộc tầng Network (tầng 3).' },
  { q: 'Mạng 192.168.1.0/24 có bao nhiêu địa chỉ host sử dụng được?',
    a: ['256', '254', '255', '128'], c: 1,
    hint: '2^8 − 2 = 254 (trừ địa chỉ mạng và địa chỉ broadcast).' },
  { q: 'Giao thức nào tự động cấp phát địa chỉ IP cho máy khách?',
    a: ['DNS', 'DHCP', 'ARP', 'ICMP'], c: 1,
    hint: 'DHCP — Dynamic Host Configuration Protocol.' },
  { q: 'Cổng (port) mặc định của HTTPS là bao nhiêu?',
    a: ['80', '21', '443', '22'], c: 2,
    hint: 'HTTPS = HTTP + TLS, mặc định dùng cổng 443.' },
  { q: 'Câu lệnh nào lưu cấu hình đang chạy vào NVRAM trên Cisco IOS?',
    a: ['copy running-config startup-config', 'save config', 'write all memory', 'reload'], c: 0,
    hint: 'copy run start — ghi vào startup-config trong NVRAM.' },
  { q: 'Thiết bị/giải pháp nào dùng để chia nhỏ broadcast domain?',
    a: ['Hub', 'VLAN trên Switch Layer 2', 'Repeater', 'Bộ chuyển đổi quang'], c: 1,
    hint: 'Mỗi VLAN là một broadcast domain riêng.' },
  { q: 'Subnet mask nào tương ứng với tiền tố /26?',
    a: ['255.255.255.0', '255.255.255.128', '255.255.255.192', '255.255.255.224'], c: 2,
    hint: '/26 = 26 bit 1 → 255.255.255.192.' },
  { q: 'Địa chỉ IP nào sau đây là địa chỉ private (RFC 1918)?',
    a: ['8.8.8.8', '172.32.1.1', '192.168.10.25', '203.0.113.2'], c: 2,
    hint: 'Private gồm 10.x.x.x, 172.16–172.31.x.x và 192.168.x.x.' }
];
let quizState = { i: 0, score: 0, locked: false };

function openQuiz() { closeAll(); resetQuiz(); document.getElementById('quiz-modal').style.display = 'flex'; beep(600); }
function resetQuiz() { quizState = { i: 0, score: 0, locked: false }; renderQuiz(); }
function quizNext() { quizState.i++; quizState.locked = false; renderQuiz(); }

function renderQuiz() {
  const st = quizState;
  const body = document.getElementById('quiz-body');
  const bar = document.getElementById('quiz-bar');
  const cnt = document.getElementById('quiz-count');
  const fin = document.getElementById('quiz-finish-btn');
  if (st.i >= QUIZ.length) {
    const pass = st.score >= 6;
    body.innerHTML = `<div class="quiz-result">
      <div style="font-size:40px;">${pass ? '🎓' : '📚'}</div>
      <div class="quiz-score">${st.score}/${QUIZ.length}</div>
      <div style="margin-top:10px; font-size:13px; color:${pass ? '#4ade80' : '#fca5a5'}; font-weight:700;">
        ${pass ? 'ĐẠT CHỨNG CHỈ CCNA!' : 'CHƯA ĐẠT — cần đúng từ 6 câu'}
      </div>
      <div style="margin-top:6px; font-size:11px; color:#93a4bd;">${pass ? 'Bấm "NHẬN CHỨNG CHỈ" để kết thúc.' : 'Bấm "THI LẠI" để làm lại bài khác.'}</div>
    </div>`;
    bar.style.width = '100%';
    cnt.innerText = st.score + '/' + QUIZ.length;
    fin.disabled = !pass;
    return;
  }
  const q = QUIZ[st.i];
  body.innerHTML = `<div class="quiz-q">Câu ${st.i + 1}: ${q.q}</div>` +
    q.a.map((txt, k) => `<div class="quiz-opt" onclick="answerQuiz(${k})">
        <span class="step-num" style="width:22px;height:22px;border-radius:50%;background:#1e3a5f;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:800;flex-shrink:0;">${String.fromCharCode(65 + k)}</span>
        <span>${txt}</span></div>`).join('');
  bar.style.width = (st.i / QUIZ.length * 100) + '%';
  cnt.innerText = st.i + '/' + QUIZ.length;
  fin.disabled = true;
  document.getElementById('quiz-hint').innerHTML = '💡 Chọn đáp án — hệ thống chấm điểm ngay lập tức.';
}

function answerQuiz(k) {
  const st = quizState;
  if (st.locked || st.i >= QUIZ.length) return;
  st.locked = true;
  const q = QUIZ[st.i];
  const opts = document.querySelectorAll('#quiz-body .quiz-opt');
  if (opts[q.c]) opts[q.c].classList.add('correct');
  const hint = document.getElementById('quiz-hint');
  if (k === q.c) {
    st.score++;
    beep(880, 'sine', 0.09, 0.04);
    hint.innerHTML = '✅ <b>Chính xác!</b> ' + q.hint;
  } else {
    if (opts[k]) opts[k].classList.add('wrong');
    beep(160, 'sawtooth', 0.2, 0.04);
    hint.innerHTML = '❌ <b>Chưa đúng.</b> Đáp án: <b>' + q.a[q.c] + '</b> — ' + q.hint;
  }
  document.getElementById('quiz-count').innerText = (st.i + 1) + '/' + QUIZ.length;
  setTimeout(quizNext, 1300);
}

function quizFinish() {
  if (quizState.score < 6) { showToast('⚠️ Cần đúng ít nhất 6/8 câu mới đạt chứng chỉ!'); return; }
  finishMission('quiz', 200, 1800, 'networking', 'Thầy Đức', 'Giảng viên CCNA',
    `🎉 Chúc mừng em! Đạt <b>${quizState.score}/8</b> câu — đủ điều kiện nhận chứng chỉ <b>CCNA 200-301</b>!\n🎁 Nhận: <b>+200 EXP | +1,800 Coin | Networking +1</b>`);
}

/* ====================================================
   🎫 MINI-GAME 5: HELPDESK TICKET (TRỤ SỞ IT)
   ==================================================== */
const TICKET_CATS = [
  { icon: '🌐', name: 'Network', desc: 'Mạng, wifi, kết nối' },
  { icon: '🖥️', name: 'Hardware', desc: 'Thiết bị, linh kiện' },
  { icon: '💾', name: 'Software', desc: 'Ứng dụng, hệ điều hành' },
  { icon: '👤', name: 'Account', desc: 'Tài khoản, mật khẩu' }
];
const TICKETS = [
  { id: '#HD-1041', who: 'Phòng Kế toán', txt: 'Máy in không in được, đèn báo lỗi nháy đỏ liên tục.', cat: 1, why: 'Lỗi thiết bị in → nhóm Hardware.' },
  { id: '#HD-1042', who: 'Anh Hùng — Kinh doanh', txt: 'Ping 192.168.1.1 bị timeout, không vào được mạng nội bộ.', cat: 0, why: 'Mất kết nối mạng → nhóm Network.' },
  { id: '#HD-1043', who: 'Chị Lan — Kế toán', txt: 'Quên mật khẩu đăng nhập Windows, tài khoản bị khoá.', cat: 3, why: 'Tài khoản/mật khẩu → nhóm Account.' },
  { id: '#HD-1044', who: 'Chị Mai — Kinh doanh', txt: 'Outlook báo lỗi không gửi được mail từ sáng nay.', cat: 2, why: 'Lỗi ứng dụng email → nhóm Software.' },
  { id: '#HD-1045', who: 'Phòng họp tầng 2', txt: 'Wifi chập chờn, tín hiệu yếu khi họp online.', cat: 0, why: 'Sóng wifi/kết nối → nhóm Network.' },
  { id: '#HD-1046', who: 'Anh Khoa — Data Center', txt: 'Ổ cứng kêu lạch cạch, máy khởi động rất chậm.', cat: 1, why: 'Ổ cứng sắp hỏng → nhóm Hardware.' }
];
let tkState = { i: 0, ok: 0, locked: false };

function openTk() { closeAll(); resetTk(); document.getElementById('tk-modal').style.display = 'flex'; beep(600); }
function resetTk() { tkState = { i: 0, ok: 0, locked: false }; renderTk(); }
function tkNext() { tkState.i++; tkState.locked = false; renderTk(); }

function renderTk() {
  const st = tkState;
  const body = document.getElementById('tk-body');
  if (st.i >= TICKETS.length) {
    const pass = st.ok >= 5;
    body.innerHTML = `<div class="quiz-result">
      <div style="font-size:40px;">${pass ? '🎫' : '😵'}</div>
      <div class="quiz-score">${st.ok}/${TICKETS.length}</div>
      <div style="margin-top:10px; font-size:13px; font-weight:700; color:${pass ? '#4ade80' : '#fca5a5'};">
        ${pass ? 'XỬ LÝ ĐẠT YÊU CẦU!' : 'CẦN ĐÚNG TỪ 5 TICKET'}
      </div></div>`;
    document.getElementById('tk-bar').style.width = '100%';
    document.getElementById('tk-count').innerText = st.ok + '/' + TICKETS.length;
    document.getElementById('tk-finish-btn').disabled = !pass;
    return;
  }
  const t = TICKETS[st.i];
  body.innerHTML = `<div class="tk-card">
      <div class="tk-id">${t.id} • ${t.who}</div>
      <div class="tk-txt">"${t.txt}"</div>
    </div>
    <div class="tk-grid">
      ${TICKET_CATS.map((c, k) => `<div class="tk-cat" onclick="answerTk(${k})">
        <div style="font-size:22px;">${c.icon}</div>
        <div style="margin-top:4px;">${c.name}</div>
        <div style="font-size:9.5px; color:#93a4bd; font-weight:500; margin-top:2px;">${c.desc}</div>
      </div>`).join('')}
    </div>`;
  document.getElementById('tk-bar').style.width = (st.i / TICKETS.length * 100) + '%';
  document.getElementById('tk-count').innerText = st.i + '/' + TICKETS.length;
  document.getElementById('tk-finish-btn').disabled = true;
  document.getElementById('tk-hint').innerHTML = '💡 Ticket này thuộc nhóm nào?';
}

function answerTk(k) {
  const st = tkState;
  if (st.locked || st.i >= TICKETS.length) return;
  st.locked = true;
  const t = TICKETS[st.i];
  const cards = document.querySelectorAll('#tk-body .tk-cat');
  if (cards[t.cat]) cards[t.cat].classList.add('correct');
  const hint = document.getElementById('tk-hint');
  if (k === t.cat) {
    st.ok++;
    beep(880, 'sine', 0.09, 0.04);
    hint.innerHTML = '✅ <b>Đúng nhóm!</b> ' + t.why;
  } else {
    if (cards[k]) cards[k].classList.add('wrong');
    beep(160, 'sawtooth', 0.2, 0.04);
    hint.innerHTML = '❌ <b>Sai nhóm.</b> Đáp án: <b>' + TICKET_CATS[t.cat].name + '</b> — ' + t.why;
  }
  document.getElementById('tk-count').innerText = (st.i + 1) + '/' + TICKETS.length;
  setTimeout(tkNext, 1300);
}

function tkFinish() {
  if (tkState.ok < 5) { showToast('⚠️ Cần phân loại đúng ít nhất 5 ticket!'); return; }
  finishMission('helpdesk', 160, 1400, 'troubleshooting', 'Chị Linh', 'IT Helpdesk Lead',
    `🎉 Tuyệt vời! Em phân loại đúng <b>${tkState.ok}/6</b> ticket, hàng đợi đã sạch!\n🎁 Nhận: <b>+160 EXP | +1,400 Coin | Troubleshooting +1</b>`);
}

/* ====================================================
   🔌 MINI-GAME 6: PATCH PANEL (DATA CENTER)
   ==================================================== */
const PATCH_PLAN = [
  { srv: 'SRV-DB01', sw: 'Gi0/4', note: 'Database' },
  { srv: 'SRV-WEB01', sw: 'Gi0/2', note: 'Web server' },
  { srv: 'SRV-MAIL01', sw: 'Gi0/7', note: 'Mail server' },
  { srv: 'SRV-FILE01', sw: 'Gi0/1', note: 'File server' },
  { srv: 'SRV-BK01', sw: 'Gi0/9', note: 'Backup' }
];
let ptState = { sel: null, linked: [], dispSrv: [], dispSw: [] };

function openPt() { closeAll(); resetPt(); document.getElementById('pt-modal').style.display = 'flex'; beep(600); }
function resetPt() {
  const idx = PATCH_PLAN.map((_, i) => i);
  ptState = {
    sel: null, linked: [],
    dispSrv: idx.slice().sort(() => Math.random() - 0.5),
    dispSw: idx.slice().sort(() => Math.random() - 0.5)
  };
  renderPt();
}

function renderPt() {
  const st = ptState;
  const srvEl = document.getElementById('pt-servers');
  const swEl = document.getElementById('pt-switches');
  srvEl.innerHTML = st.dispSrv.map(i => {
    const p = PATCH_PLAN[i];
    const cls = 'patch-port' + (st.linked.includes(i) ? ' linked' : (st.sel === i ? ' sel' : ''));
    return `<div class="${cls}" onclick="ptClickSrv(${i})">
      <span>🖥️ <b>${p.srv}</b><br><span style="font-size:9.5px;color:#93a4bd;">${p.note}</span></span>
      <span class="patch-led"></span></div>`;
  }).join('');
  swEl.innerHTML = st.dispSw.map(i => {
    const p = PATCH_PLAN[i];
    const cls = 'patch-port' + (st.linked.includes(i) ? ' linked' : '');
    return `<div class="${cls}" onclick="ptClickSw(${i})">
      <span class="patch-led"></span>
      <span><b>${p.sw}</b><br><span style="font-size:9.5px;color:#93a4bd;">SW01</span></span></div>`;
  }).join('');
  document.getElementById('pt-ref').innerHTML =
    '<b>📐 SƠ ĐỒ ĐẤU CÁP:</b><br>' +
    PATCH_PLAN.map(p => `${p.srv.padEnd(11, ' ')} → SW01 ${p.sw}`).join('<br>');
  document.getElementById('pt-bar').style.width = (st.linked.length / PATCH_PLAN.length * 100) + '%';
  document.getElementById('pt-count').innerText = st.linked.length + '/' + PATCH_PLAN.length;
  document.getElementById('pt-finish-btn').disabled = st.linked.length !== PATCH_PLAN.length;
  const hint = document.getElementById('pt-hint');
  if (st.sel === null) hint.innerHTML = st.linked.length === PATCH_PLAN.length
    ? '✅ Đã đấu xong toàn bộ cáp! Nhấn HOÀN THÀNH.'
    : '💡 Chọn 1 cổng Server bên trái để bắt đầu.';
  else hint.innerHTML = `🎯 Đang giữ cáp của <b>${PATCH_PLAN[st.sel].srv}</b> — giờ click cổng Switch đúng theo sơ đồ.`;
}

function ptClickSrv(i) {
  if (ptState.linked.includes(i)) return;
  ptState.sel = (ptState.sel === i) ? null : i;
  beep(660, 'sine', 0.05, 0.03);
  renderPt();
}
function ptClickSw(i) {
  const st = ptState;
  if (st.linked.includes(i)) return;
  if (st.sel === null) { showToast('⚠️ Hãy chọn cổng Server bên trái trước!'); beep(300, 'square', 0.1, 0.03); return; }
  if (st.sel === i) {
    st.linked.push(i);
    st.sel = null;
    beep(880, 'sine', 0.09, 0.04);
    renderPt();
    if (st.linked.length === PATCH_PLAN.length) setTimeout(() => chord([660, 880, 1100]), 150);
  } else {
    const el = document.querySelectorAll('#pt-switches .patch-port')[ptState.dispSw.indexOf(i)];
    if (el) { el.classList.add('wrong'); setTimeout(() => el.classList.remove('wrong'), 400); }
    showToast(`❌ Sai sơ đồ! ${PATCH_PLAN[ptState.sel].srv} phải nối vào ${PATCH_PLAN[ptState.sel].sw}.`);
    beep(160, 'sawtooth', 0.2, 0.04);
  }
}
function ptFinish() {
  if (ptState.linked.length !== PATCH_PLAN.length) { showToast('⚠️ Còn server chưa được đấu cáp!'); return; }
  finishMission('patch', 170, 1600, 'datacenter', 'Anh Khoa', 'System Admin',
    '🎉 Cáp đấu chuẩn sơ đồ, đèn link xanh hết rồi!\n🎁 Nhận: <b>+170 EXP | +1,600 Coin | Data Center Skill +1</b>');
}

/* ====================================================
   📶 MINI-GAME 7: QUY HOẠCH KÊNH WIFI (VP KINH DOANH)
   ==================================================== */
const WIFI_APS = [
  { name: 'AP-01', loc: 'Sảnh lễ tân' },
  { name: 'AP-02', loc: 'Phòng họp lớn' },
  { name: 'AP-03', loc: 'Khu làm việc chung' }
];
let wfState = { ch: [0, 0, 0] };

function openWf() { closeAll(); resetWf(); document.getElementById('wf-modal').style.display = 'flex'; beep(600); }
function resetWf() { wfState = { ch: [0, 0, 0] }; renderWf(); }

function wfConflicts() {
  const c = wfState.ch, bad = [];
  for (let i = 0; i < 3; i++) {
    for (let j = i + 1; j < 3; j++) {
      if (c[i] && c[j] && Math.abs(c[i] - c[j]) < 5) bad.push([i, j]);
    }
  }
  return bad;
}
function wfValid() { return wfState.ch.every(v => v > 0) && wfConflicts().length === 0; }

function renderWf() {
  const c = wfState.ch;
  const bad = wfConflicts();
  const badSet = {};
  bad.forEach(([i, j]) => { badSet[i + '-' + c[i]] = 1; badSet[j + '-' + c[j]] = 1; });
  document.getElementById('wf-body').innerHTML = WIFI_APS.map((ap, i) => {
    const cls = !c[i] ? '' : (badSet[i + '-' + c[i]] ? ' bad' : ' ok');
    return `<div class="wifi-ap${cls}">
      <div class="wifi-head">
        <span>📶 <b>${ap.name}</b> — ${ap.loc}</span>
        <span>Kênh: <b>${c[i] || '—'}</b></span>
      </div>
      <div class="wifi-chs">
        ${Array.from({ length: 13 }, (_, k) => k + 1).map(ch =>
          `<div class="wifi-ch${c[i] === ch ? (badSet[i + '-' + ch] ? ' bad' : ' on') : ''}" onclick="clickWf(${i},${ch})">${ch}</div>`
        ).join('')}
      </div>
    </div>`;
  }).join('');

  const chosen = c.filter(v => v > 0).length;
  document.getElementById('wf-bar').style.width = (chosen / 3 * 100) + '%';
  document.getElementById('wf-count').innerText = chosen + '/3';
  document.getElementById('wf-finish-btn').disabled = !wfValid();
  const warn = document.getElementById('wf-warn');
  if (bad.length) {
    warn.innerHTML = '⚠️ Chồng kênh: ' + bad.map(([i, j]) => `${WIFI_APS[i].name} ↔ ${WIFI_APS[j].name}`).join(', ') +
      ' → nhiễu sóng, mạng chập chờn!';
  } else if (wfValid()) {
    warn.innerHTML = '<span style="color:#4ade80; font-weight:700;">✅ Tuyệt vời! 3 AP đã dùng 3 kênh không chồng lấn — sóng sạch toàn sàn.</span>';
  } else {
    warn.innerHTML = '';
  }
}

function clickWf(ap, ch) {
  wfState.ch[ap] = (wfState.ch[ap] === ch) ? 0 : ch;
  beep(660, 'sine', 0.05, 0.03);
  renderWf();
}
function wfFinish() {
  if (!wfValid()) { showToast('⚠️ Còn AP chồng kênh hoặc chưa chọn kênh!'); return; }
  finishMission('wifi', 140, 1200, 'wireless', 'Chị Mai', 'Trưởng phòng Kinh doanh',
    `🎉 Sóng wifi mượt cả sàn rồi em ơi! 3 AP dùng kênh ${wfState.ch.join(' / ')} không chồng lấn.\n🎁 Nhận: <b>+140 EXP | +1,200 Coin | Wireless Skill +1</b>`);
}

/* ====================================================
   🛰️ MINI-GAME 8: PHÂN TÍCH TRACEROUTE (TRẠM ISP)
   ==================================================== */
const HOPS = [
  { n: 'PC của bạn', ip: '192.168.1.10', ms: '0.4 ms' },
  { n: 'Router nhà (Gateway)', ip: '192.168.1.1', ms: '1 ms' },
  { n: 'ISP BRAS', ip: '10.255.0.1', ms: '8 ms' },
  { n: 'Core Router ISP', ip: '203.0.113.1', ms: '12 ms' },
  { n: 'DNS Google', ip: '8.8.8.8', ms: '22 ms' }
];
let trState = { out: [], disp: [], wrong: 0 };

function openTr() { closeAll(); resetTr(); document.getElementById('tr-modal').style.display = 'flex'; beep(600); }
function resetTr() {
  trState = { out: [], disp: [0, 1, 2, 3, 4].sort(() => Math.random() - 0.5), wrong: 0 };
  renderTr();
}

function renderTr() {
  const st = trState;
  document.getElementById('tr-pool').innerHTML = st.disp.map(i => {
    const used = st.out.includes(i);
    return `<div class="hop${used ? ' used' : ''}" onclick="clickHop(${i})">
      <span class="hop-num">${i + 1}</span>
      <span><b>${HOPS[i].n}</b><br><span style="font-size:9.5px;color:#93a4bd;font-family:Consolas,monospace;">${HOPS[i].ip}</span></span>
    </div>`;
  }).join('');
  const out = document.getElementById('tr-out');
  out.innerText = st.out.length === 0
    ? '> Chọn hop đầu tiên (gần máy bạn nhất)...'
    : st.out.map((i, k) => `${k + 1}  ${HOPS[i].ip.padEnd(16, ' ')} ${HOPS[i].ms}  ${HOPS[i].n}`).join('\n') +
      (st.out.length === HOPS.length ? '\n\n> ✅ Truy vết hoàn tất — 5 hop tới đích 8.8.8.8' : '\n> ...');
  document.getElementById('tr-bar').style.width = (st.out.length / HOPS.length * 100) + '%';
  document.getElementById('tr-count').innerText = st.out.length + '/' + HOPS.length;
  document.getElementById('tr-finish-btn').disabled = st.out.length !== HOPS.length;
  const hint = document.getElementById('tr-hint');
  if (st.out.length === HOPS.length) hint.innerHTML = '✅ Đã xác định đủ 5 hop! Nhấn HOÀN THÀNH.';
  else if (st.out.length === 0) hint.innerHTML = '💡 Gói tin luôn đi từ thiết bị gần bạn nhất trước.';
  else hint.innerHTML = `🎯 Hop tiếp theo phải là thiết bị kế tiếp trên đường ra Internet (đã đi qua ${st.out.length} hop).`;
}

function clickHop(i) {
  const st = trState;
  if (st.out.includes(i)) return;
  if (i !== st.out.length) {
    const el = document.querySelectorAll('#tr-pool .hop')[st.disp.indexOf(i)];
    if (el) { el.classList.add('wrong'); setTimeout(() => el.classList.remove('wrong'), 400); }
    st.wrong++;
    beep(160, 'sawtooth', 0.18, 0.035);
    document.getElementById('tr-hint').innerHTML = `❌ Sai thứ tự! Gói tin chưa thể tới <b>${HOPS[i].n}</b> ở bước này.`;
    return;
  }
  st.out.push(i);
  beep(880, 'sine', 0.08, 0.04);
  renderTr();
  if (st.out.length === HOPS.length) setTimeout(() => chord([660, 880, 1100]), 150);
}

function trFinish() {
  if (trState.out.length !== HOPS.length) { showToast('⚠️ Chưa xác định đủ 5 hop!'); return; }
  const bonus = trState.wrong === 0 ? ' (hoàn hảo, không sai bước nào!)' : '';
  finishMission('trace', 150, 1300, 'networking', 'Anh Sơn', 'NOC Engineer',
    `🎉 Em đọc traceroute chuẩn đấy${bonus}\nĐường đi: PC → Router → BRAS → Core → 8.8.8.8.\n🎁 Nhận: <b>+150 EXP | +1,300 Coin | Networking +1</b>`);
}

/* ============ TOAST NOTIFICATION ============ */
function showToast(msg) {
  const t = document.createElement('div');
  t.className = 'toast';
  t.innerText = msg;
  document.getElementById('app').appendChild(t);
  setTimeout(() => { t.style.transition = 'opacity .4s, transform .4s'; t.style.opacity = '0'; t.style.transform = 'translateX(-50%) translateY(-10px)'; setTimeout(() => t.remove(), 400); }, 1900);
}

/* ===== V2: ĐỒ HỌA MỚI ===== */
const _bgOld = buildWorldBG;
buildWorldBG = function () {
  _bgOld();
  bg.save(); bg.lineCap = 'round';
  const cable = f => {
    bg.strokeStyle = 'rgba(14,165,233,.16)'; bg.lineWidth = 9; f(); bg.stroke();
    bg.strokeStyle = 'rgba(56,189,248,.8)'; bg.lineWidth = 1.6; bg.setLineDash([10, 8]); f(); bg.stroke(); bg.setLineDash([]);
  };
  cable(() => { bg.beginPath(); rr(bg, 232, 144, 496, 314, 88); });
  cable(() => { bg.beginPath(); bg.moveTo(56, 173); bg.lineTo(256, 173); });
  cable(() => { bg.beginPath(); bg.moveTo(704, 173); bg.lineTo(910, 173); });
  cable(() => { bg.beginPath(); bg.moveTo(56, 447); bg.lineTo(906, 447); });
  bg.restore();
  const g = bg.createRadialGradient(480, 260, 80, 480, 300, 620);
  g.addColorStop(0, 'rgba(255,244,214,.30)'); g.addColorStop(1, 'rgba(40,70,120,.28)');
  bg.fillStyle = g; bg.fillRect(0, 0, 960, 600);
};
function drawPackets() {
  const t = Date.now() / 1000;
  [[56, 173, 200], [704, 173, 206], [56, 447, 850]].forEach(([x, y, w], i) => {
    for (let k = 0; k < 3; k++) {
      const px = x + ((t * 60 + k * w / 3 + i * 40) % w);
      ctx.fillStyle = 'rgba(56,189,248,.28)'; ctx.beginPath(); ctx.arc(px, y, 7, 0, 7); ctx.fill();
      ctx.fillStyle = 'rgba(224,247,255,.95)'; ctx.beginPath(); ctx.arc(px, y, 3, 0, 7); ctx.fill();
    }
  });
}
const _renderOld = render;
render = function () {
  _renderOld();
  if (S.scene !== 'WORLD') return;
  if (!window._vg) {
    const c = document.createElement('canvas'); c.width = 960; c.height = 600; const q = c.getContext('2d');
    const v = q.createRadialGradient(480, 300, 260, 480, 300, 640); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(6,14,30,.42)');
    q.fillStyle = v; q.fillRect(0, 0, 960, 600); window._vg = c;
  }
  ctx.drawImage(window._vg, 0, 0);
};
const ROLE_C = { p:['#1e293b','#0284c7'], lan:['#4a2c14','#ec4899'], tuan:['#0f172a','#16a34a'], huong:['#7c2d12','#f59e0b'],
  duc:['#1e1b4b','#7c3aed'], linh:['#312e81','#0891b2'], khoa:['#0f172a','#0ea5e9'], mai:['#78350f','#10b981'], son:['#1c1917','#ef4444'] };
drawSprite = function (x, y, r = 'p') {
  const A = window._amb, me = r === 'p', mv = me ? S.p.moving : !!(A && A.moving), ph = (me ? S.p.step : (A ? A.ph : 0)) * 0.32;
  const bob = mv ? Math.abs(Math.sin(ph)) * 1.2 : Math.sin(Date.now() / 600 + x) * 0.4, sw = mv ? Math.sin(ph) * 3.4 : 0;
  const [hair, shirt] = ROLE_C[r] || ROLE_C.p, cx = x + 10, ty = y - bob, face = me ? (S.p.dir || 1) : (A ? A.dir : 1);
  const fem = ['lan', 'huong', 'linh', 'mai'].includes(r) || (/^a\d+$/.test(r) && +r.slice(1) % 2 === 1);
  const skin = '#f2c9a0', pant = fem ? '#3b4a6b' : '#2b3a55';
  ctx.save(); ctx.lineJoin = 'round'; ctx.lineWidth = 1.2; ctx.strokeStyle = 'rgba(8,16,32,.8)';
  ctx.fillStyle = 'rgba(10,20,40,.3)'; ctx.beginPath(); ctx.ellipse(cx, y + 31.5, 9, 3, 0, 0, 7); ctx.fill();
  if (fem) { ctx.fillStyle = hair; rr(ctx, cx - 6.6, ty + 2, 13.2, 15, 5); ctx.fill(); ctx.stroke(); }
  [[-2.7, sw], [2.7, -sw]].forEach(([dx, s]) => {
    const lx = cx + dx + s * 0.3, lh = 9 - Math.max(0, s) * 0.5;
    ctx.fillStyle = pant; rr(ctx, lx - 2.4, ty + 22, 4.8, lh, 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#f1f5f9'; rr(ctx, lx - 3 + face * 0.7, ty + 20 + lh, 6.4, 3.2, 1.6); ctx.fill(); ctx.stroke();
  });
  [[-7.2, sw], [7.2, -sw]].forEach(([dx, s]) => {
    const ay = ty + 13.8 + s * 0.35;
    ctx.fillStyle = shirt; rr(ctx, cx + dx - 1.9, ay, 3.8, 8, 1.9); ctx.fill(); ctx.stroke();
    ctx.fillStyle = skin; ctx.beginPath(); ctx.arc(cx + dx, ay + 9, 1.8, 0, 7); ctx.fill(); ctx.stroke();
  });
  ctx.fillStyle = shirt; rr(ctx, cx - 5.8, ty + 12.8, 11.6, 11, 3.5); ctx.fill(); ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,.2)'; rr(ctx, cx - 4.4, ty + 14, 3.2, 8, 1.6); ctx.fill();
  ctx.fillStyle = pant; ctx.fillRect(cx - 5.4, ty + 21.4, 10.8, 2.4);
  ctx.fillStyle = skin; ctx.fillRect(cx - 1.6, ty + 11, 3.2, 3);
  ctx.beginPath(); ctx.moveTo(cx - 2.6, ty + 12.8); ctx.lineTo(cx + 2.6, ty + 12.8); ctx.lineTo(cx, ty + 15.6); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.ellipse(cx, ty + 6.4, 5.6, 6.4, 0, 0, 7); ctx.fill(); ctx.stroke();
  ctx.fillStyle = hair; ctx.beginPath(); ctx.ellipse(cx, ty + 4.6, 6.2, 5.2, 0, Math.PI, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillRect(cx - 6.2, ty + 4.4, 1.7, fem ? 8 : 3); ctx.fillRect(cx + 4.5, ty + 4.4, 1.7, fem ? 8 : 3);
  ctx.fillStyle = '#0f172a'; [-2.3, 2.3].forEach(dx => { ctx.beginPath(); ctx.ellipse(cx + dx + face * .7, ty + 7, .95, 1.3, 0, 0, 7); ctx.fill(); });
  ctx.strokeStyle = hair; ctx.lineWidth = 1; ctx.beginPath();
  [-2.3, 2.3].forEach(dx => { ctx.moveTo(cx + dx + face * .7 - 1.5, ty + 4.9); ctx.lineTo(cx + dx + face * .7 + 1.5, ty + 4.7); }); ctx.stroke();
  ctx.strokeStyle = '#a35c44'; ctx.beginPath(); ctx.arc(cx + face * .6, ty + 9.2, 1.6, .2, Math.PI - .2); ctx.stroke();
  if (me) {
    ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(cx, ty + 5.6, 7.2, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
    ctx.fillStyle = '#38bdf8'; rr(ctx, cx - 7.8, ty + 5, 2.8, 5, 1.2); ctx.fill(); rr(ctx, cx + 5, ty + 5, 2.8, 5, 1.2); ctx.fill();
    ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(cx + face * 6.4, ty + 9.5); ctx.lineTo(cx + face * 3.4, ty + 10.6); ctx.stroke();
  }
  ctx.restore();
};

/* ===== V3: NỘI THẤT CHIBI / PIXEL ===== */
const IZO = '#0a1022';
function izb(x, y, w, h, r, c, hi) {
  ctx.fillStyle = c; rr(ctx, x, y, w, h, r); ctx.fill();
  if (hi) { ctx.fillStyle = hi; rr(ctx, x + 2, y + 2, w - 4, Math.min(5, h / 3), Math.max(1, r - 2)); ctx.fill(); }
  ctx.strokeStyle = IZO; ctx.lineWidth = 2; rr(ctx, x, y, w, h, r); ctx.stroke();
}
function izs(x, y, rx) { ctx.fillStyle = 'rgba(0,0,0,.28)'; ellipsePath(ctx, x, y, rx, rx * 0.22); ctx.fill(); }
drawProp = function (p, acc, t) {
  const cx = p.x + (p.w || 0) / 2;
  if (p.t === 'desk') {
    izs(cx, p.y + p.h + 4, p.w / 2 + 6);
    izb(p.x, p.y, p.w, p.h, 6, '#c9935a', 'rgba(255,255,255,.35)');
    izb(p.x + 6, p.y + p.h - 10, p.w - 12, 10, 3, '#8a5a2e');
    const mx = cx - 24, my = p.y - 40;
    izb(mx, my, 48, 34, 5, '#1d2740');
    ctx.fillStyle = alphaC(acc, .55 + Math.sin(t * 1.6 + p.x) * .15); rr(ctx, mx + 4, my + 4, 40, 22, 3); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fillRect(mx + 8, my + 9, 18, 2); ctx.fillRect(mx + 8, my + 14, 26, 2);
    izb(cx - 5, my + 34, 10, 6, 1, '#3a4660');
    izb(cx - 20, p.y + 6, 40, 9, 3, '#e5e9f2');
    izb(p.x + p.w - 26, p.y + 4, 12, 14, 4, '#f87171');
  } else if (p.t === 'plant') {
    const s = p.s || 1; izs(p.x, p.y + 30 * s, 20 * s);
    izb(p.x - 13 * s, p.y + 6 * s, 26 * s, 24 * s, 5, '#e0804f', 'rgba(255,255,255,.3)');
    [[-14, -8, 13], [14, -8, 13], [0, -22, 17], [0, -6, 14]].forEach(([dx, dy, r], i) => {
      ctx.fillStyle = i % 2 ? '#3ecb74' : '#26a85e'; ctx.beginPath(); ctx.arc(p.x + dx * s, p.y + dy * s, r * s, 0, 7); ctx.fill();
      ctx.strokeStyle = IZO; ctx.lineWidth = 2; ctx.stroke();
    });
  } else if (p.t === 'rack') {
    izs(cx, p.y + p.h + 3, p.w / 2 + 8);
    izb(p.x, p.y, p.w, p.h, 6, '#2f3d5c', 'rgba(255,255,255,.18)');
    const n = Math.floor((p.h - 34) / 22);
    for (let i = 0; i < n; i++) {
      const uy = p.y + 24 + i * 22;
      izb(p.x + 8, uy, p.w - 16, 17, 3, '#161e30');
      for (let k = 0; k < 4; k++) { ctx.fillStyle = Math.sin(t * 3 + i * 2 + k * 1.3) > 0 ? '#4ade80' : '#14532d'; ctx.fillRect(p.x + 14 + k * 8, uy + 6, 5, 5); }
      ctx.fillStyle = alphaC(acc, .85); ctx.fillRect(p.x + p.w - 32, uy + 6, 16, 5);
    }
    ctx.fillStyle = '#fff'; ctx.font = 'bold 9px "Segoe UI",sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(p.label || '', cx, p.y + 15); ctx.textAlign = 'left';
  } else if (p.t === 'screen') {
    izb(p.x, p.y, p.w, p.h, 8, '#0f172a');
    ctx.fillStyle = alphaC(acc, .22); rr(ctx, p.x + 6, p.y + 6, p.w - 12, p.h - 12, 5); ctx.fill();
    ctx.strokeStyle = alphaC(acc, .95); ctx.lineWidth = 2; ctx.beginPath();
    for (let i = 0; i <= 20; i++) { const x = p.x + 12 + i * (p.w - 24) / 20, y = p.y + p.h * .64 + Math.sin(t * 2 + i * .7) * p.h * .14; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
    ctx.stroke();
    ctx.fillStyle = '#fff'; ctx.font = 'bold 11px "Segoe UI",sans-serif'; ctx.fillText(p.label || '', p.x + 14, p.y + 21);
  } else {
    izs(cx, p.y + p.h + 5, p.w / 2 + 8);
    [p.x + 22, p.x + p.w - 54].forEach(x => { izb(x, p.y - 14, 32, 18, 6, '#5a86f2'); izb(x, p.y + p.h - 4, 32, 18, 6, '#5a86f2'); });
    izb(p.x, p.y, p.w, p.h, 10, '#d9a066', 'rgba(255,255,255,.35)');
    izb(cx - 22, p.y + 16, 44, 28, 4, '#cfd8e8'); ctx.fillStyle = alphaC(acc, .65); ctx.fillRect(cx - 18, p.y + 20, 36, 18);
  }
};
drawStation = function (cfg, acc, t) {
  const st = cfg.station, x = st.x, y = st.y;
  izs(x, y + 76, 88);
  ctx.fillStyle = alphaC(acc, .2 + Math.sin(t * 3) * .08); ellipsePath(ctx, x, y + 60, 98, 24); ctx.fill();
  izb(x - 66, y + 54, 14, 22, 3, '#34415c'); izb(x + 52, y + 54, 14, 22, 3, '#34415c');
  izb(x - 76, y + 14, 152, 40, 8, '#5d7096', 'rgba(255,255,255,.35)');
  izb(x - 40, y - 30, 80, 48, 7, '#10192e');
  ctx.fillStyle = alphaC(acc, .5); rr(ctx, x - 34, y - 24, 68, 36, 4); ctx.fill();
  for (let i = 0; i < 6; i++) { ctx.fillStyle = Math.sin(t * 2 + i * 1.7) > 0 ? '#4ade80' : '#166534'; ctx.fillRect(x - 28 + i * 10, y - 18, 6, 6); }
  ctx.fillStyle = 'rgba(255,255,255,.5)'; for (let i = 0; i < 3; i++) ctx.fillRect(x - 26, y - 6 + i * 6, 52 - i * 14, 2.5);
  const by = y - 88 + Math.sin(t * 2.2) * 2;
  izb(x - 108, by, 216, 44, 12, acc, 'rgba(255,255,255,.35)');
  ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.shadowColor = 'rgba(0,0,0,.55)'; ctx.shadowBlur = 4;
  ctx.font = 'bold 12.5px "Segoe UI",system-ui,sans-serif'; ctx.fillText(`${st.icon} ${st.title}`, x, by + 19);
  ctx.font = '9.5px "Segoe UI",system-ui,sans-serif'; ctx.fillText(st.sub, x, by + 34);
  ctx.shadowBlur = 0; ctx.shadowColor = 'transparent';
  if (buildingStatus(cfg.id) === 'done') {
    izb(x + 62, y - 34, 62, 20, 10, '#22c55e'); ctx.fillStyle = '#04120a'; ctx.font = 'bold 9.5px "Segoe UI",sans-serif'; ctx.fillText('✅ XONG', x + 93, y - 20);
  }
  ctx.textAlign = 'left';
};
drawInterior = function (id) {
  const cfg = INTERIORS[id], acc = cfg.accent, t = Date.now() / 1000;
  ctx.fillStyle = cfg.floorA; ctx.fillRect(0, 0, 960, 600);
  ctx.fillStyle = 'rgba(255,255,255,.055)';
  for (let y = 132; y < 600; y += 44) for (let x = 0; x < 960; x += 44) if (((x + y) / 44) % 2 === 0) ctx.fillRect(x, y, 44, 44);
  ctx.fillStyle = alphaC(acc, .14); rr(ctx, 230, 250, 520, 200, 30); ctx.fill();
  ctx.strokeStyle = alphaC(acc, .45); ctx.lineWidth = 3; ctx.setLineDash([12, 9]); rr(ctx, 240, 260, 500, 180, 24); ctx.stroke(); ctx.setLineDash([]);
  ctx.fillStyle = cfg.wallA; ctx.fillRect(0, 0, 960, 134);
  ctx.fillStyle = cfg.wallB; for (let x = 0; x < 960; x += 48) ctx.fillRect(x, 0, 3, 100);
  ctx.fillRect(0, 100, 960, 34);
  ctx.fillStyle = alphaC(acc, .9); ctx.fillRect(0, 98, 960, 4);
  ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.fillRect(0, 134, 960, 6);
  for (let i = 0; i < 4; i++) {
    const wx = 300 + i * 110, g = ctx.createLinearGradient(0, 18, 0, 82);
    g.addColorStop(0, '#7cc8ff'); g.addColorStop(1, '#e4f5ff');
    ctx.fillStyle = g; ctx.fillRect(wx, 18, 84, 64);
    ctx.fillStyle = 'rgba(40,70,120,.5)'; [[6, 40, 14], [24, 30, 18], [46, 44, 12], [62, 34, 16]].forEach(([dx, dy, w]) => ctx.fillRect(wx + dx, 18 + dy + 8, w, 64 - dy - 8));
    ctx.strokeStyle = IZO; ctx.lineWidth = 3; ctx.strokeRect(wx, 18, 84, 64);
    ctx.fillRect(wx + 41, 18, 3, 64); ctx.fillRect(wx, 48, 84, 3);
    ctx.fillStyle = alphaC(acc, .8); ctx.fillRect(wx - 6, 14, 10, 72); ctx.fillRect(wx + 80, 14, 10, 72);
  }
  izb(160 - 22, 30, 44, 44, 22, '#f8fafc');
  const d = new Date(), a1 = d.getMinutes() / 60 * 6.283 - 1.5708, a2 = (d.getHours() % 12 + d.getMinutes() / 60) / 12 * 6.283 - 1.5708;
  ctx.strokeStyle = IZO; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(160, 52); ctx.lineTo(160 + Math.cos(a1) * 15, 52 + Math.sin(a1) * 15);
  ctx.moveTo(160, 52); ctx.lineTo(160 + Math.cos(a2) * 10, 52 + Math.sin(a2) * 10); ctx.stroke();
  izb(742, 16, 170, 70, 6, '#f8f1dc'); ctx.font = '36px "Segoe UI Emoji",sans-serif'; ctx.fillText(cfg.station.icon, 756, 64);
  ctx.fillStyle = '#4a3b22'; ctx.font = 'bold 10px "Segoe UI",sans-serif'; ctx.fillText(cfg.station.game, 810, 46);
  izb(26, 102, 250, 26, 8, acc, 'rgba(255,255,255,.3)');
  ctx.fillStyle = '#04121f'; ctx.font = 'bold 11.5px "Segoe UI",system-ui,sans-serif'; ctx.fillText(cfg.name, 40, 120);
  const cg = ctx.createRadialGradient(480, 0, 20, 480, 0, 520);
  cg.addColorStop(0, alphaC(acc, .1)); cg.addColorStop(1, alphaC(acc, 0)); ctx.fillStyle = cg; ctx.fillRect(0, 0, 960, 420);
  (cfg.props || []).slice().sort((a, b) => a.y - b.y).forEach(p => drawProp(p, acc, t));
  drawStation(cfg, acc, t);
  drawLockChip(cfg.station.x, cfg.station.y - 100, GAME_MISSION[cfg.station.game]);
  izb(22, 500, 140, 82, 8, '#7a4b2a', 'rgba(255,255,255,.25)'); izb(34, 510, 116, 70, 6, '#c9873f');
  ctx.fillStyle = '#ffe9a8'; ctx.beginPath(); ctx.arc(136, 546, 5, 0, 7); ctx.fill();
  izb(30, 556, 124, 24, 8, '#ef4444'); ctx.fillStyle = '#fff'; ctx.font = 'bold 10px "Segoe UI",sans-serif'; ctx.textAlign = 'center';
  ctx.fillText('🚪 RA THÀNH PHỐ', 92, 572); ctx.textAlign = 'left';
  [cfg.npc, { x: S.p.x, y: S.p.y, sprite: 'p' }].map(o => ({ k: o.y, f: () => drawSprite(o.x, o.y, o.sprite) }))
    .sort((a, b) => a.k - b.k).forEach(o => o.f());
};

/* ===== V4: VĂN PHÒNG / NETWORK ROOM / LAB PHẦN CỨNG (chibi) ===== */
const IZF = '"Segoe UI",system-ui,sans-serif';
function izPill(txt, x, y, w, c) {
  izb(x, y, w, 24, 8, c, 'rgba(255,255,255,.3)');
  ctx.fillStyle = '#fff'; ctx.font = 'bold 11px ' + IZF; ctx.textAlign = 'center'; ctx.fillText(txt, x + w / 2, y + 16); ctx.textAlign = 'left';
}
function izDoor() {
  izb(22, 500, 140, 82, 8, '#7a4b2a', 'rgba(255,255,255,.25)'); izb(34, 510, 116, 70, 6, '#c9873f');
  ctx.fillStyle = '#ffe9a8'; ctx.beginPath(); ctx.arc(136, 546, 5, 0, 7); ctx.fill();
  izPill('🚪 RA THÀNH PHỐ', 28, 556, 128, '#ef4444');
}
function izWin(x, y, w, h, a) {
  const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, S.weather === 'night' ? '#1b2a52' : '#7cc8ff'); g.addColorStop(1, S.weather === 'night' ? '#3b4a7a' : '#e4f5ff');
  ctx.fillStyle = g; ctx.fillRect(x, y, w, h); ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.fillRect(x + 6, y + 6, w * .4, 5);
  ctx.strokeStyle = IZO; ctx.lineWidth = 3; ctx.strokeRect(x, y, w, h); ctx.fillStyle = IZO; ctx.fillRect(x + w / 2 - 1, y, 3, h);
  ctx.fillStyle = alphaC(a, .85); ctx.fillRect(x - 5, y - 3, 8, h + 6); ctx.fillRect(x + w - 3, y - 3, 8, h + 6);
}
function izChair(x, y, c) { izb(x, y, 28, 16, 7, c || '#5a86f2', 'rgba(255,255,255,.3)'); }
function izBench(x, y) {
  izs(x, y + 90, 84); izb(x - 62, y + 50, 10, 40, 3, '#5a3a20'); izb(x + 52, y + 50, 10, 40, 3, '#5a3a20');
  izb(x - 70, y + 20, 140, 30, 6, '#c9935a', 'rgba(255,255,255,.3)');
}
function izSign(x, y, c, title, sub) {
  izb(x - 68, y - 74, 136, 40, 10, c, 'rgba(255,255,255,.3)');
  ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.font = 'bold 11px ' + IZF; ctx.fillText(title, x, y - 56);
  ctx.font = '9px ' + IZF; ctx.fillText(sub, x, y - 43); ctx.textAlign = 'left';
}
drawOffice = function () {
  const t = Date.now() / 1000;
  for (let y = 0; y < 600; y += 26) { ctx.fillStyle = (y / 26) % 2 ? '#b98349' : '#ad7a43'; ctx.fillRect(0, y, 960, 26); ctx.fillStyle = 'rgba(60,30,10,.22)'; ctx.fillRect(0, y + 24, 960, 2); }
  ctx.fillStyle = '#3d4f6d'; ctx.fillRect(0, 0, 960, 52); ctx.fillStyle = '#c7d2e4'; ctx.fillRect(0, 46, 960, 8); ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.fillRect(0, 54, 960, 5);
  for (let i = 0; i < 5; i++) izWin(140 + i * 130, 8, 52, 32, '#38bdf8');
  const rug = (x, y, w, h, c) => { ctx.fillStyle = c; rr(ctx, x, y, w, h, 16); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.28)'; ctx.lineWidth = 2; ctx.setLineDash([8, 7]); rr(ctx, x + 6, y + 6, w - 12, h - 12, 12); ctx.stroke(); ctx.setLineDash([]); };
  rug(20, 62, 180, 140, 'rgba(56,130,200,.30)'); rug(230, 62, 200, 195, 'rgba(56,130,200,.30)');
  rug(30, 310, 200, 140, 'rgba(250,204,21,.22)'); rug(480, 310, 230, 160, 'rgba(34,197,94,.22)');
  izPill('1. LỄ TÂN', 30, 70, 100, '#0369a1'); izPill('2. PHÒNG KẾ TOÁN', 240, 70, 150, '#0369a1');
  izPill('3. PHÒNG HỌP LỚN', 40, 312, 150, '#b45309'); izPill('5. PANTRY & TRÀ', 490, 312, 140, '#15803d');
  izs(100, 156, 70); izb(40, 118, 120, 34, 8, '#c9935a', 'rgba(255,255,255,.3)'); izb(132, 106, 16, 14, 7, '#f43f5e');
  izs(315, 208, 90); izb(238, 132, 154, 72, 9, '#c9935a', 'rgba(255,255,255,.3)');
  izb(268, 108, 48, 36, 5, '#1d2740'); ctx.fillStyle = S.isFixed ? '#22c55e' : '#ef4444'; rr(ctx, 272, 112, 40, 24, 3); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.font = 'bold 14px ' + IZF; ctx.textAlign = 'center'; ctx.fillText(S.isFixed ? '✔' : '✖', 292, 130); ctx.textAlign = 'left';
  izb(330, 146, 40, 10, 3, '#e5e9f2');
  izs(135, 432, 100); izChair(66, 334); izChair(116, 334); izChair(166, 334); izChair(66, 428); izChair(116, 428); izChair(166, 428);
  izb(48, 352, 174, 74, 12, '#d9a066', 'rgba(255,255,255,.35)'); izb(100, 372, 70, 32, 4, '#cfd8e8'); ctx.fillStyle = 'rgba(56,189,248,.65)'; ctx.fillRect(106, 377, 58, 22);
  izs(565, 392, 90); izb(490, 348, 150, 40, 6, '#8aa0bf', 'rgba(255,255,255,.35)'); izb(500, 322, 26, 28, 5, '#e24d4d'); izb(560, 358, 40, 14, 4, '#e5e9f2');
  izs(678, 402, 26); izb(662, 340, 32, 58, 6, '#eef3fb', 'rgba(255,255,255,.4)'); ctx.fillStyle = '#38bdf8'; ctx.beginPath(); ctx.arc(678, 326, 13, 0, 7); ctx.fill(); ctx.strokeStyle = IZO; ctx.lineWidth = 2; ctx.stroke();
  izs(560, 475, 40); ctx.fillStyle = '#c9935a'; ctx.beginPath(); ctx.arc(560, 445, 28, 0, 7); ctx.fill(); ctx.stroke();
  izb(548, 436, 10, 10, 3, '#fff'); izb(566, 442, 10, 10, 3, '#fff');
  izb(712, 56, 248, 224, 12, '#17233a'); izb(740, 104, 90, 168, 6, '#2b3d5c', 'rgba(255,255,255,.2)'); izb(840, 104, 90, 168, 6, '#2b3d5c', 'rgba(255,255,255,.2)');
  ctx.fillStyle = alphaC('#38bdf8', .4 + Math.sin(t * 3) * .2); ctx.fillRect(832, 112, 4, 152);
  izb(726, 62, 214, 30, 9, '#0284c7', 'rgba(255,255,255,.3)'); ctx.fillStyle = '#fff'; ctx.font = 'bold 11px ' + IZF; ctx.fillText('🔒 NETWORK ROOM ➔', 742, 82);
  izDoor();
  drawSprite(282, 152, 'lan'); drawSprite(S.p.x, S.p.y, 'p');
};
drawNetworkRoom = function () {
  const t = Date.now() / 1000;
  ctx.fillStyle = '#0d1526'; ctx.fillRect(0, 0, 960, 600); ctx.fillStyle = 'rgba(56,189,248,.06)';
  for (let y = 100; y < 600; y += 40) for (let x = 0; x < 960; x += 40) if (((x + y) / 40) % 2 === 0) ctx.fillRect(x, y, 40, 40);
  ctx.fillStyle = '#16233d'; ctx.fillRect(0, 0, 960, 100); ctx.fillStyle = '#223559'; for (let x = 0; x < 960; x += 60) ctx.fillRect(x, 0, 3, 100);
  ctx.fillStyle = 'rgba(56,189,248,.85)'; ctx.fillRect(0, 98, 960, 4);
  izb(60, 54, 840, 14, 5, '#3a4a6a');
  ['#f59e0b', '#22c55e', '#38bdf8', '#ef4444'].forEach((c, k) => [0, 1, 2].forEach(i => {
    const x = 240 + i * 240 + k * 12 - 18, sw = Math.sin(t + k + i) * 3;
    ctx.strokeStyle = c; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x, 68); ctx.quadraticCurveTo(x + sw, 100, x, 130); ctx.stroke();
  }));
  izPill('🔒 3. NETWORK ROOM - RACK & THIẾT BỊ', 30, 14, 300, '#0284c7');
  const pad = .25 + Math.sin(t * 3) * .1; ctx.fillStyle = alphaC('#38bdf8', pad); ellipsePath(ctx, 260, 440, 62, 18); ctx.fill();
  ctx.fillStyle = '#7dd3fc'; ctx.font = 'bold 9px ' + IZF; ctx.textAlign = 'center'; ctx.fillText('CONSOLE', 260, 444); ctx.textAlign = 'left';
  ['RACK01', 'RACK02', 'RACK03'].forEach((name, i) => {
    const rx = 180 + i * 240, main = i === 0;
    izs(rx + 70, 384, 84); izb(rx, 130, 140, 250, 8, main ? '#2c4468' : '#2a3550', 'rgba(255,255,255,.15)');
    if (main) { ctx.strokeStyle = alphaC('#38bdf8', .6 + Math.sin(t * 3) * .3); ctx.lineWidth = 3; rr(ctx, rx - 2, 128, 144, 254, 9); ctx.stroke(); }
    izb(rx + 4, 134, 132, 14, 4, main ? '#0369a1' : '#334155'); ctx.fillStyle = '#fff'; ctx.font = 'bold 10px ' + IZF; ctx.fillText(name, rx + 10, 145);
    for (let u = 0; u < 6; u++) {
      const uy = 152 + u * 36; izb(rx + 8, uy, 124, 28, 3, '#111a2c');
      ctx.fillStyle = Math.sin(t * 4 + u * 1.3 + i) > 0 ? '#4ade80' : '#14532d'; ctx.fillRect(rx + 14, uy + 11, 5, 5);
      ctx.fillStyle = (S.isFixed || i > 0) ? '#22c55e' : '#ef4444'; ctx.fillRect(rx + 24, uy + 11, 5, 5);
      for (let q = 0; q < 8; q++) { ctx.fillStyle = '#475569'; ctx.fillRect(rx + 48 + q * 7.5, uy + 8, 5, 12); }
    }
  });
  izb(26, 520, 150, 40, 10, '#0284c7', 'rgba(255,255,255,.3)'); ctx.fillStyle = '#fff'; ctx.font = 'bold 11px ' + IZF; ctx.fillText('⬅ VỀ VĂN PHÒNG', 44, 545);
  drawSprite(120, 200, 'tuan'); drawSprite(S.p.x, S.p.y, 'p');
};
drawWorkbench = function (x, y, icon, title, sub, color, done) {
  const t = Date.now() / 1000; izBench(x, y);
  izb(x - 40, y - 30, 80, 52, 6, '#232d44'); izb(x - 34, y - 24, 68, 40, 4, '#0e1424');
  izb(x - 30, y - 18, 5, 18, 1, '#a855f7'); izb(x - 22, y - 18, 5, 18, 1, '#f59e0b'); izb(x - 30, y + 4, 40, 9, 2, '#475569');
  const fx = x + 18, fy = y - 8; ctx.fillStyle = '#1e293b'; ctx.beginPath(); ctx.arc(fx, fy, 11, 0, 7); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2.5; for (let k = 0; k < 3; k++) { const a = t * 6 + k * 2.094; ctx.beginPath(); ctx.moveTo(fx, fy); ctx.lineTo(fx + Math.cos(a) * 9, fy + Math.sin(a) * 9); ctx.stroke(); }
  ctx.fillStyle = done ? '#22c55e' : '#ef4444'; ctx.beginPath(); ctx.arc(x + 32, y - 25, 3 + Math.sin(t * 5) * .6, 0, 7); ctx.fill();
  izSign(x, y, color, `${icon} ${title}`, sub);
};
drawCrimpStation = function (x, y, done) {
  izBench(x, y); izb(x - 30, y - 20, 60, 10, 3, '#6b7280', 'rgba(255,255,255,.3)');
  izb(x - 46, y - 18, 18, 8, 4, '#ef4444'); izb(x + 28, y - 18, 18, 8, 4, '#ef4444');
  ['#f59e0b', '#22c55e', '#38bdf8', '#ef4444', '#a855f7'].forEach((c, i) => { izb(x - 32 + i * 15, y + 2, 10, 14, 2, '#eef2f7'); ctx.fillStyle = c; ctx.fillRect(x - 30 + i * 15, y + 4, 6, 4); });
  [14, 8].forEach((r, i) => { ctx.strokeStyle = IZO; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(x + 45, y - 5, r, 0, 6.2); ctx.stroke(); ctx.strokeStyle = i ? '#f59e0b' : '#0ea5e9'; ctx.lineWidth = 4; ctx.stroke(); });
  izSign(x, y, done ? '#16a34a' : '#f59e0b', '🔨 BẤM CÁP RJ45', 'Bấm [E] để thực hành T568B');
};
drawDiagStation = function (x, y, done) {
  izBench(x, y); izb(x - 40, y - 30, 80, 52, 6, '#232d44'); ctx.fillStyle = done ? '#14532d' : '#3a0d0d'; rr(ctx, x - 34, y - 24, 68, 40, 4); ctx.fill();
  ctx.fillStyle = done ? '#bbf7d0' : '#fca5a5'; ctx.font = 'bold 10px ' + IZF; ctx.textAlign = 'center'; ctx.fillText(done ? '✔ OK' : '✖ NO POST', x, y - 1); ctx.textAlign = 'left';
  if (!done) {
    const b = Math.sin(Date.now() * .005) * 3; ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.moveTo(x + 50, y - 44 + b); ctx.lineTo(x + 62, y - 20 + b); ctx.lineTo(x + 38, y - 20 + b); ctx.closePath(); ctx.fill(); ctx.strokeStyle = IZO; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = IZO; ctx.font = 'bold 13px ' + IZF; ctx.textAlign = 'center'; ctx.fillText('!', x + 50, y - 25 + b); ctx.textAlign = 'left';
  }
  izSign(x, y, done ? '#16a34a' : '#dc2626', '🩺 CHẨN ĐOÁN PC', 'Bấm [E] để sửa máy');
};
drawHardwareLab = function () {
  ctx.fillStyle = '#243247'; ctx.fillRect(0, 0, 960, 600); ctx.fillStyle = 'rgba(255,255,255,.05)';
  for (let y = 130; y < 600; y += 44) for (let x = 0; x < 960; x += 44) if (((x + y) / 44) % 2 === 0) ctx.fillRect(x, y, 44, 44);
  ctx.fillStyle = '#34445e'; ctx.fillRect(0, 0, 960, 130); ctx.fillStyle = '#2a3850'; for (let x = 0; x < 960; x += 24) ctx.fillRect(x, 0, 10, 124);
  for (let x = 0; x < 960; x += 40) { ctx.fillStyle = '#facc15'; ctx.fillRect(x, 126, 20, 6); ctx.fillStyle = IZO; ctx.fillRect(x + 20, 126, 20, 6); }
  const cg = ctx.createRadialGradient(480, 0, 20, 480, 0, 520); cg.addColorStop(0, 'rgba(250,204,21,.14)'); cg.addColorStop(1, 'rgba(250,204,21,0)'); ctx.fillStyle = cg; ctx.fillRect(0, 0, 960, 420);
  izPill('🔧 4. LAB PHẦN CỨNG & IT SUPPORT', 30, 14, 280, '#15803d');
  izb(380, 54, 400, 64, 6, '#27354f'); ctx.fillStyle = '#3a4a6a'; ctx.fillRect(386, 84, 388, 5);
  for (let i = 0; i < 8; i++) { izb(392 + i * 48, 62, 36, 18, 3, ['#0284c7', '#16a34a', '#f59e0b', '#ef4444', '#a855f7', '#38bdf8'][i % 6], 'rgba(255,255,255,.3)'); }
  ctx.fillStyle = '#86efac'; ctx.font = 'bold 10px ' + IZF; ctx.fillText('📦 KHO LINH KIỆN (CPU / RAM / GPU / SSD / PSU...)', 396, 106);
  drawWorkbench(200, 250, '🛠️', 'LẮP RÁP PC', 'Bấm [E] để lắp máy', '#0284c7', S.missionsDone.pcBuild); drawLockChip(200, 168, 'pcBuild');
  drawCrimpStation(480, 250, S.missionsDone.crimp); drawLockChip(480, 168, 'crimp');
  drawDiagStation(760, 250, S.missionsDone.diag); drawLockChip(760, 168, 'diag');
  izDoor();
  drawSprite(680, 470, 'huong'); drawSprite(S.p.x, S.p.y, 'p');
};

/* ===== V5: TOÀ NHÀ + CÂY CHIBI, TÊN NHÂN VẬT ===== */
const PLAYER_NAME = 'Nhân-IT';
const IZ_NAMES = { lan:['Chị Lan','#facc15'], tuan:['Tuấn (Net)','#22c55e'], huong:['Chị Hương','#f59e0b'], duc:['Thầy Đức','#c084fc'],
  linh:['Chị Linh','#38bdf8'], khoa:['Anh Khoa','#0ea5e9'], mai:['Chị Mai','#10b981'], son:['Anh Sơn','#f87171'] };
const _sprNoName = drawSprite;
drawSprite = function (x, y, r = 'p') {
  _sprNoName(x, y, r);
  const me = r === 'p', [nm, col] = me ? [PLAYER_NAME, '#38bdf8'] : (IZ_NAMES[r] || ['???', '#94a3b8']);
  const cx = x + 10, h = me ? 24 : 17, ty = y - (me ? 33 : 24) + (me ? Math.sin(Date.now() / 330) * 1.5 : 0);
  ctx.save(); ctx.font = (me ? 'bold 14px ' : 'bold 10.5px ') + IZF;
  const w = ctx.measureText(nm).width + (me ? 38 : 16), g = ctx.createLinearGradient(0, ty, 0, ty + h);
  g.addColorStop(0, me ? '#22b8ff' : '#1e293b'); g.addColorStop(1, me ? '#0369a1' : '#0f172a');
  if (me) { ctx.fillStyle = 'rgba(56,189,248,.28)'; rr(ctx, cx - w / 2 - 4, ty - 4, w + 8, h + 8, h / 2 + 4); ctx.fill(); }
  ctx.fillStyle = g; rr(ctx, cx - w / 2, ty, w, h, h / 2); ctx.fill(); ctx.shadowBlur = 0;
  ctx.strokeStyle = me ? '#e0f7ff' : col; ctx.lineWidth = me ? 2 : 1.4; rr(ctx, cx - w / 2, ty, w, h, h / 2); ctx.stroke();
  ctx.fillStyle = me ? '#0369a1' : '#0f172a'; ctx.beginPath(); ctx.moveTo(cx - 4, ty + h - .5); ctx.lineTo(cx + 4, ty + h - .5); ctx.lineTo(cx, ty + h + 5); ctx.fill();
  ctx.textAlign = 'center'; ctx.fillStyle = me ? '#fff' : col;
  if (me) { ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 3; ctx.fillText(nm, cx + 9, ty + 17); ctx.shadowBlur = 0; ctx.font = '13px "Segoe UI Emoji",sans-serif'; ctx.fillText('💻', cx - w / 2 + 14, ty + 17); }
  else ctx.fillText(nm, cx, ty + 12.5);
  ctx.restore();
};
const IZ_BW = { OFFICE: '#f6dcaa', ACADEMY: '#dcc8f7', IT: '#c4e6fb', HARDWARE: '#c6ecce', DC: '#bfe3f2', SALES: '#c4eedd', ISP: '#f7c9c4' };
function izBldSpr(id, x, y) {
  const m = SPR_META['bld_' + id.toLowerCase()] || { w: 190, ay: 110 }, b = blds.find(q => q.id === id), t = Date.now() / 1000;
  const W = Math.min(m.w, b ? b.w + 6 : 190), H = Math.max(m.ay, 84), L = x - W / 2, T = y - H, rh = H * .34, c = b ? b.c : '#38bdf8';
  const night = S.weather === 'night';
  izs(x, y, W / 2 + 6);
  if (id === 'ACADEMY') { izb(L + W - 30, T - 16, 3, 20, 1, '#64748b'); ctx.fillStyle = '#facc15'; ctx.fillRect(L + W - 27, T - 15, 16, 9); ctx.strokeStyle = IZO; ctx.lineWidth = 1.5; ctx.strokeRect(L + W - 27, T - 15, 16, 9); }
  if (id === 'IT') { izb(L + 24, T - 18, 3, 22, 1, '#64748b'); ctx.fillStyle = Math.sin(t * 5) > 0 ? '#ef4444' : '#7f1d1d'; ctx.beginPath(); ctx.arc(L + 25.5, T - 19, 4, 0, 7); ctx.fill(); }
  if (id === 'ISP') { izb(L + W - 26, T - 8, 4, 14, 1, '#64748b'); ctx.fillStyle = '#e5e7eb'; ctx.beginPath(); ctx.ellipse(L + W - 24, T - 10, 14, 8, -.5, 0, 7); ctx.fill(); ctx.strokeStyle = IZO; ctx.lineWidth = 2; ctx.stroke(); }
  izb(L, T + rh - 6, W, H - rh + 6, 10, IZ_BW[id] || '#e5e7eb', 'rgba(255,255,255,.5)');
  ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(L - 8, T + rh + 2); ctx.lineTo(L + 14, T); ctx.lineTo(L + W - 14, T); ctx.lineTo(L + W + 8, T + rh + 2); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = IZO; ctx.lineWidth = 2.5; ctx.lineJoin = 'round'; ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,.28)'; ctx.fillRect(L + 18, T + 4, W - 36, 5);
  const meta = BLD_META[id]; ctx.font = '19px "Segoe UI Emoji",sans-serif'; ctx.textAlign = 'center'; ctx.fillText(meta ? meta.icon : '🏢', x, T + rh * .82); ctx.textAlign = 'left';
  const wy = T + rh + 10;
  [[L + 14], [L + 42], [L + W - 64], [L + W - 36]].forEach(([wx], i) => {
    if (id === 'DC') { const fx = wx + 11, fy = wy + 11; izb(wx - 1, wy - 1, 24, 24, 12, '#1f3b52'); ctx.strokeStyle = '#7dd3fc'; ctx.lineWidth = 2;
      for (let k = 0; k < 3; k++) { const a = t * 6 * (i % 2 ? 1 : -1) + k * 2.094; ctx.beginPath(); ctx.moveTo(fx, fy); ctx.lineTo(fx + Math.cos(a) * 9, fy + Math.sin(a) * 9); ctx.stroke(); } return; }
    izb(wx, wy, 22, 22, 4, night || Math.sin(t + i * 2) > -.2 && i % 2 ? '#ffe9a8' : '#9bd4f5'); ctx.fillStyle = IZO; ctx.fillRect(wx + 10, wy, 2, 22); ctx.fillRect(wx, wy + 10, 22, 2);
  });
  if (id === 'SALES' || id === 'OFFICE') for (let k = 0; k < 6; k++) { ctx.fillStyle = k % 2 ? '#fff' : c; ctx.fillRect(x - 24 + k * 8, y - 40, 8, 10); }
  izb(x - 14, y - 30, 28, 30, 7, c, 'rgba(255,255,255,.35)'); ctx.fillStyle = '#ffe9a8'; ctx.beginPath(); ctx.arc(x + 8, y - 14, 2.2, 0, 7); ctx.fill();
}
function izTree(x, y, s, v) {
  izs(x, y + 1, 24 * s); izb(x - 4 * s, y - 14 * s, 8 * s, 15 * s, 2, '#7a4b2a');
  const g = ['#2f9e5b', '#27894f', '#3aa866'][v]; ctx.lineJoin = 'round';
  [[46, 30, 12], [38, 28, 34], [28, 26, 54]].forEach(([bw, th, by]) => {
    const l = x - bw * s / 2, r = x + bw * s / 2, bot = y - by * s + 12 * s, top = bot - th * s;
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x, top); ctx.lineTo(r, bot); ctx.lineTo(l, bot); ctx.closePath(); ctx.fill(); ctx.strokeStyle = IZO; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.fillStyle = '#f4f9ff'; ctx.beginPath(); ctx.moveTo(x, top + 1); ctx.lineTo(x + bw * s * .24, top + th * s * .5); ctx.lineTo(x + bw * s * .08, top + th * s * .42); ctx.lineTo(x - bw * s * .08, top + th * s * .52); ctx.lineTo(x - bw * s * .24, top + th * s * .5); ctx.closePath(); ctx.fill();
  });
  if (v === 2) [[-8, -30, '#ef4444'], [9, -46, '#facc15'], [-3, -62, '#38bdf8']].forEach(([dx, dy, c]) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x + dx * s, y + dy * s, 3 * s, 0, 7); ctx.fill(); });
}
function izLamp(x, y, s) {
  izs(x, y + 1, 12 * s); izb(x - 3 * s, y - 56 * s, 6 * s, 56 * s, 2, '#475569'); izb(x - 9 * s, y - 6 * s, 18 * s, 6 * s, 3, '#334155');
  ctx.fillStyle = S.weather === 'night' ? '#fff3b0' : '#fde68a'; ctx.beginPath(); ctx.arc(x, y - 60 * s, 8 * s, 0, 7); ctx.fill(); ctx.strokeStyle = IZO; ctx.lineWidth = 2.5; ctx.stroke();
}
function izSnowman(x, y, s) {
  izs(x, y + 1, 18 * s); [[0, -10, 13, '#fff'], [0, -29, 10, '#fff']].forEach(([dx, dy, r, c]) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y + dy * s, r * s, 0, 7); ctx.fill(); ctx.strokeStyle = IZO; ctx.lineWidth = 2.5; ctx.stroke(); });
  ctx.fillStyle = '#0f172a'; ctx.fillRect(x - 4 * s, y - 32 * s, 2 * s, 2 * s); ctx.fillRect(x + 3 * s, y - 32 * s, 2 * s, 2 * s);
  ctx.fillStyle = '#fb923c'; ctx.beginPath(); ctx.moveTo(x, y - 29 * s); ctx.lineTo(x + 9 * s, y - 27 * s); ctx.lineTo(x, y - 25 * s); ctx.fill();
  izb(x - 8 * s, y - 46 * s, 16 * s, 9 * s, 2, '#ef4444'); izb(x - 11 * s, y - 38 * s, 22 * s, 4 * s, 2, '#b91c1c');
}
function izPresent(x, y, s, v) {
  const c = ['#ef4444', '#3b82f6', '#a855f7'][v]; izs(x, y + 1, 14 * s); izb(x - 11 * s, y - 18 * s, 22 * s, 18 * s, 3, c, 'rgba(255,255,255,.3)');
  ctx.fillStyle = '#facc15'; ctx.fillRect(x - 2 * s, y - 18 * s, 4 * s, 18 * s); ctx.fillRect(x - 11 * s, y - 11 * s, 22 * s, 4 * s);
  ctx.beginPath(); ctx.arc(x - 4 * s, y - 21 * s, 4 * s, 0, 7); ctx.arc(x + 4 * s, y - 21 * s, 4 * s, 0, 7); ctx.fill();
}
const _dsOld = drawSpr;
drawSpr = function (name, x, y, s) {
  s = s || 1;
  if (name.indexOf('bld_') === 0) { izBldSpr(name.slice(4).toUpperCase(), x, y); return true; }
  let m = /^p_tree_snow_([abc])$/.exec(name); if (m) { izTree(x, y, s, 'abc'.indexOf(m[1])); return true; }
  m = /^p_present_([abc])$/.exec(name); if (m) { izPresent(x, y, s, 'abc'.indexOf(m[1])); return true; }
  if (name === 'p_lantern') { izLamp(x, y, s); return true; }
  if (name === 'p_snowman') { izSnowman(x, y, s); return true; }
  return _dsOld(name, x, y, s);
};

/* ===== V6: DÂN CƯ TRONG THÀNH PHỐ (NPC đi lại, chào hỏi) ===== */
const AMB_G = ['Chào IT!', 'A, vua mọi nghề!', 'IT đa phương tiện kìa!', 'Master Culi kìa!', 'Đại ca Nhân-IT!', 'Cứu tinh công ty đây rồi!', 'Thánh sửa máy in tới rồi!',
  'IT ơi, wifi yếu quá!', 'Nhân-IT, restart thử chưa?', 'Ông trùm bấm cáp kìa!', 'IT ơi, em quên mật khẩu rồi!', 'Hôm nay có ca nào khó không IT?', 'Chào sếp IT!', 'Vua fix bug tới rồi!'];
const AMB_K = {
  drink: ['Ực ực… nước mát quá!', 'Cây nước này lạnh ghê!', 'Hết nước rồi, IT thay bình giúp em!'],
  meet: ['Suỵt… đang họp mà!', 'Deadline tuần sau nha cả nhà!', 'Máy chiếu lại không lên hình rồi…', 'Ai share màn hình giùm cái!'],
  present: ['Slide tiếp theo nè…', 'Số liệu quý này đẹp lắm!', 'Có câu hỏi nào không ạ?'],
  recep: ['Chào mừng đến công ty!', 'Anh chị cần gặp ai ạ?', 'Có khách tới, ai nhận giùm!'],
  desk: ['Ticket đâu mà nhiều thế…', 'Cà phê đâu rồi?', 'Lỗi này lạ ghê…', 'Hôm nay có bánh không ta?'],
  walk: ['Trễ họp rồi trễ họp rồi!', 'Trưa nay ăn gì nhỉ?', 'Wifi chỗ này chập chờn quá…', 'Đi photo tài liệu cái…'],
  chat: ['Nghe nói server sập đêm qua!', 'Cuối tuần đi cà phê không?', 'Order trà sữa nhóm mình nhé!', 'IT dạo này ngầu ghê!']
};
const AMB_H = ['#1e293b', '#4a2c14', '#78350f', '#0f172a', '#a16207', '#312e81', '#7c2d12', '#292524'];
const AMB_S = ['#f97316', '#14b8a6', '#8b5cf6', '#ec4899', '#84cc16', '#eab308', '#06b6d4', '#f43f5e', '#6366f1', '#22c55e', '#fb923c', '#0ea5e9'];
for (let i = 0; i < 14; i++) ROLE_C['a' + i] = [AMB_H[(i * 3) % AMB_H.length], AMB_S[(i * 5) % AMB_S.length]];
const AMBS = {};
const AMB_RING = [[320, 146], [640, 146], [726, 232], [726, 372], [640, 456], [320, 456], [234, 372], [234, 232]];
function ambBuild(sc) {
  const mk = (role, fx, fy, o) => {
    const n = Object.assign({ role, fx, fy, dir: 1, ph: 0, moving: false, wait: Math.random() * 3, v: 40, i: 0, sayT: 0, say: '', cool: Math.random() * 3, chat: 4 + Math.random() * 8, kind: 'walk', act: '', sit: false, path: null }, o);
    if (n.path) { const q = n.path[(n.i + n.path.length - 1) % n.path.length]; n.fx = q[0]; n.fy = q[1]; }
    return n;
  };
  const rot = (a, k) => a.slice(k).concat(a.slice(0, k));
  if (sc === 'WORLD') return [
    mk('a0', 0, 0, { path: AMB_RING, i: 1, v: 44 }), mk('a1', 0, 0, { path: AMB_RING.slice().reverse(), i: 1, v: 38 }), mk('a2', 0, 0, { path: rot(AMB_RING, 3), i: 1, v: 50 }),
    mk('a3', 0, 0, { path: [[70, 175], [230, 175]], i: 1, v: 40 }), mk('a4', 0, 0, { path: [[890, 175], [706, 175]], i: 1, v: 46 }),
    mk('a5', 0, 0, { path: [[70, 440], [890, 440]], i: 1, v: 52 }), mk('a6', 0, 0, { path: [[890, 440], [70, 440]], i: 1, v: 42 }),
    mk('a7', 440, 364, { kind: 'chat', dir: 1 }), mk('a8', 468, 364, { kind: 'chat', dir: -1 })];
  if (sc === 'OFFICE') return [
    mk('a3', 146, 114, { kind: 'recep', dir: -1 }), mk('a9', 648, 398, { kind: 'drink', act: 'drink' }),
    mk('a4', 80, 344, { kind: 'meet', sit: true }), mk('a7', 180, 344, { kind: 'meet', sit: true }), mk('a10', 130, 438, { kind: 'meet', sit: true }),
    mk('a11', 248, 396, { kind: 'present', dir: -1 }), mk('a12', 520, 412, { kind: 'chat' }),
    mk('a8', 0, 0, { path: [[120, 262], [330, 284], [560, 284], [330, 284]], i: 1 })];
  if (sc === 'NET_ROOM') return [mk('a10', 0, 0, { path: [[330, 440], [560, 440], [800, 440], [560, 440]], i: 1, v: 46 })];
  if (sc === 'HARDWARE_LAB') return [mk('a11', 0, 0, { path: [[300, 382], [600, 382], [860, 382], [600, 382]], i: 1, v: 46 })];
  const c = INTERIORS[sc]; if (!c) return [];
  const rs = { ACADEMY: ['a5', 'a6'], IT: ['a2', 'a13'], DC: ['a0', 'a9'], SALES: ['a1', 'a12'], ISP: ['a7', 'a4'] }[sc] || ['a5', 'a6'];
  const d = (c.props || []).find(q => q.t === 'desk' && q.y > 400) || { x: 280, y: 460, w: 150 };
  return [mk(rs[0], 0, 0, { path: [[300, 332], [560, 332], [430, 404], [300, 404]], i: 1 }), mk(rs[1], d.x + d.w + 28, d.y + 44, { kind: 'desk', dir: -1 })];
}
function ambList() { return AMBS[S.scene] || (AMBS[S.scene] = ambBuild(S.scene)); }
function ambStep() {
  const now = performance.now(), dt = Math.min(.05, (now - (ambStep.t || now)) / 1000); ambStep.t = now;
  const px = S.p.x + 10 + (S.scene === 'STREET' ? window._camX || 0 : 0), py = S.p.y + 30;
  const busy = () => document.getElementById('dialog').style.display === 'flex' || document.querySelector('.modal[style*="flex"]');
  ambList().forEach(n => {
    n.sayT -= dt; n.cool -= dt; n.chat -= dt; n.wait -= dt; n.moving = false;
    if (Math.hypot(n.fx - px, n.fy - py) < 80 && n.cool <= 0 && !busy()) {
      const K = AMB_K[n.kind] || [];
      n.say = (Math.random() < .35 && K.length) ? K[Math.random() * K.length | 0] : AMB_G[Math.random() * AMB_G.length | 0];
      n.sayT = 3.2; n.cool = 9 + Math.random() * 6; n.chat = 8 + Math.random() * 6; n.dir = px > n.fx ? 1 : -1; n.wait = Math.max(n.wait, 1.8);
    } else if (n.chat <= 0) {
      const K = AMB_K[n.kind]; if (K && n.sayT <= 0) { n.say = K[Math.random() * K.length | 0]; n.sayT = 2.8; } n.chat = 9 + Math.random() * 9;
    }
    if (!n.path || n.wait > 0) return;
    const T = n.path[n.i], dx = T[0] - n.fx, dy = T[1] - n.fy, dist = Math.hypot(dx, dy), st = n.v * dt;
    if (dist <= st) { n.fx = T[0]; n.fy = T[1]; n.i = (n.i + 1) % n.path.length; n.wait = Math.random() < .5 ? 0 : 1 + Math.random() * 3; }
    else { n.fx += dx / dist * st; n.fy += dy / dist * st; n.moving = true; if (Math.abs(dx) > 1) n.dir = dx > 0 ? 1 : -1; n.ph += st / 3.6; }
  });
}
function ambDraw(n) {
  const x = n.fx - 10, y = n.fy - 30;
  window._amb = { moving: n.moving, ph: n.ph, dir: n.dir }; ctx.save();
  try {
    if (n.sit) { ctx.beginPath(); ctx.rect(x - 18, y - 24, 56, 48); ctx.clip(); }
    _sprNoName(x, y, n.role);
  } finally { ctx.restore(); window._amb = null; }
  if (n.act === 'drink') { const cx = n.fx + n.dir * 9, cy = n.fy - 14; izb(cx - 3, cy - 4, 7, 9, 2, '#fff'); ctx.fillStyle = '#38bdf8'; ctx.fillRect(cx - 2, cy, 5, 4); }
}
const _spr2 = drawSprite;
drawSprite = function (x, y, r = 'p') {
  if (r !== 'p') return _spr2(x, y, r);
  let A = [], B = []; const pf = y + 30;
  try { const L = ambList().slice().sort((a, b) => a.fy - b.fy); A = L.filter(n => n.fy <= pf); B = L.filter(n => n.fy > pf); } catch (e) {}
  A.forEach(n => { try { ambDraw(n); } catch (e) {} });
  _spr2(x, y, 'p');
  B.forEach(n => { try { ambDraw(n); } catch (e) {} });
};
function ambBubbles() {
  ambList().forEach(n => {
    if (n.sayT <= 0 || !n.say) return;
    ctx.save(); ctx.font = 'bold 11.5px ' + IZF; ctx.globalAlpha = Math.min(1, n.sayT * 2.5);
    const w = ctx.measureText(n.say).width + 20, h = 22, bx = Math.max(4, Math.min((S.scene === 'STREET' ? 2876 : 956) - w, n.fx - w / 2)), by = Math.max(2, n.fy - 63);
    izb(bx, by, w, h, 10, '#fffdf4');
    ctx.fillStyle = '#fffdf4'; ctx.beginPath(); ctx.moveTo(n.fx - 5, by + h - 1); ctx.lineTo(n.fx + 5, by + h - 1); ctx.lineTo(n.fx, by + h + 6); ctx.fill();
    ctx.strokeStyle = IZO; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(n.fx - 5, by + h); ctx.lineTo(n.fx, by + h + 6); ctx.lineTo(n.fx + 5, by + h); ctx.stroke();
    ctx.fillStyle = '#1e293b'; ctx.textAlign = 'center'; ctx.fillText(n.say, bx + w / 2, by + 15); ctx.restore();
  });
}
const _updAmb = update; update = function () { try { ambStep(); } catch (e) {} _updAmb(); };
const _rndAmb = render; render = function () { _rndAmb(); try { ambBubbles(); } catch (e) {} };

/* ============ TỰ ĐỘNG CANH GIỮA MÀN HÌNH (DỌC VÀ NGANG) ============ */
function fitApp() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const isPortrait = h > w;
  const app = document.getElementById('app');
  const touch = document.getElementById('touch');
  if (!app) return;

  if (isPortrait) {
    // Màn hình dọc: Khung game ở trên, phím bấm ở dưới
    const scale = Math.min((w - 12) / 960, (h * 0.48) / 600);
    app.style.left = '50%';
    app.style.top = `${10 + (300 * scale)}px`;
    app.style.transform = `translate(-50%, -50%) scale(${scale})`;
    if (touch) touch.classList.add('portrait-mode');
  } else {
    // Màn hình ngang: Khung game canh giữa toàn màn hình
    const scale = Math.min((w - 16) / 960, (h - 16) / 600);
    app.style.left = '50%';
    app.style.top = '50%';
    app.style.transform = `translate(-50%, -50%) scale(${scale})`;
    if (touch) touch.classList.remove('portrait-mode');
  }
}
window.addEventListener('resize', fitApp);
window.addEventListener('orientationchange', () => setTimeout(fitApp, 200));

/* ============ ĐIỀU KHIỂN CẢM ỨNG ĐỘC LẬP (KHÔNG BỊ LỖI BLUR) ============ */


function setupBtn(id, dirKey) {
  const el = document.getElementById(id);
  if (!el) return;

  const press = (e) => {
    e.preventDefault(); e.stopPropagation();
    touchDir[dirKey] = true;
    el.classList.add('active');
  };
  const release = (e) => {
    e.preventDefault(); e.stopPropagation();
    touchDir[dirKey] = false;
    el.classList.remove('active');
  };

  el.addEventListener('touchstart', press, { passive: false });
  el.addEventListener('touchend', release, { passive: false });
  el.addEventListener('touchcancel', release, { passive: false });
  el.addEventListener('mousedown', press);
  el.addEventListener('mouseup', release);
  el.addEventListener('mouseleave', release);
}

setupBtn('m-up', 'up');
setupBtn('m-down', 'down');
setupBtn('m-left', 'left');
setupBtn('m-right', 'right');

// Nút tương tác E
const actBtn = document.getElementById('m-act');
if (actBtn) {
  const doActTouch = (e) => {
    e.preventDefault(); e.stopPropagation();
    actBtn.classList.add('active');
    const dlg = document.getElementById('dialog');
    if (dlg && dlg.style.display === 'flex') {
      dlg.style.display = 'none';
    } else {
      doAction();
    }
    setTimeout(() => actBtn.classList.remove('active'), 150);
  };
  actBtn.addEventListener('touchstart', doActTouch, { passive: false });
  actBtn.addEventListener('click', doActTouch);
}
/* ============ BẬT / TẮT TOÀN MÀN HÌNH ============ */
function toggleFullScreen() {
  const doc = window.document;
  const docEl = doc.documentElement;

  const requestFS = docEl.requestFullscreen || docEl.mozRequestFullScreen || docEl.webkitRequestFullScreen || docEl.msRequestFullscreen;
  const cancelFS = doc.exitFullscreen || doc.mozCancelFullScreen || doc.webkitExitFullscreen || doc.msExitFullscreen;

  if (!doc.fullscreenElement && !doc.mozFullScreenElement && !doc.webkitFullscreenElement && !doc.msFullscreenElement) {
    if (requestFS) {
      requestFS.call(docEl);
    }
  } else {
    if (cancelFS) {
      cancelFS.call(doc);
    }
  }
  setTimeout(fitApp, 200);
}
/* ===== V7: PHỐ NGOÀI + ẢI "CÀI WIN DẠO" ===== */
Object.assign(IZ_NAMES, { a2: ['Chị Hoa', '#facc15'], a5: ['Anh Tuấn', '#22c55e'], a8: ['Cô Mai', '#38bdf8'] });
const WIN_JOBS = [
 { who: 'Chị Hoa', ic: '☕', ask: 'Laptop Dell của quán chậm rì, dính virus. Cài lại Win giùm em nha!', qs: [
  ['Việc ĐẦU TIÊN trước khi cài lại Win?', ['Format ổ luôn cho nhanh', 'Sao lưu dữ liệu của khách ra ổ ngoài', 'Mang máy về tiệm tính sau'], 1, 'Luôn backup dữ liệu khách trước khi format!'],
  ['Tạo USB cài Win bằng cách nào?', ['Chép file ISO vào USB', 'Dùng Rufus: chọn ISO + chuẩn UEFI/GPT để tạo USB boot', 'Đổi đuôi .iso thành .exe'], 1, 'USB boot phải tạo bằng Rufus hoặc Media Creation Tool.'],
  ['Máy Dell: phím mở Boot Menu?', ['F12', 'Delete', 'F1'], 0, 'Dell dùng F12 để chọn thiết bị khởi động.'],
  ['Chọn kiểu cài nào để máy sạch virus?', ['Upgrade giữ file cũ', 'Custom: format phân vùng C rồi cài vào đó', 'Cài đè lên ổ D của khách'], 1, 'Custom + format C để xoá sạch virus, giữ nguyên ổ D.']] },
 { who: 'Anh Tuấn', ic: '🏪', ask: 'Máy HP tạp hoá cũ lắm, không nhận USB boot. Anh nhờ em cứu!', qs: [
  ['Máy đời cũ chỉ chạy Legacy BIOS, USB GPT không boot. Làm gì?', ['Tạo lại USB theo MBR/Legacy', 'Khuyên anh mua máy mới', 'Chép ISO vào ổ C'], 0, 'Máy Legacy cần USB chuẩn MBR.'],
  ['Máy HP: phím vào Boot Menu?', ['Esc rồi F9', 'Alt+F4', 'F12 luôn'], 0, 'HP: nhấn Esc rồi chọn F9 (Boot Device Options).'],
  ['Ổ HDD chậm ì ạch, em đề xuất gì?', ['Nâng cấp SSD', 'Đổi chuột mới', 'Mua thêm màn hình'], 0, 'Thay HDD bằng SSD nhanh hơn rõ rệt.'],
  ['Cài xong, bàn giao thế nào cho chuyên nghiệp?', ['Đưa máy rồi đi luôn', 'Test mạng, in, âm thanh rồi mới bàn giao', 'Cài bản crack cho rẻ'], 1, 'Luôn kiểm tra đủ chức năng trước khi giao máy.']] },
 { who: 'Cô Mai', ic: '🏢', ask: 'Máy Asus của cô bật lên báo No bootable device. Cô lo quá!', qs: [
  ['Gặp lỗi No bootable device, kiểm tra gì trước?', ['Vào BIOS xem ổ cứng có nhận và thứ tự boot', 'Thay luôn RAM', 'Đập máy cho nó tỉnh'], 0, 'Xem BIOS có nhận ổ không và Boot Order đúng chưa.'],
  ['Máy Asus: phím vào BIOS?', ['F2 (hoặc Delete)', 'F12', 'Ctrl+C'], 0, 'Asus thường dùng F2 hoặc Delete để vào BIOS.'],
  ['Ổ cứng hỏng nhiều bad sector, em làm gì?', ['Thay SSD mới rồi cài Win', 'Cài tiếp trên ổ hỏng', 'Bỏ qua cảnh báo'], 0, 'Ổ đã hỏng thì thay mới để tránh mất dữ liệu.'],
  ['Cô cần Office, Zalo, Unikey. Tải ở đâu an toàn?', ['Link lạ trên mạng', 'Trang chính thức của hãng', 'Bản crack có người chia sẻ'], 1, 'Chỉ tải phần mềm từ trang chính thức của hãng.']] }];
let WIN = null;
function winClose() { const m = document.getElementById('win-modal'); if (m) m.style.cssText = 'display:none'; WIN = null; }
function winOpen(i) {
  WIN = { i, q: 0, stars: 3, lock: false };
  let m = document.getElementById('win-modal');
  if (!m) { m = document.createElement('div'); m.id = 'win-modal'; m.className = 'modal'; document.getElementById('app').appendChild(m); }
  m.style.cssText = 'display:flex;flex-direction:column;gap:10px;position:absolute;inset:30px 70px;transform:none;animation:none;padding:18px 24px;background:linear-gradient(160deg,#0f1a33,#0a1224);border:2px solid #38bdf8;border-radius:18px;color:#e6edf7;font:14px "Segoe UI",sans-serif;z-index:120;box-shadow:0 20px 60px #000a;overflow:auto';
  winRender();
}
function winRender() {
  const m = document.getElementById('win-modal'), J = WIN_JOBS[WIN.i], st = '⭐'.repeat(WIN.stars) + '☆'.repeat(3 - WIN.stars);
  const X = '<button onclick="winClose()" style="margin-left:10px;background:#1e293b;color:#fff;border:1px solid #475569;border-radius:8px;padding:2px 10px;cursor:pointer">✖</button>';
  const hd = `<div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:17px">${J.tag || '🪟 CÀI WIN DẠO'} — ${J.ic} ${J.who}</b><span style="font-size:18px">${st}${X}</span></div>`;
  if (WIN.q >= J.qs.length) {
    if (J.rep) return repairDone(J);
    const k = 'win' + WIN.i, first = !S.missionsDone[k], stars = WIN.stars; let msg = 'Đã làm lại — không nhận thêm thưởng.';
    if (first) { addXP(60 * stars); addCoin(600 * stars); msg = `🎁 +${60 * stars} EXP | +${600 * stars} Coin`; }
    S.missionsDone[k] = Math.max(S.missionsDone[k] || 0, stars);
    if (first && S.missionsDone.win0 && S.missionsDone.win1 && S.missionsDone.win2) { addCoin(2000); msg += '<br>🏆 Hoàn thành cả 3 job: <b>Vua Cài Win Dạo</b> (+2,000 Coin)'; }
    saveGame(); beep(880, 'triangle', 0.2, 0.05);
    m.innerHTML = hd + `<div style="text-align:center;margin-top:30px;font-size:22px">${stars === 3 ? '🎉 Khách khen hết lời!' : stars === 2 ? '👍 Khách khá hài lòng' : '😅 Khách tạm hài lòng'}</div><div style="text-align:center;font-size:15px;line-height:1.8">${msg}</div><button onclick="winClose()" style="margin:16px auto;padding:10px 28px;border:0;border-radius:12px;background:#0ea5e9;color:#fff;font-weight:700;cursor:pointer">Xong job</button>`;
    return;
  }
  const Q = J.qs[WIN.q];
  m.innerHTML = hd + `<div style="opacity:.8">“${J.ask}”</div><div style="color:#7dd3fc">Bước ${WIN.q + 1}/${J.qs.length}</div><div style="font-size:16px;font-weight:700">${Q[0]}</div>` +
    Q[1].map((o, k) => `<button class="win-opt" onclick="winPick(${k})" style="text-align:left;padding:10px 14px;border-radius:12px;border:1px solid #334155;background:#16233f;color:#e6edf7;font-size:14px;cursor:pointer">${k + 1}. ${o}</button>`).join('') + '<div id="win-fb" style="min-height:36px;font-weight:600"></div>';
}
function winPick(k) {
  if (!WIN || WIN.lock) return;
  const Q = WIN_JOBS[WIN.i].qs[WIN.q], ok = k === Q[2], bt = document.getElementById('win-modal').querySelectorAll('.win-opt');
  WIN.lock = true; if (!ok) WIN.stars = Math.max(1, WIN.stars - 1);
  if (bt[k]) bt[k].style.background = ok ? '#15803d' : '#b91c1c'; if (bt[Q[2]]) bt[Q[2]].style.background = '#15803d';
  const fb = document.getElementById('win-fb'); if (fb) fb.innerHTML = (ok ? '✅ Chuẩn! ' : '❌ Chưa đúng — ') + Q[3];
  beep(ok ? 660 : 200, ok ? 'triangle' : 'square', 0.12, 0.04);
  setTimeout(() => { if (!WIN) return; WIN.q++; WIN.lock = false; winRender(); }, 1700);
}
document.addEventListener('keydown', e => { if (WIN && !WIN.lock && /^[1-3]$/.test(e.key) && WIN.q < WIN_JOBS[WIN.i].qs.length) winPick(+e.key - 1); });
function drawPrompt(txt) {
  ctx.save(); ctx.font = 'bold 12px ' + IZF; const w = ctx.measureText(txt).width + 22, bx = Math.max(4, Math.min(956 - w, S.p.x + 10 - w / 2)), by = Math.max(4, S.p.y - 66);
  izb(bx, by, w, 24, 12, '#fff7d6'); ctx.fillStyle = '#3b2f10'; ctx.textAlign = 'center'; ctx.fillText(txt, bx + w / 2, by + 16); ctx.restore();
}
function drawStreet() {
  const t = Date.now() / 1000, camX = window._camX || 0;
  let g = ctx.createLinearGradient(0, 0, 0, 260); g.addColorStop(0, '#6ec6ff'); g.addColorStop(1, '#dff3ff'); ctx.fillStyle = g; ctx.fillRect(0, 0, 960, 600);
  ctx.fillStyle = '#fff6c8'; ctx.beginPath(); ctx.arc(860, 64, 28, 0, 7); ctx.fill();
  [[(t * 12) % 1100 - 100, 56, 1], [(t * 8 + 500) % 1100 - 100, 104, .8], [(t * 10 + 250) % 1100 - 100, 36, .6]].forEach(([x, y, k]) => {
    ctx.fillStyle = 'rgba(255,255,255,.92)'; [[0, 0, 24], [22, -6, 19], [44, 0, 22]].forEach(([dx, dy, r]) => { ctx.beginPath(); ctx.arc(x + dx * k, y + dy * k, r * k, 0, 7); ctx.fill(); });
  });
  ctx.fillStyle = '#a9c4de'; for (let i = 0; i < 16; i++) ctx.fillRect(i * 64 + 4, 70 + (i * 37 % 50), 46, 130);
  ctx.save(); ctx.translate(-camX, 0);
  [['☕', 'QUÁN CÀ PHÊ HOA', '#f59e0b', 150], ['🏪', 'TẠP HOÁ ANH TUẤN', '#22c55e', 470], ['🏢', 'VĂN PHÒNG CÔ MAI', '#38bdf8', 790], ['📹', 'KHO ANH DŨNG', '#a855f7', 1150], ['🏗️', 'CÔNG TRÌNH NHÀ PHỐ', '#f97316', 1470], ['🖥️', 'LẮP RÁP MÔ HÌNH PC', '#06b6d4', 1830], ['🔌', 'QUÁN NET ANH BA', '#ec4899', 2150], ['💾', 'SERVER MINI CÔNG TY', '#14b8a6', 2470], ['🔧', 'TIỆM SỬA MÁY', '#ef4444', 2790]].forEach(([ic, nm, c, cx]) => {
    izb(cx - 120, 130, 240, 140, 10, '#f3e3c3', 'rgba(255,255,255,.5)');
    for (let k = 0; k < 6; k++) { ctx.fillStyle = k % 2 ? '#fff' : c; ctx.fillRect(cx - 120 + k * 40, 196, 40, 22); }
    izb(cx - 100, 150, 56, 38, 6, '#9bd4f5'); izb(cx + 44, 150, 56, 38, 6, '#9bd4f5'); izb(cx - 20, 222, 40, 48, 6, c);
    izb(cx - 100, 102, 200, 28, 10, c, 'rgba(255,255,255,.3)'); ctx.fillStyle = '#fff'; ctx.font = 'bold 12.5px ' + IZF; ctx.textAlign = 'center'; ctx.fillText(ic + ' ' + nm, cx, 121); ctx.textAlign = 'left';
  });
  ctx.fillStyle = '#cbd5e1'; ctx.fillRect(0, 270, 2880, 80); ctx.fillStyle = 'rgba(0,0,0,.08)'; for (let x = 0; x < 2880; x += 48) ctx.fillRect(x, 270, 2, 80);
  ctx.fillStyle = '#94a3b8'; ctx.fillRect(0, 346, 2880, 6); ctx.fillStyle = '#475569'; ctx.fillRect(0, 352, 2880, 100);
  ctx.fillStyle = '#e2e8f0'; for (let x = 0; x < 2880; x += 80) ctx.fillRect(x + 10, 400, 44, 4);
  ctx.fillStyle = '#94a3b8'; ctx.fillRect(0, 452, 2880, 6); ctx.fillStyle = '#6dbb62'; ctx.fillRect(0, 458, 2880, 142);
/* ==================== VẼ XE CÓ NGƯỜI LÁI ĐÚNG CHIỀU ==================== */
function drawStreetVehicle(type, x, y, dir, helmetColor, shirtColor) {
  ctx.save();
  ctx.translate(x, y);

  // Nếu xe chạy sang trái (dir < 0) thì lật ngược lại để đầu xe hướng sang trái
  if (dir < 0) ctx.scale(-1, 1);

  // 1. Bóng xe
  ctx.fillStyle = 'rgba(0, 0, 0, 0.28)';
  ctx.beginPath();
  ctx.ellipse(0, 8, type === 'taxi' ? 22 : 15, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  // 2. Nếu là Taxi
  if (type === 'taxi') {
    ctx.font = '32px "Segoe UI Emoji", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('🚕', 0, 0);

    // Bác tài xế ngồi trong xe
    ctx.fillStyle = '#1e293b';
    ctx.beginPath();
    ctx.arc(2, -10, 4.5, 0, Math.PI * 2);
    ctx.fill();
  } 
  // 3. Nếu là Xe máy (Có người lái đội nón bảo hiểm)
  else {
    // Thân xe máy
    ctx.font = '30px "Segoe UI Emoji", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('🛵', 0, 0);

    // Áo người lái
    ctx.fillStyle = shirtColor || '#0284c7';
    ctx.beginPath();
    ctx.roundRect(-4, -20, 10, 13, 3);
    ctx.fill();

    // Đầu & Nón bảo hiểm
    ctx.fillStyle = helmetColor || '#ef4444';
    ctx.beginPath();
    ctx.arc(1, -26, 7, 0, Math.PI * 2);
    ctx.fill();

    // Kính chắn gió nón bảo hiểm (quay về phía trước xe)
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(4, -28, 4, 4);

    // Tay cầm lái
    ctx.strokeStyle = shirtColor || '#0284c7';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(1, -15);
    ctx.lineTo(8, -10);
    ctx.stroke();
  }

  ctx.restore();
}
  // Làn 1: Xe máy áo xanh nón đỏ (chạy từ trái sang phải)
drawStreetVehicle('moto', (t * 110) % 3300 - 120, 392, 1, '#ef4444', '#0284c7');

// Làn 2: Taxi (chạy từ phải sang trái)
drawStreetVehicle('taxi', 3100 - (t * 80) % 3300, 440, -1);

// Làn 3: Xe máy áo vàng nón cam (chạy từ trái sang phải)
drawStreetVehicle('moto', (t * 70 + 400) % 3300 - 120, 372, 1, '#f97316', '#eab308');
  [60, 250, 520, 700, 900, 1100, 1350, 1600, 1850, 2100, 2350, 2600, 2850].forEach((x, i) => izTree(x, 560 - (i % 2) * 30, 1, i % 3)); izLamp(360, 470, 1); izLamp(820, 470, 1); izLamp(1250, 470, 1); izLamp(1700, 470, 1); izLamp(2150, 470, 1); izLamp(2600, 470, 1);
  ctx.fillText('🛵', 120, 548); ctx.font = 'bold 10px ' + IZF; ctx.fillStyle = '#fff'; ctx.fillText('XE ĐỒ NGHỀ 🧰', 100, 560);
  izb(8, 296, 104, 26, 8, '#ef4444'); ctx.fillStyle = '#fff'; ctx.font = 'bold 10.5px ' + IZF; ctx.fillText('⬅ VỀ THÀNH PHỐ', 16, 313);
  const ids = ['a2', 'a5', 'a8', 'a3', 'a7', 'a4', 'a10', 'a11', 'a12'];
  [150, 470, 790, 1150, 1470, 1830, 2150, 2470, 2790].forEach((cx, i) => {
    drawSprite(cx - 10, 282, ids[i]); const done = S.missionsDone['win' + i], b = Math.sin(t * 4 + i) * 3;
    izb(cx - 22, 226 + b, 44, 22, 11, done ? '#22c55e' : '#f59e0b'); ctx.fillStyle = '#fff'; ctx.font = '13px "Segoe UI Emoji",sans-serif'; ctx.textAlign = 'center'; ctx.fillText(done ? '✅' : '💻❗', cx, 242 + b); ctx.textAlign = 'left';
  });
  drawSprite(S.p.x + camX, S.p.y, 'p');
  ctx.restore();
  if (camX < 1920) { ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.font = 'bold 26px ' + IZF; ctx.fillText('➡', 926 + Math.sin(t * 5) * 4, 300); }
  if (targetAct && targetAct.t === 'job') drawPrompt('[E] Nhận job: ' + WIN_JOBS[targetAct.i].who + (S.missionsDone['win' + targetAct.i] ? ' (làm lại)' : ''));
  if (targetAct && targetAct.t === 'from_street') drawPrompt('[E] Về thành phố');
}
function drawGate() {
  const b = Math.sin(Date.now() / 300) * 2;
  // Tọa độ mới: x = 500, y = 535 (nằm ngay giữa lòng đường dưới đáy)
  izb(500, 535 + b, 126, 26, 9, '#f59e0b', 'rgba(255,255,255,.3)');
  ctx.fillStyle = '#1b1202';
  ctx.font = 'bold 10.5px ' + IZF;
  ctx.textAlign = 'center';
  ctx.fillText('⬇ PHỐ JOB DẠO', 563, 552 + b);
  ctx.textAlign = 'left';
  if (targetAct && targetAct.t === 'to_street') drawPrompt('[E] Ra phố cài Win dạo');
}
const _ab = ambBuild;
ambBuild = function (sc) {
  if (sc !== 'STREET') return _ab(sc);
  const w = (role, a, b, v) => ({ role, fx: a[0], fy: a[1], dir: 1, ph: 0, moving: false, wait: Math.random() * 2, v, i: 1, sayT: 0, say: '', cool: Math.random() * 3, chat: 4 + Math.random() * 6, kind: 'walk', act: '', sit: false, path: [a, b] });
  return [w('a0', [40, 338], [2840, 338], 40), w('a6', [2840, 480], [40, 480], 46), w('a1', [60, 520], [2820, 520], 36), w('a9', [900, 338], [1500, 338], 38)];
};
const _rndS = render;
render = function () {
  if (S.scene === 'STREET') { try { drawStreet(); ctx.save(); ctx.translate(-(window._camX || 0), 0); ambBubbles(); ctx.restore(); } catch (e) {} return; }
  _rndS(); if (S.scene === 'WORLD') { try { drawGate(); } catch (e) {} }
};
/* ==================== VẼ ĐƯỜNG PHỐ & XE ĐÚNG CHIỀU ==================== */
function drawStreetVehicle(emoji, x, y, dir) {
  ctx.save();
  ctx.translate(x, y);
  // Nếu xe chạy từ trái sang phải (dir > 0), lật ngược để đầu xe quay sang phải
  if (dir > 0) ctx.scale(-1, 1);
  ctx.font = '30px "Segoe UI Emoji", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(emoji, 0, 0);
  ctx.restore();
}

const _updS = update;
update = function () {
  _updS();
  try {
    if (S.scene === 'STREET') {
      S.p.y = Math.max(240, S.p.y);
      let cam = window._camX || 0;
      if (S.p.x > 620 && cam < 1920) { const d = Math.min(S.p.x - 620, 1920 - cam); cam += d; S.p.x -= d; }
      if (S.p.x < 300 && cam > 0) { const d = Math.min(300 - S.p.x, cam); cam -= d; S.p.x += d; }
      window._camX = cam;
      const px = S.p.x + 10 + cam, py = S.p.y + 30;
      if (S.p.x + cam < 70) targetAct = { t: 'from_street' };
      [150, 470, 790, 1150, 1470, 1830, 2150, 2470, 2790].forEach((cx, i) => {
        if (Math.hypot(px - cx, py - 312) < 70) targetAct = { t: 'job', i };
      });
    } else if (S.scene === 'WORLD' && !targetAct && S.p.x > 460 && S.p.x < 620 && S.p.y > 510) {
      targetAct = { t: 'to_street' };
    }
  } catch (e) {}
};

const _daS = doAction;
doAction = function () {
  if (WIN) return;
  if (targetAct && targetAct.t === 'to_street') {
    S.scene = 'STREET';
    window._camX = 0;
    S.p.x = 90;
    S.p.y = 330;
    setZone('5. PHỐ NGOÀI', 'Phố Cài Win Dạo');
    beep(520);
    showToast('🛵 Ra phố nhận job cài Win dạo!');
    return;
  }
  if (targetAct && targetAct.t === 'from_street') {
    S.scene = 'WORLD';
    S.p.x = 540;
    S.p.y = 500;
    setZone('1. THÀNH PHỐ', 'Network City (World Map)');
    beep(380);
    return;
  }
  if (targetAct && targetAct.t === 'job') {
    targetAct.i === 8 ? repairDesk() : winOpen(targetAct.i);
    return;
  }
  _daS();
};

/* ===== V8: PHỐ CUỘN + 2 JOB MỚI (camera IP, đi dây công trình) ===== */
Object.assign(IZ_NAMES, { a3: ['Anh Dũng', '#a855f7'], a7: ['Bác Thợ Cả', '#f97316'] });
WIN_JOBS.push(
 { tag: '📹 LẮP CAMERA IP', who: 'Anh Dũng', ic: '📹', ask: 'Kho hay mất hàng. Lắp giúp anh 4 camera IP ngoài trời, xem được qua điện thoại nhé!', qs: [
  ['Cấp nguồn + dữ liệu cho camera ngoài trời xa tủ điện, tiện nhất?', ['Kéo ổ điện riêng cho từng camera', 'Switch PoE: một sợi cáp mạng vừa cấp nguồn vừa truyền hình ảnh', 'Dùng pin AA'], 1, 'PoE cấp nguồn qua cáp mạng, gọn và an toàn ngoài trời.'],
  ['Đặt camera ở cổng kho thế nào?', ['Hướng thẳng ra nắng gắt', 'Cao 2,5–3 m, chếch xuống, tránh ngược sáng, có hộp che mưa', 'Đặt sát đất cho dễ lấy'], 1, 'Đặt cao, tránh ngược sáng và che mưa nắng.'],
  ['Đặt IP cho camera/NVR thế nào cho ổn định?', ['IP tĩnh nằm ngoài dải DHCP (vd 192.168.1.201–204)', 'Để DHCP cấp lung tung', 'Đặt trùng IP của router'], 0, 'IP tĩnh tránh camera "mất tích" khi router cấp lại IP.'],
  ['Bàn giao: bảo mật camera ra sao?', ['Giữ mật khẩu mặc định admin/admin', 'Đổi mật khẩu mạnh, cập nhật firmware, không mở port bừa bãi', 'Dán mật khẩu lên tường'], 1, 'Camera mật khẩu mặc định rất dễ bị dò.']] },
 { tag: '🏗️ ĐI DÂY CÔNG TRÌNH', who: 'Bác Thợ Cả', ic: '🏗️', ask: 'Nhà phố mới xây 3 tầng, bác cần đi dây mạng trước khi trát tường!', qs: [
  ['Chọn cáp mạng đi âm tường cho nhà mới?', ['Dây điện thường', 'Cáp Cat6 UTP, luồn trong ống bảo vệ', 'Dây điện thoại cũ'], 1, 'Cat6 trong ống luồn dây: bền, tốc độ tốt, dễ thay sau này.'],
  ['Một đoạn cáp đồng Ethernet dài tối đa bao nhiêu?', ['30 m', '100 m (khoảng 90 m dây cố định + dây nhảy)', '300 m'], 1, 'Chuẩn Ethernet đồng giới hạn 100 m.'],
  ['Đi dây gần dây điện 220V thì làm sao?', ['Bó chung cho gọn', 'Đi tách riêng; nếu giao nhau thì cắt vuông góc', 'Cuốn quanh dây điện'], 1, 'Tránh nhiễu điện từ làm rớt mạng.'],
  ['Trước khi trát tường cần làm gì?', ['Đánh nhãn hai đầu và test thông mạch bằng máy test cáp', 'Trát luôn cho kịp', 'Cắt bớt dây cho gọn'], 0, 'Đánh nhãn + test cáp để khỏi đục tường tìm dây.']] });
/* ===== V10: 3 JOB MỚI + TIỆM SỬA MÁY (mang về, hẹn trả 2-3 ngày) ===== */
Object.assign(IZ_NAMES, { a4: ['Bạn Minh', '#06b6d4'], a10: ['Anh Ba', '#ec4899'], a11: ['Chú Hải', '#14b8a6'], a12: ['Chủ Tiệm', '#ef4444'] });
WIN_JOBS.push(
 { tag: '🖥️ LẮP RÁP MÔ HÌNH PC', who: 'Bạn Minh', ic: '🖥️', ask: 'Anh ơi, giúp em lắp bộ PC mô hình để học kỹ thuật viên nha!', qs: [
  ['Thứ tự hợp lý khi lắp linh kiện lên bo mạch chủ?', ['CPU → tản nhiệt (keo tản) → RAM → SSD M.2', 'RAM trước, mở socket CPU sau', 'Bắt ốc main vào case rồi mới tính'], 0, 'Lắp CPU, tản và RAM lên main trước khi bỏ vào case cho dễ thao tác.'],
  ['Gắn RAM đúng cách?', ['Ấn mạnh bất kể chiều', 'Khớp khe lệch trên RAM với khe main, ấn đến khi hai chốt kêu tách', 'Gắn lệch rồi vặn ốc'], 1, 'RAM chỉ có một chiều đúng, khớp khe lệch rồi ấn đều hai đầu.'],
  ['Cáp nguồn bắt buộc từ PSU cho main?', ['24-pin ATX và CPU 4/8-pin', 'Chỉ cáp SATA', 'Chỉ cáp USB'], 0, 'Main cần 24-pin ATX và nguồn phụ cho CPU.'],
  ['Dây nút nguồn/đèn từ case cắm vào đâu?', ['Cổng LAN', 'Cụm chân F_PANEL trên main', 'Khe RAM'], 1, 'Các dây nút nguồn, reset, đèn LED cắm vào F_PANEL.']] },
 { tag: '🔌 DÒ DÂY ĐỨT', who: 'Anh Ba', ic: '🔌', ask: 'Máy số 7 trong quán net mất mạng hoài. Em dò xem dây nào đứt giùm anh!', qs: [
  ['Máy mất mạng, đèn LAN không sáng. Kiểm tra đầu tiên?', ['Cài lại Windows', 'Cắm lại hai đầu, thử cổng switch khác và máy test cáp', 'Thay máy mới'], 1, 'Loại trừ cổng, đầu bấm và cáp trước khi nghi ngờ máy.'],
  ['Máy test cáp báo thiếu đèn số 3 và 6. Nghĩa là?', ['Cáp tốt', 'Đứt hoặc bấm hở các sợi 3 và 6 (cặp xanh lá)', 'Switch hỏng'], 1, 'Chân 3 và 6 là cặp xanh lá (T568B).'],
  ['Tìm chỗ đứt nhanh nhất?', ['Cắt bỏ cả sợi dây dài', 'Kiểm tra đầu bấm, điểm bị kẹp/gập; dùng máy dò cáp', 'Đoán đại'], 1, 'Dây hay đứt ở đầu bấm và chỗ bị kẹp hoặc gập.'],
  ['Cách sửa bền?', ['Quấn băng keo chỗ đứt', 'Cắt đoạn hỏng, bấm lại RJ45 (hoặc thay đoạn mới) rồi test lại', 'Nối bằng dây điện'], 1, 'Bấm lại đầu chuẩn và test đủ 8 đèn.']] },
 { tag: '💾 LẮP Ổ TẠO RAID', who: 'Chú Hải', ic: '💾', ask: 'Công ty chú có 4 ổ cứng mới, nhờ cháu lắp và dựng RAID cho chắc ăn!', qs: [
  ['RAID 1 làm gì?', ['Chia dữ liệu để nhanh, không dự phòng', 'Nhân bản (mirror) dữ liệu sang ổ thứ hai để dự phòng', 'Gộp ổ, hỏng một là mất hết'], 1, 'RAID 1 = mirror. RAID 0 mới là chia dữ liệu để nhanh.'],
  ['4 ổ, cần nhanh và sống sót khi hỏng 1 ổ?', ['RAID 0', 'RAID 5 hoặc RAID 10', 'Không cần RAID'], 1, 'RAID 5/10 chịu hỏng 1 ổ mà vẫn có tốc độ tốt.'],
  ['Chọn ổ để dựng RAID?', ['Cùng loại, cùng dung lượng (tốt nhất cùng model)', 'Trộn đủ loại cho rẻ', 'Một SSD một HDD'], 0, 'Ổ không đồng đều sẽ bị kéo về ổ nhỏ/chậm nhất.'],
  ['Một ổ trong RAID 5 hỏng, làm gì?', ['Format cả mảng', 'Thay ổ mới cùng dung lượng rồi rebuild (vẫn sao lưu dữ liệu)', 'Tắt máy bỏ đó'], 1, 'RAID không thay thế sao lưu — luôn backup riêng.']] },
 { tag: '🔧 TIỆM SỬA MÁY', who: 'Chủ Tiệm', ic: '🔧', ask: '', qs: [] });
const RP_T = [
 { rep: 'rp0', days: 2, who: 'Bạn Hùng', dev: 'PC đơ lag', qs: [
  ['PC mở lên là đơ lag. Xem gì trước?', ['Task Manager: CPU/RAM/Disk nào đang 100%, tiến trình nào ngốn', 'Đổi hình nền', 'Xoá thư mục System32'], 0, 'Task Manager cho thấy ngay tài nguyên nào bị nghẽn.'],
  ['Disk 100% ở ổ HDD cũ, nghe tiếng lạch cạch. Nghi ngờ?', ['Chuột hỏng', 'Ổ cứng sắp hỏng — kiểm tra SMART/bad sector', 'Màn hình hỏng'], 1, 'Disk 100% kèm tiếng lạch cạch là dấu hiệu ổ sắp chết.'],
  ['Việc cần làm trước khi sửa?', ['Sao lưu dữ liệu nếu còn đọc được', 'Format ngay', 'Kệ'], 0, 'Luôn cứu dữ liệu của khách trước.']] },
 { rep: 'rp1', days: 3, who: 'Cô Thu', dev: 'Laptop không lên nguồn', qs: [
  ['Laptop bấm nguồn không đèn. Kiểm tra trước?', ['Adapter, đèn báo sạc, thử tháo pin/cắm sạc khác', 'Cài lại Win', 'Thay màn hình'], 0, 'Loại trừ nguồn sạc và pin trước.'],
  ['Adapter tốt mà vẫn chết. Làm gì?', ['Mang về tiệm, tháo máy đo nguồn trên mainboard', 'Đập nhẹ cho nó tỉnh', 'Phơi nắng'], 0, 'Cần tháo máy kiểm tra các đường nguồn trên main.'],
  ['Báo giá cho khách thế nào?', ['Báo rõ lỗi, linh kiện cần thay và chi phí trước khi sửa', 'Sửa xong mới báo giá cao', 'Không báo'], 0, 'Minh bạch giá trước khi sửa để khách yên tâm.']] },
 { rep: 'rp2', days: 2, who: 'Bác Tư', dev: 'PC màn hình xanh (BSOD)', qs: [
  ['Máy hiện màn hình xanh lặp lại. Xem gì?', ['Mã lỗi, Event Viewer và driver cài gần đây', 'Rút điện liên tục', 'Đổi bàn phím'], 0, 'Mã lỗi và driver mới cài thường là manh mối chính.'],
  ['Nghi RAM lỗi, test thế nào?', ['MemTest86 / Windows Memory Diagnostic, hoặc thử từng thanh', 'Đoán', 'Bỏ qua'], 0, 'Test RAM bằng công cụ chuyên dụng hoặc thử từng thanh.'],
  ['Thanh RAM thứ hai báo lỗi. Xử lý?', ['Thay thanh RAM lỗi', 'Cứ dùng tiếp', 'Cài lại Win là hết'], 0, 'RAM lỗi phải thay, cài lại Win không khắc phục được.']] }];
RP_T.forEach(t => WIN_JOBS.push({ tag: '🔧 NHẬN MÁY SỬA', who: t.who, ic: '🔧', ask: `Khách mang tới: ${t.dev}. Em chẩn đoán rồi lập phiếu hẹn nhé!`, rep: t.rep, days: t.days,
  qs: t.qs.concat([['Hẹn trả máy cho khách thế nào?', ['Hứa 5 phút là xong cho khách vui', `Hẹn ${t.days} ngày (kèm phiếu hẹn), có phát sinh thì gọi báo`, 'Không hẹn, khi nào xong tự biết'], 1, 'Hẹn thực tế và ghi phiếu hẹn.']]) }));
const WIN_CSS = 'display:flex;flex-direction:column;gap:10px;position:absolute;inset:30px 70px;transform:none;animation:none;padding:18px 24px;background:linear-gradient(160deg,#0f1a33,#0a1224);border:2px solid #38bdf8;border-radius:18px;color:#e6edf7;font:14px "Segoe UI",sans-serif;z-index:120;box-shadow:0 20px 60px #000a;overflow:auto';
const gmin = () => S.missionsDone.gmin == null ? 510 : S.missionsDone.gmin, rpS = () => S.missionsDone.rp || (S.missionsDone.rp = {});
function winBox() {
  let m = document.getElementById('win-modal');
  if (!m) { m = document.createElement('div'); m.id = 'win-modal'; m.className = 'modal'; document.getElementById('app').appendChild(m); }
  m.style.cssText = WIN_CSS; return m;
}
const BT = 'padding:8px 18px;border:0;border-radius:10px;font-weight:700;cursor:pointer;color:#fff;';
function repairDone(J) {
  rpS()[J.rep] = { st: 'repairing', due: gmin() + J.days * 1440, stars: WIN.stars }; saveGame();
  document.getElementById('win-modal').innerHTML = `<b style="font-size:17px">📋 Đã lập phiếu hẹn</b><div style="margin-top:14px;font-size:15px;line-height:1.8">Máy <b>${J.who}</b> đã được mang về tiệm.<br>Hẹn trả sau <b>${J.days} ngày</b> (ngày ${Math.floor(rpS()[J.rep].due / 1440) + 1}). Đến hẹn, quay lại <b>Tiệm Sửa Máy</b> để trả máy và nhận thưởng.</div><button onclick="repairDesk()" style="${BT}background:#0ea5e9;margin-top:16px">Về quầy tiệm</button>`;
}
function repairReturn(k) {
  const r = rpS()[k], t = RP_T.find(q => q.rep === k); if (!r || r.st !== 'ready') return;
  r.st = 'done'; addXP(70 * r.stars); addCoin(800 * r.stars); beep(880, 'triangle', 0.2, 0.05);
  const all = RP_T.every(q => rpS()[q.rep] && rpS()[q.rep].st === 'done'); if (all) { addCoin(3000); showToast('🏆 Trả đủ 3 máy: Chủ Tiệm Uy Tín (+3,000 Coin)'); }
  showToast(`✅ Trả máy ${t.who}: +${70 * r.stars} EXP, +${800 * r.stars} Coin`); saveGame(); repairDesk();
}
function repairDesk() {
  WIN = { desk: true, lock: true, q: 0, i: 8, stars: 3 }; const m = winBox(), R = rpS(), now = gmin();
  RP_T.forEach(t => { const r = R[t.rep]; if (r && r.st === 'repairing' && now >= r.due) r.st = 'ready'; });
  m.innerHTML = '<div style="display:flex;justify-content:space-between"><b style="font-size:17px">🔧 TIỆM SỬA MÁY — Phiếu hẹn</b><button onclick="winClose()" style="background:#1e293b;color:#fff;border:1px solid #475569;border-radius:8px;padding:2px 10px;cursor:pointer">✖</button></div>' +
    `<div style="opacity:.8">Hôm nay: ngày ${Math.floor(now / 1440) + 1}. Nhận máy → chẩn đoán → mang về sửa → trả máy đúng hẹn.</div>` +
    RP_T.map(t => {
      const r = R[t.rep], idx = WIN_JOBS.findIndex(q => q.rep === t.rep); let st, bt;
      if (!r) { st = 'Chưa nhận máy'; bt = `<button onclick="winOpen(${idx})" style="${BT}background:#0ea5e9">Nhận &amp; chẩn đoán</button>`; }
      else if (r.st === 'repairing') { st = `⏳ Đang sửa — còn khoảng ${Math.max(1, Math.ceil((r.due - now) / 1440))} ngày`; bt = ''; }
      else if (r.st === 'ready') { st = '📦 Sửa xong, đến hẹn trả máy!'; bt = `<button onclick="repairReturn('${t.rep}')" style="${BT}background:#16a34a">Trả máy cho khách</button>`; }
      else { st = '✅ Đã trả máy'; bt = ''; }
      return `<div style="display:flex;justify-content:space-between;align-items:center;padding:10px 14px;border:1px solid #334155;border-radius:12px;background:#16233f"><div><b>${t.who}</b> — ${t.dev}<br><span style="opacity:.8">${st}</span></div>${bt}</div>`;
    }).join('');
}
setInterval(() => {
  try {
    if (S.missionsDone.gmin == null) S.missionsDone.gmin = 510; S.missionsDone.gmin += 16;
    const g = S.missionsDone.gmin, b = document.querySelector('#w-badge b');
    if (b) b.textContent = `Ngày ${Math.floor(g / 1440) + 1} · ${String(Math.floor(g % 1440 / 60)).padStart(2, '0')}:${String(Math.floor(g % 60)).padStart(2, '0')}`;
  } catch (e) {}
}, 1000);
window.addEventListener('beforeunload', () => { try { saveGame(); } catch (e) {} });

/* ============ INIT ============ */
buildWorldBG();
fitApp();
const LOADED = loadGame();
syncHUD();
renderSkillsList();
updateQuestHUD();
if (LOADED) {
  setTimeout(() => {
    const cur = currentStage();
    showToast('💾 Đã tải tiến trình: ' + stagesDone() + '/' + STAGES.length + ' ải · Lv.' + S.level +
      (cur ? ' — Tiếp tục Ải ' + (cur.i + 1) + ': ' + cur.s.name : ' — Đã phá đảo!'));
  }, 600);
}

/* ============ HÀM XÁC NHẬN RESET TIẾN TRÌNH ============ */
function confirmResetGame() {
  const xacNhan = confirm("⚠️ CẢNH BÁO:\nBạn có chắc chắn muốn xóa toàn bộ tiến trình (Ải, Cấp độ, Coin, Kỹ năng) để chơi lại từ đầu không?");
  if (xacNhan) {
    // 1. Tắt tính năng tự động lưu để nó không ghi đè lại dữ liệu cũ khi reload
    window.removeEventListener('beforeunload', saveGame);
    saveGame = function() {}; 

    // 2. Xóa sạch bộ nhớ lưu trữ
    try {
      localStorage.removeItem(SAVE_KEY);
    } catch (e) {}

    // 3. Tải lại game mới tinh
    location.reload();
  }
}

function resetGame() {
  confirmResetGame();
}

