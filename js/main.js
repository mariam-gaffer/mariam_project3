let studentsList = [];

class Student {
  #grades;
  #attendance;

  constructor(name, grade1, grade2, grade3, attendance) {
    this.name = name;
    this.grades = [grade1, grade2, grade3];
    this.attendance = attendance;
  }

  set grades(value) {
    for (let g of value) {
      if (g === "" || g === null || isNaN(g)) {
        throw new Error("املأ كل الدرجات");
      }
      if (g < 0 || g > 100) {
        throw new Error("الدرجة يجب أن تكون بين 0 و 100");
      }
    }
    this.#grades = value;
  }

  get grades() {
    return this.#grades;
  }

  set attendance(value) {
    if (value === "" || value === null || isNaN(value)) {
      throw new Error("اكتب نسبة الحضور");
    }
    if (value < 0 || value > 100) {
      throw new Error("نسبة الحضور يجب أن تكون بين 0 و 100");
    }
    this.#attendance = value;
  }

  get attendance() {
    return this.#attendance;
  }

  getAverage() {
    let sum = this.#grades[0] + this.#grades[1] + this.#grades[2];
    return sum / 3;
  }
}

let nameInput = document.getElementById("studentName");
let grade1Input = document.getElementById("grade1");
let grade2Input = document.getElementById("grade2");
let grade3Input = document.getElementById("grade3");
let attendanceInput = document.getElementById("attendance");
let errorBox = document.getElementById("errorBox");
let studentsDiv = document.getElementById("studentsListDiv");
let reportDiv = document.getElementById("reportDiv");

document.getElementById("addBtn").onclick = function () {
  try {
    errorBox.classList.add("d-none");
    errorBox.innerHTML = "";

    if (nameInput.value.trim() === "") {
      throw new Error("اكتب اسم الطالب");
    }

    let student = new Student(
      nameInput.value,
      Number(grade1Input.value),
      Number(grade2Input.value),
      Number(grade3Input.value),
      Number(attendanceInput.value)
    );

    studentsList.push(student);

    if (studentsList.length === 1) {
      studentsDiv.innerHTML = "";
    }
    studentsDiv.innerHTML += `<p>${student.name} - المتوسط: ${student.getAverage().toFixed(2)} - الحضور: ${student.attendance}%</p>`;

    nameInput.value = "";
    grade1Input.value = "";
    grade2Input.value = "";
    grade3Input.value = "";
    attendanceInput.value = "";

  } catch (error) {
    errorBox.classList.remove("d-none");
    errorBox.innerHTML = error.message;
  }
};

document.getElementById("raffaBtn").onclick = function () {
  let struggling = studentsList.filter(function (s) {
    let avg = s.getAverage();
    return avg >= 40 && avg <= 49;
  });

  let newAverages = struggling.map(function (s) {
    return s.getAverage() + 5;
  });

  let total = newAverages.reduce(function (sum, avg) {
    return sum + avg;
  }, 0);

  let generalAvg = 0;
  if (struggling.length > 0) {
    generalAvg = total / struggling.length;
  }

  let names = struggling.map(function (s) {
    return s.name;
  }).join(" - ");

  if (struggling.length === 0) {
    reportDiv.innerHTML = `<p>لا يوجد طلاب متعثرون</p>`;
  } else {
    reportDiv.innerHTML = `
      <p><b>عدد الطلاب المتعثرين:</b> ${struggling.length}</p>
      <p><b>أسمائهم:</b> ${names}</p>
      <p><b>المتوسط العام بعد الرأفة:</b> ${generalAvg.toFixed(2)}</p>
    `;
  }
};