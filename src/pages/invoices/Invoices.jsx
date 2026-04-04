import Box from "@mui/material/Box";
import { DataGrid } from "@mui/x-data-grid";
import Header from "../../components/Header";
import { columns, rows } from "./data";

export default function Invoices() {
  return (
    <Box sx={{ height: 600, width: "98%", mx: "auto" }}>
      <Header title="Invoices" info="Manage your invoices" />
      <DataGrid checkboxSelection showToolbar rows={rows} columns={columns} />
    </Box>
  );
}
