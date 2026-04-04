import * as React from "react";
import Button from "@mui/material/Button";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Person2OutlinedIcon from "@mui/icons-material/Person2Outlined";
import NotificationsOutlinedIcon from "@mui/icons-material/NotificationsOutlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import { useTheme } from "@mui/material/styles";

export default function Settings({ setMode }) {
  const theme = useTheme();
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <div style={{ marginLeft: "auto" }}>
      <Button
        color="inherit"
        id="basic-button"
        aria-controls={open ? "basic-menu" : undefined}
        aria-haspopup="true"
        aria-expanded={open ? "true" : undefined}
        onClick={handleClick}
      >
        <SettingsOutlinedIcon />
      </Button>
      <Menu
        id="basic-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        slotProps={{
          list: {
            "aria-labelledby": "basic-button",
          },
        }}
      >
        {theme.palette.mode === "light" ? (
          <MenuItem
            onClick={() => {
              handleClose();
              localStorage.setItem("mode", "dark");
              setMode("dark");
            }}
            color="inherit"
          >
            <LightModeOutlinedIcon />
          </MenuItem>
        ) : (
          <MenuItem
            sx={{ display: "flex", alignItems: "center" }}
            onClick={() => {
              handleClose();
              localStorage.setItem("mode", "light");
              setMode("light");
            }}
          >
            <DarkModeOutlinedIcon />
          </MenuItem>
        )}
        <MenuItem
          sx={{ display: "flex", alignItems: "center" }}
          onClick={handleClose}
        >
          <Person2OutlinedIcon sx={{ width: "100%" }} />
        </MenuItem>
        <MenuItem
          sx={{ display: "flex", alignItems: "center" }}
          onClick={handleClose}
        >
          <NotificationsOutlinedIcon sx={{ width: "100%" }} />
        </MenuItem>
      </Menu>
    </div>
  );
}
