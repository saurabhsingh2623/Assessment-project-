const API_BASE = 'http://localhost:3000/api/students';

const tablebody = document.getElementById('student-table-body');
const totalcountEl = document.getElementById('total-count');

const btnall = document.getElementById('btn-all');
const btnactive = document.getElementById('btn-active');
const btninactive = document.getElementById('btn-inactive');
async function fetchTotalCount() {
  try {
    const response = await fetch(`${API_BASE}/count`);
    const data = await response.json();
    totalcountEl.textContent = data.total;
  } catch (error) {
    console.error('Error fetching student count:', error);
    totalcountEl.textContent = 'Error';
  }
}
async function fetchStudents(endpoint = '') {
  try {
    const response = await fetch(`${API_BASE}${endpoint}`);
    const students = await response.json();
    renderTable(students);
  } catch (error) {
    console.error('Error fetching students:', error);
    tablebody.innerHTML = `
      <tr>
        <td colspan="4" class="empty-message">Failed to load data. Is the backend running?</td>
      </tr>
    `;
  }
}
function renderTable(students) {
  if (!students.length) {
    tablebody.innerHTML = `
      <tr>
        <td colspan="4" class="empty-message">No students found.</td>
      </tr>
    `;
    return;
  }

  tablebody.innerHTML = students
    .map(student => {
      const statusClass =
        student.status === 'Active' ? 'status-active' : 'status-inactive';
      return `
        <tr>
          <td>${student.id}</td>
          <td>${student.name}</td>
          <td>${student.course}</td>
          <td class="${statusClass}">${student.status}</td>
        </tr>
      `;
    })
    .join('');
}

btnall.addEventListener('click', () => {
  fetchStudents('');
  fetchTotalCount();
});

btnactive.addEventListener('click', () => {
  fetchStudents('/active');
  fetchTotalCount();
});

btninactive.addEventListener('click', () => {
  fetchStudents('/inactive');
  fetchTotalCount();
});

fetchTotalCount();