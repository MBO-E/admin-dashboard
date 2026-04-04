import { Paper, Stack, Typography, useTheme } from "@mui/material";
import BarComponent from "../bar/BarComponent";
import GeographyComponent from "../geography/GeographyComponent";
import PieComponent from "../pie/PieComponent";

export default function Row3() {
  const theme = useTheme();
  return (
    <Stack gap={1} mt={2} direction={"row"} flexWrap={"wrap"}>
      <Paper sx={{ flexGrow: 1, width: "28%", minWidth: "400px" }}>
        <Typography
          color={theme.palette.secondary.main}
          sx={{ padding: "30px 30px 0 30px" }}
          variant="h6"
          fontWeight="600"
        >
          Campaign
        </Typography>
        <PieComponent isDashboard={true} />
        <Typography variant="h6" align="center" sx={{ mt: "15px" }}>
          $48,352 revenue generated
        </Typography>
        <Typography variant="body2" px={0.7} pb={3} align="center">
          Includes extra misc expenditures and costs
        </Typography>
      </Paper>
      <Paper sx={{ flexGrow: 1, width: "33%", minWidth: "400px" }}>
        <Typography
          color={theme.palette.secondary.main}
          sx={{ padding: "30px 30px 0 30px" }}
          variant="h6"
          fontWeight="600"
        >
          Sales Quantity
        </Typography>
        <BarComponent isDashboard={true} />
      </Paper>
      <Paper sx={{ flexGrow: 1, width: "33%", minWidth: "400px" }}>
        <GeographyComponent isDashboard={true} />
      </Paper>
    </Stack>
  );
}
