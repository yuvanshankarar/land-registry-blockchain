let records = JSON.parse(localStorage.getItem("landRecords")) || [];

// Register Land
document.getElementById("landForm")?.addEventListener("submit", function(e) {
    e.preventDefault();

    const record = {
        owner: owner.value,
        landId: landId.value,
        location: location.value,
        area: area.value
    };

    records.push(record);
    localStorage.setItem("landRecords", JSON.stringify(records));
    alert("Land Registered Successfully!");
    this.reset();
});

// Transfer Ownership
document.getElementById("transferForm")?.addEventListener("submit", function(e) {
    e.preventDefault();

    const id = tLandId.value;
    const newOwnerName = newOwner.value;

    const land = records.find(r => r.landId === id);
    if (land) {
        land.owner = newOwnerName;
        localStorage.setItem("landRecords", JSON.stringify(records));
        alert("Ownership Transferred!");
    } else {
        alert("Land ID Not Found!");
    }
});

// Display Records
const table = document.getElementById("records");
if (table) {
    records.forEach(r => {
        table.innerHTML += `
        <tr>
            <td>${r.owner}</td>
            <td>${r.landId}</td>
            <td>${r.location}</td>
            <td>${r.area}</td>
        </tr>`;
    });
}
