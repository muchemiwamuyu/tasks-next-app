import "./globals.css";

export const metadata = {
  title: "Task Manager",
  description: "Minimalist Task Management App",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900 font-sans">
        <div className="container mx-auto min-h-screen flex flex-col px-4 sm:px-6 lg:px-8">
          <header className="bg-white shadow-md p-4 sm:p-6 text-center text-xl sm:text-2xl font-bold mt-3 rounded-lg">
            Task Manager
          </header>
          <main className="flex-1 py-6">{children}</main>
        </div>
      </body>
    </html>
  );
}
