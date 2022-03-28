window.onload = function () {

    document.getElementById("submit_btn").addEventListener('click', makeRequest);

    function makeRequest() {
	httpRequest = new XMLHttpRequest();

	if (!httpRequest) {
	    alert('Abandon : Création d\'une requête XMLHTTP impossible');
	    return false;
	}
	
	let messageToSend = document.getElementsByName("message")[0].value;
	let dest = '/htbin/chatsend.py';
	
	let infoToPost = `msg=${messageToSend}`;
	
	httpRequest.onreadystatechange = alertContents;
	httpRequest.open('POST', dest);

	httpRequest.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');

	httpRequest.send(infoToPost);
    }

    function alertContents() {
	if (this.readyState === XMLHttpRequest.DONE) {
	    if (this.status === 200) {
		let response = JSON.parse(this.responseText);
		document.getElementById('submit_log').innerHTML = response.msg;
	    } else {
		document.getElementById('submit_log').innerHTML =
		    "Un problème est survenu avec la requête...";
	    }
	}
    }    
}
