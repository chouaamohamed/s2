import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Tasks from "./components/Tasks";
import './globals.css'; 

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <Tasks />
        {children}
        <Footer />
      </body>
    </html>
  );
}
