/*Flagge*/
const flags = {
    "Deutschland": "https://flagcdn.com/w320/de.png",
    "Frankreich": "https://flagcdn.com/w320/fr.png",
    "Italien": "https://flagcdn.com/w320/it.png",
    "Spanien": "https://flagcdn.com/w320/es.png",
    "Polen": "https://flagcdn.com/w320/pl.png",
	"Russland": "https://flagcdn.com/w320/ru.png",
	"Finnland": "https://flagcdn.com/w320/fi.png",
	"Ukraine": "https://flagcdn.com/w320/ua.png",
	"Belarus": "https://flagcdn.com/w320/by.png",
	"Estland": "https://flagcdn.com/w320/ee.png",
	"Lettland": "https://flagcdn.com/w320/lv.png",
	"Litauen": "https://flagcdn.com/w320/lt.png",
	"Kasachstan": "https://flagcdn.com/w320/kz.png",
	"Türkei": "https://flagcdn.com/w320/tr.png",
	"Armenien": "https://flagcdn.com/w320/am.png",
	"Aserbaidschan": "https://flagcdn.com/w320/az.png",
	"Schweden": "https://flagcdn.com/w320/se.png",
	"Norwegen": "https://flagcdn.com/w320/no.png",
	"Moldau": "https://flagcdn.com/w320/md.png",
	"Georgien": "https://flagcdn.com/w320/ge.png",
	"Rumänien": "https://flagcdn.com/w320/ro.png",
	"Bulgarien": "https://flagcdn.com/w320/bg.png",
	"Serbien": "https://flagcdn.com/w320/rs.png",
	"Zypern": "https://flagcdn.com/w320/cy.png",
	"Slowakei": "https://flagcdn.com/w320/sk.png",
	"Ungarn": "https://flagcdn.com/w320/hu.png",
	"Irland": "https://flagcdn.com/w320/ie.png",
	"Island": "https://flagcdn.com/w320/is.png",
	"Niederlande": "https://flagcdn.com/w320/nl.png",
	"Belgien": "https://flagcdn.com/w320/be.png",
	"Luxemburg": "https://flagcdn.com/w320/lu.png",
	"Schweiz": "https://flagcdn.com/w320/ch.png",
	"Österreich": "https://flagcdn.com/w320/at.png",
	"Vereinigtes Königreich": "https://flagcdn.com/w320/gb.png",
	"Slowenien": "https://flagcdn.com/w320/si.png",
	"Kroatien": "https://flagcdn.com/w320/hr.png",
	"Tschechien": "https://flagcdn.com/w320/cz.png",
	"Bosnien und Herzegowina": "https://flagcdn.com/w320/ba.png",
	"Montenegro": "https://flagcdn.com/w320/me.png",
	"Kosovo": "https://flagcdn.com/w320/xk.png",
	"Albanien": "https://flagcdn.com/w320/al.png",
	"Nordmazedonien": "https://flagcdn.com/w320/mk.png",
	"Griechenland": "https://flagcdn.com/w320/gr.png",
	"Portugal": "https://flagcdn.com/w320/pt.png",
	"Dänemark": "https://flagcdn.com/w320/dk.png"
};

// Liste aller Länder für die Quizze
const allCountries = Object.keys(flags);
const totalCountries = allCountries.length; // 46 Länder (jetzt mit Dänemark)

/* ================= KARTE ================= */
function showFlag(country) {
    document.getElementById("countryName").innerText = country;
    document.getElementById("flagImage").src = flags[country];
}

/* ================= FLAGGEN QUIZ ================= */
let quizCountriesLeft = []; // Länder, die noch drankommen
let quizCurrentCountry = "";
let quizCorrectCount = 0; // Wie viele insgesamt richtig waren
let quizTotalPlayed = 0; // Wie viele Länder insgesamt gespielt
let quizAlreadyGuessed = false; // Wurde beim aktuellen Land schon geraten?

function newQuiz() {
    // Wenn keine Länder mehr übrig sind oder noch nicht gestartet
    if (quizCountriesLeft.length === 0) {
        // Prüfen ob wir überhaupt schon gespielt haben
        if (quizTotalPlayed > 0) {
            // Quiz fertig - Zeige Endergebnis
            document.getElementById("quizResult").innerHTML = 
                "🎉 Alle " + totalCountries + " Länder geschafft!<br>" +
                "📊 Endergebnis: " + quizCorrectCount + "/" + totalCountries + " richtig!<br>" +
                "🔄 Nochmal spielen? Klick auf 'Prüfen'";
            
            // Frage ob Neustart
            if (confirm("Alle Länder geschafft! Nochmal spielen?")) {
                resetQuiz();
                newQuiz();
            } else {
                document.getElementById("quizFlag").src = "";
                return;
            }
        } else {
            // Erstes Mal: Alle Länder mischen
            resetQuiz();
        }
    }
    
    // Zufälliges Land aus den übrigen nehmen
    const randomIndex = Math.floor(Math.random() * quizCountriesLeft.length);
    quizCurrentCountry = quizCountriesLeft[randomIndex];
    
    // Aus der Liste entfernen (damit es nicht nochmal kommt)
    quizCountriesLeft.splice(randomIndex, 1);
    
    // Flagge anzeigen
    document.getElementById("quizFlag").src = flags[quizCurrentCountry];
    document.getElementById("quizResult").innerHTML = 
        "Noch " + quizCountriesLeft.length + " von " + totalCountries + " Ländern übrig";
    document.getElementById("answer").value = "";
    
    quizAlreadyGuessed = false;
}

function resetQuiz() {
    quizCountriesLeft = [...allCountries]; // Kopie aller Länder
    quizCorrectCount = 0;
    quizTotalPlayed = 0;
}

function checkAnswer() {
    const userAnswer = document.getElementById("answer").value.trim();
    
    // Prüfen ob schon geraten wurde bei diesem Land
    if (!quizAlreadyGuessed) {
        quizTotalPlayed++;
        if (userAnswer.toLowerCase() === quizCurrentCountry.toLowerCase()) {
            quizCorrectCount++;
        }
        quizAlreadyGuessed = true;
    }
    
    if (userAnswer.toLowerCase() === quizCurrentCountry.toLowerCase()) {
        document.getElementById("quizResult").innerHTML = 
            "✅ Richtig!<br>" +
            "Noch " + quizCountriesLeft.length + " von " + totalCountries + " Ländern übrig";
    } else {
        document.getElementById("quizResult").innerHTML = 
            "❌ Falsch! Richtige Antwort: " + quizCurrentCountry + "<br>" +
            "Noch " + quizCountriesLeft.length + " von " + totalCountries + " Ländern übrig";
    }
    
    setTimeout(newQuiz, 2000);
}

/* Quiz beim Start vorbereiten */
resetQuiz();
newQuiz();

// ================================
// VARIABLEN FÜR DAS KARTEN QUIZ
// ================================

let mapQuizActive = false;
let mapQuizCountriesLeft = [];
let mapQuizCurrentCountry = "";
let mapQuizCorrectCount = 0;
let mapQuizTotalPlayed = 0;
let mapQuizAlreadyGuessed = false;
let allPoints = []; // Speichert alle Punkte für später

// Alle Punkte einsammeln wenn die Seite geladen ist
window.onload = function() {
    allPoints = document.querySelectorAll('.point');
    resetMapQuiz();
};

function resetMapQuiz() {
    mapQuizCountriesLeft = [...allCountries];
    mapQuizCorrectCount = 0;
    mapQuizTotalPlayed = 0;
    
    // Alle Punkte wieder blau machen
    allPoints.forEach(point => {
        point.style.backgroundColor = "lightblue";
    });
}

// ================================
// QUIZ STARTEN
// ================================

function startMapQuiz() {
    // Prüfen ob alle Länder durch sind
    if (mapQuizCountriesLeft.length === 0 && mapQuizTotalPlayed > 0) {
        // Endergebnis anzeigen
        document.getElementById("mapQuizInfo").innerHTML = 
            "🎉 Alle " + totalCountries + " Länder geschafft!<br>" +
            "📊 Endergebnis: " + mapQuizCorrectCount + "/" + totalCountries + " richtig!";
        
        // Benutzerdefinierte Confirm-Box mit Ergebnis
        let playAgain = confirm(
            "🎉 Alle Länder geschafft!\n" +
            "📊 Dein Ergebnis: " + mapQuizCorrectCount + "/" + totalCountries + " richtig.\n\n" +
            "Nochmal spielen?"
        );
        
        if (playAgain) {
            resetMapQuiz();
            startMapQuiz();
        } else {
            stopMapQuiz();
            return;
        }
    }
    
    mapQuizActive = true;
    
    // Vorher angezeigte Flagge wegmachen
    document.getElementById("countryName").innerText = "";
    document.getElementById("flagImage").src = "";
    
    // Zufälliges Land aus den übrigen nehmen
    const randomIndex = Math.floor(Math.random() * mapQuizCountriesLeft.length);
    mapQuizCurrentCountry = mapQuizCountriesLeft[randomIndex];
    
    // Aus der Liste entfernen
    mapQuizCountriesLeft.splice(randomIndex, 1);
    
    document.getElementById("mapQuizCountry").innerText =
        "🔍 Klicke auf: " + mapQuizCurrentCountry;
    
    document.getElementById("mapQuizInfo").innerHTML = 
        "Noch " + mapQuizCountriesLeft.length + " von " + totalCountries + " Ländern übrig";
    
    mapQuizAlreadyGuessed = false;
}
// ================================
// QUIZ STOPPEN
// ================================

function stopMapQuiz() {
    mapQuizActive = false;
    document.getElementById("mapQuizCountry").innerText = "";
    document.getElementById("mapQuizInfo").innerHTML = "";
    
    // Alle Punkte wieder blau machen
    allPoints.forEach(point => {
        point.style.backgroundColor = "lightblue";
    });
}

// ================================
// PUNKT GEKLICKT
// ================================

function mapPointClicked(country, element) {
    
	if (!mapQuizActive) {
        showFlag(country);
        return;
	}
    
    // Check ob richtig oder falsch (für Endergebnis)
    if (!mapQuizAlreadyGuessed) {
        mapQuizTotalPlayed++;
        if (country === mapQuizCurrentCountry) {
            mapQuizCorrectCount++;
        }
        mapQuizAlreadyGuessed = true;
    }

    // Wenn richtig geklickt
    if (country === mapQuizCurrentCountry) {
        element.style.backgroundColor = "#4CAF50"; // Kräftiges Grün für richtig
        
        document.getElementById("mapQuizInfo").innerHTML =
            "✅ Richtig!<br>" +
            "Noch " + mapQuizCountriesLeft.length + " von " + totalCountries + " Ländern übrig";
        
        // Erst nach 300ms die roten Punkte zurücksetzen (kurzer Lade-Effekt)
        setTimeout(() => {
            // ALLE roten Punkte wieder blau machen
            allPoints.forEach(point => {
                if (point.style.backgroundColor === "red" || point.style.backgroundColor === "rgb(255, 0, 0)") {
                    point.style.backgroundColor = "lightblue";
                }
            });
        }, 1000);
        
        // Nach 1 Sekunde nächstes Land
        setTimeout(() => {
            // Prüfen ob alle Länder durch sind
            if (mapQuizCountriesLeft.length === 0) {
                // Endergebnis anzeigen
                document.getElementById("mapQuizInfo").innerHTML = 
                    "🎉 Alle " + totalCountries + " Länder geschafft!<br>" +
                    "📊 Endergebnis: " + mapQuizCorrectCount + "/" + totalCountries + " richtig!";
                
                if (confirm("Alle Länder geschafft! Nochmal spielen?")) {
                    resetMapQuiz();
                    startMapQuiz();
                } else {
                    stopMapQuiz();
                }
            } else {
                startMapQuiz();
            }
        }, 1000);
    }
    
    // Wenn falsch
    else {
        element.style.backgroundColor = "red";
        
        document.getElementById("mapQuizInfo").innerHTML =
            "❌ Falsch! Versuche nochmal.<br>" +
            "Noch " + mapQuizCountriesLeft.length + " von " + totalCountries + " Ländern übrig";
    }
}