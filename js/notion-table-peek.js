// ========================================================
// MODULE BẢNG: NÚT OPEN CỐ ĐỊNH Ô ĐẦU TIÊN (CHUẨN VIDEO 31)
// ========================================================
(function () {
    let openBtnEl = null;
    let activeRow = null;
    let currentRowCells = [];
    let currentTable = null;
    let isUpdatingFromSidePeek = false;

    // 1. KÉO CO GIÃN CỘT BẰNG CHUỘT
    let isColResizing = false;
    let startX = 0;
    let startWidth = 0;
    let resizingCellIndex = -1;
    let activeTable = null;

    document.addEventListener('mousedown', (e) => {
        const cell = e.target.closest('.ck-content figure.table table th, .ck-content figure.table table td');
        if (!cell) return;
        const rect = cell.getBoundingClientRect();

        // Bắt chuột khi nằm ở mép phải của ô (vách ngăn cột)
        if (e.clientX >= rect.right - 8 && e.clientX <= rect.right + 4) {
            e.preventDefault();
            e.stopPropagation();
            isColResizing = true;
            startX = e.clientX;
            startWidth = cell.offsetWidth;
            resizingCellIndex = cell.cellIndex;
            activeTable = cell.closest('table');
            document.body.style.cursor = 'col-resize';
            if (openBtnEl) openBtnEl.style.display = 'none';
        }
    }, true);

    document.addEventListener('mousemove', (e) => {
        if (isColResizing && activeTable) {
            e.preventDefault();
            const deltaX = e.clientX - startX;
            const newW = Math.max(50, startWidth + deltaX);

            activeTable.querySelectorAll('tr').forEach(row => {
                const targetCell = row.children[resizingCellIndex];
                if (targetCell) {
                    targetCell.style.width = `${newW}px`;
                    targetCell.style.minWidth = `${newW}px`;
                }
            });
            return;
        }

        const cell = e.target.closest('.ck-content figure.table table th, .ck-content figure.table table td');
        if (cell && !isColResizing) {
            const rect = cell.getBoundingClientRect();
            if (e.clientX >= rect.right - 8 && e.clientX <= rect.right + 4) {
                cell.style.cursor = 'col-resize';
            } else {
                cell.style.cursor = '';
            }
        }
    });

    document.addEventListener('mouseup', () => {
        if (isColResizing) {
            isColResizing = false;
            activeTable = null;
            document.body.style.cursor = '';
            if (typeof triggerAutoSave === 'function') triggerAutoSave(true);
        }
    });

    // 2. NÚT OPEN CỐ ĐỊNH, CHỐNG CHỚP NHÁY (CHUẨN VIDEO 31)
    function ensureOpenButton() {
        if (!openBtnEl) {
            openBtnEl = document.createElement('div');
            openBtnEl.className = 'bamboo-table-open-btn';
            openBtnEl.innerHTML = '<i class="bi bi-arrows-angle-expand"></i> OPEN';
            document.body.appendChild(openBtnEl);

            openBtnEl.addEventListener('click', (e) => {
                e.stopPropagation();
                if (activeRow) openRowInSidePeek(activeRow);
            });
        }
    }

    function positionOpenButton(firstCell) {
        ensureOpenButton();
        const rect = firstCell.getBoundingClientRect();
        openBtnEl.style.display = 'inline-flex';
        openBtnEl.style.top = `${rect.top + 4}px`;
        // Đặt cố định ở góc trên bên phải của ô đầu tiên (chuẩn Notion Video 31)
        openBtnEl.style.left = `${Math.max(rect.left + 4, rect.right - 72)}px`;
    }

    document.addEventListener('mousemove', (e) => {
        if (isColResizing) return;
        if (e.target.closest('.bamboo-table-open-btn')) return;

        const tr = e.target.closest('.ck-content figure.table table tr');

        if (!tr || tr.parentElement.tagName.toLowerCase() === 'thead' || tr.querySelector('th')) {
            if (activeRow) {
                activeRow = null;
                if (openBtnEl) openBtnEl.style.display = 'none';
            }
            return;
        }

        // KHÓA SỰ KIỆN: Khi chuột vẫn di chuyển trong cùng 1 dòng, không gọi lại position tránh chớp nháy
        if (tr === activeRow) return;

        activeRow = tr;
        const firstCell = tr.querySelector('td:first-child');
        if (firstCell) {
            positionOpenButton(firstCell);
        }
    });

    document.getElementById('editorScrollArea')?.addEventListener('scroll', () => {
        if (activeRow) {
            const firstCell = activeRow.querySelector('td:first-child');
            if (firstCell) positionOpenButton(firstCell);
        }
    });

    // 3. MỞ SIDE PEEK ĐỒNG BỘ 2 CHIỀU
    window.openRowInSidePeek = function (tr) {
        const drawer = document.getElementById('notionSidePeekDrawer');
        if (!drawer) return;

        currentTable = tr.closest('table');
        currentRowCells = Array.from(tr.querySelectorAll('td'));
        if (currentRowCells.length === 0) return;

        const headerCells = Array.from(currentTable.querySelectorAll('tr:first-child th, tr:first-child td'));
        const propContainer = document.getElementById('sidePeekPropertiesList');
        propContainer.innerHTML = '';

        currentRowCells.forEach((td, idx) => {
            const colName = headerCells[idx] ? headerCells[idx].innerText.trim() : `Cột ${idx + 1}`;
            const rowVal = td.innerText.trim();

            const rowEl = document.createElement('div');
            rowEl.className = 'side-peek-prop-row';
            rowEl.innerHTML = `
                <div class="side-peek-prop-label" title="${colName}">
                    <i class="bi bi-hash"></i> ${colName}
                </div>
                <div class="p-1">
                    <textarea class="side-peek-prop-input" rows="1" oninput="onSidePeekPropChange(${idx}, this)">${rowVal}</textarea>
                </div>
            `;
            propContainer.appendChild(rowEl);
        });

        propContainer.querySelectorAll('textarea').forEach(autoResizeTextarea);
        loadRowComments();
        drawer.style.display = 'flex';
        setTimeout(() => { drawer.classList.add('is-open'); }, 10);
    };

    function autoResizeTextarea(el) {
        el.style.height = 'auto';
        el.style.height = Math.max(38, el.scrollHeight) + 'px';
    }

    function updateCellInCKEditor(tdDom, newText) {
        if (!tdDom) return;
        if (window.myEditorInstance && window.myEditorInstance.model) {
            const editor = window.myEditorInstance;
            try {
                const pDom = tdDom.querySelector('p') || tdDom;
                const viewEl = editor.editing.view.domConverter.mapDomToView(pDom);
                if (viewEl) {
                    let modelEl = editor.editing.mapper.toModelElement(viewEl);
                    if (modelEl) {
                        let targetCell = (modelEl.name === 'paragraph') ? modelEl.parent : modelEl;
                        if (targetCell && targetCell.name === 'tableCell') {
                            isUpdatingFromSidePeek = true;
                            editor.model.change(writer => {
                                const range = writer.createRangeIn(targetCell);
                                writer.remove(range);
                                const p = writer.createElement('paragraph');
                                if (newText && newText.length > 0) {
                                    writer.insertText(newText, p);
                                }
                                writer.insert(p, targetCell, 0);
                            });
                            setTimeout(() => { isUpdatingFromSidePeek = false; }, 50);
                        }
                    }
                }
            } catch (err) {
                console.warn(err);
            }
        }
        tdDom.innerHTML = `<p>${newText || ''}</p>`;
    }

    window.onSidePeekPropChange = function (colIdx, textareaEl) {
        autoResizeTextarea(textareaEl);
        if (currentRowCells && currentRowCells[colIdx]) {
            updateCellInCKEditor(currentRowCells[colIdx], textareaEl.value);
            if (typeof triggerAutoSave === 'function') triggerAutoSave(false);
        }
    };

    window.closeSidePeek = function () {
        const drawer = document.getElementById('notionSidePeekDrawer');
        if (drawer) {
            drawer.classList.remove('is-open');
            drawer.classList.remove('is-expanded');
            setTimeout(() => {
                if (!drawer.classList.contains('is-open')) drawer.style.display = 'none';
            }, 240);
        }
    };

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeSidePeek();
    });

    window.toggleSidePeekExpand = function () {
        const drawer = document.getElementById('notionSidePeekDrawer');
        const icon = document.getElementById('sidePeekExpandIcon');
        if (drawer) {
            drawer.classList.toggle('is-expanded');
            if (icon) {
                icon.className = drawer.classList.contains('is-expanded') ? 'bi bi-arrows-angle-contract' : 'bi bi-arrows-angle-expand';
            }
        }
    };

    function getRowCommentKey() {
        const title = currentRowCells[0] ? currentRowCells[0].innerText.trim() : 'item';
        const noteId = document.getElementById('currentNoteIdHidden')?.value || '0';
        return `row_comment_${noteId}_${title}`;
    }

    function loadRowComments() {
        const list = document.getElementById('sidePeekCommentsList');
        if (!list) return;
        list.innerHTML = '';
        const saved = JSON.parse(localStorage.getItem(getRowCommentKey()) || '[]');
        saved.forEach(c => {
            const item = document.createElement('div');
            item.className = 'side-peek-comment-item';
            item.innerHTML = `
                <div class="d-flex justify-content-between align-items-center mb-1">
                    <strong class="text-success small">${c.author}</strong>
                    <span class="text-secondary" style="font-size:0.7rem;">${c.time}</span>
                </div>
                <div class="text-light small">${c.text}</div>
            `;
            list.appendChild(item);
        });
    }

    window.addSidePeekComment = function () {
        const input = document.getElementById('sidePeekCommentInput');
        const text = input ? input.value.trim() : '';
        if (!text) return;

        const timeStr = new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }) + ' ' + new Date().toLocaleDateString('vi-VN');
        const author = window.CURRENT_USER_INFO?.fullName || 'Người dùng';

        const list = document.getElementById('sidePeekCommentsList');
        const item = document.createElement('div');
        item.className = 'side-peek-comment-item';
        item.innerHTML = `
            <div class="d-flex justify-content-between align-items-center mb-1">
                <strong class="text-success small">${author}</strong>
                <span class="text-secondary" style="font-size:0.7rem;">${timeStr}</span>
            </div>
            <div class="text-light small">${text}</div>
        `;
        list.prepend(item);
        input.value = '';

        const key = getRowCommentKey();
        const prev = JSON.parse(localStorage.getItem(key) || '[]');
        prev.unshift({ author, time: timeStr, text });
        localStorage.setItem(key, JSON.stringify(prev));
    };
})();