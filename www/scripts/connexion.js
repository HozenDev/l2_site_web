window.onload = function () {
    
    document.getElementById("submit_btn").addEventListener('click', makeRequest);

    function makeRequest() {
	httpRequest = new XMLHttpRequest();

	if (!httpRequest) {
	    alert('Abandon : Création d\'une requête XMLHTTP impossible');
	    return false;
	}
	
	let userName = document.getElementsByName("username")[0].value;
	let userPwd = document.getElementsByName("userpwd")[0].value;
	let dest = '/htbin/login.py';
	
	let infoToPost = `username=${userName}&userpwd=${userPwd}`;
	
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
