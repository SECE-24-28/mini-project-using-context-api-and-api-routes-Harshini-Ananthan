let attendance = [
  {
    id: 1,
    studentId: 1,
    isPresent: true,
  },
  {
    id: 2,
    studentId: 2,
    isPresent: false,
  },
];

type Attendance = {
  id: number;
  studentId: number;
  isPresent: boolean;
};

export async function GET() {
  return Response.json({
    status: "success",
    attendance,
  });
}

export async function POST(request: Request) {
  const body = await request.json();

  const newAttendance: Attendance = {
    id: body.id,
    studentId: body.studentId,
    isPresent: body.isPresent,
  };

  attendance.push(newAttendance);

  return Response.json({
    status: "Attendance Marked",
    attendance,
  });
}

export async function PATCH(request: Request) {
  const body = await request.json();

  const record = attendance.find((item) => {
    return item.id === body.id;
  });

  if (!record) {
    return Response.json({
      status: "Attendance Record Not Found",
    });
  }

  record.isPresent = body.isPresent;

  return Response.json({
    status: "Attendance Updated",
    attendance,
  });
}