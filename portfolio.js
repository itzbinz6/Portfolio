// 1. Find the button on the page
const myButton = document.getElementById('theme-btn');

// 2. Tell the button what to do when someone clicks it
myButton.addEventListener('click', function() {
    // Check what the current background color is
    if (document.body.style.backgroundColor === 'rgb(10, 10, 10)' || document.body.style.backgroundColor === '') {
        // Change it to a nice dark blue/gray color
        document.body.style.backgroundColor = '#f0f0f0';
		document.body.style.color = '#0a0a0a';
    } else {
        // Change it back to your original black color
        document.body.style.backgroundColor = '#0a0a0a';
		document.body.style.color = '#f0f0f0';
    }
});