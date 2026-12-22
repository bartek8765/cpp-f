 window.onload = function() {
        document.getElementById("status").innerText = "Łączenie z serwerem...";
        fetch("https://cpp-b.onrender.com/")
        .then(res => res.text())
        .then(text => document.getElementById("status").innerText = "Status serwera: " + text)
        .catch(err => {console.error(err);
                        document.getElementById("status").innerText = "Błąd połączenia z serwerem";
                      });

        const login = localStorage.getItem("login");
		    const pass = localStorage.getItem("password");
	    	if(login && pass){
          document.getElementById("result").innerText = "Zalogowano jako: " + login;
				wyswietl_znajomych();
				startP2P(login);
        }
        else{
          document.getElementById("result").innerText = "Zaloguj się, aby wyświetlić znajomych";
        }
   
 };








function wyswietl_znajomych() {
const znajomi = document.getElementById("znajomi");
const zaproszenia = document.getElementById("zaproszenia");



	  fetch("https://cpp-b.onrender.com/wyswietl_znajomych", {
                method: "POST",
                headers: {
                      "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    log: localStorage.getItem("login"),
                    pass: localStorage.getItem("password")
                })
            })
            .then(res => res.json())
            .then(data => {
                
				znajomi.innerHTML = "";
				const lista_znajomych = data.lista_znajomych || [];
				lista_znajomych.forEach(znajomy => { 
					const li = document.createElement("li");
        			li.textContent = znajomy;
					const btn = document.createElement("button");
					btn.textContent = "Usuń znajomego";
					btn.onclick = () => usunZaproszenie(znajomy);
					btn.classList.add("btn-small", "btn-remove");
					const przycisk = document.createElement("button");
					przycisk.textContent = "Wyślij plik";
					przycisk.onclick = () => {
				   	const plik = document.getElementById("p2p-plik").files[0];
				    if (plik) wyslijPlik(loginZnajomego, plik);
					};


					li.appendChild(btn);
					li.appendChild(przycisk)
					znajomi.appendChild(li);
				 });


				zaproszenia.innerHTML = "";
				const lista_zaproszen = data.lista_zaproszen || [];
				lista_zaproszen.forEach(zaproszenie => { 
					const li = document.createElement("li");
        			li.textContent = zaproszenie + " ";

					const btn = document.createElement("button");
					btn.textContent = "Akceptuj";
					btn.onclick = () => akceptujZaproszenie(zaproszenie);

					const btn2 = document.createElement("button");
					btn2.textContent = "Usuń";
					btn2.onclick = () => usunZaproszenie(zaproszenie);

					btn.classList.add("btn-small", "btn-accept");
					btn2.classList.add("btn-small", "btn-remove");
					li.appendChild(btn);
					li.appendChild(btn2);
					zaproszenia.appendChild(li);
				 });
	
        
	})



	
};




function akceptujZaproszenie(nick){
const login = localStorage.getItem("login");
const pass = localStorage.getItem("password");



	fetch("https://cpp-b.onrender.com/akceptuj_zaproszenie", {
                method: "POST",
                headers: {
                      "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    log: login,
                    pass: pass,
					nick: nick
                })
            }).then(res => res.json())
            .then(data => {
                document.getElementById("result").innerText =
                   data.komunikat;
            })



	
	
};



function usunZaproszenie(nick){
const login = localStorage.getItem("login");
const pass = localStorage.getItem("password");



	fetch("https://cpp-b.onrender.com/usun_zaproszenie", {
                method: "POST",
                headers: {
                      "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    log: login,
                    pass: pass,
					nick: nick
                })
            }).then(res => res.json())
            .then(data => {
                document.getElementById("result").innerText =
                   data.komunikat;
            })



	
	
};







function zapros(){

const login_znajomego = document.getElementById("znajomy_login").value;
const login = localStorage.getItem("login");
const pass = localStorage.getItem("password");

	if(login && pass){


		

			fetch("https://cpp-b.onrender.com/zapros", {
                method: "POST",
                headers: {
                      "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    log: login,
                    pass: pass,
					login_znajomego: login_znajomego
                })
            }).then(res => res.json())
            .then(data => {
                document.getElementById("result").innerText =
                   data.komunikat;
            })




		
	}


	
};
