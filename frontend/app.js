const API_URL = "/api/plans";

const planForm = document.getElementById("planForm");
const plansList = document.getElementById("plansList");

// Majina ya hali za mipango
function statusName(status) {
    const statuses = {
        pending: "Unasubiri",
        ongoing: "Unaendelea",
        completed: "Umekamilika",
        suspended: "Umesimamishwa"
    };

    return statuses[status] || "Unasubiri";
}

// Kuhifadhi au kubadilisha mpango
planForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const editId = planForm.dataset.editId;

    const planData = {
        title: document.getElementById("title").value,
        description: document.getElementById("description").value,
        start_date: document.getElementById("start_date").value || null,
        end_date: document.getElementById("end_date").value || null,
        status: document.getElementById("status").value
    };

    try {
        const response = await fetch(
            editId ? `${API_URL}/${editId}` : API_URL,
            {
                method: editId ? "PUT" : "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(planData)
            }
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Imeshindikana kuhifadhi");
        }

        alert(result.message);

        planForm.reset();
        delete planForm.dataset.editId;

        planForm.querySelector(
            'button[type="submit"]'
        ).textContent = "Hifadhi Mpango";

        getPlans();

    } catch (error) {
        alert(error.message);
        console.error(error);
    }
});

// Kuonyesha mipango
async function getPlans() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Imeshindikana kupata mipango");
        }

        const plans = await response.json();

        plansList.replaceChildren();

        if (plans.length === 0) {
            plansList.textContent = "Bado hakuna mipango.";
            return;
        }

        plans.forEach(function (plan) {
            const item = document.createElement("div");
            const title = document.createElement("h3");
            const description = document.createElement("p");
            const dates = document.createElement("p");
            const status = document.createElement("p");

            const editButton = document.createElement("button");
            const deleteButton = document.createElement("button");

            title.textContent = plan.title;
            description.textContent =
                plan.description || "Hakuna maelezo";

            dates.textContent =
                "Kuanza: " + (plan.start_date || "Haijawekwa") +
                " | Kumaliza: " + (plan.end_date || "Haijawekwa");

            status.textContent =
                "Hali: " + statusName(plan.status);

            editButton.textContent = "Hariri";
            deleteButton.textContent = "Futa";

            editButton.type = "button";
            deleteButton.type = "button";

            editButton.addEventListener("click", function () {
                editPlan(plan);
            });

            deleteButton.addEventListener("click", function () {
                deletePlan(plan.id);
            });

            item.append(
                title,
                description,
                dates,
                status,
                editButton,
                deleteButton
            );

            item.style.background = "white";
            item.style.padding = "15px";
            item.style.marginBottom = "12px";
            item.style.borderRadius = "8px";

            editButton.style.marginRight = "10px";

            plansList.appendChild(item);
        });

    } catch (error) {
        plansList.textContent = "Tatizo la kupata mipango.";
        console.error(error);
    }
}

// Kuhariri mpango
function editPlan(plan) {
    document.getElementById("title").value = plan.title;
    document.getElementById("description").value =
        plan.description || "";

    document.getElementById("start_date").value =
        plan.start_date ? String(plan.start_date).substring(0, 10) : "";

    document.getElementById("end_date").value =
        plan.end_date ? String(plan.end_date).substring(0, 10) : "";

    document.getElementById("status").value =
        plan.status || "pending";

    planForm.dataset.editId = plan.id;

    planForm.querySelector(
        'button[type="submit"]'
    ).textContent = "Hifadhi Mabadiliko";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// Kufuta mpango
async function deletePlan(id) {
    if (!confirm("Una uhakika unataka kufuta mpango huu?")) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Imeshindikana kufuta");
        }

        alert(result.message);
        getPlans();

    } catch (error) {
        alert(error.message);
        console.error(error);
    }
}

// Kuonyesha mipango ukurasa unapofunguliwa
getPlans();