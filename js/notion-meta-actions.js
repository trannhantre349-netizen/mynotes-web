// ========================================================
// MODULE QUẢN LÝ 3 NÚT: ADD ICON, ADD COVER, ADD COMMENT
// ========================================================
(function () {
    // 1. CHỌN BIỂU TƯỢNG (ADD ICON)
    function escapeHtml(s) {
        return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    }

    window.toggleIconPicker = function (e) {
        if (e) e.stopPropagation();
        if (window.CURRENT_USER_INFO && window.CURRENT_USER_INFO.canEdit === false) return;
        const popup = document.getElementById('notionIconPickerPopup');
        if (popup) {
            popup.style.display = (popup.style.display === 'block') ? 'none' : 'block';
        }
    };

    document.addEventListener('click', (e) => {
        const popup = document.getElementById('notionIconPickerPopup');
        if (popup && popup.style.display === 'block' && !e.target.closest('#notionIconPickerPopup') && !e.target.closest('.meta-btn')) {
            popup.style.display = 'none';
        }
    });

    window.selectPageIcon = function (iconChar) {
        const headerIcon = document.getElementById('pageMainHeaderIcon');
        if (headerIcon) {
            headerIcon.className = '';
            headerIcon.innerText = iconChar;
        }

        const popup = document.getElementById('notionIconPickerPopup');
        if (popup) popup.style.display = 'none';

        const currentNoteId = document.getElementById('currentNoteIdHidden')?.value || '0';
        const formData = new FormData();
        formData.append('id', currentNoteId);
        formData.append('icon', iconChar);

        fetch('/Index?handler=UpdateIcon', { method: 'POST', body: formData })
            .then(() => {
                const tabIcon = document.querySelector(`.notion-tab#tab-${currentNoteId} .tab-icon`);
                if (tabIcon) { tabIcon.className = 'tab-icon me-1'; tabIcon.textContent = iconChar; }
            });
    };

    // 2. KHUNG BÌNH LUẬN TRANG (ADD COMMENT)
    window.togglePageCommentBox = function () {
        const box = document.getElementById('pageCommentBox');
        if (box) {
            const isShown = (box.style.display === 'block');
            box.style.display = isShown ? 'none' : 'block';
            if (!isShown) {
                document.getElementById('inputPageComment')?.focus();
            }
        }
    };

    window.submitPageComment = function () {
        const input = document.getElementById('inputPageComment');
        const list = document.getElementById('pageCommentList');
        const text = input ? input.value.trim() : '';
        if (!text) return;

        const timeStr = new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
        const author = window.CURRENT_USER_INFO?.fullName || 'Bạn';

        const item = document.createElement('div');
        item.style.cssText = 'padding: 6px 0; border-bottom: 1px solid #1c2b26; font-size: 0.84rem; color: #d1deda;';
        item.innerHTML = `<strong class="text-success">${escapeHtml(author)}</strong> <span class="text-secondary small">(${escapeHtml(timeStr)}):</span> ${escapeHtml(text)}`;
        
        list.prepend(item);
        input.value = '';

        const currentNoteId = document.getElementById('currentNoteIdHidden')?.value || '0';
        const key = `comments_note_${currentNoteId}`;
        const prev = JSON.parse(localStorage.getItem(key) || '[]');
        prev.unshift({ author, time: timeStr, text });
        localStorage.setItem(key, JSON.stringify(prev));
    };

    window.loadSavedComments = function () {
        const currentNoteId = document.getElementById('currentNoteIdHidden')?.value || '0';
        const list = document.getElementById('pageCommentList');
        if (!list) return;
        list.innerHTML = '';
        const saved = JSON.parse(localStorage.getItem(`comments_note_${currentNoteId}`) || '[]');
        saved.forEach(c => {
            const item = document.createElement('div');
            item.style.cssText = 'padding: 6px 0; border-bottom: 1px solid #1c2b26; font-size: 0.84rem; color: #d1deda;';
            item.innerHTML = `<strong class="text-success">${escapeHtml(c.author)}</strong> <span class="text-secondary small">(${escapeHtml(c.time)}):</span> ${escapeHtml(c.text)}`;
            list.appendChild(item);
        });
    };

    document.addEventListener('DOMContentLoaded', window.loadSavedComments);
    setTimeout(window.loadSavedComments, 400);
})();