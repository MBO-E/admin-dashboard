import EmailIcon from "@mui/icons-material/Email";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import PointOfSaleIcon from "@mui/icons-material/PointOfSale";
import TrafficIcon from "@mui/icons-material/Traffic";
import { useTheme } from "@mui/material";
import Stack from "@mui/material/Stack";
import Card from "./Card";
import { data1, data2, data3, data4 } from "./data";

export default function Row1() {
  const theme = useTheme();
  return (
    <Stack
      direction="row"
      flexWrap={"wrap"}
      gap={2}
      justifyContent={{ xs: "center", md: "space-between" }}
    >
      <Card
        icon={
          <EmailIcon
            sx={{ fontSize: "23px", color: theme.palette.primary.main }}
          />
        }
        title={"12,361"}
        subTitle={"Emails Sent"}
        data={data1}
        chartValue={"+14%"}
        scheme={"nivo"}
      />
      <Card
        icon={
          <PointOfSaleIcon
            sx={{ fontSize: "23px", color: theme.palette.primary.main }}
          />
        }
        title={"431,255"}
        subTitle={"Sales Obtained"}
        data={data2}
        chartValue={"+21%"}
        scheme={"accent"}
      />
      <Card
        icon={
          <PersonAddIcon
            sx={{ fontSize: "23px", color: theme.palette.primary.main }}
          />
        }
        title={"32,412"}
        subTitle={"New Clients"}
        data={data3}
        chartValue={"+5%"}
        scheme={"category10"}
      />
      <Card
        icon={
          <TrafficIcon
            sx={{ fontSize: "23px", color: theme.palette.primary.main }}
          />
        }
        title={"1,325,134"}
        subTitle={"Traffic Received"}
        data={data4}
        chartValue={"+43%"}
        scheme={"paired"}
      />
    </Stack>
  );
}
