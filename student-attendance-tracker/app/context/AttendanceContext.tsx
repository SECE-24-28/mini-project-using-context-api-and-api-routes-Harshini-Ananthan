'use client';

import { createContext, useEffect, useState } from "react";

export const AttendanceContext = createContext<any>(null);
export const AttendanceProvider = ({ children }: any) => {
    const [students, setStudents] = useState([]);
    const [attendance, setAttendance] = useState([]);
    async function getStudents() {
        const response = await fetch('/api/students');
        const data = await response.json();

        setStudents(data.students);
    }

    async function addStudent(student: any) {
        await fetch('/api/students', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(student)
        });
        getStudents();
    }

    async function deleteStudent(id: number) {
        await fetch('/api/students', {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ id })
        });

        getStudents();
    }

    async function getAttendance() {
        const response = await fetch('/api/attendance');
        const data = await response.json();

        setAttendance(data.attendance);
    }

    async function markAttendance(record: any) {
        await fetch('/api/attendance', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(record)
        });

        getAttendance();
    }

    async function updateAttendance(record: any) {
        await fetch('/api/attendance', {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(record)
        });

        getAttendance();
    }

    useEffect(() => {
        getStudents();
        getAttendance();
    }, []);

    return (
        <AttendanceContext.Provider
            value={{
                students,
                attendance,
                addStudent,
                deleteStudent,
                markAttendance,
                updateAttendance
            }}
        >
            {children}
        </AttendanceContext.Provider>
    );
};