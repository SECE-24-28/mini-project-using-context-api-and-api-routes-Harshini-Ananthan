'use client';

import { useContext } from "react";
import { AttendanceContext } from "../context/AttendanceContext";

export default function AttendanceList() {

    const {
        attendance,
        updateAttendance
    } = useContext(AttendanceContext);

    async function toggleAttendance(record: any) {

        await updateAttendance({
            id: record.id,
            isPresent: !record.isPresent
        });
    }

    return (
        <div>
            <h2>Attendance Records</h2>

            {
                attendance.map((record: any) => (
                    <div key={record.id}>
                        <span>
                            Student ID: {record.studentId}
                        </span>

                        <span>
                            {" "}
                            -{" "}
                            {record.isPresent
                                ? "Present"
                                : "Absent"}
                        </span>

                        <button
                            onClick={() =>
                                toggleAttendance(record)
                            }
                        >
                            Toggle
                        </button>
                    </div>
                ))
            }
        </div>
    );
}