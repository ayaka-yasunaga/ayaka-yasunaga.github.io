(function () {
	var c = window.CONTACT || {};

	var email = document.getElementById("contact-email");
	if (email) {
		if (c.emailUser && c.emailDomain) {
			email.textContent = c.emailUser + "[at]" + c.emailDomain;
		} else {
			email.style.display = "none";
		}
	}

	["github", "linkedin", "orcid"].forEach(function (key) {
		var link = document.getElementById("contact-" + key);
		if (!link) return;
		if (c[key]) {
			link.href = c[key];
		} else {
			link.parentNode.style.display = "none";
		}
	});
})();
