const users = [
  {
    username: "Admin",
    password: "admin@123",
    role: "Admin"
  },
  {
    username: "Manager",
    password: "manager@123",
    role: "Manager"
  },
  {
    username: "Employee",
    password: "employee@123",
    role: "Employee"
  }
];

function showUsers() {
  console.log("Available Users:");
  console.log(users);
}

export default showUsers;

const products = [
  {
    id: 1,
    name: "Laptop",
    stock: 45
  },
  {
    id: 2,
    name: "Barcode Scanner",
    stock: 12
  }
];