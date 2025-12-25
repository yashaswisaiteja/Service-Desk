const networkStatus = document.getElementById("networkStatus");
const ticketList = document.getElementById("ticketList");

function updateNetwork() {
  if (navigator.onLine) {
    networkStatus.textContent = "Online";
    networkStatus.style.color = "green";
  } else {
    networkStatus.textContent = "Offline";
    networkStatus.style.color = "red";
  }
}

function raiseTicket() {
  const issue = document.getElementById("issueInput").value;
  if (issue === "") {
    alert("Please enter issue details");
    return;
  }

  let tickets = JSON.parse(localStorage.getItem("tickets")) || [];
  tickets.push(issue);
  localStorage.setItem("tickets", JSON.stringify(tickets));

  document.getElementById("issueInput").value = "";
  loadTickets();
}

function loadTickets() {
  ticketList.innerHTML = "";
  let tickets = JSON.parse(localStorage.getItem("tickets")) || [];
  tickets.forEach((ticket, index) => {
    let li = document.createElement("li");
    li.textContent = `INC-${index + 1}: ${ticket}`;
    ticketList.appendChild(li);
  });
}

updateNetwork();
loadTickets();

window.addEventListener("online", updateNetwork);
window.addEventListener("offline", updateNetwork);