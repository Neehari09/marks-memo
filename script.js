// Welcome Alert
alert("Welcome to Academic Results Page");

// Change heading color automatically
let colors = ["red", "blue", "green", "purple", "orange"];
let i = 0;

setInterval(function () {
	let h1 = document.querySelector("h1");
	if (h1) {
		h1.style.color = colors[i];
		i = (i + 1) % colors.length;
	}
}, 1000);

// Set up event listener for table row highlighting
document.addEventListener("DOMContentLoaded", function () {
	
	// Highlight table row on click
	let rows = document.querySelectorAll("tr");
	rows.forEach(function (row) {
		row.addEventListener("click", function () {
			this.style.backgroundColor = "#ffeaa7";
		});
	});

});

// Log CGPA evaluation message to console
let cgpa = 7.98;

if (cgpa >= 8) {
	console.log("Excellent Performance");
} else if (cgpa >= 7) {
	console.log("Very Good Performance");
} else {
	console.log("Good Performance");
}