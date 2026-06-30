const students = [
    { StudentName: "Tiya Garg", Marks: "62%", class: "5th", Address: "Hyderabad" },
    { StudentName: "Riya Singh", Marks: "45%", class: "8th", Address: "Delhi" },
    { StudentName: "Shreya Gehlot", Marks: "81%", class: "4th", Address: "UP" },
    { StudentName: "Lata Shora", Marks: "61%", class: "10th", Address: "Jharkhand" },
    { StudentName: "Hema Singh", Marks: "52%", class: "9th", Address: "Uppal" },
    { StudentName: "Garima Chadda", Marks: "74%", class: "4th", Address: "DDN" },
    { StudentName: "Krishn Gopal", Marks: "09%", class: "7th", Address: "Lucknow" },
    { StudentName: "Love Kush", Marks: "56%", class: "6th", Address: "Ranchi" },
    { StudentName: "Karishma Tanna", Marks: "22%", class: "4th", Address: "Bombay" },
    { StudentName: "Lok Khanna", Marks: "92%", class: "6th", Address: "Delhi" },
    { StudentName: "Tripti Panwar", Marks: "46%", class: "4th", Address: "Qatar" },
    { StudentName: "Sambhavi Sinha", Marks: "24%", class: "8th", Address: "Dehradun" },
    { StudentName: "Anaya Girish", Marks: "65%", class: "5th", Address: "Gurgaon" },
    { StudentName: "Layra Shrimadh", Marks: "69%", class: "9th", Address: "Ranchi" }
];

const container = document.querySelector('.container');
const searchInput = document.getElementById('searchInput');
const searchButton = document.getElementById('searchBtn');

function renderStudents(filteredStudents) {
    if (!container) return;

    if (filteredStudents.length === 0) {
        container.innerHTML = '<p>No student found.</p>';
        return;
    }

    container.innerHTML = filteredStudents.map(student => `
        <article style="border: 1px solid #ddd; border-radius: 10px; padding: 15px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); background: white;">
            <h3 style="margin-top: 0;">${student.StudentName}</h3>
            <p><strong>Marks:</strong> ${student.Marks}</p>
            <p><strong>Class:</strong> ${student.class}</p>
            <p><strong>Address:</strong> ${student.Address}</p>
        </article>
    `).join('');
}

function handleSearch() {
    const query = searchInput?.value.trim().toLowerCase() || '';
    const filteredStudents = students.filter(student =>
        student.StudentName.toLowerCase().includes(query)
    );
    renderStudents(filteredStudents);
}

if (searchButton) {
    searchButton.addEventListener('click', handleSearch);
}

if (searchInput) {
    searchInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            event.preventDefault();
            handleSearch();
        }
    });
}

renderStudents(students);