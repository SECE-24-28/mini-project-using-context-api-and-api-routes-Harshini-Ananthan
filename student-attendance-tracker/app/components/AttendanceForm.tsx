'use client';

import { useContext } from "react";
import { AttendanceContext } from "../context/AttendanceContext";

export default function AttendanceForm() {

    const {
        students,
        attendance,
        markAttendance
    } = useContext(AttendanceContext);

    async function handleAttendance(studentId: number) {

        const newRecord = {
            id: attendance.length + 1,
            studentId,
            isPresent: true
        };

        await markAttendance(newRecord);
    }

    return (
        <div>
            <h2>Mark Attendance</h2>

            {
                students.map((student: any) => (
                    <div key={student.id}>
                        <span>{student.name}</span>

                        <button
                            onClick={() =>
                                handleAttendance(student.id)
                            }
                        >
                            Present
                        </button>
                    </div>
                ))
            }
        </div>
    );
}