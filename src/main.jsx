import "@fontsource/roboto/300.css";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router";
import App from "./App.jsx";
import "./index.css";
import Bar from "./pages/bar/Bar.jsx";
import Calendar from "./pages/calendar/Calendar.jsx";
import Contacts from "./pages/contacts/Contacts.jsx";
import Dashboard from "./pages/dashboard/Dashboard.jsx";
import Faq from "./pages/faq/Faq.jsx";
import Form from "./pages/form/Form.jsx";
import Geography from "./pages/geography/Geography.jsx";
import Invoices from "./pages/invoices/Invoices.jsx";
import Line from "./pages/line/Line.jsx";
import NotFound from "./pages/notFound/NotFound.jsx";
import Pie from "./pages/pie/Pie.jsx";
import Team from "./pages/team/Team.jsx";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<App />}>
      <Route index element={<Dashboard />} />
      <Route path="team" element={<Team />} />
      <Route path="contacts" element={<Contacts />} />
      <Route path="invoices" element={<Invoices />} />
      <Route path="form" element={<Form />} />
      <Route path="calendar" element={<Calendar />} />
      <Route path="faq" element={<Faq />} />
      <Route path="bar" element={<Bar />} />
      <Route path="pie" element={<Pie />} />
      <Route path="line" element={<Line />} />
      <Route path="geography" element={<Geography />} />
      <Route path="*" element={<NotFound />} />
    </Route>,
  ),
);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
