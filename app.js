const API_URL = "https://crudcrud.com/api/d554bf168e8f41cf9279d5aa1fc625d6/students";

// DOM Elements
const studentForm = document.getElementById("student-form");
const nameInput = document.getElementById("student-name");
const mobileInput = document.getElementById("student-mobile");
const addressInput = document.getElementById("student-address");
const submitBtn = document.getElementById("submit-btn");
const studentCount = document.getElementById("student-count");
const studentsList = document.getElementById("students-list");

// State
let editingStudentId = null;

// Initial Load
document.addEventListener("DOMContentLoaded", fetchStudents);

// Fetch all students from Crudcrud
async function fetchStudents() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new Error("Failed to fetch students");
        }
        const students = await response.ok ? await response.json() : [];
        updateCount(students.length);
        renderStudents(students);
    } catch (error) {
        console.error("Error fetching students:", error);
    }
}

// Render student list in UI
function renderStudents(students) {
    studentsList.innerHTML = "";
    students.forEach(student => {
        const li = document.createElement("li");
        li.className = "student-item";

        const infoSpan = document.createElement("span");
        infoSpan.className = "student-info";
        infoSpan.textContent = `${student.name} ${student.mobile} ${student.address}`;

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.addEventListener("click", () => deleteStudent(student._id));

        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.addEventListener("click", () => startEdit(student));

        li.appendChild(infoSpan);
        li.appendChild(deleteBtn);
        li.appendChild(editBtn);

        studentsList.appendChild(li);
    });
}

// Update student count
function updateCount(count) {
    studentCount.textContent = count;
}

// Form submit handler (Add or Edit)
studentForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const studentData = {
        name: nameInput.value.trim(),
        mobile: mobileInput.value.trim(),
        address: addressInput.value.trim()
    };

    if (editingStudentId) {
        // Update existing student
        try {
            submitBtn.disabled = true;
            submitBtn.textContent = "Updating...";
            
            const response = await fetch(`${API_URL}/${editingStudentId}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(studentData) // Note: crudcrud PUT doesn't accept _id in the body
            });

            if (!response.ok) {
                throw new Error("Failed to update student");
            }

            editingStudentId = null;
            submitBtn.textContent = "Add";
            studentForm.reset();
            await fetchStudents();
        } catch (error) {
            console.error("Error updating student:", error);
            alert("Failed to update student details. Please try again.");
            submitBtn.textContent = "Add";
        } finally {
            submitBtn.disabled = false;
        }
    } else {
        // Add new student
        try {
            submitBtn.disabled = true;
            submitBtn.textContent = "Adding...";

            const response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(studentData)
            });

            if (!response.ok) {
                throw new Error("Failed to add student");
            }

            studentForm.reset();
            await fetchStudents();
        } catch (error) {
            console.error("Error adding student:", error);
            alert("Failed to add student. Please try again.");
        } finally {
            submitBtn.textContent = "Add";
            submitBtn.disabled = false;
        }
    }
});

// Delete student
async function deleteStudent(id) {
    if (!confirm("Are you sure you want to delete this student?")) {
        return;
    }
    
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Failed to delete student");
        }

        await fetchStudents();
    } catch (error) {
        console.error("Error deleting student:", error);
        alert("Failed to delete student. Please try again.");
    }
}

// Populate form for editing
function startEdit(student) {
    nameInput.value = student.name;
    mobileInput.value = student.mobile;
    addressInput.value = student.address;
    editingStudentId = student._id;
    submitBtn.textContent = "Add"; // Kept to "Add" to match layout, or we can change text. Let's make it say "Add" but let's change button text to "Add" (or change to something else? Wait, let's keep it "Add" as it is standard or update it to "Edit" or "Update". Let's change it to "Add" to match exactly, but let's make it clear. Actually, keeping it "Add" or changing it to something clear is good. In the screenshots, it's just "Add").
}
