	const role = localStorage.getItem("userRole");
	if (!role) {
	    window.location.href = "login.html";
	}

// load header 
	fetch("../header.html")
	    .then(response => response.text())
	    .then(data => {
	        document.getElementById("header").innerHTML = data;

	        // Show logged-in role in profile
	        const profileEl = document.getElementById("profileName");
	        if (profileEl != null) {
	            if (role === "admin") {
	                profileEl.innerText = "👑 Admin";
	            } else if (role === "sales") {
	                profileEl.innerText = "🧑‍💼 Sales";
	            } else {
	                profileEl.innerText = "👤 Guest";
	            }
	        }
	        const currentPage = window.location.pathname.split("/").pop();
	        const navLinks = document.querySelectorAll(".header-right a");

			// hide current page button in nav
	        navLinks.forEach(link => {
	            if (link.getAttribute("href") === currentPage + '.html') {
	                console.log(link.getAttribute("href"));
	                link.style.display = "none";
	            }
	        });
			
			if (role === "sales") {
			document.querySelectorAll(".admin-only").forEach(el => {
				el.style.display = "none";
			});
		}
	    })
	    .catch(error => console.error("Header load error:", error));

// set orders value
function seedOrders() {

    const sampleOrders = [
        {
            orderId: "ORD001",
            clientName: "Rahul Sharma",
            mobile: "9876543210",
            status: "In Progress",
            createdAt: "2026-02-20",
            startDate: "2026-02-22",
            estimatedEndDate: "2026-03-10"
        },
        {
            orderId: "ORD002",
            clientName: "Priya Mehta",
            mobile: "9123456780",
            status: "Completed",
            createdAt: "2026-02-15",
            startDate: "2026-02-17",
            estimatedEndDate: "2026-03-05"
        },
        {
            orderId: "ORD003",
            clientName: "Amit Jain",
            mobile: "9988776655",
            status: "Not Started",
            createdAt: "2026-02-25",
            startDate: "",
            estimatedEndDate: ""
        }
    ];

    localStorage.setItem("orders", JSON.stringify(sampleOrders));
}

	// Logout function
	function logout() {
	    localStorage.removeItem("userRole");
	    window.location.href = "login.html";
	}
	
	

seedOrders();