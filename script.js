
let medicines = JSON.parse(localStorage.getItem("medicines")) || [];

const form = document.getElementById("medicineForm");
const medicineList = document.getElementById("medicineList");
const alertList = document.getElementById("alertList");

function saveData() {
    localStorage.setItem("medicines", JSON.stringify(medicines));
}

function getStatus(expiry) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const expiryDate = new Date(expiry + "T00:00:00");
    const difference = Math.ceil(
        (expiryDate - today) / (1000 * 60 * 60 * 24)
    );

    if (difference < 0) return "Expired";
    if (difference <= 30) return "Expiring Soon";
    return "Safe";
}

function displayMedicines() {
    medicineList.innerHTML = "";
    alertList.innerHTML = "";

    let expired = 0;
    let soon = 0;

    medicines.forEach((medicine, index) => {
        const status = getStatus(medicine.expiry);

        if (status === "Expired") expired++;
        if (status === "Expiring Soon") soon++;

        const item = document.createElement("div");
        item.className = "medicine-item";

        const details = document.createElement("div");

        const name = document.createElement("h3");
        name.textContent = medicine.name;

        const quantity = document.createElement("p");
        quantity.textContent = "Quantity: " + medicine.quantity;

        const expiry = document.createElement("p");
        expiry.textContent = "Expiry: " + medicine.expiry;

        const statusText = document.createElement("p");
        statusText.className = "status";
        statusText.textContent = "Status: " + status;

        details.append(name, quantity, expiry, statusText);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", () => {
            medicines.splice(index, 1);
            saveData();
            displayMedicines();
        });

        item.append(details, deleteButton);
        medicineList.appendChild(item);

        if (status !== "Safe") {
            const alert = document.createElement("p");
            alert.textContent = medicine.name + " - " + status;
            alertList.appendChild(alert);
        }
    });

    document.getElementById("total").textContent = medicines.length;
    document.getElementById("soon").textContent = soon;
    document.getElementById("expired").textContent = expired;
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const quantity = Number(document.getElementById("quantity").value);
    const expiry = document.getElementById("expiry").value;

    if (!name || quantity < 1 || !expiry) {
        alert("Please enter valid medicine details.");
        return;
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (new Date(expiry + "T00:00:00") < today) {
        alert("Expiry date is already in the past.");
        return;
    }

    medicines.push({ name, quantity, expiry });

    saveData();
    form.reset();
    displayMedicines();

    alert("Medicine added successfully!");
});

displayMedicines();

const searchInput = document.getElementById("searchMedicine");

searchInput.addEventListener("input", function () {
    const searchValue = searchInput.value.toLowerCase();

    const items = medicineList.querySelectorAll(".medicine-item");

    items.forEach(function (item) {
        const medicineName = item.querySelector("h3").textContent.toLowerCase();

        if (medicineName.includes(searchValue)) {
            item.style.display = "flex";
        } else {
            item.style.display = "none";
        }
    });
});
