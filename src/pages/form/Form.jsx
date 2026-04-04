import { Button, Stack } from "@mui/material";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import Snackbar from "@mui/material/Snackbar";
import TextField from "@mui/material/TextField";
import { useState } from "react";
import { useForm } from "react-hook-form";
import Header from "../../components/Header";

const regEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Form() {
  const [open, setOpen] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const handleClick = () => {
    setOpen(true);
  };

  const handleClose = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }

    setOpen(false);
  };

  const onSubmit = () => {
    handleClick();
  };

  return (
    <Box
      onSubmit={handleSubmit(onSubmit)}
      display={"flex"}
      flexDirection={"column"}
      gap={3}
      component="form"
      noValidate
      autoComplete="off"
    >
      <Header title="Form" info="Your Form Data" />
      <Stack sx={{ gap: 2 }} direction={"row"}>
        <TextField
          {...register("firstName", { required: true, minLength: 3 })}
          error={!!errors.firstName}
          helperText={errors.firstName ? "First name is required" : ""}
          sx={{ flex: 1 }}
          label="First Name"
          variant="filled"
        />
        <TextField
          {...register("lastName", { required: true, minLength: 3 })}
          error={!!errors.lastName}
          helperText={errors.lastName ? "Last name is required" : ""}
          sx={{ flex: 1 }}
          label="Last Name"
          variant="filled"
        />
      </Stack>

      <TextField
        {...register("email", {
          required: true,
          type: "email",
          pattern: regEmail,
        })}
        error={!!errors.email}
        helperText={errors.email ? "Email is required" : ""}
        label="Email"
        variant="filled"
      />
      <TextField
        {...register("contactNumber", {
          required: true,
          pattern: /^[0-9]{10}$/,
        })}
        error={!!errors.contactNumber}
        helperText={errors.contactNumber ? "Contact number is required" : ""}
        label="Contact Number"
        variant="filled"
      />
      <TextField
        {...register("address1", { required: true })}
        error={!!errors.address1}
        helperText={errors.address1 ? "Address 1 is required" : ""}
        label="Address 1"
        variant="filled"
      />
      <TextField
        {...register("address2", { required: true })}
        error={!!errors.address2}
        helperText={errors.address2 ? "Address 2 is required" : ""}
        label="Address 2"
        variant="filled"
      />

      <FormControl fullWidth>
        <InputLabel>Role</InputLabel>
        <Select variant="filled" label="Role" defaultValue={"User"}>
          {["Admin", "Manager", "User"].map((role) => (
            <MenuItem key={role} value={role}>
              {role}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
      <Box sx={{ textAlign: "right" }}>
        <Button
          type="submit"
          sx={{ textTransform: "capitalize" }}
          variant="contained"
        >
          Create New User
        </Button>

        <Snackbar
          anchorOrigin={{ vertical: "top", horizontal: "right" }}
          open={open}
          autoHideDuration={3000}
          onClose={handleClose}
        >
          <Alert severity="info" onClose={handleClose}>
            Account created successfully!
          </Alert>
        </Snackbar>
      </Box>
    </Box>
  );
}
