// StudyHub main.js (Node.js version)
// Identical logic to PHP/Flask versions — only the endpoint stays the same shape.

document.addEventListener('DOMContentLoaded', () => {
    // ---- Dark mode toggle (theme is applied early by views/_theme.ejs) ----
    const toggle = document.getElementById('themeToggle');
    if (toggle) {
        const root = document.documentElement;
        const paint = () => {
            const dark = root.getAttribute('data-theme') === 'dark';
            toggle.textContent = dark ? '☀️' : '🌙';
            toggle.setAttribute('aria-pressed', String(dark));
        };
        paint();
        toggle.addEventListener('click', () => {
            const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            root.setAttribute('data-theme', next);
            try { localStorage.setItem('theme', next); } catch (e) {}
            paint();
        });
    }

    const checkboxes = document.querySelectorAll('.topic-checkbox');

    checkboxes.forEach(box => {
        box.addEventListener('change', async () => {
            const topicId = box.getAttribute('data-id');
            const label = box.nextElementSibling;

            try {
                const response = await fetch('/toggle_topic', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ id: topicId })
                });

                const result = await response.json();

                if (result.success) {
                    if (result.is_completed) {
                        label.style.textDecoration = 'line-through';
                        label.style.color = 'var(--text-muted)';
                    } else {
                        label.style.textDecoration = 'none';
                        label.style.color = 'inherit';
                    }
                } else {
                    box.checked = !box.checked;
                    alert('Could not update. Please try again.');
                }
            } catch (err) {
                console.error('Toggle failed:', err);
                box.checked = !box.checked;
            }
        });
    });
});
