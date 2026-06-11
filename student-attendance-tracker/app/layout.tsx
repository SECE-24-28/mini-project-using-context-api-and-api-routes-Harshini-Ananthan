import { AttendanceProvider } from "./context/AttendanceContext";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <AttendanceProvider>
          {children}
        </AttendanceProvider>
      </body>
    </html>
  );
}