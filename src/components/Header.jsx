import Box from "@mui/material/Box";
import { useTheme } from "@mui/material/styles";
import Typography from "@mui/material/Typography";

export default function Header({ title, info }) {
  const theme = useTheme();
  return (
    <Box>
      <Typography
        color={theme.palette.info.light}
        fontWeight={"bold"}
        variant="h5"
      >
        {title}
      </Typography>
      <Typography variant="body1">{info}</Typography>
    </Box>
  );
}
