// Định nghĩa kiểu Person
type Person = {
  name: string;
  age: number;
};

// Định nghĩa kiểu Employee
type Employee = {
  employeeId: string;
  department: string;
};

// Kết hợp hai kiểu bằng Intersection (&)
type StaffMember = Person & Employee;

// Hàm in thông tin nhân viên
function printStaffInfo(staff: StaffMember): void {
  console.log(
    `Nhân viên: ${staff.name} (${staff.age} tuổi), Mã nhân viên: ${staff.employeeId} - Phòng: ${staff.department}`
  );
}

// --- Ví dụ sử dụng ---
const staff1: StaffMember = {
  name: "Nguyễn Văn A",
  age: 28,
  employeeId: "EMP001",
  department: "Kế toán",
};

printStaffInfo(staff1);
// Output: Nhân viên: Nguyễn Văn A (28 tuổi), Mã nhân viên: EMP001 - Phòng: Kế toán
