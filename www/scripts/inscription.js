window.onload = function () {    

    let lastName = document.getElementsByName("lastname")[0];
    let firstName = document.getElementsByName("firstname")[0];
    let birthDate = document.getElementsByName("birthdate")[0];
    let userName = document.getElementsByName("username")[0];
    let userPwd = document.getElementsByName("userpwd")[0];
    let userEmail = document.getElementsByName("useremail")[0];
    
    lastName.addEventListener('input', check_lastname);
    firstName.addEventListener('input', check_firstname);    
    birthDate.addEventListener('input', check_birthdate);
    userName.addEventListener('input', check_username);
    userPwd.addEventListener('input', check_userpwd);
    userEmail.addEventListener('input', check_useremail);

    let submitButton = document.getElementById("submit_btn");
    let eyePwd = document.getElementById("eye_pwd");

    eyePwd.addEventListener('click', togglePassword);
    submitButton.addEventListener('click', check_form);
    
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
    
    function check_lastname(){
	if (lastName.value == "") {
	    lastName.style.backgroundColor = "#FFDDDD";
	    document.getElementById('lastname_log').innerHTML =
		"Votre nom ne doit pas être vide.";
	    lastName.focus();
	    return false;
	}
	else {
	    document.getElementById('lastname_log').innerHTML = "";
	    lastName.style.backgroundColor = "#DDFFDD";
	}
	return true;
    }

    function check_firstname() {
	if (firstName.value == "") {
	    firstName.style.backgroundColor = "#FFDDDD";
	    document.getElementById('firstname_log').innerHTML =
		"Votre prénom ne doit pas être vide.";
	    firstName.focus();
	    return false;
	}
	else {
	    document.getElementById('firstname_log').innerHTML = "";
	    firstName.style.backgroundColor = "#DDFFDD";
	}
	return true;	
    }

    function check_birthdate() {

	let dateRegex = /^([0-9]{2})\/([0-9]{2})\/([0-9]{4})$/;

	let dateRegexTest = birthDate.value.match(dateRegex);
	let userBirthDate = new Date(birthDate.value.replace(dateRegex, "$3-$2-$1"));

	if (!dateRegexTest || isNaN(userBirthDate)) {
	// if (isNaN(Date.parse(birthDate.value))) {
	    birthDate.style.backgroundColor = "#FFDDDD";
	    document.getElementById('birthdate_log').innerHTML =
		"Entrez une date valide : JJ/MM/AAAA";
	    birthDate.focus();
	    return false;
	}
	else {
	    document.getElementById('birthdate_log').innerHTML = "";
	    birthDate.style.backgroundColor = "#DDFFDD";
	}
	return true;
    }

    function check_username() {
	if (userName.value.length < 6) {
	    userName.style.backgroundColor = "#FFDDDD";
	    document.getElementById('username_log').innerHTML =
		"Doit contenir au moins 6 caractères.";
	    userName.focus();
	    return false;
	}
	else {
	    document.getElementById('username_log').innerHTML = "";
	    userName.style.backgroundColor = "#DDFFDD";
	}
	return true;	
    }

    function check_userpwd() {
	let pw_regex = /(?=.*[0-9])(?=.*[a-z])(?=.*[A-Z])(?=.{8,})/g;
	if (!userPwd.value.match(pw_regex)) {
	    userPwd.style.backgroundColor = "#FFDDDD";
	    document.getElementById('userpwd_log').innerHTML =
		"Minimum 8 caractères dont une majuscule, une minuscule et un chiffre.";
	    userPwd.focus();
	    return false;
	}
	else {
	    document.getElementById('userpwd_log').innerHTML = "";
	    userPwd.style.backgroundColor = "#DDFFDD";
	}
	return true;	
    }    

    function check_useremail() {
	if (!userEmail.value.match(/(.+)@(\w+\.)+(\w+)/g)) {
	    userEmail.style.backgroundColor = "#FFDDDD";
	    document.getElementById('useremail_log').innerHTML =
		"Entrez une addresse email valide.";
	    userEmail.focus();
	    return false;
	}
	else {
	    document.getElementById('useremail_log').innerHTML = "";
	    userEmail.style.backgroundColor = "#DDFFDD";
	}
	return true;	
    }    

    function check_form() {
	let correct = true;

	correct &= check_useremail();	
	correct &= check_userpwd();
	correct &= check_username();	
	correct &= check_birthdate();
	correct &= check_firstname();
	correct &= check_lastname();
	
	if (!correct) {
	    document.getElementById('submit_log').style.color = ""
	    document.getElementById('submit_log').innerHTML = "Formulaire incorrecte";
	    return false;
	}
	document.getElementById('submit_log').style.color = "#00AA00"
	document.getElementById('submit_log').innerHTML = "Inscription en cours...";
	
	makeRequest();
    }

    function makeRequest() {
	httpRequest = new XMLHttpRequest();

	if (!httpRequest) {
	    alert('Abandon :( Impossible de créer une instance de XMLHTTP');
	    return false;
	}
	
	let firstNameValue = firstName.value;
	let lastNameValue = lastName.value;
	let birthDateValue = birthDate.value; 
	let userNameValue = userName.value;
	let userPwdValue = userPwd.value;
	let userEmailValue = userEmail.value;

	let dest = '/htbin/register.py';
	
	let infoToPost =
	    `lastname=${lastNameValue}&firstname=${firstNameValue}&birthdate=${birthDateValue}&username=${userNameValue}&userpwd=${userPwdValue}&useremail=${userEmailValue}`;

	// alert(infoToPost);
	
	httpRequest.onreadystatechange = alertContents;
	httpRequest.open('POST', dest, true);

	httpRequest.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');

	httpRequest.send(infoToPost);
    }

    function alertContents() {
	if (this.readyState === XMLHttpRequest.DONE) {
	    if (this.status === 200) {
		document.getElementById('submit_log').style.color = "#00AA00"
		document.getElementById('submit_log').innerHTML = "Vous êtes inscrit !";
	    } else {
		alert('Un problème est survenu avec la requête.');
	    }
	}
    }
}
