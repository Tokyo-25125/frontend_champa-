import { createBrowserRouter } from "react-router";
import { RootLayout } from "./layout";
import { HomePage } from "./pages/home";
import { ServicesPage } from "./pages/services";
import { AboutPage } from "./pages/about";
import { ResourcesPage } from "./pages/resources";
import { ContactPage } from "./pages/contact";
import { LoginPage } from "./pages/login";
import { SignupPage } from "./pages/signup";
import { BookAppointmentPage } from "./pages/book-appointment";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "services", element: <ServicesPage /> },
      { path: "about", element: <AboutPage /> },
      { path: "resources", element: <ResourcesPage /> },
      { path: "contact", element: <ContactPage /> },
      { path: "book-appointment", element: <BookAppointmentPage /> },
    ],
  },
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/signup",
    element: <SignupPage />,
  },
]);
