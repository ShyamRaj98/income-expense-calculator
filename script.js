
let amutEntries = JSON.parse(localStorage.getItem("data")) || [];
let entryId = null;

const entryForm = document.getElementById("entryForm");
const description = document.getElementById("description");
const amount = document.getElementById("amount");
const amountType = document.getElementById("amountType");
const listEntry = document.getElementById("listEntry");
const totalIncome = document.getElementById("totalIncome");
const totalExpense = document.getElementById("totalExpense");
const netBalance = document.getElementById("netBalance");

function updateTotals() {
    let income = 0;
    let expense = 0;
    amutEntries.forEach((e) => {
        if (e.type === "income") income += Number(e.amount);
        else expense += Number(e.amount);
    });
    totalIncome.textContent = `₹${income}`;
    totalExpense.textContent = `₹${expense}`;
    netBalance.textContent = `₹${income - expense}`;
}

function renderEntries(filter = "all") {
    listEntry.innerHTML = "";
    const filtered = amutEntries.filter((e) => filter === "all" || e.type === filter);
    filtered.forEach((entry, index) => {
        const tr = document.createElement("tr");
        const colorClass = entry.type === "income" ? "text-green-600" : "text-red-600";
        tr.innerHTML = `
        <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200">
            <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                ${entry.description}
            </th>
            <td class="px-6 py-4 ${colorClass}">
                ₹${entry.amount}
            </td>
            <td class="px-6 py-4 text-right flex flex-row justify-end gap-1">
                <button onclick="editEntry(${index})" class="font-medium text-blue-600 dark:text-blue-500 hover:underline px-2 py-1">Edit</button>
                <button onclick="deleteEntry(${index})" class="font-medium text-red-600 dark:text-red-500 hover:underline px-2 py-1">Delete</button>
            </td>
        </tr>
        `;
        listEntry.appendChild(tr);
    });
}

function saveToDataStored() {
    localStorage.setItem("data", JSON.stringify(amutEntries));
}

entryForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const desc = description.value.trim();
    const amut = parseFloat(amount.value);
    const type = amountType.value;
    if (!desc || isNaN(amut)) return;
    if (entryId !== null) {
        amutEntries[entryId] = { description: desc, amount: amut, type: type };
        entryId = null;
    } else {
        amutEntries.push({ description: desc, amount: amut, type: type });
    }
    saveToDataStored();
    renderEntries(document.querySelector("input[name='filter']:checked").value);
    updateTotals();
    entryForm.reset();
});

function deleteEntry(index) {
    if (confirm("Are you sure you want to delete this entry?")) {
        amutEntries.splice(index, 1);
        saveToDataStored();
        renderEntries(document.querySelector("input[name='filter']:checked").value);
        updateTotals();
    }
}

function editEntry(index) {
    const entry = amutEntries[index];
    description.value = entry.description;
    amount.value = entry.amount;
    amountType.value = entry.type;
    entryId = index;
}

document.querySelectorAll("input[name='filter']").forEach((radio) => {
    radio.addEventListener("change", () => {
        renderEntries(radio.value);
    });
});

renderEntries();
updateTotals();

