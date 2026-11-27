// ========================================================
// ẢNH KIỂU WORD — nút "Layout Options"
// Chọn ảnh → hiện nút nhỏ ở góc trên bên phải ảnh (giống Word) → mở bảng:
//   • In Line with Text      : ảnh nằm trong dòng chữ
//   • With Text Wrapping     : Square (chữ bao quanh, ảnh trái/phải)
//                              Top and Bottom (ảnh riêng một dòng: trái / giữa / phải)
// Dùng đúng tính năng "Image style" gốc của CKEditor nên:
//   - chữ bao quanh ảnh thật sự (float), lưu & tải lại đúng
//   - kéo chấm ở góc ảnh để đổi kích thước (giữ tỉ lệ)
// Đã bỏ hoàn toàn thanh "Trong dòng / Trên chữ / Dưới chữ" cũ và cơ chế kéo-thả tuyệt đối.
// ========================================================
(function () {
    'use strict';

    const INLINE_OPTION = {
        style: 'inline', icon: 'inline',
        title: 'In Line with Text — ảnh nằm trong dòng chữ'
    };

    const WRAP_OPTIONS = [
        { style: 'alignLeft',       icon: 'wrapLeft',  title: 'Square — ảnh bên trái, chữ bao quanh' },
        { style: 'alignRight',      icon: 'wrapRight', title: 'Square — ảnh bên phải, chữ bao quanh' },
        { style: 'alignBlockLeft',  icon: 'tbLeft',    title: 'Top and Bottom — ảnh canh trái, chữ ở trên/dưới' },
        { style: 'alignCenter',     icon: 'tbCenter',  title: 'Top and Bottom — ảnh canh giữa, chữ ở trên/dưới', alias: ['block'] },
        { style: 'alignBlockRight', icon: 'tbRight',   title: 'Top and Bottom — ảnh canh phải, chữ ở trên/dưới' }
    ];

    let btn = null;
    let panel = null;
    let rafId = 0;
    let attached = false;

    const getEditor = () => window.myEditorInstance || null;
    const canEditNow = () => !window.CURRENT_USER_INFO || window.CURRENT_USER_INFO.canEdit !== false;

    // ---------- Biểu tượng minh họa (giống bảng của Word) ----------
    function svgIcon(kind) {
        const L = (x, y, w) => `<rect class="t" x="${x}" y="${y}" width="${w}" height="2.4" rx="1.2"/>`;
        const B = (x, y, w, h) => `<rect class="b" x="${x}" y="${y}" width="${w}" height="${h}" rx="2"/>`;
        let body = '';
        switch (kind) {
            case 'inline':    body = L(3, 4, 34) + L(3, 9, 34) + B(3, 14, 10, 9) + L(15, 17, 22) + L(3, 27, 34) + L(3, 32, 20); break;
            case 'wrapLeft':  body = B(3, 4, 14, 14) + L(20, 5, 17) + L(20, 10, 17) + L(20, 15, 17) + L(3, 22, 34) + L(3, 27, 34) + L(3, 32, 22); break;
            case 'wrapRight': body = B(23, 4, 14, 14) + L(3, 5, 17) + L(3, 10, 17) + L(3, 15, 17) + L(3, 22, 34) + L(3, 27, 34) + L(3, 32, 22); break;
            case 'tbLeft':    body = L(3, 3, 34) + B(3, 8, 14, 14) + L(3, 26, 34) + L(3, 31, 34); break;
            case 'tbCenter':  body = L(3, 3, 34) + B(13, 8, 14, 14) + L(3, 26, 34) + L(3, 31, 34); break;
            case 'tbRight':   body = L(3, 3, 34) + B(23, 8, 14, 14) + L(3, 26, 34) + L(3, 31, 34); break;
        }
        return `<svg viewBox="0 0 40 36" width="40" height="36" aria-hidden="true">${body}</svg>`;
    }

    function optionHtml(o) {
        const alias = o.alias ? ` data-alias="${o.alias.join(',')}"` : '';
        return `<button type="button" class="blp-opt" data-style="${o.style}"${alias} title="${o.title}">${svgIcon(o.icon)}</button>`;
    }

    // ---------- Tạo giao diện (1 lần) ----------
    function ensureUi() {
        if (btn) return;

        btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'bamboo-layout-btn';
        btn.title = 'Layout Options — kiểu bố cục ảnh';
        btn.innerHTML = '<i class="bi bi-text-wrap"></i>';
        btn.addEventListener('mousedown', (e) => e.preventDefault());   // giữ nguyên vùng chọn ảnh trong editor
        btn.addEventListener('click', (e) => { e.stopPropagation(); togglePanel(); });
        document.body.appendChild(btn);

        panel = document.createElement('div');
        panel.className = 'bamboo-layout-panel';
        panel.innerHTML = `
            <div class="blp-head">
                <span>Layout Options</span>
                <button type="button" class="blp-close" title="Đóng"><i class="bi bi-x-lg"></i></button>
            </div>
            <div class="blp-section">In Line with Text</div>
            <div class="blp-grid">${optionHtml(INLINE_OPTION)}</div>
            <div class="blp-section">With Text Wrapping</div>
            <div class="blp-grid">${WRAP_OPTIONS.map(optionHtml).join('')}</div>
            <div class="blp-foot">Kéo các chấm ở góc ảnh để đổi kích thước.</div>`;
        panel.addEventListener('mousedown', (e) => e.preventDefault());
        panel.addEventListener('click', onPanelClick);
        document.body.appendChild(panel);
    }

    // ---------- Lấy ảnh đang được chọn ----------
    function getSelectedImageDom() {
        const ed = getEditor();
        if (!ed) return null;
        const el = ed.model.document.selection.getSelectedElement();
        if (!el || (el.name !== 'imageBlock' && el.name !== 'imageInline')) return null;
        const view = ed.editing.mapper.toViewElement(el);
        if (!view) return null;
        return ed.editing.view.domConverter.mapViewToDom(view) || null;
    }

    // ---------- Hiện / ẩn / định vị ----------
    function hideAll() {
        if (btn) btn.style.display = 'none';
        closePanel();
    }

    function update() {
        rafId = 0;
        ensureUi();

        const ed = getEditor();
        const dom = (ed && canEditNow() && !ed.isReadOnly) ? getSelectedImageDom() : null;
        if (!dom) { hideAll(); return; }

        const target = dom.querySelector('img') || dom;
        const r = target.getBoundingClientRect();
        if (r.width === 0 || r.bottom < 0 || r.top > window.innerHeight) { hideAll(); return; }

        const BTN = 30;
        let left = r.right + 8;
        if (left + BTN > window.innerWidth - 8) left = Math.max(8, r.right - BTN - 6);   // hết chỗ bên phải → đặt vào trong góc ảnh
        btn.style.display = 'flex';
        btn.style.left = `${left}px`;
        btn.style.top = `${Math.max(8, r.top)}px`;

        if (panel.classList.contains('open')) {
            positionPanel();
            refreshActive();
        }
    }

    function scheduleUpdate() {
        if (!rafId) rafId = requestAnimationFrame(update);
    }

    function positionPanel() {
        const b = btn.getBoundingClientRect();
        const pw = panel.offsetWidth || 250;
        const ph = panel.offsetHeight || 260;
        let left = b.right + 8;
        if (left + pw > window.innerWidth - 8) left = b.left - pw - 8;
        left = Math.max(8, left);
        const top = Math.min(Math.max(8, b.top), Math.max(8, window.innerHeight - ph - 8));
        panel.style.left = `${left}px`;
        panel.style.top = `${top}px`;
    }

    function openPanel() {
        panel.classList.add('open');
        positionPanel();
        refreshActive();
    }

    function closePanel() {
        if (panel) panel.classList.remove('open');
    }

    function togglePanel() {
        if (panel.classList.contains('open')) closePanel();
        else openPanel();
    }

    // ---------- Kiểu hiện tại / áp dụng kiểu ----------
    function refreshActive() {
        const ed = getEditor();
        const cmd = ed && ed.commands.get('imageStyle');
        const current = cmd ? cmd.value : null;
        panel.querySelectorAll('.blp-opt').forEach(b => {
            const alias = (b.dataset.alias || '').split(',').filter(Boolean);
            const active = current === b.dataset.style || alias.includes(current);
            b.classList.toggle('active', !!active);
        });
    }

    function applyStyle(style) {
        const ed = getEditor();
        if (!ed) return;
        const cmd = ed.commands.get('imageStyle');
        if (!cmd || !cmd.isEnabled) {
            console.warn('[Layout Options] Lệnh imageStyle không khả dụng cho phần tử đang chọn.');
            return;
        }
        ed.execute('imageStyle', { value: style });   // đổi kiểu → CKEditor tự phát sự kiện change:data → tự động lưu
        ed.editing.view.focus();
        scheduleUpdate();
        refreshActive();
    }

    function onPanelClick(e) {
        if (e.target.closest('.blp-close')) { closePanel(); return; }
        const opt = e.target.closest('.blp-opt');
        if (opt) applyStyle(opt.dataset.style);
    }

    // ---------- Gắn vào editor (khi editor đã tạo xong) ----------
    function attach(ed) {
        if (attached) return;
        attached = true;
        ensureUi();

        ed.model.document.selection.on('change:range', scheduleUpdate);
        ed.model.document.on('change', scheduleUpdate);
        ed.editing.view.document.on('layoutChanged', scheduleUpdate);

        window.addEventListener('scroll', scheduleUpdate, true);   // bắt cả cuộn bên trong khung soạn thảo
        window.addEventListener('resize', scheduleUpdate);

        // Bấm ra ngoài (không phải nút/bảng) → đóng bảng
        document.addEventListener('mousedown', (e) => {
            if (!panel || !panel.classList.contains('open')) return;
            if (panel.contains(e.target) || btn.contains(e.target)) return;
            closePanel();
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') closePanel();
        });

        scheduleUpdate();
    }

    // notion-editor.js tạo editor bất đồng bộ → chờ đến khi có
    let tries = 0;
    const timer = setInterval(() => {
        const ed = getEditor();
        if (ed) { clearInterval(timer); attach(ed); }
        else if (++tries > 100) clearInterval(timer);   // ~30 giây
    }, 300);
})();
