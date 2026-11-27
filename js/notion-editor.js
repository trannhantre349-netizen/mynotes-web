// ========================================================
// BỘ SOẠN THẢO CHUẨN WORD (ĐÃ FIX 100% NÚT UPLOAD & GIỮ BÔI ĐEN)
// ========================================================
document.addEventListener('DOMContentLoaded', function () {
    const editorEl = document.querySelector('#notion-editor');
    if (!editorEl) return;

    // Nhận diện đối tượng khởi tạo của CKEditor Super-build
    const EditorConstructor = (window.CKEDITOR && window.CKEDITOR.ClassicEditor) || window.ClassicEditor;

    if (!EditorConstructor) {
        console.error("Chưa nạp được thư viện CKEditor từ CDN!");
        return;
    }

    // Ảnh lưu theo cơ chế cũ (data-wrap / vị trí tuyệt đối) → đưa về ảnh chuẩn, giữ nguyên độ rộng
    function normalizeLegacyImages(html) {
        // Ảnh cũ có thể còn data-wrap/data-width, hoặc (sau khi server lọc HTML) chỉ còn style="width: ..." trên <figure>
        if (!html || !/data-wrap=|data-width=|<figure[^>]*\bstyle=/i.test(html)) return html;
        try {
            const doc = new DOMParser().parseFromString(html, 'text/html');
            doc.querySelectorAll('figure.image').forEach(fig => {
                // Ảnh đã ở định dạng chuẩn của CKEditor → giữ nguyên
                if (fig.classList.contains('image_resized') && !fig.hasAttribute('data-wrap')) return;
                const w = fig.getAttribute('data-width') || fig.style.width || '';
                ['data-width', 'data-wrap', 'data-left', 'data-top', 'style'].forEach(a => fig.removeAttribute(a));
                fig.classList.remove('bamboo-img-active', 'is-dragging');
                if (/^\d+(\.\d+)?px$/.test(w)) {
                    fig.classList.add('image_resized');
                    fig.style.width = w;
                }
                fig.querySelectorAll('img').forEach(img => img.removeAttribute('style'));
            });
            return doc.body.innerHTML;
        } catch (e) {
            return html;
        }
    }
    if ('value' in editorEl) {
        editorEl.value = normalizeLegacyImages(editorEl.value);
    }

    EditorConstructor.create(editorEl, {
        toolbar: {
            items: [
                'undo', 'redo', '|',
                'heading', '|',
                'fontSize', 'fontColor', 'fontBackgroundColor', '|',
                'bold', 'italic', 'underline', 'strikethrough', 'subscript', 'superscript', '|',
                'alignment', '|',
                'bulletedList', 'numberedList', 'todoList', '|',
                'outdent', 'indent', '|',
                'link', 'uploadImage', 'insertTable', 'blockQuote', 'horizontalLine', '|',
                'removeFormat'
            ],
            shouldNotGroupWhenFull: true
        },
// THANG ĐO KÍCH CỠ CHỮ CHUẨN WORD (TỪ 10 ĐẾN 72)
        fontSize: {
            options: [
                { title: '10 pt', model: '13px' },
                { title: '12 pt', model: '16px' },
                { title: '14 pt (Mặc định)', model: '18px' },
                { title: '18 pt', model: '24px' },
                { title: '24 pt', model: '32px' },
                { title: '28 pt', model: '38px' },
                { title: '36 pt', model: '48px' },
                { title: '48 pt', model: '64px' },
                { title: '72 pt', model: '96px' }
            ],
            supportAllValues: true
        },
        // Bảng màu chữ và màu nền dạ quang
        fontColor: {
            columns: 5,
            documentColors: 10
        },
        fontBackgroundColor: {
            columns: 5,
            documentColors: 10
        },
        // Căn lề chuẩn Word
        alignment: {
            options: ['left', 'center', 'right', 'justify']
        },

        // ẢNH KIỂU WORD: dùng "Image style" gốc của CKEditor (chữ bao quanh thật sự, lưu/tải lại đúng).
        // Không còn cơ chế vị trí tuyệt đối "Trên chữ / Dưới chữ" tự chế (không hoạt động ổn định).
        image: {
            styles: {
                options: ['inline', 'alignLeft', 'alignRight', 'alignCenter', 'alignBlockLeft', 'alignBlockRight', 'block', 'side']
            },
            resizeUnit: 'px',            // kích thước tính bằng px như Word
            insert: { type: 'inline' }   // chèn ảnh mới = "In Line with Text" (mặc định của Word)
        },

        // Tải ảnh trực tiếp lên server
        simpleUpload: {
            uploadUrl: '/Index?handler=UploadImage',
            headers: {
                'RequestVerificationToken': document.querySelector('input[name="__RequestVerificationToken"]')?.value || ''
            }
        },
        table: {
            contentToolbar: [
                'tableColumn', 'tableRow', 'mergeTableCells', 'tableProperties', 'tableCellProperties'
            ]
        },
        placeholder: 'Nhập nội dung ghi chú tại đây...',
        // Loại bỏ chính xác các plugin thương mại của bản 39.0.1 để chống crash
        removePlugins: [
            'CKBox',
            'CKFinder',
            'EasyImage',
            'RealTimeCollaborativeComments',
            'RealTimeCollaborativeTrackChanges',
            'RealTimeCollaborativeRevisionHistory',
            'PresenceList',
            'Comments',
            'TrackChanges',
            'TrackChangesData',
            'RevisionHistory',
            'Pagination',
            'WProofreader',
            'MathType',
            'SlashCommand',
            'Template',
            'DocumentOutline',
            'FormatPainter',
            'TableOfContents',
            'PasteFromOfficeEnhanced'
        ]
    })
    .then(editor => {
        window.myEditorInstance = editor;

        // Người chỉ có quyền XEM (hoặc note đang khóa) → khóa trình soạn thảo & ẩn thanh công cụ.
        // Trước đây thanh công cụ vẫn bật, người xem gõ được nhưng thay đổi âm thầm không được lưu.
        const canEdit = !!(window.CURRENT_USER_INFO && window.CURRENT_USER_INFO.canEdit);
        if (!canEdit) {
            editor.enableReadOnlyMode('mynotes-view-only');
            const toolbarEl = editor.ui && editor.ui.view && editor.ui.view.toolbar && editor.ui.view.toolbar.element;
            if (toolbarEl) toolbarEl.style.display = 'none';
        }

        // Mọi thay đổi nội dung → gọi tự động lưu (debounce nằm trong triggerAutoSave, KHÔNG debounce 2 lần nữa
        // như trước đây nên mỗi lần gõ không còn bị lưu 2 lần).
        editor.model.document.on('change:data', () => {
            if (typeof triggerAutoSave === 'function') triggerAutoSave(false);
        });

        // Áp dụng font chữ đã lưu nếu có
        if (typeof loadSavedNoteFont === 'function') {
            loadSavedNoteFont();
        }
    })
    .catch(error => {
        console.error("CKEditor Init Error:", error);
    });
});