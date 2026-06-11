'use client';

import { useContext, useState } from "react";
import { AttendanceContext } from "../context/AttendanceContext";

export default function StudentForm() {
    const { students, addStudent } = useContext(AttendanceContext);
    const [name, setName] = useState("");

    async function handleSubmit() {
        const newStudent = {
            id: students.length + 1,
            name
        };
        await addStudent(newStudent);
        setName("");
    }

    return (
        <div>
            <h2>Add Student</h2>
            <input
                type="text"
                placeholder="Enter Student Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

            <button onClick={handleSubmit}>
                Add Student
            </button>
        </div>
    );
}