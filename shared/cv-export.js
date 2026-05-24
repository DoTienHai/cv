function exportPDF() {
    if (typeof html2pdf === 'undefined') {
        alert('Unable to export PDF. Please check your internet connection.');
        return;
    }

    const role = document.querySelector('meta[name="cv-role"]')?.content || 'cv';
    const element = document.getElementById('cv');

    const now = new Date();
    const timestamp = now.getFullYear()
        + '-' + String(now.getMonth() + 1).padStart(2, '0')
        + '-' + String(now.getDate()).padStart(2, '0');

    window.scrollTo(0, 0);
    element.classList.add('exporting');

    // Two frames so browser applies .exporting styles before html2canvas captures
    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            const opt = {
                margin: [8, 8, 8, 8],
                filename: 'DoTienHai-' + role + '-' + timestamp + '.pdf',
                image: { type: 'jpeg', quality: 0.98 },
                html2canvas: {
                    scale: 2,
                    useCORS: true,
                    scrollX: 0,
                    scrollY: 0
                },
                jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
            };

            html2pdf()
                .set(opt)
                .from(element)
                .save()
                .finally(() => { element.classList.remove('exporting'); });
        });
    });
}
