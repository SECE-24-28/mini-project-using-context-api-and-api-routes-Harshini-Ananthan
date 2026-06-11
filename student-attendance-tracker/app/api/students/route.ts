let students = [
  {
    id: 1,
    name: "Madhu",
  },
  {
    id: 2,
    name: "Harshini",
  },
];

type Student = {
  id: number;
  name: string;
};

export async function GET() {
  return Response.json({
    status: "success",
    students,
  });
}

export async function POST(request: Request) {
  const body = await request.json();

  const newStudent: Student = {
    id: body.id,
    name: body.name,
  };

  students.push(newStudent);

  return Response.json({
    status: "Student Added",
    students,
  });
}

export async function DELETE(request: Request) {
  const body = await request.json();

  students = students.filter((student) => {
    return student.id !== body.id;
  });

  return Response.json({
    status: "Student Deleted",
    students,
  });
}