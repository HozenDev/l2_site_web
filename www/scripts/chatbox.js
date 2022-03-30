window.onload = function () {

    document.getElementById("submit_btn").addEventListener('click', sendMessage);
    getMessage();
    // setInterval(getMessage, 2000);
    
    function getMessage() {
	httpRequest = new XMLHttpRequest();

	if (!httpRequest) {
	    alert('Abandon : Création d\'une requête XMLHTTP impossible');
	    return false;
	}
	
	let dest = '/htbin/chatget.py';
	
	httpRequest.onreadystatechange = xhrGetRequestDone;
	httpRequest.open('GET', dest);
	httpRequest.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
	httpRequest.send();
    }

    function xhrGetRequestDone() {
	if (this.readyState === XMLHttpRequest.DONE) {
	    if (this.status === 200) {
		let response = JSON.parse(this.responseText);
		printNewMessage(response);
	    }
	}
    }

    function printNewMessage(response) {

	let boxMessage = document.getElementById("get_message");
	boxMessage.innerHTML = "";

	for (message of response) {	
	    let liMessage = document.createElement("li");
	    liMessage.classList.add("message");

	    let pMessage = document.createElement("p");
	    let pDate = document.createElement("p");
	    let pTime = document.createElement("p");
	    let pUser = document.createElement("p");

	    pMessage.classList.add("p_msg");
	    pDate.classList.add("p_date");
	    pTime.classList.add("p_time");
	    pUser.classList.add("p_user");

	    liMessage.appendChild(pUser);
	    liMessage.appendChild(pTime);
	    liMessage.appendChild(pMessage);
	    liMessage.appendChild(pDate);

	    boxMessage.appendChild(liMessage);	

	    pMessage.innerHTML = message.msg;
	    pDate.innerHTML = message.date;
	    pTime.innerHTML = message.time;
	    pUser.innerHTML = message.user;
	}
	
    }

    
    function sendMessage() {
	httpRequest = new XMLHttpRequest();

	if (!httpRequest) {
	    alert('Abandon : Création d\'une requête XMLHTTP impossible');
	    return false;
	}
	
	let messageToSend = document.getElementsByName("usermsg")[0].value;
	let dest = '/htbin/chatsend.py';
	
	let infoToPost = `msg=${messageToSend}`;
	
	httpRequest.onreadystatechange = xhrSendRequestDone;
	httpRequest.open('POST', dest);

	httpRequest.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');

	httpRequest.send(infoToPost);
    }

    function xhrSendRequestDone() {
	if (this.readyState === XMLHttpRequest.DONE) {
	    if (this.status === 200) {
		let response = JSON.parse(this.responseText);
		document.getElementById('submit_log').innerHTML = response.msg;

		document.getElementsByName("usermsg")[0].value = "";
		getMessage();
		
	    } else {
		document.getElementById('submit_log').innerHTML =
		    "Un problème est survenu avec la requête...";
	    }
	}
    }
}
