// Przesyłanie plików P2P (WebRTC + PeerJS).
// Wymaga wcześniejszego załadowania biblioteki PeerJS.

let peer = null;
let mojLogin = null;

// ID w PeerJS nie może zawierać np. polskich znaków, więc kodujemy login.
// Prefiks zmniejsza ryzyko kolizji z innymi stronami na publicznym serwerze.
function idZLoginu(login) {
    const hex = Array.from(new TextEncoder().encode(login))
        .map(b => b.toString(16).padStart(2, "0"))
        .join("");
    return "szkolny-czat-7f3a-" + hex;
}

function status(tekst) {
    document.getElementById("p2p-status").textContent = tekst;
}

// Wywołaj po udanym logowaniu
function startP2P(login) {
    if (peer) peer.destroy();
    mojLogin = login;
    peer = new Peer(idZLoginu(login));

    peer.on("open", () => status("Gotowy do przesyłania plików"));

    // Ktoś się z nami łączy, żeby wysłać plik
    peer.on("connection", conn => {
        conn.on("data", paczka => {
            pokazOdebranyPlik(conn.metadata.od, paczka);
            conn.send("odebrano");
        });
    });

    peer.on("error", err => {
        if (err.type === "peer-unavailable") {
            status("Ten użytkownik nie ma otwartej strony");
        } else if (err.type === "unavailable-id") {
            status("Jesteś już zalogowany w innej karcie (lub odczekaj chwilę)");
        } else {
            status("Błąd P2P: " + err.type);
        }
    });
}

function wyslijPlik(loginOdbiorcy, plik) {
    if (!peer || !peer.open) {
        status("Brak połączenia, spróbuj za chwilę");
        return;
    }
    status("Łączenie z " + loginOdbiorcy + "...");

    const conn = peer.connect(idZLoginu(loginOdbiorcy), {
        metadata: { od: mojLogin },
        reliable: true
    });

    conn.on("open", async () => {
        status("Wysyłanie " + plik.name + "...");
        conn.send({
            nazwa: plik.name,
            typ: plik.type,
            dane: await plik.arrayBuffer()
        });
    });

    conn.on("data", odp => {
        if (odp === "odebrano") {
            status("Wysłano " + plik.name);
            conn.close();
        }
    });
}

function pokazOdebranyPlik(od, paczka) {
    const blob = new Blob([paczka.dane], { type: paczka.typ });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = paczka.nazwa;
    link.textContent = od + " przesyła: " + paczka.nazwa + " (kliknij, aby pobrać)";

    const element = document.createElement("li");
    element.appendChild(link);
    document.getElementById("p2p-pliki").appendChild(element);
}
