window.onload = function () {

    let userName = document.getElementsByName("username")[0];
    let userPwd = document.getElementsByName("userpwd")[0];
    
    document.getElementById("submit_btn").addEventListener('click', makeRequest);

    let eyePwd = document.getElementById("eye_pwd");
    eyePwd.addEventListener('click', togglePassword);
    
    function togglePassword() {
	let typeOfPassword = userPwd.getAttribute("type") === "password" ? "text" : "password";
	userPwd.setAttribute("type", typeOfPassword);

	eyePwd.innerHTML = "";
	if (userPwd.getAttribute("type") === "password") {
	    eyePwd.innerHTML = '<i>&#xf070;</i>';
	}
	else {
	    eyePwd.innerHTML = '<i>&#xf06e;</i>';
	}
    }
    
    // Key Listener for ENTER in username input and userpwd input
    
    userName.addEventListener('keypress', function (e) {
	if (e.key === 'Enter') {
	    makeRequest();
	}
    });
    userPwd.addEventListener('keypress', function (e) {
	if (e.key === 'Enter') {
	    makeRequest();
	}
    });

    userName.focus();
    
    function makeRequest() {
	httpRequest = new XMLHttpRequest();

	if (!httpRequest) {
	    alert('Abandon : Création d\'une requête XMLHTTP impossible');
	    return false;
	}
	
	let dest = '/htbin/login.py';
	
	let infoToPost = `username=${userName.value}&userpwd=${userPwd.value}`;
	
	httpRequest.onreadystatechange = alertContents;
	httpRequest.open('POST', dest);

	httpRequest.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');

	httpRequest.send(infoToPost);
    }

    function alertContents() {
	if (this.readyState === XMLHttpRequest.DONE) {
	    if (this.status === 200) {
		let response = this.responseText;
		if (response.includes('Bonjour')) {
		    document.getElementById('submit_log').style.color = "#00AA00";
		}
		else {
		    document.getElementById('submit_log').style.color = "";
		}
		document.getElementById('submit_log').innerHTML = response;
	    } else {
		document.getElementById('submit_log').innerHTML =
		    "Un problème est survenu avec la requête...";
	    }
	}
    }
}
