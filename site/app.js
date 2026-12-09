// Status Filter

const statusFilter = document.getElementById("statusFilter");
const rows = document.querySelectorAll("#serviceTable tr");

statusFilter.addEventListener("change", function () {

    const selectedStatus = this.value;

    rows.forEach(row => {

        const rowStatus = row.dataset.status;

        if (
            selectedStatus === "all" ||
            rowStatus === selectedStatus
        ) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }

    });

});


// Form Validation

const form = document.getElementById("incidentForm");
const serviceSelect = document.getElementById("serviceSelect");
const incidentSummary = document.getElementById("incidentSummary");
const messageBox = document.getElementById("messageBox");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    const service = serviceSelect.value;
    const summary = incidentSummary.value.trim();

    if (!service) {

        messageBox.textContent =
            "Please select a service.";

        messageBox.className = "error";
        return;
    }

    if (summary.length < 10 || summary.length > 120) {

        messageBox.textContent =
            "Incident summary must contain between 10 and 120 characters.";

        messageBox.className = "error";
        return;
    }

    messageBox.textContent =
        "Demo incident report submitted successfully.";

    messageBox.className = "success";

    form.reset();

});