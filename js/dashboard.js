		// Load all clients from orders (localStorage)
function loadAllClients() {
    const orders = JSON.parse(localStorage.getItem("orders") || "[]");
    const tableBody = document.getElementById("clientResults");

    if (orders.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="7" style="text-align:center; padding:15px;">
                    No client/order data found
                </td>
            </tr>`;
        return;
    }
tableBody.innerHTML = orders.map(order => `
    <tr style="cursor:pointer;" onclick="openClientProject('${order.orderId}')">
        <td style="padding:10px;">${order.clientName || "-"}</td>
        <td style="padding:10px;">${order.mobile || "N/A"}</td>
        <td style="padding:10px;">${order.orderId}</td>
        <td style="padding:10px;">
            <span style="
                padding:5px 10px;
                border-radius:20px;
                color:white;
                background:${getStatusColor(order.status)};
            ">
                ${order.status || "Not Started"}
            </span>
        </td>
        <td style="padding:10px;">${formatDate(order.createdAt)}</td>
        <td style="padding:10px;">${order.startDate || "-"}</td>
        <td style="padding:10px;">${order.estimatedEndDate || "Not Calculated"}</td>
    </tr>
`).join("");
    
}

// Search Client by Name / Mobile / Order ID
function searchClient() {
    const query = document.getElementById("searchInput").value.toLowerCase();
    const orders = JSON.parse(localStorage.getItem("orders") || "[]");
    const tableBody = document.getElementById("clientResults");

    const filtered = orders.filter(order =>
        (order.clientName && order.clientName.toLowerCase().includes(query)) ||
        (order.mobile && order.mobile.includes(query)) ||
        (order.orderId && order.orderId.toLowerCase().includes(query))
    );

    if (filtered.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="7" style="text-align:center; padding:15px;">
                    No matching client found
                </td>
            </tr>`;
        return;
    }

    tableBody.innerHTML = filtered.map(order => `
        <tr>
            <td style="padding:10px;">${order.clientName || "-"}</td>
            <td style="padding:10px;">${order.mobile || "N/A"}</td>
            <td style="padding:10px;">${order.orderId}</td>
            <td style="padding:10px;">
                <span style="
                    padding:5px 10px;
                    border-radius:20px;
                    color:white;
                    background:${getStatusColor(order.status)};
                ">
                    ${order.status || "Not Started"}
                </span>
            </td>
            <td style="padding:10px;">
                ${formatDate(order.createdAt)}
            </td>
            <td style="padding:10px;">
                ${order.startDate || "-"}
            </td>
            <td style="padding:10px;">
                ${order.estimatedEndDate || "Not Calculated"}
            </td>
        </tr>
    `).join("");
}

// Helper: Status Color
function getStatusColor(status) {
    if (status === "Completed") return "#10b981";
    if (status === "In Progress") return "#3b82f6";
    return "#f59e0b"; // Not Started
}

// Helper: Format Date
function formatDate(dateStr) {
    if (!dateStr) return "-";
    return new Date(dateStr).toLocaleDateString();
}

		// dashboard filter
		document.addEventListener("DOMContentLoaded", function() {
			document.getElementById("enquiryStatusFilter")
				.addEventListener("change", applyStatusFilters);

		});

		function applyStatusFilters() {
			const selectedStatus = document.getElementById("enquiryStatusFilter").value;
    const rows = document.querySelectorAll(".card.enquirystatus table tbody tr");

    rows.forEach(row => {

        const statusCell = row.querySelector("td:nth-child(3)");
        const statusText = statusCell.innerText.trim();

        if (selectedStatus === "" || statusText === selectedStatus) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }

    });
		}
	function goToCreateOrder() {
    window.location.href = "create-order.html";
}

// Auto load clients when dashboard opens (optional)
loadAllClients();