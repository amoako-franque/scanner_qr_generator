// Dark/Light Mode Toggle for Scanner Page
(function() {
	// Check for saved theme preference or default to light mode
	const currentTheme = localStorage.getItem('theme') || 'light';
	document.body.classList.add(currentTheme + '-mode');
	updateThemeText(currentTheme);

	// Theme toggle button functionality
	const themeToggle = document.getElementById('theme-toggle');
	if (themeToggle) {
		themeToggle.addEventListener('click', function() {
			const body = document.body;
			const isDarkMode = body.classList.contains('dark-mode');

			if (isDarkMode) {
				body.classList.remove('dark-mode');
				body.classList.add('light-mode');
				localStorage.setItem('theme', 'light');
				updateThemeText('light');
			} else {
				body.classList.remove('light-mode');
				body.classList.add('dark-mode');
				localStorage.setItem('theme', 'dark');
				updateThemeText('dark');
			}
		});
	}

	function updateThemeText(theme) {
		const themeText = document.getElementById('theme-text');
		if (themeText) {
			if (theme === 'dark') {
				themeText.textContent = 'Light';
			} else {
				themeText.textContent = 'Dark';
			}
		}
	}
})();

