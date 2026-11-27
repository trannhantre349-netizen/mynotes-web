// ========================================================
// MODULE QUẢN LÝ TAB NOTION (KÉO THẢ, ĐÓNG, LƯU LOCALSTORAGE)
// Đã sửa:
//  - Danh sách tab được lưu RIÊNG CHO TỪNG TÀI KHOẢN (trước đây dùng chung 1 khóa nên đăng nhập user khác
//    vẫn thấy tab của người trước, bấm vào thì bị đưa sang một note không liên quan).
//  - Tự loại bỏ tab của note không còn truy cập được (đã xóa / bị thu hồi chia sẻ) và đồng bộ tiêu đề, icon từ server.
//  - Dựng tab bằng DOM API (không dùng innerHTML) nên tiêu đề chứa ký tự HTML không còn chạy được script.
// ========================================================
(function () {
    'use strict';

    const isHomeViewMode = window.NOTION_IS_HOME_VIEW === true;
    const currentActiveNote = window.NOTION_CURRENT_ACTIVE_NOTE || null;
    const accessible = Array.isArray(window.NOTION_ACCESSIBLE_NOTES) ? window.NOTION_ACCESSIBLE_NOTES : null;
    const STORAGE_KEY = 'notion_opened_tabs_u' + (window.NOTION_USER_ID || 0);

    // Khóa cũ dùng chung cho mọi tài khoản → xóa đi
    try { localStorage.removeItem('notion_opened_tabs'); } catch { /* bỏ qua */ }

    // ============================
    // 1. ĐỌC / GHI DANH SÁCH TAB
    // ============================
    function getOpenedTabs() {
        let tabs = [];
        try {
            tabs = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
        } catch {
            tabs = [];
        }
        if (!Array.isArray(tabs)) tabs = [];

        if (accessible) {
            const map = new Map(accessible.map(n => [Number(n.id), n]));
            tabs = tabs
                .filter(t => t && map.has(Number(t.id)))
                .map(t => {
                    const n = map.get(Number(t.id));
                    return { id: Number(t.id), title: n.title, icon: n.icon };
                });
        }
        return tabs;
    }

    function saveOpenedTabs(tabs) {
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(tabs)); } catch { /* bỏ qua */ }
    }

    // ============================
    // 2. VẼ LẠI TOÀN BỘ TAB
    // ============================
    function renderTabs() {
        let tabs = getOpenedTabs();
        const currentId = currentActiveNote ? Number(currentActiveNote.id) : null;

        if (currentActiveNote && !isHomeViewMode) {
            const existingIdx = tabs.findIndex(t => Number(t.id) === currentId);
            if (existingIdx === -1) {
                tabs.push({ id: currentId, title: currentActiveNote.title, icon: currentActiveNote.icon });
            } else {
                tabs[existingIdx].title = currentActiveNote.title;
                tabs[existingIdx].icon = currentActiveNote.icon;
            }
        }
        saveOpenedTabs(tabs);

        const container = document.getElementById('tabsContainer');
        const addBtn = document.getElementById('btnAddNewTabForm');
        if (!container || !addBtn) return;

        container.querySelectorAll('a.notion-tab').forEach(el => el.remove());

        tabs.forEach(tab => {
            const isTabActive = !isHomeViewMode && currentId !== null && Number(tab.id) === currentId;

            const a = document.createElement('a');
            a.href = `/Index?id=${Number(tab.id)}`;
            a.id = `tab-${Number(tab.id)}`;
            a.draggable = true;
            a.className = `notion-tab ${isTabActive ? 'active' : ''}`;
            a.style.textDecoration = 'none';

            const icon = tab.icon || '';
            if (icon && !icon.startsWith('bi-')) {
                const sp = document.createElement('span');
                sp.className = 'tab-icon me-1';
                sp.textContent = icon;
                a.appendChild(sp);
            } else {
                const i = document.createElement('i');
                i.className = 'tab-icon bi ' + (/^bi-[a-z0-9-]+$/.test(icon) ? icon : 'bi-file-earmark-text');
                a.appendChild(i);
            }

            const title = document.createElement('span');
            title.className = 'text-truncate tab-title';
            title.textContent = tab.title || 'New page';
            a.appendChild(title);

            const close = document.createElement('i');
            close.className = 'bi bi-x tab-close-icon';
            close.title = 'Đóng thẻ';
            close.addEventListener('click', (e) => window.closeNoteTab(e, tab.id));
            a.appendChild(close);

            attachTabDragEvents(a);
            container.insertBefore(a, addBtn);
        });
    }

    // ============================
    // 3. ĐÓNG TAB KHI BẤM DẤU ×
    // ============================
    window.closeNoteTab = function (e, noteId) {
        e.preventDefault();
        e.stopPropagation();
        let tabs = getOpenedTabs();
        const currentId = currentActiveNote ? Number(currentActiveNote.id) : null;
        const targetIdx = tabs.findIndex(t => Number(t.id) === Number(noteId));
        if (targetIdx === -1) return;
        tabs.splice(targetIdx, 1);
        saveOpenedTabs(tabs);

        if (Number(noteId) === currentId && !isHomeViewMode) {
            if (tabs.length > 0) {
                const nextTab = tabs[targetIdx] || tabs[targetIdx - 1];
                window.location.href = `/Index?id=${Number(nextTab.id)}`;
            } else {
                window.location.href = `/Index?view=home`;
            }
        } else {
            document.getElementById(`tab-${noteId}`)?.remove();
        }
    };

    // ============================
    // 4. KÉO THẢ ĐỔI VỊ TRÍ TAB
    // ============================
    let draggedTabEl = null;
    function attachTabDragEvents(tabEl) {
        tabEl.addEventListener('dragstart', (e) => {
            draggedTabEl = tabEl;
            tabEl.style.opacity = '0.4';
            e.dataTransfer.setData('text/plain', tabEl.id);
        });
        tabEl.addEventListener('dragend', () => {
            if (draggedTabEl) draggedTabEl.style.opacity = '1';
            draggedTabEl = null;
            const domTabs = [...document.querySelectorAll('#tabsContainer a.notion-tab')];
            const currentTabs = getOpenedTabs();
            const reordered = [];
            domTabs.forEach(dt => {
                const id = parseInt(dt.id.replace('tab-', ''), 10);
                const found = currentTabs.find(t => Number(t.id) === id);
                if (found) reordered.push(found);
            });
            saveOpenedTabs(reordered);
        });
        tabEl.addEventListener('dragover', (e) => {
            e.preventDefault();
            if (!draggedTabEl || draggedTabEl === tabEl) return;
            const rect = tabEl.getBoundingClientRect();
            const midpoint = rect.left + rect.width / 2;
            const container = document.getElementById('tabsContainer');
            if (!container) return;
            if (e.clientX < midpoint) {
                container.insertBefore(draggedTabEl, tabEl);
            } else {
                container.insertBefore(draggedTabEl, tabEl.nextSibling);
            }
        });
    }

    // ============================
    // 5. KHỞI CHẠY (chỉ 1 lần — trước đây chạy 2 lần khi DOM đã sẵn sàng)
    // ============================
    let rendered = false;
    function init() {
        if (rendered) return;
        rendered = true;
        renderTabs();
    }
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
