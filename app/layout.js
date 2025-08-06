import Navbar from "@/components/Navbar";
import { ToastContainer } from "./toast/toast";
import "react-toastify/dist/ReactToastify.css";

export const metadata = {
  title: "Fully Automatic Paper Cup Making Machine in India at Best Price",
  description:
    "Fully Automatic Paper Cup Making Machine in India at Best Price",
};

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <header>
          <Navbar />
        </header>
        {children}
        <ToastContainer />
      </body>
    </html>
  );
}
