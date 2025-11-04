import React, { useState, useEffect, useCallback } from "react";
import {
  Paper,
  TextField,
  Box,
  Stack,
  Typography,
  Button,
  InputAdornment,
  IconButton,
  OutlinedInput,
  InputLabel,
  FormControl,
} from "@mui/material";
import { useFormik } from "formik";
import {
  AdmiProfileEditSchema,
  PrivacySetting_Schema,
} from "../../../schema/Schema";
import SingleImageDropZone from "./SingleImageDropzone";
import { useDropzone } from "react-dropzone";
import Cookies from "js-cookie";
import { useDispatch, useSelector } from "react-redux";
import {
  EditAdminPrivacySettingApi,
  EditAdminProfileApi,
} from "../../../store/Slice/GuestSlice/GuestDataTableSlice";
import { GetApiAdmin } from "../../../store/Slice/AdminProfileSlice/AdminSlice";
import { NavLink } from "react-router-dom";
import { MySwal } from "../../../Model/Alert/SuccessAlert";
import { LocalizationProvider, TimePicker } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";
import { styled } from "@mui/material/styles";
import FormGroup from "@mui/material/FormGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import Switch from "@mui/material/Switch";
import { Visibility, VisibilityOff } from "@mui/icons-material";

const PrivacySetting = () => {
  const { AdminData } = useSelector((state) => state.AdminStore);
  const [showPassword, setShowPassword] = useState([false, false, false]);
  const handleClickShowPassword = (index) => {
    setShowPassword((show) => {
      let _show = [...show];
      _show[index] = !_show[index];
      return _show;
    });
  };

  const id = Cookies.get("userid");
  const Token = Cookies.get("Token");
  const dispatch = useDispatch();

  const initialValues = {
    privacy: "",
    oldPassword: "",
    newPPassword: "",
    cNewPPassword: "",
  };

  const {
    errors,
    values,
    handleBlur,
    handleChange,
    handleSubmit,
    resetForm,
    touched,
    setValues,
  } = useFormik({
    initialValues,
    validationSchema: PrivacySetting_Schema,
    onSubmit: async (values) => {
      try {
        MySwal.fire({
          title: "Do you want to save the changes?",
          showDenyButton: true,
          showCancelButton: true,
          confirmButtonText: "Save",
          denyButtonText: `Don't save`,
        }).then(async (result) => {
          if (result.isConfirmed) {
            await dispatch(EditAdminPrivacySettingApi({ Token, values, id }));
            resetForm();
            await dispatch(GetApiAdmin({ Token, id }));
          } else if (result.isDenied) {
            MySwal.fire("Changes are not saved", "", "info");
          }
        });
      } catch (error) {
        console.error("error", error);
        return error;
      }
    },
  });

  useEffect(() => {
    if (AdminData) {
      setValues((prevValues) => ({
        ...prevValues,
        privacy: AdminData?.privacy || false,
      }));
    }
  }, [AdminData]);

  const IOSSwitch = styled((props) => (
    <Switch
      focusVisibleClassName=".Mui-focusVisible"
      disableRipple
      {...props}
    />
  ))(({ theme }) => ({
    width: 42,
    height: 26,
    padding: 0,
    "& .MuiSwitch-switchBase": {
      padding: 0,
      margin: 2,
      transitionDuration: "300ms",
      "&.Mui-checked": {
        transform: "translateX(16px)",
        color: "#fff",
        "& + .MuiSwitch-track": {
          backgroundColor: "#0066cc",
          opacity: 1,
          border: 0,
          ...theme.applyStyles("dark", {
            backgroundColor: "#0066cc",
          }),
        },
        "&.Mui-disabled + .MuiSwitch-track": {
          opacity: 0.5,
        },
      },
      "&.Mui-focusVisible .MuiSwitch-thumb": {
        color: "#0066cc",
        border: "6px solid #fff",
      },
      "&.Mui-disabled .MuiSwitch-thumb": {
        color: theme.palette.grey[100],
        ...theme.applyStyles("dark", {
          color: theme.palette.grey[600],
        }),
      },
      "&.Mui-disabled + .MuiSwitch-track": {
        opacity: 0.7,
        ...theme.applyStyles("dark", {
          opacity: 0.3,
        }),
      },
    },
    "& .MuiSwitch-thumb": {
      boxSizing: "border-box",
      width: 22,
      height: 22,
    },
    "& .MuiSwitch-track": {
      borderRadius: 26 / 2,
      backgroundColor: "#E9E9EA",
      opacity: 1,
      transition: theme.transitions.create(["background-color"], {
        duration: 500,
      }),
      ...theme.applyStyles("dark", {
        backgroundColor: "#39393D",
      }),
    },
  }));

  return (
    <Box sx={{ padding: "20px", width: "100%" }}>
      <Paper sx={{ mt: -2, paddingX: "20px", paddingY: "10px" }}>
        <Typography variant="h5" mb={2}>
          Privacy Setting
        </Typography>
        <form onSubmit={handleSubmit}>
          <Box display={"flex"} flexDirection={"column"} gap={1}>
            <Stack direction={"row"}>
              <FormGroup>
                <FormControlLabel
                  control={
                    <IOSSwitch
                      sx={{ m: 1 }}
                      defaultChecked
                      name="privacy"
                      checked={Boolean(values.privacy)}
                      onChange={handleChange}
                    />
                  }
                  label="Privacy"
                />
              </FormGroup>
            </Stack>

            {Boolean(values.privacy) && (
              <Stack direction={"column"} spacing={2}>
                <Stack direction={"row"} spacing={2}>
                  <FormControl sx={{ width: "100%" }} variant="outlined">
                    <InputLabel htmlFor="outlined-adornment-password">
                      Old Password
                    </InputLabel>
                    <OutlinedInput
                      id="outlined-adornment-password"
                      type={showPassword[0] ? "text" : "password"}
                      endAdornment={
                        <InputAdornment position="end">
                          <IconButton
                            aria-label="toggle password visibility"
                            onClick={() => handleClickShowPassword(0)}
                            edge="end"
                          >
                            {showPassword[0] ? (
                              <VisibilityOff />
                            ) : (
                              <Visibility />
                            )}
                          </IconButton>
                        </InputAdornment>
                      }
                      size="small"
                      label="Old Password"
                      name="oldPassword"
                      value={values.oldPassword}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.oldPassword && errors.oldPassword}
                    />
                    {touched.oldPassword && errors.oldPassword && (
                      <Typography variant="caption" color="error">
                        {errors.oldPassword}
                      </Typography>
                    )}
                  </FormControl>
                </Stack>

                <Stack direction={"row"} spacing={2}>
                  <FormControl sx={{ width: "100%" }} variant="outlined">
                    <InputLabel htmlFor="outlined-adornment-password">
                      New Password
                    </InputLabel>
                    <OutlinedInput
                      id="outlined-adornment-password"
                      type={showPassword[1] ? "text" : "password"}
                      endAdornment={
                        <InputAdornment position="end">
                          <IconButton
                            aria-label="toggle password visibility"
                            onClick={() => handleClickShowPassword(1)}
                            edge="end"
                          >
                            {showPassword[1] ? (
                              <VisibilityOff />
                            ) : (
                              <Visibility />
                            )}
                          </IconButton>
                        </InputAdornment>
                      }
                      size="small"
                      label="New Password"
                      name="newPPassword"
                      value={values.newPPassword}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.newPPassword && errors.newPPassword}
                    />
                    {touched.newPPassword && errors.newPPassword && (
                      <Typography variant="caption" color="error">
                        {errors.newPPassword}
                      </Typography>
                    )}
                  </FormControl>
                </Stack>

                <Stack direction={"row"} spacing={2}>
                  <FormControl sx={{ width: "100%" }} variant="outlined">
                    <InputLabel htmlFor="outlined-adornment-password">
                      Confirm New Password
                    </InputLabel>
                    <OutlinedInput
                      id="outlined-adornment-password"
                      type={showPassword[2] ? "text" : "password"}
                      endAdornment={
                        <InputAdornment position="end">
                          <IconButton
                            aria-label="toggle password visibility"
                            onClick={() => handleClickShowPassword(2)}
                            edge="end"
                          >
                            {showPassword[2] ? (
                              <VisibilityOff />
                            ) : (
                              <Visibility />
                            )}
                          </IconButton>
                        </InputAdornment>
                      }
                      size="small"
                      label="Confirm New Password"
                      name="cNewPPassword"
                      value={values.cNewPPassword}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.cNewPPassword && errors.cNewPPassword}
                    />
                    {touched.cNewPPassword && errors.cNewPPassword && (
                      <Typography variant="caption" color="error">
                        {errors.cNewPPassword}
                      </Typography>
                    )}
                  </FormControl>
                </Stack>
              </Stack>
            )}

            <Stack
              direction={"row"}
              spacing={4}
              mt={2}
              display={"flex"}
              justifyContent={"center"}
            >
              <Button variant="contained" color="success" type="submit">
                Submit
              </Button>
              <NavLink to={"/"}>
                <Button variant="contained" color="error" type="button">
                  Cancel
                </Button>
              </NavLink>
            </Stack>
          </Box>
        </form>
      </Paper>
    </Box>
  );
};

export default PrivacySetting;
