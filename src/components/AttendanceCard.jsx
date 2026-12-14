
function AttendanceCard({
  student,
  onToggleAttendance,
  onEditStudent,
  onDeleteStudent,
}) {
  const isPresent = student.attendanceStatus === "Present";

  return (
    <article className="attendance-card">
      <div className="student-card-header">
        <img
          src={student.image}
          alt={`${student.name} profile`}
          className="student-image"
        />

        <div className="student-heading">
          <h3>{student.name}</h3>
          <p>Student ID: {student.studentId}</p>
        </div>
      </div>

      <div className="student-details">
        <div className="detail-row">
          <span>Course</span>
          <strong>{student.course}</strong>
        </div>

        <div className="detail-row">
          <span>Attendance Status</span>
          <span className={`status-badge ${isPresent ? "present" : "absent"}`}>
            {student.attendanceStatus}
          </span>
        </div>
      </div>

      <div className="attendance-summary">
        <div className="attendance-stat">
          <span>Total Present Days</span>
          <strong>{student.totalPresentDays}</strong>
        </div>

        <div className="attendance-stat">
          <span>Total Absent Days</span>
          <strong>{student.totalAbsentDays}</strong>
        </div>
      </div>

      <button
        type="button"
        className="attendance-button"
        onClick={() => onToggleAttendance(student.studentId)}
      >
        Mark as {isPresent ? "Absent" : "Present"}
      </button>

      <button
        type="button"
        className="edit-student-button"
        onClick={() => onEditStudent(student)}
      >
        Update Student
      </button>

      <button
        type="button"
        className="delete-student-button"
        onClick={() => onDeleteStudent(student.studentId)}
      >
        Delete Student
      </button>
    </article>
  );
}

export default AttendanceCard;
