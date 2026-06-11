import AttendanceForm from "./components/AttendanceForm";
import AttendanceList from "./components/AttendanceList";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";

export default function Home() {
  return (
    <>
      <StudentForm/>
      <StudentList />

      <AttendanceForm />
      <AttendanceList />
    </>
  );
}
