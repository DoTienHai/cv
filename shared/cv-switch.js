(function () {
    const templates = (document.body.dataset.templates || '').split(',').map(t => t.trim()).filter(Boolean);
    if (templates.length <= 1) return;

    const role = document.querySelector('meta[name="cv-role"]')?.content || 'cv';
    const cssLink = document.getElementById('template-css');

    const style = document.createElement('style');
    style.textContent = `
        .template-switcher {
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            background: #fff;
            border-radius: 8px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.12);
            z-index: 1000;
        }
        .template-switcher select {
            border: none;
            background: transparent;
            padding: 8px 36px 8px 14px;
            border-radius: 8px;
            cursor: pointer;
            font-size: 13px;
            font-family: inherit;
            font-weight: 600;
            color: #333;
            appearance: none;
            -webkit-appearance: none;
            background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23666' d='M6 8L1 3h10z'/%3E%3C/svg%3E");
            background-repeat: no-repeat;
            background-position: right 12px center;
            outline: none;
        }
        .template-switcher select:focus {
            box-shadow: 0 0 0 2px rgba(0,0,0,0.15);
            border-radius: 8px;
        }
    `;
    document.head.appendChild(style);

    const wrapper = document.createElement('div');
    wrapper.className = 'template-switcher';

    const select = document.createElement('select');
    templates.forEach(num => {
        const option = document.createElement('option');
        option.value = num;
        option.textContent = 'Template ' + num;
        select.appendChild(option);
    });
    select.addEventListener('change', () => applyTemplate(select.value));
    wrapper.appendChild(select);

    document.body.appendChild(wrapper);

    const saved = localStorage.getItem('cv-template:' + role) || templates[0];
    applyTemplate(saved);

    function applyTemplate(num) {
        if (!templates.includes(num)) num = templates[0];
        cssLink.href = '../../cv_templates/' + num + '/style.css';
        select.value = num;
        localStorage.setItem('cv-template:' + role, num);
    }
})();
