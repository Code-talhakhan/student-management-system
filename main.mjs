const form = document.getElementById('studentForm');
const tableBody = document.getElementById('tableBody');

// 1. Load data from Local Storage on start
document.addEventListener('DOMContentLoaded', displayStudents);

// 2. Form Submit Event
form.addEventListener('submit', (e) => {
    e.preventDefault();

    const student = {
        name: document.getElementById('name').value,
        father: document.getElementById('father').value,
        roll: document.getElementById('roll_no').value,
        section: document.getElementById('section').value,
        id: Date.now() // Unique ID for deleting
    };

    saveStudent(student);
    addTableRow(student);
    form.reset();
});

// 3. Save to Local Storage
function saveStudent(student) {
    let students = localStorage.getItem('students') ? JSON.parse(localStorage.getItem('students')) : [];
    students.push(student);
    localStorage.setItem('students', JSON.stringify(students));
}

// 4. Display Students
function displayStudents() {
    let students = localStorage.getItem('students') ? JSON.parse(localStorage.getItem('students')) : [];
    tableBody.innerHTML = "";
    students.forEach(student => addTableRow(student));
}

// 5. Add Row to Table UI (Updated for Icon)
function addTableRow(student) {
    const tr = document.createElement('tr');
    tr.innerHTML = `
        <td>${student.name}</td>
        <td>${student.father}</td>
        <td>${student.roll}</td>
        <td>${student.section}</td>
        <td>
            <button class="delete-btn" onclick="deleteStudent(${student.id})" title="Delete Student">
                <i class="fas fa-trash-alt"></i>
            </button>
        </td>
    `;
    tableBody.appendChild(tr);
}

// 6. Delete Student
// Updated SweetAlert Delete Function
function deleteStudent(id) {
    Swal.fire({
        title: 'Are you sure?',
        text: "You won't be able to revert this student record!",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#6c5ce7',
        cancelButtonColor: '#ff7675',
        confirmButtonText: 'Yes, delete it!'
    }).then((result) => {
        if (result.isConfirmed) {
            // Logic to delete from LocalStorage
            let students = JSON.parse(localStorage.getItem('students'));
            students = students.filter(s => s.id !== id);
            localStorage.setItem('students', JSON.stringify(students));
            
            displayStudents(); // UI Update

            Swal.fire(
                'Deleted!',
                'Student record has been removed.',
                'success'
            );
        }
    });
}