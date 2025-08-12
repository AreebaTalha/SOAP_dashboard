const proxy = "https://cors-anywhere.herokuapp.com/";

// Tab switching
document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        document.querySelectorAll("section").forEach(sec => sec.classList.remove("active"));
        document.getElementById(btn.dataset.tab).classList.add("active");
    });
});

// Calculator API
function useCalculator() {
    let num1 = document.getElementById("num1").value;
    let num2 = document.getElementById("num2").value;
    let op = document.getElementById("operation").value;
    if (!num1 || !num2) return alert("Enter both numbers");

    let url = proxy + "http://www.dneonline.com/calculator.asmx";
    let body = `<?xml version="1.0" encoding="utf-8"?>
    <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
                   xmlns:xsd="http://www.w3.org/2001/XMLSchema"
                   xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
      <soap:Body>
        <${op} xmlns="http://tempuri.org/">
          <intA>${num1}</intA>
          <intB>${num2}</intB>
        </${op}>
      </soap:Body>
    </soap:Envelope>`;

    fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "text/xml; charset=utf-8",
            "SOAPAction": `http://tempuri.org/${op}`
        },
        body: body
    })
    .then(res => res.text())
    .then(str => {
        let parser = new DOMParser();
        let xml = parser.parseFromString(str, "text/xml");
        let result = xml.getElementsByTagName(`${op}Result`)[0].textContent;
        document.getElementById("calcResult").innerText = `Result: ${result}`;
    });
}

// Country Info API (placeholder, needs implementation)
function getCountryInfo() {
    let country = document.getElementById("countryName").value;
    if (!country) return alert("Enter a country name");
    // Implementation needed for parsing API response
}

// Temp Conversion API
function convertTemp() {
    let temp = document.getElementById("tempValue").value;
    let type = document.getElementById("tempType").value;
    if (!temp) return alert("Enter temperature");

    let method = type === "CtoF" ? "CelsiusToFahrenheit" : "FahrenheitToCelsius";
    let paramName = type === "CtoF" ? "Celsius" : "Fahrenheit";

    let url = proxy + "https://www.w3schools.com/xml/tempconvert.asmx";
    let body = `<?xml version="1.0" encoding="utf-8"?>
    <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
                   xmlns:xsd="http://www.w3.org/2001/XMLSchema"
                   xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
      <soap:Body>
        <${method} xmlns="https://www.w3schools.com/xml/">
          <${paramName}>${temp}</${paramName}>
        </${method}>
      </soap:Body>
    </soap:Envelope>`;

    fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "text/xml; charset=utf-8",
            "SOAPAction": `https://www.w3schools.com/xml/${method}`
        },
        body: body
    })
    .then(res => res.text())
    .then(str => {
        let parser = new DOMParser();
        let xml = parser.parseFromString(str, "text/xml");
        let result = xml.getElementsByTagName(`${method}Result`)[0].textContent;
        document.getElementById("tempResult").innerText = `Converted: ${result}`;
    });
}

// Number Conversion API
function convertNumber() {
    let number = document.getElementById("numberValue").value;
    let type = document.getElementById("numType").value;
    if (!number) return alert("Enter a number");

    let url = proxy + "https://www.dataaccess.com/webservicesserver/numberconversion.wso";
    let body = `<?xml version="1.0" encoding="utf-8"?>
    <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
                   xmlns:xsd="http://www.w3.org/2001/XMLSchema"
                   xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
      <soap:Body>
        <${type} xmlns="http://www.dataaccess.com/webservicesserver/">
          <ubiNum>${number}</ubiNum>
        </${type}>
      </soap:Body>
    </soap:Envelope>`;

    fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "text/xml; charset=utf-8",
            "SOAPAction": `http://www.dataaccess.com/webservicesserver/${type}`
        },
        body: body
    })
    .then(res => res.text())
    .then(str => {
        let parser = new DOMParser();
        let xml = parser.parseFromString(str, "text/xml");
        let result = xml.getElementsByTagName(`${type}Result`)[0].textContent;
        document.getElementById("numberResult").innerText = `Result: ${result}`;
    });
}
