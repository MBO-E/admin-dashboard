import { DownloadOutlined } from "@mui/icons-material";
import { Stack } from "@mui/material";
import Button from "@mui/material/Button";
import Header from "./../../components/Header";
import Row1 from "./Row1";
import Row2 from "./Row2";
import Row3 from "./Row3";
export default function Dashboard() {
  return (
    <div>
      <Stack
        direction={"row"}
        justifyContent={"space-between"}
        textAlign={"left"}
        mb={2}
      >
        <Header title="DASHBOARD" info="Welcome to your dashboard" />
        <Button
          sx={{
            padding: "6px 8px",
            mb: 1.3,
            textTransform: "capitalize",
          }}
          variant="contained"
          color="primary"
        >
          <DownloadOutlined />
          Download Reports
        </Button>
      </Stack>

      <Row1 />
      <Row2 />
      <Row3 />
    </div>
  );
}
