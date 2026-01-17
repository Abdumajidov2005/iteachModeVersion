export const ROLES = {
  ADMIN: "admin",
  MANAGER: "manager",
  TEACHER: "teacher",
  STUDENT: "student",
};

export const users = [
  {
    id: 1,
    username: "admin",
    password: "1111",
    role: "admin",
    name: "Admin User",
  },
  {
    id: 2,
    username: "manager",
    password: "2222",
    role: "manager",
    name: "Manager User",
  },
  {
    id: 3,
    username: "teacher1",
    password: "3333",
    role: "teacher",
    name: "Ustoz Aliyev",
  },
  {
    id: 4,
    username: "teacher2",
    password: "3333",
    role: "teacher",
    name: "Ustoz Karimova",
  },
  {
    id: 5,
    username: "student1",
    password: "4444",
    role: "student",
    name: "Talaba Ahmadov",
  },
  {
    id: 6,
    username: "student2",
    password: "4444",
    role: "student",
    name: "Talaba Nazarova",
  },
  {
    id: 7,
    username: "student3",
    password: "4444",
    role: "student",
    name: "Talaba Toshmatov",
  },
];

// Vazifalar ma'lumotlari
export let assignments = [
  {
    id: 1,
    title: "React asoslari",
    description: "React komponentlari yaratish bo'yicha vazifa",
    teacherId: 3,
    teacherName: "Ustoz Aliyev",
    dueDate: "2026-01-20",
    createdAt: "2026-01-10",
    status: "active",
  },
  {
    id: 2,
    title: "JavaScript ES6",
    description: "ES6 yangi xususiyatlarini o'rganish",
    teacherId: 4,
    teacherName: "Ustoz Karimova",
    dueDate: "2026-01-25",
    createdAt: "2026-01-12",
    status: "active",
  },
];

// Talabalar tomonidan yuborilgan vazifalar
export let submissions = [
  {
    id: 1,
    assignmentId: 1,
    studentId: 5,
    studentName: "Talaba Ahmadov",
    fileName: "react-components.zip",
    fileUrl: "/uploads/react-components.zip",
    submittedAt: "2026-01-15",
    status: "submitted",
    grade: null,
    feedback: null,
  },
];

// Yangi vazifa qo'shish funksiyasi
export const addAssignment = (assignment) => {
  const newAssignment = {
    ...assignment,
    id: assignments.length + 1,
    createdAt: new Date().toISOString().split("T")[0],
    status: "active",
  };
  assignments.push(newAssignment);
  return newAssignment;
};

// Vazifa yuborish funksiyasi
export const submitAssignment = (submission) => {
  const newSubmission = {
    ...submission,
    id: submissions.length + 1,
    submittedAt: new Date().toISOString().split("T")[0],
    status: "submitted",
    grade: null,
    feedback: null,
  };
  submissions.push(newSubmission);
  return newSubmission;
};

// Baho berish funksiyasi
export const gradeSubmission = (submissionId, grade, feedback) => {
  const submission = submissions.find((s) => s.id === submissionId);
  if (submission) {
    submission.grade = grade;
    submission.feedback = feedback;
    submission.status = "graded";
  }
  return submission;
};
