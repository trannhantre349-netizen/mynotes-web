// ===== Search Panel =====
(function () {
    'use strict';

    // DOM refs
    const backdrop = document.getElementById('spBackdrop');
    const inputEl = document.getElementById('spInput');
    const listEl = document.getElementById('spList');
    const escBtn = document.getElementById('spEscBtn');

    if (!backdrop || !inputEl || !listEl) {
        console.warn('[SearchPanel] Missing DOM elements');
        return;
    }

        // ⭐ FIX: Chuyển backdrop lên thẳng body để tránh ancestor có transform
    // làm hỏng position: fixed (bug CKEditor/Notion theme)
    if (backdrop.parentElement && backdrop.parentElement !== document.body) {
        document.body.appendChild(backdrop);
    }

    // State
    let currentItems = [];      // Mảng items hiện tại
    let selectedIdx = 0;        // Index đang chọn
    let debounceTimer = null;   // Timer debounce search

    // ---------- Mở/Đóng panel ----------
    function openPanel() {
        backdrop.classList.add('open');
        inputEl.value = '';
        inputEl.focus();
        loadRecentNotes();
    }

    function closePanel() {
        backdrop.classList.remove('open');
        inputEl.value = '';
        currentItems = [];
        selectedIdx = 0;
    }

    // Expose ra global để sidebar gọi
    window.openSearchPanel = openPanel;
    window.closeSearchPanel = closePanel;

    // ---------- Escape HTML ----------
    function escapeHtml(s) {
        return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    }

    // ---------- Highlight từ khóa ----------
    function highlight(text, keyword) {
        const safe = escapeHtml(text);
        if (!keyword) return safe;
        const kw = keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const re = new RegExp('(' + kw + ')', 'gi');
        return safe.replace(re, '<mark>$1</mark>');
    }

    // ---------- Render danh sách ----------
    function renderItems(items, keyword, emptyMsg) {
        currentItems = items || [];
        selectedIdx = 0;

        if (currentItems.length === 0) {
            listEl.innerHTML =
                '<div class="sp-empty">' +
                '<div class="sp-empty-icon">🔍</div>' +
                '<div>' + escapeHtml(emptyMsg || 'Không có kết quả') + '</div>' +
                '</div>';
            return;
        }

        let html = '';
        currentItems.forEach(function (item, i) {
            const active = i === 0 ? ' active' : '';
            html +=
                '<div class="sp-item' + active + '" data-idx="' + i + '">' +
                    '<span class="sp-item-icon">' + (item.icon || '📄') + '</span>' +
                    '<div class="sp-item-body">' +
                        '<div class="sp-item-title">' + highlight(item.title || '(Không tiêu đề)', keyword) + '</div>' +
                        (item.sub
                            ? '<div class="sp-item-sub">' + highlight(item.sub, keyword) + '</div>'
                            : '') +
                    '</div>' +
                '</div>';
        });

        listEl.innerHTML = html;

        // Bind click cho từng item
        listEl.querySelectorAll('.sp-item').forEach(function (el) {
            el.addEventListener('click', function () {
                const idx = parseInt(el.getAttribute('data-idx'), 10);
                if (currentItems[idx]) currentItems[idx].action();
            });
            el.addEventListener('mouseenter', function () {
                const idx = parseInt(el.getAttribute('data-idx'), 10);
                selectedIdx = idx;
                updateActive();
            });
        });
    }

    // ---------- Cập nhật item đang chọn ----------
    function updateActive() {
        const items = listEl.querySelectorAll('.sp-item');
        items.forEach(function (el, i) {
            el.classList.toggle('active', i === selectedIdx);
            if (i === selectedIdx) {
                el.scrollIntoView({ block: 'nearest' });
            }
        });
    }

    // ---------- Load recent notes (khi chưa gõ gì) ----------
    function loadRecentNotes() {
        fetch('/api/search?q=&recent=1')
            .then(function (r) { return r.ok ? r.json() : []; })
            .then(function (data) {
                if (!Array.isArray(data)) data = [];
                const items = data.map(function (n) {
                    return {
                        icon: '🕒',
                        title: n.title || '(Không tiêu đề)',
                        sub: n.snippet || '',
                        action: function () { window.location.href = '/Index?id=' + n.id; }
                    };
                });
                renderItems(items, '', 'Chưa có note nào. Bấm "+ New" để tạo.');
            })
            .catch(function () {
                renderItems([], '', 'Không tải được danh sách note');
            });
    }

    // ---------- Search ----------
    function doSearch(keyword) {
        if (!keyword || keyword.trim() === '') {
            loadRecentNotes();
            return;
        }

        fetch('/api/search?q=' + encodeURIComponent(keyword))
            .then(function (r) { return r.ok ? r.json() : []; })
            .then(function (data) {
                if (!Array.isArray(data)) data = [];
                const items = data.map(function (n) {
                    return {
                        icon: '📄',
                        title: n.title || '(Không tiêu đề)',
                        sub: n.snippet || '',
                        action: function () { window.location.href = '/Index?id=' + n.id; }
                    };
                });
                renderItems(items, keyword, 'Không tìm thấy note nào khớp "' + keyword + '"');
            })
            .catch(function (err) {
                console.error('[SearchPanel]', err);
                renderItems([], '', 'Lỗi khi tìm kiếm');
            });
    }

    // ---------- Input event ----------
    inputEl.addEventListener('input', function () {
        const val = inputEl.value;
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(function () {
            doSearch(val);
        }, 200);
    });

    // ---------- Keyboard navigation ----------
    inputEl.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (currentItems.length === 0) return;
            selectedIdx = (selectedIdx + 1) % currentItems.length;
            updateActive();
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (currentItems.length === 0) return;
            selectedIdx = (selectedIdx - 1 + currentItems.length) % currentItems.length;
            updateActive();
        } else if (e.key === 'Enter') {
            e.preventDefault();
            if (currentItems[selectedIdx]) currentItems[selectedIdx].action();
        } else if (e.key === 'Escape') {
            e.preventDefault();
            closePanel();
        }
    });

    // ---------- Click nút ESC ----------
    if (escBtn) {
        escBtn.addEventListener('click', closePanel);
    }

    // ---------- Click backdrop để đóng ----------
    backdrop.addEventListener('click', function (e) {
        if (e.target === backdrop) closePanel();
    });

    // ---------- Hotkey Ctrl+K (window capture phase = chạy TRƯỚC mọi thứ) ----------
    window.addEventListener('keydown', function (e) {
        if ((e.ctrlKey || e.metaKey) && !e.shiftKey && e.key.toLowerCase() === 'k') {
            e.preventDefault();
            e.stopImmediatePropagation();   // chặn CKEditor
            if (backdrop.classList.contains('open')) {
                closePanel();
            } else {
                openPanel();
            }
            return false;
        }
    }, true);

})();