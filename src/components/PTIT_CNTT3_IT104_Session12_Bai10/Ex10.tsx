import ControlPanel from "./components/ControlPanel";
import StudentList from "./components/StudentList";
import StudentForm from "./components/StudentForm";
import "./components/layout.css";

export default function StudentManagement() {
  return (
    <div className="row">
      {/* Danh sách sinh viên */}
      <div className="col-lg-7 grid-margin stretch-card">
        <div className="card">
          <ControlPanel />
          <StudentList />
        </div>
      </div>

      {/* Form sinh viên */}
      <div className="col-5 grid-margin">
        <div className="card">
          <StudentForm />
        </div>
      </div>
    </div>
  );
}
