document.addEventListener('DOMContentLoaded', () => {
	const yearEl = document.getElementById('year');
	if (yearEl) yearEl.textContent = new Date().getFullYear();

	// Simple form handler (demo)
	const form = document.getElementById('inquiryForm');
	const formMessage = document.getElementById('formMessage');
	if (form) {
		form.addEventListener('submit', (e) => {
			e.preventDefault();
			const data = new FormData(form);
			const name = (data.get('name') || '').toString().trim();
			const email = (data.get('email') || '').toString().trim();
			if (!name || !email) {
				showMessage('Please provide your name and email.', true);
				return;
			}
			showMessage('Thanks! Your inquiry has been received. We will contact you shortly.');
			form.reset();
		});
	}

	function showMessage(msg, isError = false) {
		if (!formMessage) return;
		formMessage.textContent = msg;
		formMessage.style.color = isError ? '#b4232a' : '#6b6165';
	}

	// Lightweight lightbox interaction
	const galleryImages = Array.from(document.querySelectorAll('[data-lightbox]'));
	if (galleryImages.length) {
		const overlay = document.createElement('div');
		overlay.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.8);display:none;align-items:center;justify-content:center;padding:16px;z-index:100;';
		const img = document.createElement('img');
		img.style.cssText = 'max-width:92vw;max-height:92vh;border-radius:12px;box-shadow:0 10px 30px rgba(0,0,0,.4)';
		overlay.appendChild(img);
		overlay.addEventListener('click', () => overlay.style.display = 'none');
		document.body.appendChild(overlay);
		galleryImages.forEach((g) => {
			g.addEventListener('click', () => {
				img.src = g.src;
				img.alt = g.alt || '';
				overlay.style.display = 'flex';
			});
		});
	}

});


