

const studentName = "Amirtham";
const course = "Full Stack Development";
const city = "Chennai";
const institute = "SLA";

console.log(`
Student Profile
---------------
Name      : ${studentName}
Course    : ${course}
City      : ${city}
Institute : ${institute}
`);


const calculateYearlySalary = (employeeName, monthlySalary) =>
  `${employeeName}'s Yearly Salary: ₹${monthlySalary * 12}`;

console.log(calculateYearlySalary("John", 50000));




const getDiscountedPrice = (price, discount) =>
  price - (price * discount) / 100;

console.log("Final Price:", getDiscountedPrice(1000, 20));




const registerUser = (name, role = "User") => {
  return `Name: ${name}, Role: ${role}`;
};

console.log(registerUser("David"));
console.log(registerUser("Admin User", "Admin"));


const calculateBill = (...prices) => {
  return prices.reduce((total, price) => total + price, 0);
};

console.log("Total Bill:", calculateBill(100, 200, 300, 400));




const frontend = ["HTML", "CSS", "JavaScript", "React"];
const backend = ["Node.js", "Express.js", "MongoDB"];

const fullStack = [...frontend, ...backend];

console.log("Technologies:", fullStack);




const employee = {
  id: 101,
  name: "Rahul"
};

const updatedEmployee = {
  ...employee,
  department: "IT",
  experience: "3 Years",
  salary: 60000
};

console.log("Original:", employee);
console.log("Updated:", updatedEmployee);




const student = {
  id: 1,
  name: "Priya",
  age: 21,
  courseName: "React JS",
  cityName: "Chennai"
};

const { id, name, age, courseName, cityName } = student;

console.log(id, name, age, courseName, cityName);




const username = "Amirtham";
const userAge = 23;
const userCity = "Chennai";

const user = {
  username,
  userAge,
  userCity
};

console.log(user);




const dashboardUser = {
  profile: {
    address: {
      city: "Chennai"
    }
  }
};

const cityValue =
  dashboardUser?.profile?.address?.city ?? "City Not Available";

console.log("City:", cityValue);

const highestMark = (...marks) => Math.max(...marks);

console.log("Highest Mark:", highestMark(65, 89, 97, 78, 99));




const mergeCourses = (...courseArrays) => {
  return [...courseArrays.flat()];
};

console.log(
  mergeCourses(
    ["React", "Angular"],
    ["Node.js", "Express"],
    ["MongoDB", "SQL"]
  )
);



const product = {
  id: 1,
  name: "Laptop",
  stock: 10
};

const updateStock = (productObj, newStock) => ({
  ...productObj,
  stock: newStock
});

const updatedProduct = updateStock(product, 25);

console.log(product);
console.log(updatedProduct);



const displayUser = ({ id, name, email, city }) => {
  console.log(`
User Information
----------------
ID    : ${id}
Name  : ${name}
Email : ${email}
City  : ${city}
`);
};

displayUser({
  id: 1,
  name: "Arun",
  email: "arun@gmail.com",
  city: "Chennai"
});




let employees = [];

// Add Employee
const addEmployee = (
  id,
  name,
  department = "General",
  monthlySalary = 0
) => {
  const employee = {
    id,
    name,
    department,
    monthlySalary
  };

  employees = [...employees, employee];

  console.log(`${name} Added Successfully`);
};

// Update Employee
const updateEmployee = (id, updatedData) => {
  employees = employees.map(emp =>
    emp.id === id ? { ...emp, ...updatedData } : emp
  );
};


const displayEmployees = () => {
  employees.forEach(emp => {
    const {
      id,
      name,
      department,
      monthlySalary
    } = emp;

    console.log(`
Employee Details
----------------
ID         : ${id}
Name       : ${name}
Department : ${department}
Salary     : ₹${monthlySalary}
`);
  });
};


const calculateSalary = id => {
  const employee = employees.find(emp => emp.id === id);

  const yearlySalary =
    employee?.monthlySalary * 12 ?? "Salary Not Found";

  console.log(
    `${employee?.name ?? "Employee"} Yearly Salary: ₹${yearlySalary}`
  );
};



addEmployee(1, "Rahul", "Developer", 50000);
addEmployee(2, "Priya", "Tester", 40000);

updateEmployee(1, {
  department: "Senior Developer",
  monthlySalary: 70000
});

displayEmployees();

calculateSalary(1);