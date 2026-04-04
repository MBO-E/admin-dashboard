import { useTheme } from "@mui/material";
import Header from "../../components/Header";
import MyBarComponent from "./BarComponent";

export default function MyBar() {
  const theme = useTheme();
  return (
    <>
      <Header title="Bar" info="See The Progress Bar" />
      <MyBarComponent theme={theme} />
    </>
  );
}
