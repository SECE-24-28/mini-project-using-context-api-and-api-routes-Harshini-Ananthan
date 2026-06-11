'use client';

import { useContext } from "react";
import { AttendanceContext } from "../context/AttendanceContext";

export default function StudentList() {

    const { students, deleteStudent } =
        useContext(AttendanceContext);

    return (
        <div>
            <h2>Students</h2>

            {
                students.map((student: any) => (
                    <div key={student.id}>
                        <h3>{student.name}</h3>

                        <button
                            onClick={() => deleteStudent(student.id)}
                        >
                            Delete
                        </button>
                    </div>
                ))
            }
        </div>
    );
}