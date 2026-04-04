import { useTheme } from "@emotion/react";
import AdminPanelSettingsOutlinedIcon from "@mui/icons-material/AdminPanelSettingsOutlined";
import LockOpenOutlinedIcon from "@mui/icons-material/LockOpenOutlined";
import SecurityOutlinedIcon from "@mui/icons-material/SecurityOutlined";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { DataGrid } from "@mui/x-data-grid";
import Header from "../../components/Header";
import { rows } from "./data";

export default function Team() {
  const theme = useTheme();

  const columns = [
    {
      field: "id",
      headerName: "ID",
      width: 33,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "name",
      headerName: "Name",
      align: "center",
      headerAlign: "center",
      flex: 1,
    },
    {
      field: "email",
      headerName: "Email",
      flex: 1,
      align: "center",
      headerAlign: "center",
    },
    { field: "age", headerName: "Age", width: 33 },
    {
      field: "phone",
      headerName: "Phone",
      flex: 1,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "access",
      headerName: "Access",
      align: "center",
      headerAlign: "center",
      width: 120,
      renderCell: ({ row: { access } }) => {
        return (
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "5px",
              width: "100px",
              transform: "translateY(30%)",
              textAlign: "center",
              backgroundColor:
                access === "Admin"
                  ? theme.palette.mode === "light"
                    ? theme.palette.primary.light
                    : theme.palette.primary.dark
                  : access === "Manager"
                    ? theme.palette.mode === "light"
                      ? theme.palette.secondary.light
                      : theme.palette.secondary.dark
                    : "#3da58a",
              padding: "5px",
              borderRadius: "3px",
              float: "right",
            }}
          >
            {access === "Admin" && (
              <AdminPanelSettingsOutlinedIcon fontSize="small" />
            )}
            {access === "Manager" && <SecurityOutlinedIcon fontSize="small" />}
            {access === "User" && <LockOpenOutlinedIcon fontSize="small" />}
            <Typography variant="body1" sx={{ fontSize: "14px" }}>
              {access}
            </Typography>
          </Box>
        );
      },
    },
  ];

  return (
    <Box sx={{ height: 600, width: "98%", mx: "auto" }}>
      <Header title="Team" info="Manage your Team Members" />
      <DataGrid rows={rows} columns={columns} />
    </Box>
  );
}
