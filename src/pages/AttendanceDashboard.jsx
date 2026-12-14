
import { useEffect, useRef, useState } from "react";
import AttendanceCard from "../components/AttendanceCard";

// Default student data
const initialStudents = [
  {
    studentId: "ICT001",
    name: "Ahmed",
    course: "Information Technology",
    attendanceStatus: "Present",
    totalPresentDays: 20,
    totalAbsentDays: 2,
    image: "https://i.pravatar.cc/150?img=12",
  },
  {
    studentId: "ICT002",
    name: "Fathima",
    course: "Computer Science",
    attendanceStatus: "Absent",
    totalPresentDays: 18,
    totalAbsentDays: 4,
    image: "https://i.pravatar.cc/150?img=47",
  },
  {
    studentId: "ICT003",
    name: "Mohamed",
    course: "Information Technology",
    attendanceStatus: "Present",
    totalPresentDays: 22,
    totalAbsentDays: 1,
    image: "https://i.pravatar.cc/150?img=13",
  },
  {
    studentId: "ICT004",
    name: "Ayesha",
    course: "Software Engineering",
    attendanceStatus: "Present",
    totalPresentDays: 19,
    totalAbsentDays: 3,
    image: "https://i.pravatar.cc/150?img=44",
  },
  {
    studentId: "ICT005",
    name: "Ibrahim",
    course: "Computer Science",
    attendanceStatus: "Absent",
    totalPresentDays: 17,
    totalAbsentDays: 5,
    image: "https://i.pravatar.cc/150?img=14",
  },
];

function AttendanceDashboard() {
  // Reference for Update Student Form
  const updateFormRef = useRef(null);

  // Load student data from localStorage
  const [students, setStudents] = useState(() => {
    try {
      const savedStudents = localStorage.getItem("attendanceStudents");

      if (savedStudents) {
        const parsedStudents = JSON.parse(savedStudents);

        if (Array.isArray(parsedStudents)) {
          return parsedStudents;
        }
      }
    } catch (error) {
      console.error("Error loading student data:", error);
    }

    return initialStudents;
  });

  // Add Student Form State
  const [formData, setFormData] = useState({
    studentId: "",
    name: "",
    course: "",
    image: "",
  });

  const [formError, setFormError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  // Update Student Form State
  const [editingStudentId, setEditingStudentId] = useState(null);

  const [editData, setEditData] = useState({
    studentId: "",
    name: "",
    course: "",
    image: "",
  });

  // Save student data to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(
        "attendanceStudents",
        JSON.stringify(students)
      );
    } catch (error) {
      console.error("Error saving student data:", error);
    }
  }, [students]);

  // Automatically scroll to Update Form
  useEffect(() => {
    if (editingStudentId !== null && updateFormRef.current) {
      updateFormRef.current.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  }, [editingStudentId]);

  // Toggle attendance
  const handleToggleAttendance = (studentId) => {
    setStudents((previousStudents) =>
      previousStudents.map((student) => {
        if (student.studentId !== studentId) {
          return student;
        }

        const isPresent = student.attendanceStatus === "Present";

        return {
          ...student,
          attendanceStatus: isPresent ? "Absent" : "Present",
          totalPresentDays: isPresent
            ? student.totalPresentDays - 1
            : student.totalPresentDays + 1,
          totalAbsentDays: isPresent
            ? student.totalAbsentDays + 1
            : student.totalAbsentDays - 1,
        };
      })
    );
  };

  // Add Student Form Input
  const handleInputChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));

    setFormError("");
    setSuccessMessage("");
  };

  // Add New Student
  const handleAddStudent = (event) => {
    event.preventDefault();

    const studentId = formData.studentId.trim().toUpperCase();
    const name = formData.name.trim();
    const course = formData.course.trim();

    if (!studentId || !name || !course) {
      setFormError("Please fill in all required fields.");
      return;
    }

    const alreadyExists = students.some(
      (student) => student.studentId === studentId
    );

    if (alreadyExists) {
      setFormError("This Student ID already exists!");
      return;
    }

    const newStudent = {
      studentId,
      name,
      course,
      image:
        formData.image.trim() ||
        `https://i.pravatar.cc/150?u=${encodeURIComponent(studentId)}`,
      attendanceStatus: "Present",
      totalPresentDays: 1,
      totalAbsentDays: 0,
    };

    setStudents((previousStudents) => [
      ...previousStudents,
      newStudent,
    ]);

    setFormData({
      studentId: "",
      name: "",
      course: "",
      image: "",
    });

    setFormError("");
    setSuccessMessage(`${name} added successfully!`);
  };

  // Open Update Student Form
  const handleEditStudent = (student) => {
    if (!student) return;

    setEditData({
      studentId: student.studentId,
      name: student.name,
      course: student.course,
      image: student.image,
    });

    setFormError("");
    setSuccessMessage("");

    setEditingStudentId(student.studentId);
  };

  // Update Form Input
  const handleEditInputChange = (event) => {
    const { name, value } = event.target;

    setEditData((previousData) => ({
      ...previousData,
      [name]: value,
    }));

    setFormError("");
  };

  // Save Updated Student Details
  const handleUpdateStudent = (event) => {
    event.preventDefault();

    const studentId = editData.studentId.trim().toUpperCase();
    const name = editData.name.trim();
    const course = editData.course.trim();

    if (!studentId || !name || !course) {
      setFormError("Please fill in all required fields.");
      return;
    }

    const alreadyExists = students.some(
      (student) =>
        student.studentId === studentId &&
        student.studentId !== editingStudentId
    );

    if (alreadyExists) {
      setFormError("This Student ID already exists!");
      return;
    }

    setStudents((previousStudents) =>
      previousStudents.map((student) =>
        student.studentId === editingStudentId
          ? {
              ...student,
              studentId,
              name,
              course,
              image: editData.image.trim() || student.image,
            }
          : student
      )
    );

    setEditingStudentId(null);
    setFormError("");
    setSuccessMessage(`${name} updated successfully!`);
  };

  // Cancel Update
  const handleCancelEdit = () => {
    setEditingStudentId(null);
    setFormError("");
    setSuccessMessage("");
  };

  // Delete Student
  const handleDeleteStudent = (studentId) => {
    const studentToDelete = students.find(
      (student) => student.studentId === studentId
    );

    if (!studentToDelete) return;

    const confirmDelete = window.confirm(
      `Are you sure you want to delete ${studentToDelete.name}?`
    );

    if (!confirmDelete) return;

    setStudents((previousStudents) =>
      previousStudents.filter(
        (student) => student.studentId !== studentId
      )
    );

    if (editingStudentId === studentId) {
      setEditingStudentId(null);
    }

    setFormError("");
    setSuccessMessage(
      `${studentToDelete.name} deleted successfully!`
    );
  };

  return (
    <main className="dashboard">
      <h1>Student Attendance Dashboard</h1>

      <p className="dashboard-description">
        Manage and monitor student attendance easily.
      </p>

      <h2 className="student-count">
        Total Students: {students.length}
      </h2>

      {/* Add Student Form */}
      <section className="add-student-section">
        <h2>Add New Student</h2>

        <form
          className="add-student-form"
          onSubmit={handleAddStudent}
        >
          <div className="form-group">
            <label>Student ID *</label>
            <input
              type="text"
              name="studentId"
              placeholder="Example: ICT006"
              value={formData.studentId}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Student Name *</label>
            <input
              type="text"
              name="name"
              placeholder="Enter student name"
              value={formData.name}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Course *</label>
            <input
              type="text"
              name="course"
              placeholder="Enter course name"
              value={formData.course}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Student Image URL (Optional)</label>
            <input
              type="url"
              name="image"
              placeholder="Paste image URL"
              value={formData.image}
              onChange={handleInputChange}
            />
          </div>

          {formError && (
            <p className="form-error">{formError}</p>
          )}

          {successMessage && (
            <p className="form-success">{successMessage}</p>
          )}

          <button
            type="submit"
            className="add-student-button"
          >
            + Add Student
          </button>
        </form>
      </section>

      {/* Update Student Form */}
      {editingStudentId !== null && (
        <section
          ref={updateFormRef}
          className="add-student-section"
          style={{
            display: "block",
            visibility: "visible",
            opacity: 1,
          }}
        >
          <h2>Update Student Details</h2>

          <form
            className="add-student-form"
            onSubmit={handleUpdateStudent}
          >
            <div className="form-group">
              <label>Student ID *</label>
              <input
                type="text"
                name="studentId"
                value={editData.studentId}
                onChange={handleEditInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Student Name *</label>
              <input
                type="text"
                name="name"
                value={editData.name}
                onChange={handleEditInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Course *</label>
              <input
                type="text"
                name="course"
                value={editData.course}
                onChange={handleEditInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Student Image URL</label>
              <input
                type="url"
                name="image"
                value={editData.image}
                onChange={handleEditInputChange}
              />
            </div>

            {formError && (
              <p className="form-error">{formError}</p>
            )}

            <button
              type="submit"
              className="add-student-button"
            >
              Save Changes
            </button>

            <button
              type="button"
              className="cancel-edit-button"
              onClick={handleCancelEdit}
            >
              Cancel
            </button>
          </form>
        </section>
      )}

      {/* Student Details */}
      <h2 className="students-heading">Student Details</h2>

      <div className="attendance-container">
        {students.map((student) => (
          <AttendanceCard
            key={student.studentId}
            student={student}
            onToggleAttendance={handleToggleAttendance}
            onEditStudent={handleEditStudent}
            onDeleteStudent={handleDeleteStudent}
          />
        ))}
      </div>
    </main>
  );
}

export default AttendanceDashboard;
