// ========================================================
// XUẤT GHI CHÚ
//  • exportNotePdf() : TẢI VỀ file .pdf (không mở hộp thoại in)
//  • printNote()     : IN chỉ phần nội dung ghi chú (không in cả trang web: sidebar, thanh công cụ...)
// Cả hai dùng một "trang giấy" nền trắng, chữ đen, độc lập với giao diện tối của ứng dụng.
// ========================================================
(function () {
    'use strict';

    const HTML2PDF_URL = 'https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js';
    const HTML2PDF_SRI = 'sha512-GsLlZN/3F2ErC5ifS5QtgpiJtWd43JWSuIgh7mbzZ8zBps+dvLusV+eNQATqgA/HdeKFVgA5v3S/cIrLF7QnIg==';

    const PAPER_CSS = `
.pdf-doc{font-family:'Segoe UI',Arial,sans-serif;color:#111;font-size:12pt;line-height:1.6;background:#fff;word-wrap:break-word;overflow-wrap:anywhere}
.pdf-doc h1.pdf-title{font-size:24pt;line-height:1.25;margin:0 0 3mm;padding-bottom:3mm;border-bottom:1px solid #ccc}
.pdf-doc .pdf-meta{color:#777;font-size:9pt;margin-bottom:6mm}
.pdf-doc h1,.pdf-doc h2,.pdf-doc h3,.pdf-doc h4{line-height:1.3}
.pdf-doc img{max-width:100%;height:auto}
.pdf-doc figure{margin:0}
.pdf-doc figure.image{display:table;margin:3mm auto;text-align:center}
.pdf-doc figure.image img{display:block;margin:0 auto}
.pdf-doc figure.image_resized{display:block;box-sizing:border-box;max-width:100%}
.pdf-doc figure.image_resized img{width:100%}
.pdf-doc .image-style-align-left{float:left;margin:1mm 4mm 2mm 0}
.pdf-doc .image-style-align-right{float:right;margin:1mm 0 2mm 4mm}
.pdf-doc .image-style-block-align-left{margin-left:0;margin-right:auto}
.pdf-doc .image-style-block-align-right{margin-left:auto;margin-right:0}
.pdf-doc table{border-collapse:collapse;width:100%;margin:3mm 0}
.pdf-doc td,.pdf-doc th{border:1px solid #888;padding:2mm 3mm;vertical-align:top}
.pdf-doc th{background:#f0f0f0}
.pdf-doc blockquote{border-left:3px solid #2ed890;margin:3mm 0;padding-left:4mm;color:#444}
.pdf-doc hr{border:0;border-top:1px solid #bbb;margin:4mm 0}
.pdf-doc a{color:#0a7a55;text-decoration:underline}
.pdf-doc ul.todo-list{list-style:none;padding-left:0}
.pdf-doc::after{content:"";display:block;clear:both}
`;

    function esc(s) {
        return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    }

    function toast(msg, isError) {
        let el = document.getElementById('exportToast');
        if (!el) {
            el = document.createElement('div');
            el.id = 'exportToast';
            el.style.cssText = 'position:fixed;right:20px;bottom:20px;z-index:2000000;padding:10px 16px;border-radius:8px;font-size:.85rem;box-shadow:0 8px 24px rgba(0,0,0,.6);border:1px solid #2ed890;background:#0e1713;color:#e5f2ed;';
            document.body.appendChild(el);
        }
        el.style.borderColor = isError ? '#e5484d' : '#2ed890';
        el.textContent = msg;
        el.style.display = 'block';
        clearTimeout(el._t);
        el._t = setTimeout(() => { el.style.display = 'none'; }, isError ? 6000 : 2500);
    }

    function getNoteData() {
        const titleEl = document.getElementById('noteTitleInput');
        if (!titleEl) return null;   // đang ở trang chủ hoặc ghi chú đang khóa PIN
        const title = (titleEl.value || '').trim() || 'Ghi chú';
        let html = '';
        if (window.myEditorInstance) {
            html = window.myEditorInstance.getData();
        } else {
            const ta = document.getElementById('notion-editor');
            html = ta ? ta.value : '';
        }
        return { title, html };
    }

    function buildInner(title, html) {
        const now = new Date();
        const stamp = now.toLocaleDateString('vi-VN') + ' ' + now.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
        return `<h1 class="pdf-title">${esc(title)}</h1><div class="pdf-meta">Xuất từ My Notes lúc ${esc(stamp)}</div>${html}`;
    }

    function safeFileName(title) {
        const s = title.replace(/[\\/:*?"<>|\r\n\t]+/g, '_').replace(/\s+/g, ' ').trim().replace(/^\.+|\.+$/g, '');
        return (s || 'ghi-chu').slice(0, 80);
    }

    function loadHtml2pdf() {
        if (window.html2pdf) return Promise.resolve();
        return new Promise((resolve, reject) => {
            const s = document.createElement('script');
            s.src = HTML2PDF_URL;
            s.integrity = HTML2PDF_SRI;
            s.crossOrigin = 'anonymous';
            s.referrerPolicy = 'no-referrer';
            s.onload = () => (window.html2pdf ? resolve() : reject(new Error('Thư viện PDF không khởi tạo được')));
            s.onerror = () => reject(new Error('Không tải được thư viện tạo PDF (cần Internet)'));
            document.head.appendChild(s);
        });
    }

    // ---------------------------------------------------------------- TẢI PDF
    window.exportNotePdf = async function () {
        const data = getNoteData();
        if (!data) { toast('Hãy mở một ghi chú (và mở khóa nếu đang khóa PIN) trước khi xuất.', true); return; }

        toast('Đang tạo PDF...');
        let holder = null;
        try {
            await loadHtml2pdf();

            let styleEl = document.getElementById('pdfPaperStyle');
            if (!styleEl) {
                styleEl = document.createElement('style');
                styleEl.id = 'pdfPaperStyle';
                styleEl.textContent = PAPER_CSS;
                document.head.appendChild(styleEl);
            }

            // Chiều rộng 700px ≈ vùng chữ của trang A4 sau khi trừ lề 12mm
            holder = document.createElement('div');
            holder.style.cssText = 'position:absolute;left:-10000px;top:0;width:700px;background:#fff;';
            const doc = document.createElement('div');
            doc.className = 'pdf-doc';
            doc.innerHTML = buildInner(data.title, data.html);
            holder.appendChild(doc);
            document.body.appendChild(holder);

            // Trình duyệt giới hạn kích thước canvas → ghi chú rất dài thì giảm độ nét một chút
            const heightPx = doc.scrollHeight || 1000;
            const scale = Math.max(0.8, Math.min(2, 28000 / heightPx));

            await window.html2pdf().set({
                margin: [12, 12, 12, 12],
                filename: safeFileName(data.title) + '.pdf',
                image: { type: 'jpeg', quality: 0.95 },
                html2canvas: { scale: scale, useCORS: true, backgroundColor: '#ffffff', logging: false },
                jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
                pagebreak: { mode: ['css', 'legacy'], avoid: ['tr', 'img', 'figure.image', 'h1', 'h2', 'h3'] }
            }).from(doc).save();

            toast('Đã tải file PDF.');
        } catch (e) {
            console.error('[Export PDF]', e);
            toast('Tạo PDF thất bại: ' + (e && e.message ? e.message : e) + '. Bạn có thể dùng "In ghi chú" rồi chọn "Lưu dưới dạng PDF".', true);
        } finally {
            if (holder) holder.remove();
        }
    };

    // ---------------------------------------------------------------- IN
    window.printNote = function () {
        const data = getNoteData();
        if (!data) { toast('Hãy mở một ghi chú (và mở khóa nếu đang khóa PIN) trước khi in.', true); return; }

        const iframe = document.createElement('iframe');
        iframe.setAttribute('aria-hidden', 'true');
        iframe.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0;';
        document.body.appendChild(iframe);

        const idoc = iframe.contentWindow.document;
        idoc.open();
        idoc.write(
            '<!doctype html><html><head><meta charset="utf-8"><title>' + esc(data.title) + '</title>' +
            '<style>' + PAPER_CSS + '@page{margin:15mm}body{margin:0}</style></head>' +
            '<body><div class="pdf-doc">' + buildInner(data.title, data.html) + '</div></body></html>'
        );
        idoc.close();

        const imgs = Array.from(idoc.images || []);
        const waitImgs = Promise.all(imgs.map(img => img.complete ? null : new Promise(r => { img.onload = img.onerror = r; })));

        waitImgs.then(() => setTimeout(() => {
            try {
                iframe.contentWindow.focus();
                iframe.contentWindow.print();
            } finally {
                setTimeout(() => iframe.remove(), 1500);
            }
        }, 150));
    };
})();
