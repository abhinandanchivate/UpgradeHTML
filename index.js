let currentUser = null;
let currentPage = 1;
let itemsPerPage = 5;
let searchTerm = "";
let selectedDepartment = "all";
let editingEmployeeId = null;

// Sample Data
let users = [
  {
    id: 1,
    username: "admin",
    password: "admin123",
    role: "admin",
    name: "Admin User",
  },
  {
    id: 2,
    username: "manager",
    password: "manager123",
    role: "manager",
    name: "Manager User",
  },
  {
    id: 3,
    username: "employee",
    password: "emp123",
    role: "employee",
    name: "Employee User",
  },
];

let employees = [
  {
    id: 1,
    name: "John Doe",
    email: "john@company.com",
    department: "Engineering",
    position: "Senior Developer",
    salary: 75000,
    joinDate: "2023-01-15",
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane@company.com",
    department: "Marketing",
    position: "Marketing Manager",
    salary: 65000,
    joinDate: "2023-02-20",
  },
  {
    id: 3,
    name: "Mike Johnson",
    email: "mike@company.com",
    department: "HR",
    position: "HR Specialist",
    salary: 55000,
    joinDate: "2023-03-10",
  },
  {
    id: 4,
    name: "Sarah Wilson",
    email: "sarah@company.com",
    department: "Finance",
    position: "Financial Analyst",
    salary: 60000,
    joinDate: "2023-04-05",
  },
  {
    id: 5,
    name: "Tom Brown",
    email: "tom@company.com",
    department: "Engineering",
    position: "Frontend Developer",
    salary: 70000,
    joinDate: "2023-05-12",
  },
  {
    id: 6,
    name: "Lisa Davis",
    email: "lisa@company.com",
    department: "Design",
    position: "UX Designer",
    salary: 68000,
    joinDate: "2023-06-18",
  },
  {
    id: 7,
    name: "Chris Lee",
    email: "chris@company.com",
    department: "Sales",
    position: "Sales Representative",
    salary: 50000,
    joinDate: "2023-07-22",
  },
  {
    id: 8,
    name: "Amy White",
    email: "amy@company.com",
    department: "Marketing",
    position: "Content Writer",
    salary: 45000,
    joinDate: "2023-08-30",
  },
];

// Utility Functions
function hideAllViews() {
  document.getElementById("login-view").classList.add("hidden");
  document.getElementById("register-view").classList.add("hidden");
  document.getElementById("dashboard-view").classList.add("hidden");
  document.getElementById("add-employee-view").classList.add("hidden");
  document.getElementById("edit-employee-view").classList.add("hidden");
}

function showAlert(message, type = "error") {
  const alertDiv = document.createElement("div");
  alertDiv.className = `alert ${type === "success" ? "success" : ""}`;
  alertDiv.textContent = message;

  const container = document.querySelector(".auth-form, .employee-form");
  if (container) {
    container.insertBefore(alertDiv, container.firstChild);
    setTimeout(() => alertDiv.remove(), 3000);
  }
}

// Authentication Functions
function handleLogin() {
  const username = document.getElementById("login-username").value;
  const password = document.getElementById("login-password").value;

  if (!username || !password) {
    alert("Please fill in all fields");
    return;
  }

  const user = users.find(
    (u) => u.username === username && u.password === password
  );
  if (user) {
    currentUser = user;
    document.getElementById("login-username").value = "";
    document.getElementById("login-password").value = "";
    showDashboard();
  } else {
    alert("Invalid credentials");
  }
}

function handleRegister() {
  const name = document.getElementById("register-name").value;
  const username = document.getElementById("register-username").value;
  const role = document.getElementById("register-role").value;
  const password = document.getElementById("register-password").value;
  const confirmPassword = document.getElementById(
    "register-confirm-password"
  ).value;

  if (!name || !username || !password || !confirmPassword) {
    alert("Please fill in all fields");
    return;
  }

  if (password !== confirmPassword) {
    alert("Passwords do not match");
    return;
  }

  if (users.find((u) => u.username === username)) {
    alert("Username already exists");
    return;
  }

  const newUser = {
    id: users.length + 1,
    username,
    password,
    role,
    name,
  };

  users.push(newUser);

  // Clear form
  document.getElementById("register-name").value = "";
  document.getElementById("register-username").value = "";
  document.getElementById("register-password").value = "";
  document.getElementById("register-confirm-password").value = "";

  alert("Registration successful! Please login.");
  showLogin();
}

function handleLogout() {
  currentUser = null;
  currentPage = 1;
  searchTerm = "";
  selectedDepartment = "all";
  showLogin();
}

// View Navigation
function showLogin() {
  hideAllViews();
  document.getElementById("login-view").classList.remove("hidden");
}

function showRegister() {
  hideAllViews();
  document.getElementById("register-view").classList.remove("hidden");
}

function showDashboard() {
  hideAllViews();
  document.getElementById("dashboard-view").classList.remove("hidden");
  updateUserInfo();
  updatePermissions();
  updateDashboard();
}

function showAddEmployee() {
  if (currentUser.role !== "admin") {
    alert("Access denied. Only admins can add employees.");
    return;
  }
  hideAllViews();
  document.getElementById("add-employee-view").classList.remove("hidden");
}

function showEditEmployee(employeeId) {
  if (currentUser.role === "employee") {
    alert("Access denied. Employees can only view data.");
    return;
  }

  const employee = employees.find((emp) => emp.id === employeeId);
  if (!employee) return;

  editingEmployeeId = employeeId;

  document.getElementById("edit-name").value = employee.name;
  document.getElementById("edit-email").value = employee.email;
  document.getElementById("edit-department").value = employee.department;
  document.getElementById("edit-position").value = employee.position;
  document.getElementById("edit-salary").value = employee.salary;
  document.getElementById("edit-join-date").value = employee.joinDate;

  hideAllViews();
  document.getElementById("edit-employee-view").classList.remove("hidden");
}

// Employee CRUD Operations
function handleAddEmployee() {
  if (currentUser.role !== "admin") {
    alert("Access denied. Only admins can add employees.");
    return;
  }

  const name = document.getElementById("add-name").value;
  const email = document.getElementById("add-email").value;
  const department = document.getElementById("add-department").value;
  const position = document.getElementById("add-position").value;
  const salary = document.getElementById("add-salary").value;
  const joinDate = document.getElementById("add-join-date").value;

  if (!name || !email || !department || !position || !salary || !joinDate) {
    alert("Please fill in all fields");
    return;
  }

  const newEmployee = {
    id: employees.length + 1,
    name,
    email,
    department,
    position,
    salary: parseFloat(salary),
    joinDate,
  };

  employees.push(newEmployee);

  // Clear form
  document.getElementById("add-name").value = "";
  document.getElementById("add-email").value = "";
  document.getElementById("add-department").value = "";
  document.getElementById("add-position").value = "";
  document.getElementById("add-salary").value = "";
  document.getElementById("add-join-date").value = "";

  alert("Employee added successfully!");
  showDashboard();
}

function handleUpdateEmployee() {
  if (currentUser.role === "employee") {
    alert("Access denied. Employees can only view data.");
    return;
  }

  const name = document.getElementById("edit-name").value;
  const email = document.getElementById("edit-email").value;
  const department = document.getElementById("edit-department").value;
  const position = document.getElementById("edit-position").value;
  const salary = document.getElementById("edit-salary").value;
  const joinDate = document.getElementById("edit-join-date").value;

  if (!name || !email || !department || !position || !salary || !joinDate) {
    alert("Please fill in all fields");
    return;
  }

  const employeeIndex = employees.findIndex(
    (emp) => emp.id === editingEmployeeId
  );
  if (employeeIndex !== -1) {
    employees[employeeIndex] = {
      ...employees[employeeIndex],
      name,
      email,
      department,
      position,
      salary: parseFloat(salary),
      joinDate,
    };
  }

  editingEmployeeId = null;
  alert("Employee updated successfully!");
  showDashboard();
}

function handleDeleteEmployee(employeeId) {
  if (currentUser.role !== "admin") {
    alert("Access denied. Only admins can delete employees.");
    return;
  }

  if (confirm("Are you sure you want to delete this employee?")) {
    employees = employees.filter((emp) => emp.id !== employeeId);
    updateDashboard();
  }
}

// Dashboard Functions
function updateUserInfo() {
  document.getElementById(
    "user-welcome"
  ).textContent = `Welcome, ${currentUser.name} (${currentUser.role})`;
}

function updatePermissions() {
  const addBtn = document.getElementById("add-employee-btn");
  if (currentUser.role === "admin") {
    addBtn.classList.remove("hidden");
  } else {
    addBtn.classList.add("hidden");
  }
}

function getFilteredEmployees() {
  return employees.filter((emp) => {
    const matchesSearch =
      emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.position.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment =
      selectedDepartment === "all" || emp.department === selectedDepartment;
    return matchesSearch && matchesDepartment;
  });
}

function updateDashboard() {
  updateStats();
  updateDepartmentFilter();
  updateEmployeeTable();
  updatePagination();
}

function updateStats() {
  const filteredEmployees = getFilteredEmployees();
  const departments = [...new Set(employees.map((emp) => emp.department))];

  document.getElementById("total-employees").textContent = employees.length;
  document.getElementById("total-departments").textContent = departments.length;
  document.getElementById("filtered-results").textContent =
    filteredEmployees.length;
}

function updateDepartmentFilter() {
  const departments = [...new Set(employees.map((emp) => emp.department))];
  const select = document.getElementById("department-filter");

  // Clear existing options except "All Departments"
  while (select.children.length > 1) {
    select.removeChild(select.lastChild);
  }

  departments.forEach((dept) => {
    const option = document.createElement("option");
    option.value = dept;
    option.textContent = dept;
    select.appendChild(option);
  });
}

function updateEmployeeTable() {
  const filteredEmployees = getFilteredEmployees();
  const totalPages = Math.ceil(filteredEmployees.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedEmployees = filteredEmployees.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const tbody = document.getElementById("employees-tbody");
  tbody.innerHTML = "";

  paginatedEmployees.forEach((employee) => {
    const row = document.createElement("tr");

    const canEdit =
      currentUser.role === "admin" || currentUser.role === "manager";
    const canDelete = currentUser.role === "admin";

    row.innerHTML = `
                    <td class="employee-name">${employee.name}</td>
                    <td>${employee.email}</td>
                    <td><span class="department-badge">${
                      employee.department
                    }</span></td>
                    <td>${employee.position}</td>
                    <td class="salary">$${employee.salary.toLocaleString()}</td>
                    <td>${new Date(employee.joinDate).toLocaleDateString()}</td>
                    <td class="actions">
                        ${
                          canEdit
                            ? `<button onclick="showEditEmployee(${employee.id})" class="btn btn-icon btn-edit" title="Edit Employee">✏️</button>`
                            : ""
                        }
                        ${
                          canDelete
                            ? `<button onclick="handleDeleteEmployee(${employee.id})" class="btn btn-icon btn-delete" title="Delete Employee">🗑️</button>`
                            : ""
                        }
                        ${
                          !canEdit && !canDelete
                            ? `<button class="btn btn-icon btn-view" title="View Only">👁️</button>`
                            : ""
                        }
                    </td>
                `;

    tbody.appendChild(row);
  });
}

function updatePagination() {
  const filteredEmployees = getFilteredEmployees();
  const totalPages = Math.ceil(filteredEmployees.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(
    startIndex + itemsPerPage,
    filteredEmployees.length
  );

  document.getElementById(
    "page-info"
  ).textContent = `Page ${currentPage} of ${totalPages}`;
  document.getElementById("results-info").textContent = `Showing ${
    startIndex + 1
  }-${endIndex} of ${filteredEmployees.length} employees`;

  // Update pagination buttons
  const pagination = document.getElementById("pagination");
  const prevBtn = pagination.querySelector("button:first-child");
  const nextBtn = pagination.querySelector("button:last-child");

  prevBtn.disabled = currentPage === 1;
  nextBtn.disabled = currentPage === totalPages || totalPages === 0;
}

// Search and Filter Functions
function handleSearch() {
  searchTerm = document.getElementById("search-input").value;
  currentPage = 1;
  updateDashboard();
}

function handleDepartmentFilter() {
  selectedDepartment = document.getElementById("department-filter").value;
  currentPage = 1;
  updateDashboard();
}

// Pagination Functions
function previousPage() {
  if (currentPage > 1) {
    currentPage--;
    updateDashboard();
  }
}

function nextPage() {
  const filteredEmployees = getFilteredEmployees();
  const totalPages = Math.ceil(filteredEmployees.length / itemsPerPage);
  if (currentPage < totalPages) {
    currentPage++;
    updateDashboard();
  }
}

// Event Listeners
document.addEventListener("DOMContentLoaded", function () {
  // Add enter key support for login
  document
    .getElementById("login-username")
    .addEventListener("keypress", function (e) {
      if (e.key === "Enter") handleLogin();
    });

  document
    .getElementById("login-password")
    .addEventListener("keypress", function (e) {
      if (e.key === "Enter") handleLogin();
    });

  // Add enter key support for register
  const registerInputs = [
    "register-name",
    "register-username",
    "register-password",
    "register-confirm-password",
  ];
  registerInputs.forEach((id) => {
    document.getElementById(id).addEventListener("keypress", function (e) {
      if (e.key === "Enter") handleRegister();
    });
  });

  // Initialize the app
  showLogin();
});
