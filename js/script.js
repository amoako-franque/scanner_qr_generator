var qrcode = new QRCode('outputbox');

function makeCode()
{
	var input = document.getElementById('data');
	if (input.value.trim() !== '') {
		qrcode.makeCode(input.value);
	}
}

$('#data').on('blur',function(){
	makeCode();
}).on('keydown',function(e){
	if(e.keyCode==13)
	{
		makeCode();
	}
});

// Dark/Light Mode Toggle
(function() {
	// Check for saved theme preference or default to light mode
	const currentTheme = localStorage.getItem('theme') || 'light';
	document.body.classList.add(currentTheme + '-mode');
	updateThemeIcon(currentTheme);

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
				updateThemeIcon('light');
			} else {
				body.classList.remove('light-mode');
				body.classList.add('dark-mode');
				localStorage.setItem('theme', 'dark');
				updateThemeIcon('dark');
			}
		});
	}

	function updateThemeIcon(theme) {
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
