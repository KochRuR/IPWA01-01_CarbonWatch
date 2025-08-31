// Header dynamisch laden
fetch("../html/header.html")
  .then((res) => res.text())
  .then((data) => (document.getElementById("header").innerHTML = data));

// Footer dynamisch laden
fetch("../html/footer.html")
  .then((res) => res.text())
  .then((data) => (document.getElementById("footer").innerHTML = data));

$(document).ready(function () {
  // Emissionsdaten aus lokaler JSON-Datei laden
  fetch("../data/emissionen.json")
    .then((response) => response.json())
    .then((data) => {
      const tbody = document.getElementById("tableBody");

      // Tabelle mit Emissionsdaten füllen
      data.forEach((item) => {
        const row = document.createElement("tr");

        const tdLand = document.createElement("td");
        tdLand.textContent = item.land;
        row.appendChild(tdLand);

        const tdUnternehmen = document.createElement("td");
        tdUnternehmen.textContent = item.unternehmen;
        row.appendChild(tdUnternehmen);

        const tdEmissionen = document.createElement("td");
        tdEmissionen.textContent = item.emissionen;
        row.appendChild(tdEmissionen);

        tbody.appendChild(row);
      });

      // DataTables initialisieren
      $("#emissionsTable").DataTable();
    });
});
