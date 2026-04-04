import { DownloadOutlined } from "@mui/icons-material";
import { Box, IconButton, Paper, Stack, useTheme } from "@mui/material";
import Typography from "@mui/material/Typography";
import LineComponent from "./../line/LineComponent";
import { Transactions } from "./data";
export default function Row2() {
  const theme = useTheme();
  return (
    <Stack direction={"row"} mt={2} flexWrap={"wrap"} gap={1}>
      <Paper sx={{ flexGrow: 1, minWidth: "400px" }}>
        <Stack
          alignItems="center"
          direction={"row"}
          flexWrap={"wrap"}
          justifyContent={"space-between"}
        >
          <Box>
            <Typography
              color={theme.palette.secondary.main}
              mb={1}
              mt={2}
              ml={4}
              variant="h6"
            >
              Revenue Generated
            </Typography>
            <Typography variant="body2" ml={4}>
              $59,342.32
            </Typography>
          </Box>
          <Box>
            <IconButton sx={{ mr: 3 }}>
              <DownloadOutlined />
            </IconButton>
          </Box>
        </Stack>

        <LineComponent isDashboard={true} />
      </Paper>

      <Box
        sx={{
          maxHeight: 355,
          overflowY: "auto",
          borderRadius: 1.4,
        }}
        minWidth={{ sx: "300px", lg: "500px" }}
        flexGrow={{ xs: 1, md: 0 }}
      >
        <Paper>
          <Typography
            color={theme.palette.secondary.main}
            fontWeight={"bold"}
            p={1.2}
            variant="h6"
          >
            Recent Transactions
          </Typography>
        </Paper>
        {Transactions.map((item) => {
          return (
            <Paper
              key={item.txId}
              sx={{
                mt: 0.4,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Box p={1.2}>
                <Typography variant="body1">{item.txId}</Typography>
                <Typography variant="body2">{item.user} </Typography>
              </Box>
              <Typography variant="body1">{item.date} </Typography>

              <Typography
                borderRadius={1.4}
                p={1}
                bgcolor={theme.palette.error.main}
                color={theme.palette.getContrastText(theme.palette.error.main)}
                variant="body2"
              >
                ${item.cost}
              </Typography>
            </Paper>
          );
        })}
      </Box>
    </Stack>
  );
}
