import React, {
  useState,
  useCallback,
  useEffect,
  useMemo,
  useRef,
} from "react";
import Box from "@mui/material/Box";
import { AutoComplete as BaseAutoComplete } from "primereact/autocomplete";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import axios from "axios";
import { styled } from "@mui/system";
import { Modal as BaseModal } from "@mui/base/Modal";
import Fade from "@mui/material/Fade";
import Fuse from "fuse.js";
import {
  Alert,
  Autocomplete,
  Avatar,
  Checkbox,
  Divider,
  FormControlLabel,
  FormLabel,
  IconButton,
  Radio,
  RadioGroup,
  Snackbar,
  Step,
  StepLabel,
  Stepper,
  Tooltip,
  useMediaQuery,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { Stack, TextField } from "@mui/material";
import { useDropzone } from "react-dropzone";
import SingleImageDropZone, {
  FileUploadDropZone,
} from "../Components/Admin/AdminProfile/SingleImageDropzone";
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
import { DateTimePicker } from "@mui/x-date-pickers";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import CancelTwoToneIcon from "@mui/icons-material/CancelTwoTone";
import Select from "@mui/material/Select";
import SimpleDialog from "../Components/Admin/Other/Guest/Webcam/webcam";
import { useFormik } from "formik";
import dayjs from "dayjs";
import {
  CompanySchema,
  ExpenseSchema,
  FoodCategorySchema,
  addBookingSchema,
  editBillingSchema,
  editBookingSchema,
  fileUploadSchema,
} from "../schema/Schema";
import { FoodItemSchema } from "../schema/Schema";
import { useDispatch, useSelector } from "react-redux";
import {
  GetFoodApi,
  PostBulkFoodApi,
  PostFoodApi,
  PutFoodApi,
} from "../store/Slice/FoodSlice/FoodSlice";
import {
  PostCategoryApi,
  PutCategoryApi,
  GetCategoryApi,
  PostBulkCategoryApi,
} from "../store/Slice/FoodCategorySlice/FoodCategorySlice";
import Cookies from "js-cookie";
import {
  PostBookingAPI,
  PutBookingAPI,
} from "../store/Slice/Booking/BookingSlice";
import {
  GetAllGuestData,
  PostBulkGuestData,
} from "../store/Slice/GuestSlice/GuestDataTableSlice";
import { MySwal } from "./Alert/SuccessAlert";
import {
  AddBulkRoomApi,
  GetRoomApi,
} from "../store/Slice/RoomsSlice/RoomSlice";
import { Get_ReservationApi_BYID } from "../store/Slice/ReservationSlice/ReservationSlice";
import { GetAllBookingRecord } from "../store/Slice/BookingRecordSlice/BookingRecordSlice";
import {
  GetExpenseApi,
  PostExpenseApi,
  PutExpenseApi,
  PostBulkExpenseData,
} from "../store/Slice/ExpenseSlice/ExpenseSlice";
import { LazyLoadImage } from "react-lazy-load-image-component";
import { useDebounce } from "../Components/hooks/useDebounce";
import {
  GetCompanyApi,
  PostBulkCompanyApi,
  PostCompanyApi,
  PutCompanyApi,
} from "../store/Slice/CompanySlice/CompanySlice";
import {
  Edit_Bill,
  GetAllBilling,
} from "../store/Slice/BillingSlice/BillingSlice";
import { convertFieldResponseIntoMuiTextFieldProps } from "@mui/x-date-pickers/internals";
const Base_url = process.env.REACT_APP_API_URL + "/check/itemcode/fooditems";

const numberInputOnWheelPreventChange = (e) => {
  // Prevent the input value change
  e.target.blur();

  // Refocus immediately, on the next tick (after the current function is done)
  setTimeout(() => {
    e.target.focus();
  }, 0);
};

export default function AddItem({ handleClose, handleCategoryOpen, open }) {
  const IsMobile = useMediaQuery("(min-width:600px)");
  const Token = Cookies.get("Token");
  const dispatch = useDispatch();
  // const { FoodCategoryData } = useSelector((state) => state.FoodCategoryStore);

  // useEffect(() => {
  //   const FetchData = async () => {
  //     try {
  //       await dispatch(GetCategoryApi({ Token }));
  //     } catch (error) {
  //       console.error("error", error);
  //       return error;
  //     }
  //   };
  //   FetchData();
  // }, [dispatch, Token]);

  const initialValues = {
    item_name: "",
    price: "",
    // tax_type: "",
    // item_code: "",
    // category_id: "",
    // images: null,
  };
  const {
    errors,
    values,
    handleBlur,
    handleChange,
    handleSubmit,
    touched,
    setFieldValue,
    setFieldError,
  } = useFormik({
    initialValues,
    validationSchema: FoodItemSchema,
    onSubmit: async (values) => {
      try {
        // values.images = image.file;
        const formdata = new FormData();
        Object.entries(values).forEach(([key, val]) => {
          formdata.append(key, val); // Include the file name
        });

        await dispatch(PostFoodApi({ Token, formdata }));
        await dispatch(GetFoodApi({ Token }));
      } catch (error) {
        console.error("error", error);
        return error;
      }
      handleClose();
    },
  });

  // const [image, setImage] = useState(null);

  // const onDrop = useCallback((acceptedFiles, rejectedFiles) => {
  //   if (acceptedFiles.length) {
  //     const file = acceptedFiles[0];
  //     const preview = URL.createObjectURL(file);
  //     setImage({ file, preview });
  //   }

  //   if (rejectedFiles.length) {
  //     // Handle rejected files if needed
  //   }
  // }, []);

  // const { getRootProps, getInputProps, isDragActive } = useDropzone({
  //   onDrop,
  //   accept: {
  //     "image/*": [],
  //   }, // Accept any image file
  //   maxFiles: 1, // Limit to only one file
  // });

  // useEffect(() => {
  //   setFieldValue("images", image);
  // }, [image]);

  // const [status, setStatus] = useState(true);
  // const [message, setMessage] = useState("");
  // const [itemCode, setItemCode] = useState("");

  // const handleItemCodeChange = async (e) => {
  //   handleChange(e);
  //   setItemCode(() => e.target.value);
  //   setStatus(() => true);
  //   setMessage(() => "");
  // };

  // let debounceItemCode = useDebounce(itemCode, 500);

  // useEffect(() => {
  //   const headers = {
  //     "Content-type": "application/json",
  //     Authorization: `Bearer ${Token}`,
  //   };
  //   axios
  //     .post(Base_url, { item_code: debounceItemCode }, { headers })
  //     .then((response) => {
  //       if (response.data.status === true) {
  //         setStatus(true);
  //         setMessage(response.data.message);
  //       }
  //     })
  //     .catch((error) => {
  //       setStatus(false);
  //       setMessage(error.response.data.message);
  //       console.error("error", error);
  //     });
  // }, [debounceItemCode]);

  const [initValidation, setInitValidation] = useState(false);

  useEffect(() => {
    // Scroll and focus on the first field with an error
    if (initValidation && Object.keys(errors).length > 0) {
      const errorField = document.querySelector('[data-has-error="true"]');
      if (errorField) {
        errorField.scrollIntoView({ behavior: "smooth" });
        errorField.focus();
        setInitValidation(false);
      }
    }
  }, [errors, initValidation]);

  return (
    <div>
      <Modal
        aria-labelledby="transition-modal-title"
        aria-describedby="transition-modal-description"
        open={open}
        onClose={(event, reason) => {
          if (reason !== "backdropClick") {
            handleClose();
          }
        }}
        closeAfterTransition
        slots={{ backdrop: StyledBackdrop }}
      >
        <Fade in={open}>
          <ModalContent sx={style}>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: IsMobile ? 2 : 20,
                // height: "600px",
                overflow: "auto",
                "::-webkit-scrollbar": {
                  width: "0px",
                },
              }}
            >
              <Typography
                variant="h6"
                sx={{ textAlign: "center", textTransform: "capitalize" }}
              >
                Add Item
              </Typography>
              <form
                onSubmit={(e) => {
                  setInitValidation(true);
                  handleSubmit(e);
                }}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: IsMobile ? 2 : 1,
                }}
              >
                <Stack direction={"column"} spacing={2} sx={{ marginTop: 1 }}>
                  {/* <Stack
                    direction={"row"}
                    spacing={2}
                    sx={{ marginTop: 1 }}
                    justifyContent={"center"}
                    alignContent={"start"}
                    alignItems={"start"}
                  >
                    <FormControl
                      fullWidth
                      error={touched.category_id && errors.category_id}
                      helperText={touched.category_id && errors.category_id}
                    >
                      <InputLabel id="demo-simple-select-label">
                        Category
                      </InputLabel>
                      <Select
                        data-has-error={!!errors.category_id} // Add this line
                        labelId="demo-simple-select-label"
                        id="demo-simple-select"
                        label="category_id"
                        name="category_id"
                        onChange={handleChange}
                        onBlur={handleBlur}
                        value={values.category_id}
                      >
                        {FoodCategoryData &&
                          FoodCategoryData.length > 0 &&
                          FoodCategoryData.map((item, index) => (
                            <MenuItem key={index} value={item.id}>
                              {item.name}
                            </MenuItem>
                          ))}
                      </Select>
                      {touched.category_id && errors.category_id && (
                        <Typography
                          variant="caption"
                          color={"error"}
                          style={{
                            marginTop: "3px",
                            marginLeft: "14px",
                            marginRight: "14px",
                            marginBottom: "0px",
                          }}
                        >
                          {errors.category_id}
                        </Typography>
                      )}
                    </FormControl>
                    <Avatar sx={{ background: "#EA82A6" }}>
                      <Tooltip title="Add Category">
                        <IconButton onClick={handleCategoryOpen}>
                          <AddIcon sx={{ color: "#fff" }} />
                        </IconButton>
                      </Tooltip>
                    </Avatar>
                  </Stack>
                  <TextField
                    label="Code"
                    variant="outlined"
                    size="small"
                    name="item_code"
                    type="text"
                    sx={{ width: "100%" }}
                    value={values.item_code}
                    onChange={handleItemCodeChange}
                    onBlur={handleBlur}
                    data-has-error={!!errors.item_code} // Add this line
                    error={touched.item_code && errors.item_code}
                    helperText={touched.item_code && errors.item_code}
                  />
                  {status === false && (
                    <Typography
                      variant="caption"
                      color={"error"}
                      style={{
                        marginTop: "3px",
                        marginLeft: "14px",
                        marginRight: "14px",
                        marginBottom: "0px",
                      }}
                    >
                      {message}
                    </Typography>
                  )} */}

                  <TextField
                    label={
                      <>
                        Name{" "}
                        <Typography
                          variant="h6"
                          color="error"
                          display={"inline"}
                        >
                          *
                        </Typography>
                      </>
                    }
                    variant="outlined"
                    size="small"
                    name="item_name"
                    type="text"
                    sx={{
                      width: "100%",
                      "& .MuiFormLabel-root": {
                        fontSize: "16px",
                      },
                    }}
                    value={values.item_name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    data-has-error={!!errors.item_name} // Add this line
                    error={touched.item_name && errors.item_name}
                    helperText={touched.item_name && errors.item_name}
                  />

                  <TextField
                    label={
                      <>
                        Price{" "}
                        <Typography
                          variant="h6"
                          color="error"
                          display={"inline"}
                        >
                          *
                        </Typography>
                      </>
                    }
                    variant="outlined"
                    size="small"
                    name="price"
                    type="number"
                    onWheel={numberInputOnWheelPreventChange}
                    sx={{
                      width: "100%",
                      "& .MuiFormLabel-root": {
                        fontSize: "16px",
                      },
                    }}
                    value={values.price}
                    data-has-error={!!errors.price} // Add this line
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={touched.price && errors.price}
                    helperText={touched.price && errors.price}
                  />

                  {/* <FormControl
                    fullWidth
                    error={touched.tax_type && errors.tax_type}
                    helperText={touched.tax_type && errors.tax_type}
                  >
                    <InputLabel id="demo-simple-select-label">
                      Tax Type
                    </InputLabel>
                    <Select
                      labelId="demo-simple-select-label"
                      id="demo-simple-select"
                      label="tax_type"
                      name="tax_type"
                      value={values.tax_type}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    >
                      <MenuItem value={"INCLUDE"}>INCLUDE</MenuItem>
                      <MenuItem value={"EXCLUDE"}>EXCLUDE</MenuItem>
                      <MenuItem value={"NONE"}>NONE</MenuItem>
                    </Select>
                  </FormControl>
                  {touched.tax_type && errors.tax_type && (
                    <Typography
                      variant="caption"
                      color={"error"}
                      style={{
                        marginTop: "3px",
                        marginLeft: "14px",
                        marginRight: "14px",
                        marginBottom: "0px",
                      }}
                    >
                      {errors.tax_type}
                    </Typography>
                  )} */}

                  {/* <SingleImageDropZone
                    getRootProps={getRootProps}
                    getInputProps={getInputProps}
                    isDragActive={isDragActive}
                    images={image}
                    uploadType={"FOOD"}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                  {touched.images && errors.images && (
                    <Typography
                      variant="caption"
                      color={"error"}
                      style={{
                        marginTop: "3px",
                        marginLeft: "14px",
                        marginRight: "14px",
                        marginBottom: "0px",
                      }}
                    >
                      {errors.images}
                    </Typography>
                  )} */}
                </Stack>

                <div
                  style={{
                    marginTop: "10px",
                    display: "flex",
                    flexDirection: "row",
                    gap: 5,
                    justifyContent: "center",
                  }}
                >
                  <Button
                    variant={"contained"}
                    type="submit"
                    color="success"
                    // disabled={status === false}
                  >
                    submit
                  </Button>
                  <Button
                    type="button"
                    variant="contained"
                    color="error"
                    onClick={handleClose}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </Box>
          </ModalContent>
        </Fade>
      </Modal>
    </div>
  );
}

export function EditItem({ handleClose, open, data }) {
  const IsMobile = useMediaQuery("(min-width:600px)");
  const dispatch = useDispatch();
  const Token = Cookies.get("Token");
  // const { FoodCategoryData } = useSelector((state) => state.FoodCategoryStore);
  const { id } = data;

  // useEffect(() => {
  //   const FetchData = async () => {
  //     try {
  //       await dispatch(GetCategoryApi({ Token }));
  //     } catch (error) {
  //       console.error("error", error);
  //       return error;
  //     }
  //   };
  //   FetchData();
  // }, [dispatch, Token]);

  // const [image, setImage] = useState(() => data.images || null);

  // const onDrop = useCallback((acceptedFiles, rejectedFiles) => {
  //   if (acceptedFiles.length) {
  //     const file = acceptedFiles[0];
  //     const preview = URL.createObjectURL(file);
  //     setImage({ file, preview });
  //   }

  //   if (rejectedFiles.length) {
  //     // Handle rejected files if needed
  //   }
  // }, []);

  // const { getRootProps, getInputProps, isDragActive } = useDropzone({
  //   onDrop,
  //   accept: {
  //     "image/*": [],
  //   }, // Accept any image file
  //   maxFiles: 1, // Limit to only one file
  // });

  const initialValues = {
    item_name: "",
    price: "",
    // tax_type: "",
    // item_code: "",
    // category_id: "",
    // images: null,
  };
  const {
    errors,
    values,
    handleBlur,
    handleChange,
    handleSubmit,
    touched,
    setFieldValue,
    setValues,
    setFieldError,
  } = useFormik({
    initialValues,
    validationSchema: FoodItemSchema,
    onSubmit: async (values) => {
      try {
        // values.images = image.file ? image.file : values.images;
        MySwal.fire({
          title: "Do you want to save the changes?",
          showDenyButton: true,
          showCancelButton: true,
          confirmButtonText: "Save",
          denyButtonText: `Don't save`,
        }).then(async (result) => {
          if (result.isConfirmed) {
            // values.images = image.file;
            const formdata = new FormData();
            Object.entries(values).forEach(([key, val]) => {
              formdata.append(key, val); // Include the file name
            });
            await dispatch(PutFoodApi({ Token, formdata, id }));
            await dispatch(GetFoodApi({ Token }));
          } else if (result.isDenied) {
            MySwal.fire("Changes are not saved", "", "info");
          }
        });
      } catch (error) {
        console.error("error", error);
        return error;
      }

      handleClose();
    },
  });

  useEffect(() => {
    setValues({
      ...values,
      item_name: data.item_name ? data.item_name : "",
      price: data.price ? data.price : "",
      // tax_type: data.tax_type ? data.tax_type : "",
      // item_code: data.item_code ? data.item_code : "",
      // category_id: data.category_id ? data.category_id : "",
      // images: data.images ? data.images : "",
    });
  }, [data]);

  // useEffect(() => {
  //   setImage(data.images || null);
  // }, [data]);

  // useEffect(() => {
  //   setFieldValue("images", image);
  // }, [image]);

  // const [status, setStatus] = useState(true);
  // const [message, setMessage] = useState("");
  // const [itemCode, setItemCode] = useState("");

  // const handleItemCodeChange = async (e) => {
  //   handleChange(e);
  //   setItemCode(() => e.target.value);
  //   setStatus(() => true);
  //   setMessage(() => "");
  // };

  // let debounceItemCode = useDebounce(itemCode, 500);

  const [initValidation, setInitValidation] = useState(false);

  // useEffect(() => {
  //   const headers = {
  //     "Content-type": "application/json",
  //     Authorization: `Bearer ${Token}`,
  //   };
  //   axios
  //     .post(Base_url, { item_code: debounceItemCode, item_id: id }, { headers })
  //     .then((response) => {
  //       if (response.data.status === true) {
  //         setStatus(true);
  //         setMessage(response.data.message);
  //       }
  //     })
  //     .catch((error) => {
  //       setStatus(false);
  //       setMessage(error.response.data.message);
  //       console.error("error", error);
  //     });
  // }, [debounceItemCode]);

  useEffect(() => {
    // Scroll and focus on the first field with an error
    if (initValidation && Object.keys(errors).length > 0) {
      const errorField = document.querySelector('[data-has-error="true"]');
      if (errorField) {
        errorField.scrollIntoView({ behavior: "smooth" });
        errorField.focus();
        setInitValidation(false);
      }
    }
  }, [errors, initValidation]);

  return (
    <div>
      <Modal
        aria-labelledby="transition-modal-title"
        aria-describedby="transition-modal-description"
        open={open}
        onClose={(event, reason) => {
          if (reason !== "backdropClick") {
            handleClose();
          }
        }}
        closeAfterTransition
        slots={{ backdrop: StyledBackdrop }}
      >
        <Fade in={open}>
          <ModalContent sx={style}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: IsMobile ? 30 : 20,
              }}
            >
              <Typography
                variant="h6"
                sx={{ textAlign: "center", textTransform: "capitalize" }}
              >
                Edit Food Items
              </Typography>
              <form
                onSubmit={(e) => {
                  setInitValidation(true);
                  handleSubmit(e);
                }}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: IsMobile ? 2 : 1,
                }}
              >
                <Stack direction={"column"} spacing={2} sx={{ marginTop: 1 }}>
                  {/* <FormControl
                    fullWidth
                    error={touched.category_id && errors.category_id}
                    helperText={touched.category_id && errors.category_id}
                  >
                    <InputLabel id="demo-simple-select-label">
                      Category
                    </InputLabel>
                    <Select
                      labelId="demo-simple-select-label"
                      id="demo-simple-select"
                      label="category_id"
                      name="category_id"
                      value={values.category_id}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      data-has-error={!!errors.category_id} // Add this line
                    >
                      {FoodCategoryData &&
                        FoodCategoryData.length > 0 &&
                        FoodCategoryData.map((item, index) => (
                          <MenuItem key={index} value={item.id}>
                            {item.name}
                          </MenuItem>
                        ))}
                    </Select>
                  </FormControl>
                  {touched.category_id && errors.category_id && (
                    <Typography
                      variant="caption"
                      color={"error"}
                      style={{
                        marginTop: "3px",
                        marginLeft: "14px",
                        marginRight: "14px",
                        marginBottom: "0px",
                      }}
                    >
                      {errors.category_id}
                    </Typography>
                  )}

                  <TextField
                    label="Code"
                    variant="outlined"
                    size="small"
                    name="item_code"
                    type="text"
                    sx={{ width: "100%" }}
                    value={values.item_code}
                    data-has-error={!!errors.item_code} // Add this line
                    onChange={handleItemCodeChange}
                    onBlur={handleBlur}
                    error={touched.item_code && errors.item_code}
                    helperText={touched.item_code && errors.item_code}
                  />
                  {status === false && (
                    <Typography
                      variant="caption"
                      color={"error"}
                      style={{
                        marginTop: "3px",
                        marginLeft: "14px",
                        marginRight: "14px",
                        marginBottom: "0px",
                      }}
                    >
                      {message}
                    </Typography>
                  )} */}

                  <TextField
                    label={
                      <>
                        Name{" "}
                        <Typography
                          variant="h6"
                          color="error"
                          display={"inline"}
                        >
                          *
                        </Typography>
                      </>
                    }
                    variant="outlined"
                    size="small"
                    name="item_name"
                    type="text"
                    sx={{
                      width: "100%",
                      "& .MuiFormLabel-root": {
                        fontSize: "16px",
                      },
                    }}
                    value={values.item_name}
                    data-has-error={!!errors.item_name} // Add this line
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={touched.item_name && errors.item_name}
                    helperText={touched.item_name && errors.item_name}
                  />

                  <TextField
                    label={
                      <>
                        Price{" "}
                        <Typography
                          variant="h6"
                          color="error"
                          display={"inline"}
                        >
                          *
                        </Typography>
                      </>
                    }
                    variant="outlined"
                    size="small"
                    name="price"
                    type="text"
                    sx={{
                      width: "100%",
                      "& .MuiFormLabel-root": {
                        fontSize: "16px",
                      },
                    }}
                    value={values.price}
                    data-has-error={!!errors.price} // Add this line
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={touched.price && errors.price}
                    helperText={touched.price && errors.price}
                  />

                  {/* <FormControl
                    fullWidth
                    error={touched.tax_type && errors.tax_type}
                    helperText={touched.tax_type && errors.tax_type}
                  >
                    <InputLabel id="demo-simple-select-label">
                      Tax Type
                    </InputLabel>
                    <Select
                      labelId="demo-simple-select-label"
                      id="demo-simple-select"
                      label="tax_type"
                      value={values.tax_type}
                      name="tax_type"
                      onChange={handleChange}
                      onBlur={handleBlur}
                    >
                      <MenuItem value={"INCLUDE"}>INCLUDE</MenuItem>
                      <MenuItem value={"EXCLUDE"}>EXCLUDE</MenuItem>
                      <MenuItem value={"NONE"}>NONE</MenuItem>
                    </Select>
                  </FormControl>
                  {touched.tax_type && errors.tax_type && (
                    <Typography
                      variant="caption"
                      color={"error"}
                      style={{
                        marginTop: "3px",
                        marginLeft: "14px",
                        marginRight: "14px",
                        marginBottom: "0px",
                      }}
                    >
                      {errors.tax_type}
                    </Typography>
                  )} */}

                  {/* <SingleImageDropZone
                    getRootProps={getRootProps}
                    getInputProps={getInputProps}
                    isDragActive={isDragActive}
                    images={image}
                    uploadType={"FOOD"}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                  {touched.images && errors.images && (
                    <Typography
                      variant="caption"
                      color={"error"}
                      style={{
                        marginTop: "3px",
                        marginLeft: "14px",
                        marginRight: "14px",
                        marginBottom: "0px",
                      }}
                    >
                      {errors.images}
                    </Typography>
                   )} */}
                </Stack>

                <div
                  style={{
                    marginTop: "10px",
                    display: "flex",
                    flexDirection: "row",
                    gap: 5,
                    justifyContent: "center",
                  }}
                >
                  <Button
                    variant={"contained"}
                    type="submit"
                    color="success"
                    // disabled={status === false}
                  >
                    submit
                  </Button>
                  <Button
                    type="button"
                    variant="contained"
                    color="error"
                    onClick={handleClose}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </div>
          </ModalContent>
        </Fade>
      </Modal>
    </div>
  );
}

// Add Booking Model

export function AddBookingModel({
  open,
  RoomNo,
  handleBookingModelclose,
  filterDate,
  setfilterDate,
}) {
  const IsMobile = useMediaQuery("(min-width:600px)");
  const dispatch = useDispatch();
  const Token = Cookies.get("Token");
  const userId = Cookies.get("userid");
  let checkOut = Cookies.get("checkout");
  const { id, perdayprice, title, tax_type } = RoomNo;
  const { GuestDatatableData } = useSelector((state) => state.UserStore);
  const { CompanyData } = useSelector((state) => state.CompanyStore);
  const [record, setrecord] = useState([]);
  const [status, setStatus] = useState(true);
  const [message, setMessage] = useState("");
  useEffect(() => {
    const FetchData = async () => {
      try {
        await dispatch(GetAllGuestData({ Token }));
        await dispatch(GetCompanyApi({ Token }));
      } catch (error) {
        console.error("error", error);
        return error;
      }
    };
    FetchData();
  }, [Token, dispatch]);

  const datawithSerialNumber = useMemo(
    () =>
      GuestDatatableData.map((item, index) => ({
        ...item,
        serialNumber: index + 1,
      })),
    [GuestDatatableData]
  );

  const RemoveAdminData = useMemo(
    () => datawithSerialNumber.filter((val) => val.id !== userId),
    [datawithSerialNumber, userId]
  );

  useEffect(() => {
    setrecord(RemoveAdminData);
  }, [RemoveAdminData]);

  const [selectedvalue, setselectedvalue] = useState([[]]);
  const [displayValue, setDisplayValue] = useState([[]]);

  const initialValues = {
    persons: [
      {
        user_id: null,
        fullname: "",
        email: "",
        phone_number: "",
        address: "",
        gender: "",
        nationality: "",
        company_id: "",
        company_name: "",
        company_gst: "",
        mode_of_transport: "",
        purpose_of_visit: "",
        arrived_from: "",
        destination: "",
        document: "",
        document_images: [],
      },
    ],
    booking_date: dayjs(new Date()),
    payment_type: "",
    check_in: null,
    check_out: null,
    total_days: null,
    gst_status: true,
    perdayprice: "",
    total_price: "",
    remaining_amount: "",
    payment_status: "UNPAID",
    adv_payment: 0,
    cgst: "",
    sgst: "",
    igst: "",
    taxable_price: "",
    discount: 0,
  };

  const {
    values,
    errors,
    handleBlur,
    handleChange,
    handleSubmit,
    setFieldValue,
    touched,
    setValues,
    setFieldError,
  } = useFormik({
    initialValues,
    validationSchema: addBookingSchema,
    onSubmit: async (values) => {
      try {
        handleBookingModelclose();
        let persons = values.persons.map((item, i) => {
          if (item.user_id === null) {
            delete item.user_id;
          }
          return { ...item };
        });

        values.persons = [...persons];

        const formdata = new FormData();
        Object.entries(values).forEach(([key, val]) => {
          if (key === "persons") {
            val.forEach((item, index) => {
              if (item?.user_id) {
                formdata.append(`persons[${index}][user_id]`, item?.user_id);
              }
              if (item?.company_id) {
                formdata.append(
                  `persons[${index}][company_id]`,
                  item?.company_id
                );
              }
              formdata.append(`persons[${index}][fullname]`, item?.fullname);
              formdata.append(`persons[${index}][email]`, item?.email);
              formdata.append(
                `persons[${index}][phone_number]`,
                item?.phone_number
              );
              formdata.append(`persons[${index}][address]`, item?.address);
              formdata.append(`persons[${index}][gender]`, item?.gender);
              formdata.append(`persons[${index}][document]`, item?.document);
              formdata.append(
                `persons[${index}][nationality]`,
                item?.nationality
              );
              formdata.append(
                `persons[${index}][company_name]`,
                item?.company_name
              );
              formdata.append(
                `persons[${index}][company_gst]`,
                item?.company_gst
              );
              formdata.append(
                `persons[${index}][mode_of_transport]`,
                item?.mode_of_transport
              );
              formdata.append(
                `persons[${index}][arrived_from]`,
                item?.arrived_from
              );
              formdata.append(
                `persons[${index}][destination]`,
                item?.destination
              );
              formdata.append(
                `persons[${index}][purpose_of_visit]`,
                item?.purpose_of_visit
              );

              item.document_images.forEach((ele, i) => {
                formdata.append(
                  `persons[${index}][document_images][${i}]`,
                  ele
                );
              });
            });
          } else {
            formdata.append(key, val); // Include the file name
          }
        });

        await dispatch(PostBookingAPI({ formdata, Token, id }));

        let checkIn = new Date(values?.check_in);
        let checkOut = new Date(values?.check_out);

        let data = {
          check_in: checkIn,
          check_out: checkOut,
        };
        setfilterDate(data);
        data = {
          check_in: checkIn.toISOString(),
          check_out: checkOut.toISOString(),
        };
        await dispatch(GetRoomApi({ Token, data }));
      } catch (error) {
        console.error("error", error);
        return error;
      }
    },
  });

  const [initValidation, setInitValidation] = useState(false);

  useEffect(() => {
    // Scroll and focus on the first field with an error
    if (initValidation && Object.keys(errors).length > 0) {
      const errorField = document.querySelector('[data-has-error="true"]');
      if (errorField) {
        errorField.scrollIntoView({ behavior: "smooth" });
        errorField.focus();
        setInitValidation(false);
      }
    }
  }, [errors, initValidation]);

  const AddField = () => {
    setFieldValue("persons", [
      ...values.persons,
      {
        user_id: null,
        fullname: "",
        email: "",
        phone_number: "",
        address: "",
        gender: "",
        nationality: "",
        company_id: "",
        company_name: "",
        company_gst: "",
        mode_of_transport: "",
        purpose_of_visit: "",
        arrived_from: "",
        destination: "",
        document: "",
        document_images: [],
      },
    ]);
    setselectedvalue((prev) => [...prev, []]);
    setDisplayValue((prev) => [...prev, []]);
  };

  const removeField = (index) => {
    let fieldsInArray = values.persons.filter((_, i) => i !== index);
    setFieldValue("persons", [...fieldsInArray]);
    setselectedvalue((previous) => previous.filter((_, i) => i !== index));
  };

  const handleremovefie = (e, index, i) => {
    setselectedvalue((previous) => {
      let currentArray = previous;
      let newArray = currentArray[index].filter((_, ind) => ind !== i);
      currentArray[index] = [...newArray];

      return [...currentArray];
    });
  };

  const [openWebCam, setOpenWebCam] = useState(false);
  const [personIndex, setPersonIndex] = useState(0);
  const handleWebCamOpen = (index) => {
    setOpenWebCam(true);
    setPersonIndex(index);
  };
  const handlewebcamClose = () => {
    setOpenWebCam(false);
  };

  useEffect(() => {
    let startDate = new Date(values?.check_in);
    let endDate = new Date(values?.check_out);

    if (!isNaN(startDate) && !isNaN(endDate)) {
      if (endDate <= startDate) {
        endDate.setDate(endDate.getDate() + 1);
      }

      let difference = endDate.getTime() - startDate.getTime();
      let total_days = Math.ceil(difference / (1000 * 60 * 60 * 24));

      setFieldValue("perdayprice", values?.perdayprice || +perdayprice);
      setFieldValue("total_days", total_days);
    }
  }, [values?.check_in, values?.check_out, perdayprice]);

  useEffect(() => {
    let perdayprice = +values?.perdayprice;
    let total_days = +values?.total_days;
    let discount = +values?.discount || 0;

    let taxable_price = +total_days * +perdayprice;
    let afterDiscount = taxable_price - discount;

    setFieldValue("taxable_price", afterDiscount);

    let total = 0,
      cgst,
      sgst,
      igst;

    if (values?.gst_status) {
      let gst_number = values?.persons?.[0]?.company_gst;

      if (!gst_number || (gst_number && gst_number.startsWith("24"))) {
        cgst = Math.ceil((afterDiscount * 6) / 100);
        sgst = Math.ceil((afterDiscount * 6) / 100);
        igst = 0;
        total += afterDiscount + cgst + sgst + igst;
        setFieldValue("cgst", cgst.toFixed(2));
        setFieldValue("sgst", sgst.toFixed(2));
        setFieldValue("igst", igst.toFixed(2));
      } else {
        cgst = 0;
        sgst = 0;
        igst = Math.ceil((afterDiscount * 12) / 100);
        total += afterDiscount + cgst + sgst + igst;
        setFieldValue("cgst", cgst.toFixed(2));
        setFieldValue("sgst", sgst.toFixed(2));
        setFieldValue("igst", igst.toFixed(2));
      }
    } else {
      cgst = 0;
      sgst = 0;
      igst = 0;
      total += afterDiscount + cgst + sgst + igst;
      setFieldValue("cgst", cgst.toFixed(2));
      setFieldValue("sgst", sgst.toFixed(2));
      setFieldValue("igst", igst.toFixed(2));
    }

    let advance_payment = +values?.adv_payment || 0;

    let remaining_amount = total - advance_payment;

    setFieldValue("remaining_amount", remaining_amount.toFixed(2));
    setFieldValue("total_price", total.toFixed(2));
  }, [
    values?.persons?.[0]?.company_gst,
    values?.total_days,
    values?.perdayprice,
    values?.adv_payment,
    values?.discount,
    values?.gst_status,
  ]);

  useEffect(() => {
    if (values?.payment_status === "PAID") {
      setFieldValue("adv_payment", +values?.total_price);
    } else if (values?.payment_status === "UNPAID") {
      setFieldValue("adv_payment", 0);
    } else {
      let total = parseFloat(
        +values?.taxable_price + +values?.cgst + +values?.sgst + +values?.igst
      );
      let remaining_amount = parseFloat(total - +values?.adv_payment);
      setFieldValue("total_price", total.toFixed(2));
      setFieldValue("remaining_amount", remaining_amount.toFixed(2));
    }
  }, [values?.payment_status, values?.adv_payment, values?.total_price]);

  useEffect(() => {
    setValues({
      ...values,
      check_in: filterDate.check_in ? filterDate.check_in : null,
      check_out: filterDate.check_out ? filterDate.check_out : null,
    });
  }, [filterDate]);

  const [genderCount, setGenderCount] = useState({
    male: 0,
    female: 0,
    child: 0,
  });

  useEffect(() => {
    setGenderCount({
      male: 0,
      female: 0,
      child: 0,
    });
    values?.persons?.forEach((item) => {
      if (item?.gender) {
        switch (item?.gender) {
          case "MALE":
            setGenderCount((prev) => {
              let { male, ...other } = prev;
              ++male;
              return { ...other, male };
            });
            break;
          case "FEMALE":
            setGenderCount((prev) => {
              let { female, ...other } = prev;
              ++female;
              return { ...other, female };
            });
            break;
          case "CHILD":
            setGenderCount((prev) => {
              let { child, ...other } = prev;
              ++child;
              return { ...other, child };
            });
            break;
        }
      }
    });
  }, [values?.persons]);

  const ModelClose = () => {
    handleBookingModelclose();
  };

  const handleAddressChecked = (e, index) => {
    let isChecked = e.target.checked;
    let address,
      nationality,
      company_name,
      company_id,
      company_gst,
      mode_of_transport,
      arrived_from,
      destination,
      purpose_of_visit;
    if (isChecked) {
      address = values.persons[0].address;
      nationality = values.persons[0].nationality;
      company_name = values.persons[0].company_name;
      company_id = values.persons[0].company_id;
      company_gst = values.persons[0].company_gst;
      arrived_from = values.persons[0].arrived_from;
      mode_of_transport = values.persons[0].mode_of_transport;
      destination = values.persons[0].destination;
      purpose_of_visit = values.persons[0].purpose_of_visit;
    } else {
      address = "";
      arrived_from = "";
      nationality = "";
      company_name = "";
      company_gst = "";
      company_id = "";
      mode_of_transport = "";
      destination = "";
      purpose_of_visit = "";
    }
    setFieldValue(`persons[${index}].address`, address);
    setFieldValue(`persons[${index}].nationality`, nationality);
    setFieldValue(`persons[${index}].company_name`, company_name);
    setFieldValue(`persons[${index}].company_id`, company_id);
    setFieldValue(`persons[${index}].company_gst`, company_gst);
    setFieldValue(`persons[${index}].mode_of_transport`, mode_of_transport);
    setFieldValue(`persons[${index}].arrived_from`, arrived_from);
    setFieldValue(`persons[${index}].destination`, destination);
    setFieldValue(`persons[${index}].purpose_of_visit`, purpose_of_visit);
  };

  const handleRoomSearch = async ({
    check_in = values?.check_in,
    check_out = values?.check_out,
  }) => {
    const headers = {
      "Content-type": "application/json",
      Authorization: `Bearer ${Token}`,
    };
    let data = {
      check_in: check_in,
      check_out: check_out,
    };

    axios
      .post(`${process.env.REACT_APP_API_URL}/extend/checkout/${id}`, data, {
        headers,
      })
      .then((response) => {
        if (response.data.status === true) {
          setStatus(true);
          setMessage(response.data.message);
        } else {
          setStatus(false);
          setMessage(response.data.message);
        }
      })
      .catch((error) => {
        setStatus(false);
        setMessage(error.response.data.message);
        console.error("error", error);
      });
  };

  useEffect(() => {
    setDisplayValue(Array(selectedvalue.length).fill([]));
    selectedvalue.forEach((item, index) => {
      item.forEach((el, i) => {
        if (el && typeof el === "object") {
          const imageUrl = URL.createObjectURL(el);
          setDisplayValue((prev) => {
            const currentArray = [...prev];
            let newArray = [...prev[index], imageUrl];
            currentArray[index] = newArray;
            return currentArray;
          });
          // }
        } else {
          setDisplayValue((prev, i) => {
            const currentArray = [...prev];
            let newArray = [
              ...prev[index],
              `${process.env.REACT_APP_API_URL}/uploads/guests/${el}`,
            ];
            currentArray[index] = newArray;
            return currentArray;
          });
        }
      });
    });
  }, [selectedvalue]);

  useEffect(() => {
    selectedvalue.forEach((item, index) => {
      setFieldValue(`persons[${index}].document_images`, item);
    });
  }, [selectedvalue]);

  const [filteredCompanies, setFilteredCompanies] = useState(null);
  const [filteredPhones, setFilteredPhones] = useState(null);

  const panelCompanyFooterTemplate = (index) => {
    const isCompanySelected = (filteredCompanies || []).some(
      (company) =>
        company["company_name"] === values?.persons?.[index]?.company_name
    );
    return (
      <div className="py-2 px-3">
        {isCompanySelected ? (
          <span>
            <b>{values?.persons?.[index]?.company_name}</b> selected.
          </span>
        ) : (
          "No company selected."
        )}
      </div>
    );
  };

  const panelPhoneFooterTemplate = (index) => {
    const isPhoneSelected = (filteredPhones || []).some(
      (company) =>
        company["phone_number"] === values?.persons?.[index]?.phone_number
    );
    return (
      <div className="py-2 px-3">
        {isPhoneSelected ? (
          <span>
            <b>{values?.persons?.[index]?.phone_number}</b> selected.
          </span>
        ) : (
          "No phone number selected."
        )}
      </div>
    );
  };

  const handleCompanySearch = (event) => {
    // Timeout to emulate a network connection
    setTimeout(() => {
      let _filteredCompanies;

      if (!event.query.trim().length) {
        _filteredCompanies = [...CompanyData];
      } else {
        _filteredCompanies = CompanyData.filter((company) => {
          return company.company_name
            .toLowerCase()
            .startsWith(event.query.toLowerCase());
        });
      }

      setFilteredCompanies(_filteredCompanies);
    }, 250);
  };

  const handlePhoneSearch = (event) => {
    // Timeout to emulate a network connection
    setTimeout(() => {
      let _filteredPhones;

      if (!event.query.trim().length) {
        _filteredPhones = [...record];
      } else {
        _filteredPhones = record.filter((company) => {
          return company.phone_number
            .toLowerCase()
            .startsWith(event.query.toLowerCase());
        });
      }

      setFilteredPhones(_filteredPhones);
    }, 250);
  };

  const handleNewCompanyCheck = (e, index) => {
    if (e.value?.id) {
      setFieldValue(`persons[${index}].company_name`, e.value?.company_name);
      setTimeout(() => {
        setFieldValue(`persons[${index}].company_id`, e.value?.id);
        setFieldValue(`persons[${index}].company_gst`, e.value?.company_gst);
      }, 250);
    } else {
      setFieldValue(`persons[${index}].company_name`, e.value);
      setTimeout(() => {
        setFieldValue(`persons[${index}].company_id`, null);
        setFieldValue(`persons[${index}].company_gst`, "");
      }, 250);
    }
  };
  const handleNewPhoneCheck = (e, index) => {
    if (e.value?.id) {
      setFieldValue(`persons[${index}].phone_number`, e.value?.phone_number);
      setTimeout(() => {
        setFieldValue(`persons[${index}].user_id`, e.value?.id);
        setFieldValue(`persons[${index}].fullname`, e.value?.fullname || "");
        setFieldValue(`persons[${index}].email`, e.value?.email || "");
        setFieldValue(`persons[${index}].document`, e.value?.document || "");
        setFieldValue(`persons[${index}].address`, e.value?.address || "");
        setFieldValue(
          `persons[${index}].nationality`,
          e.value?.nationality || ""
        );
        setFieldValue(`persons[${index}].gender`, e.value?.gender || "");
        setFieldValue(
          `persons[${index}].document_images`,
          e.value?.document_images || []
        );
        setselectedvalue((prev) => {
          const currentArray = [...prev];
          currentArray[index] = e.value?.document_images; // Update the value at index 1
          return currentArray;
        });
      }, 250);
    } else {
      setFieldValue(`persons[${index}].phone_number`, e.value);
      setTimeout(() => {
        setFieldValue(`persons[${index}].user_id`, null);
        setFieldValue(`persons[${index}].fullname`, "");
        setFieldValue(`persons[${index}].email`, "");
        setFieldValue(`persons[${index}].nationality`, "");
        setFieldValue(`persons[${index}].gender`, "");
        setFieldValue(`persons[${index}].document`, "");
        setFieldValue(`persons[${index}].address`, "");
        setFieldValue(`persons[${index}].document_images`, []);
        setselectedvalue((prev) => {
          const currentArray = [...prev];
          currentArray[index] = []; // Update the value at index 1
          return currentArray;
        });
      }, 250);
    }
  };

  return (
    <div>
      <Modal
        aria-labelledby="transition-modal-title"
        aria-describedby="transition-modal-description"
        open={open}
        onClose={(event, reason) => {
          if (reason !== "backdropClick") {
            ModelClose();
          }
        }}
        closeAfterTransition
        slots={{ backdrop: StyledBackdrop }}
      >
        <Fade in={open}>
          <ModalContent sx={style}>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: IsMobile ? 2 : 20,
                height: "600px",
                overflow: "auto",
                "::-webkit-scrollbar": {
                  width: "0px",
                },
              }}
            >
              <form
                onSubmit={(e) => {
                  setInitValidation(true);
                  handleSubmit(e);
                }}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: IsMobile ? 2 : 1,
                }}
              >
                <Box
                  display={"flex"}
                  flexDirection={"column"}
                  gap={3}
                  mt={2}
                  width={"100%"}
                >
                  <Stack
                    direction={"row"}
                    spacing={2}
                    width={"100%"}
                    justifyContent={"space-between"}
                  >
                    <Typography variant="h5">Add Booking </Typography>
                    <Typography variant="h5">{title} </Typography>
                  </Stack>

                  {values?.persons &&
                    values?.persons.length > 0 &&
                    values?.persons.map((item, index) => (
                      <Stack key={index} direction={"column"} gap={3}>
                        <Stack
                          direction={"row"}
                          spacing={3}
                          display={"flex"}
                          alignItems={"center"}
                          alignContent={"center"}
                        >
                          <Stack direction={"column"} sx={{ width: "100%" }}>
                            <BaseAutoComplete
                              placeholder="Mobile"
                              field={`phone_number`}
                              autoFocus
                              invalid={
                                values?.persons?.[index]?.phone_number
                                  .length !== 10
                              }
                              value={item.phone_number}
                              data-has-error={
                                !!errors.persons?.[index]?.phone_number
                              }
                              suggestions={filteredPhones}
                              completeMethod={handlePhoneSearch}
                              onChange={(e) => handleNewPhoneCheck(e, index)}
                              dropdown
                              dropdownMode="current"
                              panelFooterTemplate={panelPhoneFooterTemplate(
                                index
                              )}
                            />
                            {errors?.persons?.[index]?.phone_number && (
                              <Typography
                                variant="caption"
                                color={"error"}
                                style={{
                                  marginTop: "3px",
                                  marginLeft: "14px",
                                  marginRight: "14px",
                                  marginBottom: "0px",
                                }}
                              >
                                {errors?.persons?.[index]?.phone_number}
                              </Typography>
                            )}
                          </Stack>

                          <TextField
                            label={
                              <>
                                Full Name{" "}
                                <Typography
                                  variant="h6"
                                  color="error"
                                  display={"inline"}
                                >
                                  *
                                </Typography>
                              </>
                            }
                            variant="outlined"
                            size="small"
                            name={`persons[${index}].fullname`}
                            type="text"
                            // disabled={SpecificGuestdata?.fullname ? true : false}
                            sx={{ width: "77%" }}
                            value={item.fullname}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            data-has-error={
                              !!(
                                touched.persons &&
                                touched.persons[index] &&
                                errors.persons?.[index]?.fullname
                              )
                            }
                            helperText={
                              touched.persons &&
                              touched.persons[index] &&
                              touched.persons[index]?.fullname &&
                              errors.persons &&
                              errors.persons[index] &&
                              errors.persons[index]?.fullname
                            }
                            error={Boolean(
                              touched.persons &&
                                touched.persons[index] &&
                                touched.persons[index]?.fullname &&
                                errors.persons &&
                                errors.persons[index] &&
                                errors.persons[index]?.fullname
                            )}
                            // InputLabelProps={{ shrink: !!item.fullname }}
                          />
                          <Avatar
                            sx={{
                              background: Boolean(values?.persons.length === 1)
                                ? "grey"
                                : "#EA82A6",
                            }}
                          >
                            <Tooltip title="Remove Person" arrow>
                              <span>
                                <IconButton
                                  onClick={() => {
                                    removeField(index); //add index
                                  }}
                                  disabled={Boolean(
                                    values?.persons.length === 1
                                  )}
                                >
                                  <CancelTwoToneIcon sx={{ color: "#fff" }} />
                                </IconButton>
                              </span>
                            </Tooltip>
                          </Avatar>
                        </Stack>

                        <Stack direction={"row"} spacing={3}>
                          <TextField
                            label={
                              <>
                                Address{" "}
                                <Typography
                                  variant="h6"
                                  color="error"
                                  display={"inline"}
                                >
                                  *
                                </Typography>
                              </>
                            }
                            variant="outlined"
                            size="small"
                            name={`persons[${index}].address`}
                            // disabled={SpecificGuestdata?.address ? true : false}
                            value={item.address}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            type="text"
                            data-has-error={
                              !!(
                                touched.persons &&
                                touched.persons[index] &&
                                errors.persons?.[index]?.address
                              )
                            }
                            multiline
                            rows={3}
                            sx={{ width: "100%" }}
                            helperText={
                              touched.persons &&
                              touched.persons[index] &&
                              touched.persons[index]?.address &&
                              errors.persons &&
                              errors.persons[index] &&
                              errors.persons[index]?.address
                            }
                            error={Boolean(
                              touched.persons &&
                                touched.persons[index] &&
                                touched.persons[index]?.address &&
                                errors.persons &&
                                errors.persons[index] &&
                                errors.persons[index]?.address
                            )}
                            InputLabelProps={{ shrink: !!item.address }}
                          />
                          <FormControl
                            sx={{ width: "100%" }}
                            error={Boolean(
                              touched.persons &&
                                touched.persons[index] &&
                                touched.persons[index]?.gender &&
                                errors.persons &&
                                errors.persons[index] &&
                                errors.persons[index]?.gender
                            )}
                            data-has-error={
                              !!(
                                touched.persons &&
                                touched.persons[index] &&
                                errors.persons?.[index]?.gender
                              )
                            }
                            size="small"
                          >
                            <FormLabel
                              id="demo-controlled-radio-buttons-group"
                              sx={{ fontSize: "2rem" }}
                            >
                              Gender{" "}
                              <Typography
                                variant="h6"
                                color="error"
                                fontSize={"2rem"}
                                display={"inline"}
                              >
                                *
                              </Typography>
                            </FormLabel>
                            <RadioGroup
                              row
                              aria-labelledby="demo-controlled-radio-buttons-group"
                              name="controlled-radio-buttons-group"
                              value={item.gender}
                              onChange={handleChange}
                            >
                              <FormControlLabel
                                value="MALE"
                                control={
                                  <Radio
                                    color="secondary"
                                    name={`persons[${index}].gender`}
                                  />
                                }
                                label="Male"
                              />
                              <FormControlLabel
                                value="FEMALE"
                                control={
                                  <Radio
                                    color="secondary"
                                    name={`persons[${index}].gender`}
                                  />
                                }
                                label="Female"
                              />
                              <FormControlLabel
                                value="CHILD"
                                control={
                                  <Radio
                                    color="secondary"
                                    name={`persons[${index}].gender`}
                                  />
                                }
                                label="Child"
                              />
                            </RadioGroup>
                            {touched.persons &&
                              touched.persons[index] &&
                              touched.persons[index]?.gender &&
                              errors.persons &&
                              errors.persons[index] &&
                              errors.persons[index]?.gender && (
                                <Typography
                                  variant="caption"
                                  color={"error"}
                                  style={{
                                    marginTop: "3px",
                                    marginLeft: "14px",
                                    marginRight: "14px",
                                    marginBottom: "0px",
                                  }}
                                >
                                  {errors.persons[index]?.gender}
                                </Typography>
                              )}
                          </FormControl>
                        </Stack>
                        <Stack direction={"row"} spacing={3}>
                          <TextField
                            label="Email"
                            variant="outlined"
                            size="small"
                            name={`persons[${index}].email`}
                            data-has-error={
                              !!(
                                touched.persons &&
                                touched.persons[index] &&
                                errors.persons?.[index]?.email
                              )
                            }
                            helperText={
                              touched.persons &&
                              touched.persons[index] &&
                              touched.persons[index]?.email &&
                              errors.persons &&
                              errors.persons[index] &&
                              errors.persons[index]?.email
                            }
                            error={Boolean(
                              touched.persons &&
                                touched.persons[index] &&
                                touched.persons[index]?.email &&
                                errors.persons &&
                                errors.persons[index] &&
                                errors.persons[index]?.email
                            )}
                            type="text"
                            value={item.email}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            sx={{ flex: 1 }}
                            InputLabelProps={{ shrink: !!item.email }}
                          />

                          <TextField
                            label={
                              <>
                                Nationality{" "}
                                <Typography
                                  variant="h6"
                                  color="error"
                                  display={"inline"}
                                >
                                  *
                                </Typography>
                              </>
                            }
                            variant="outlined"
                            size="small"
                            name={`persons[${index}].nationality`}
                            data-has-error={
                              !!(
                                touched.persons &&
                                touched.persons[index] &&
                                errors.persons?.[index]?.nationality
                              )
                            }
                            helperText={
                              touched.persons &&
                              touched.persons[index] &&
                              touched.persons[index]?.nationality &&
                              errors.persons &&
                              errors.persons[index] &&
                              errors.persons[index]?.nationality
                            }
                            error={Boolean(
                              touched.persons &&
                                touched.persons[index] &&
                                touched.persons[index]?.nationality &&
                                errors.persons &&
                                errors.persons[index] &&
                                errors.persons[index]?.nationality
                            )}
                            type="text"
                            value={item.nationality}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            sx={{ flex: 1 }}
                            InputLabelProps={{ shrink: !!item.nationality }}
                          />
                        </Stack>
                        <Stack direction={"row"} spacing={3}>
                          <BaseAutoComplete
                            placeholder="Company"
                            field={`company_name`}
                            value={item.company_name}
                            data-has-error={
                              !!errors.persons?.[index]?.company_name
                            }
                            suggestions={filteredCompanies}
                            completeMethod={handleCompanySearch}
                            onChange={(e) => handleNewCompanyCheck(e, index)}
                            dropdown
                            dropdownMode="current"
                            panelFooterTemplate={panelCompanyFooterTemplate(
                              index
                            )}
                          />
                          <TextField
                            label="GST Number"
                            variant="outlined"
                            size="small"
                            name={`persons[${index}].company_gst`}
                            data-has-error={
                              !!(
                                touched.persons &&
                                touched.persons[index] &&
                                errors.persons?.[index]?.company_gst
                              )
                            }
                            helperText={
                              touched.persons &&
                              touched.persons[index] &&
                              touched.persons[index]?.company_gst &&
                              errors.persons &&
                              errors.persons[index] &&
                              errors.persons[index]?.company_gst
                            }
                            error={Boolean(
                              touched.persons &&
                                touched.persons[index] &&
                                touched.persons[index]?.company_gst &&
                                errors.persons &&
                                errors.persons[index] &&
                                errors.persons[index]?.company_gst
                            )}
                            type="text"
                            value={item.company_gst}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            sx={{ width: "100%" }}
                            InputLabelProps={{
                              shrink: !!item.company_gst,
                            }}
                          />
                        </Stack>
                        <Stack direction={"row"} spacing={3}>
                          <TextField
                            label="Arrived From"
                            variant="outlined"
                            size="small"
                            name={`persons[${index}].arrived_from`}
                            data-has-error={
                              !!(
                                touched.persons &&
                                touched.persons[index] &&
                                errors.persons?.[index]?.arrived_from
                              )
                            }
                            helperText={
                              touched.persons &&
                              touched.persons[index] &&
                              touched.persons[index]?.arrived_from &&
                              errors.persons &&
                              errors.persons[index] &&
                              errors.persons[index]?.arrived_from
                            }
                            error={Boolean(
                              touched.persons &&
                                touched.persons[index] &&
                                touched.persons[index]?.arrived_from &&
                                errors.persons &&
                                errors.persons[index] &&
                                errors.persons[index]?.arrived_from
                            )}
                            type="text"
                            value={item.arrived_from}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            sx={{ width: "100%" }}
                            InputLabelProps={{ shrink: !!item.arrived_from }}
                          />

                          <TextField
                            label="Destination"
                            variant="outlined"
                            size="small"
                            name={`persons[${index}].destination`}
                            data-has-error={
                              !!(
                                touched.persons &&
                                touched.persons[index] &&
                                errors.persons?.[index]?.destination
                              )
                            }
                            helperText={
                              touched.persons &&
                              touched.persons[index] &&
                              touched.persons[index]?.destination &&
                              errors.persons &&
                              errors.persons[index] &&
                              errors.persons[index]?.destination
                            }
                            error={Boolean(
                              touched.persons &&
                                touched.persons[index] &&
                                touched.persons[index]?.destination &&
                                errors.persons &&
                                errors.persons[index] &&
                                errors.persons[index]?.destination
                            )}
                            type="text"
                            value={item.destination}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            sx={{ width: "100%" }}
                            InputLabelProps={{ shrink: !!item.destination }}
                          />
                        </Stack>
                        <Stack direction={"column"} spacing={3}>
                          <Stack direction={"row"} spacing={3}>
                            <TextField
                              label="Mode of Transport"
                              variant="outlined"
                              size="small"
                              name={`persons[${index}].mode_of_transport`}
                              data-has-error={
                                !!(
                                  touched.persons &&
                                  touched.persons[index] &&
                                  errors.persons?.[index]?.mode_of_transport
                                )
                              }
                              helperText={
                                touched.persons &&
                                touched.persons[index] &&
                                touched.persons[index]?.mode_of_transport &&
                                errors.persons &&
                                errors.persons[index] &&
                                errors.persons[index]?.mode_of_transport
                              }
                              error={Boolean(
                                touched.persons &&
                                  touched.persons[index] &&
                                  touched.persons[index]?.mode_of_transport &&
                                  errors.persons &&
                                  errors.persons[index] &&
                                  errors.persons[index]?.mode_of_transport
                              )}
                              type="text"
                              value={item.mode_of_transport}
                              onChange={handleChange}
                              onBlur={handleBlur}
                              sx={{ width: "100%" }}
                              InputLabelProps={{
                                shrink: !!item.mode_of_transport,
                              }}
                            />

                            <TextField
                              label="Purpose of Visit"
                              variant="outlined"
                              size="small"
                              name={`persons[${index}].purpose_of_visit`}
                              data-has-error={
                                !!(
                                  touched.persons &&
                                  touched.persons[index] &&
                                  errors.persons?.[index]?.purpose_of_visit
                                )
                              }
                              helperText={
                                touched.persons &&
                                touched.persons[index] &&
                                touched.persons[index]?.purpose_of_visit &&
                                errors.persons &&
                                errors.persons[index] &&
                                errors.persons[index]?.purpose_of_visit
                              }
                              error={Boolean(
                                touched.persons &&
                                  touched.persons[index] &&
                                  touched.persons[index]?.purpose_of_visit &&
                                  errors.persons &&
                                  errors.persons[index] &&
                                  errors.persons[index]?.purpose_of_visit
                              )}
                              type="text"
                              value={item.purpose_of_visit}
                              onChange={handleChange}
                              onBlur={handleBlur}
                              sx={{ width: "100%" }}
                              InputLabelProps={{
                                shrink: !!item.purpose_of_visit,
                              }}
                            />
                          </Stack>
                          <Stack direction={"row"} spacing={3}>
                            <FormControl
                              sx={{ width: "100%" }}
                              error={Boolean(
                                touched.persons &&
                                  touched.persons[index] &&
                                  touched.persons[index]?.document &&
                                  errors.persons &&
                                  errors.persons[index] &&
                                  errors.persons[index]?.document
                              )}
                              size="small"
                            >
                              <InputLabel
                                id="demo-simple-select-label"
                                shrink={!!item.document}
                              >
                                Document{" "}
                                <Typography
                                  variant="h6"
                                  color="error"
                                  display={"inline"}
                                >
                                  *
                                </Typography>
                              </InputLabel>
                              <Select
                                labelId="demo-simple-select-label"
                                id="demo-simple-select"
                                label="Document"
                                name={`persons[${index}].document`}
                                value={item.document}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                data-has-error={
                                  !!(
                                    touched.persons &&
                                    touched.persons[index] &&
                                    errors.persons?.[index]?.document
                                  )
                                }
                              >
                                <MenuItem value={"Adhar Card"}>
                                  Adhar Card
                                </MenuItem>
                                <MenuItem value={"Pan Card"}>Pan Card</MenuItem>
                                <MenuItem value={"Driving License"}>
                                  Driving License
                                </MenuItem>
                                <MenuItem value={"Voting Card"}>
                                  Voting Card
                                </MenuItem>
                              </Select>
                              {touched.persons &&
                                touched.persons[index] &&
                                touched.persons[index]?.document &&
                                errors.persons &&
                                errors.persons[index] &&
                                errors.persons[index]?.document && (
                                  <Typography
                                    variant="caption"
                                    color={"error"}
                                    style={{
                                      marginTop: "3px",
                                      marginLeft: "14px",
                                      marginRight: "14px",
                                      marginBottom: "0px",
                                    }}
                                  >
                                    {errors.persons[index]?.document}
                                  </Typography>
                                )}
                            </FormControl>
                          </Stack>
                          <Box
                            sx={{
                              display: "flex",
                              justifyContent:
                                index !== 0 ? "space-between" : "end",
                              width: "100%",
                            }}
                          >
                            {index !== 0 && (
                              <FormControlLabel
                                name={`persons[${index}].addCheck`}
                                control={
                                  <Checkbox
                                    color="secondary"
                                    onChange={(e) =>
                                      handleAddressChecked(e, index)
                                    }
                                  />
                                }
                                label="same as main person"
                              />
                            )}
                            <Stack direction={"column"} gap={1}>
                              <Button
                                variant="contained"
                                color="secondary"
                                onClick={() => handleWebCamOpen(index)}
                                sx={{ height: "35px" }}
                                data-has-error={
                                  !!(
                                    touched.persons &&
                                    touched.persons[index] &&
                                    errors.persons?.[index]?.document_images
                                  )
                                }
                              >
                                Upload File{" "}
                                <h6
                                  style={{
                                    display: "inline",
                                    fontSize: "1.7rem",
                                    color: "red",
                                    marginLeft: "0.3rem",
                                  }}
                                >
                                  *
                                </h6>
                              </Button>
                              {touched.persons &&
                                touched.persons[index] &&
                                touched.persons[index]?.document_images &&
                                errors.persons &&
                                errors.persons[index] &&
                                errors.persons[index]?.document_images && (
                                  <Typography
                                    variant="caption"
                                    color={"error"}
                                    style={{
                                      marginTop: "3px",
                                      marginLeft: "14px",
                                      marginRight: "14px",
                                      marginBottom: "0px",
                                    }}
                                  >
                                    {errors.persons[index]?.document_images}
                                  </Typography>
                                )}
                            </Stack>
                          </Box>
                        </Stack>
                        <Stack
                          direction={"row"}
                          gap={3}
                          sx={{
                            width: "100%",
                            display: "flex",
                            justifyContent: "end",
                          }}
                        >
                          {displayValue &&
                            displayValue[index] &&
                            displayValue[index]?.length > 0 && (
                              <Box
                                sx={{
                                  width: "100%",
                                  display: "flex",
                                  justifyContent: "center",
                                  alignItems: "center",
                                  flexWrap: "wrap",
                                  p: 2,
                                  border: "1px dashed #333",
                                }}
                              >
                                <ul
                                  style={{
                                    display: "flex",
                                    width: "100%",
                                    flexWrap: "wrap",
                                    gap: "10px",
                                    padding: "0px",
                                  }}
                                >
                                  {displayValue &&
                                    displayValue[index] &&
                                    displayValue[index].map((item, i) => (
                                      <li
                                        key={i}
                                        style={{
                                          display: "flex",
                                          justifyContent: "start",
                                          alignContent: "start",
                                          alignItems: "start",
                                          borderRadius: "10px",
                                        }}
                                      >
                                        <LazyLoadImage
                                          effect="blur"
                                          loading="lazy"
                                          src={item}
                                          alt="Selected document"
                                          height={"100px"}
                                          width={"150px"}
                                          style={{
                                            borderRadius: "10px",
                                            border: "1px solid #7b7b7cbb",
                                          }}
                                        />
                                        {item && !item?.startsWith("http") && (
                                          <IconButton
                                            sx={{
                                              marginLeft: "-40px",
                                              marginTop: "-5px",
                                            }}
                                            onClick={(event) => {
                                              handleremovefie(event, index, i);
                                            }}
                                          >
                                            <DeleteOutlinedIcon
                                              sx={{
                                                color: "#ff5757",
                                                fontSize: "29px",
                                              }}
                                            />
                                          </IconButton>
                                        )}
                                      </li>
                                    ))}
                                </ul>
                              </Box>
                            )}
                        </Stack>
                        <Divider />
                      </Stack>
                    ))}
                  <Stack
                    direction={"row"}
                    spacing={1}
                    justifyContent={"start"}
                    alignContent={"center"}
                    alignItems={"center"}
                  >
                    <Button
                      variant="outlined"
                      color="secondary"
                      onClick={AddField}
                    >
                      Add Person
                    </Button>
                    <Typography variant="h5">
                      {values.persons.length
                        ? `Male : ${genderCount.male} Female : ${genderCount.female} Children : ${genderCount.child}`
                        : ""}
                    </Typography>
                  </Stack>

                  <Stack direction={"row"} spacing={3}>
                    <Box sx={{ flex: 1, width: "100%" }}>
                      <LocalizationProvider
                        dateAdapter={AdapterDayjs}
                        sx={{ flex: 1 }}
                      >
                        <DateTimePicker
                          // disablePast
                          format="DD/MM/YYYY hh:mm A"
                          views={["year", "month", "day", "hours", "minutes"]}
                          label={
                            <>
                              Check In{" "}
                              <Typography
                                variant="h6"
                                color="error"
                                display={"inline"}
                              >
                                *
                              </Typography>
                            </>
                          }
                          name="check_in"
                          sx={{
                            width: "100%",
                            flex: 1,
                            "& .MuiInputBase-root": {
                              height: "2.7rem",
                            },
                          }}
                          data-has-error={!!errors.check_in} // Add this line
                          value={values.check_in && dayjs(values.check_in)}
                          onChange={(value) => {
                            const isValidDate = dayjs(value).isValid();
                            if (!isValidDate) {
                              setFieldError("check_in", "invalid date");
                              setFieldValue("check_in", null);
                              return;
                            }
                            const formattedDate = dayjs(value).toISOString();
                            setFieldValue("check_in", formattedDate);
                            handleRoomSearch({ check_in: formattedDate });
                          }}
                          onBlur={handleBlur}
                        />
                      </LocalizationProvider>

                      {errors.check_in && (
                        <Typography
                          variant="caption"
                          color={"error"}
                          style={{
                            marginTop: "3px",
                            marginLeft: "14px",
                            marginRight: "14px",
                            marginBottom: "0px",
                          }}
                        >
                          {errors.check_in}
                        </Typography>
                      )}

                      {status === false && (
                        <Typography
                          variant="caption"
                          color={"error"}
                          style={{
                            marginTop: "3px",
                            marginLeft: "14px",
                            marginRight: "14px",
                            marginBottom: "0px",
                          }}
                        >
                          {message}
                        </Typography>
                      )}
                    </Box>

                    <Box sx={{ flex: 1, width: "100%" }}>
                      <LocalizationProvider
                        dateAdapter={AdapterDayjs}
                        sx={{ flex: 1 }}
                      >
                        <DateTimePicker
                          // disablePast
                          format="DD/MM/YYYY hh:mm A"
                          views={["year", "month", "day", "hours", "minutes"]}
                          label={
                            <>
                              Check Out{" "}
                              <Typography
                                variant="h6"
                                color="error"
                                display={"inline"}
                              >
                                *
                              </Typography>
                            </>
                          }
                          name="check_out"
                          data-has-error={!!errors.check_out} // Add this line
                          value={
                            values.check_out ? dayjs(values.check_out) : null
                          }
                          onChange={(value) => {
                            const isValidDate = dayjs(value).isValid();
                            if (!isValidDate) {
                              setFieldError("check_out", "invalid date");
                              setFieldValue("check_out", null);
                              return;
                            }
                            const formattedDate = dayjs(value).toISOString();
                            setFieldValue("check_out", formattedDate);
                            handleRoomSearch({ check_out: formattedDate });
                          }}
                          sx={{
                            width: "100%",
                            flex: 1,
                            "& .MuiInputBase-root": {
                              height: "2.7rem",
                            },
                          }}
                        />
                      </LocalizationProvider>
                      {errors.check_out && (
                        <Typography
                          variant="caption"
                          color={"error"}
                          style={{
                            marginTop: "3px",
                            marginLeft: "14px",
                            marginRight: "14px",
                            marginBottom: "0px",
                          }}
                        >
                          {errors.check_out}
                        </Typography>
                      )}
                    </Box>
                  </Stack>

                  <Stack direction={"row"} spacing={3}>
                    <Box sx={{ width: "100%" }}>
                      <LocalizationProvider
                        dateAdapter={AdapterDayjs}
                        sx={{ flex: 1 }}
                      >
                        <DateTimePicker
                          label={
                            <>
                              Booking Date{" "}
                              <Typography
                                variant="h6"
                                color="error"
                                display={"inline"}
                              >
                                *
                              </Typography>
                            </>
                          }
                          name="booking_date"
                          format="DD/MM/YYYY hh:mm A"
                          value={
                            values.booking_date
                              ? dayjs(values.booking_date)
                              : dayjs(new Date())
                          }
                          data-has-error={!!errors.booking_date} // Add this line
                          onChange={(value) => {
                            const isValidDate = dayjs(value).isValid();
                            if (!isValidDate) {
                              setFieldError("booking_date", "invalid date");
                              setFieldValue("booking_date", null);
                              return;
                            }
                            const formattedDate = dayjs(value).toISOString();
                            setFieldValue("booking_date", formattedDate);
                          }}
                          renderInput={(params) => <TextField {...params} />}
                          onBlur={handleBlur}
                          sx={{
                            width: "100%",
                            flex: 1,
                            "& .MuiInputBase-root": {
                              height: "2.7rem",
                            },
                          }}
                          // disablePast
                          views={["year", "month", "day", "hours", "minutes"]}
                        />
                      </LocalizationProvider>

                      {errors.booking_date && (
                        <Typography
                          variant="caption"
                          color={"error"}
                          style={{
                            marginTop: "3px",
                            marginLeft: "14px",
                            marginRight: "14px",
                            marginBottom: "0px",
                          }}
                        >
                          {errors.booking_date}
                        </Typography>
                      )}
                    </Box>

                    <TextField
                      label={
                        <>
                          Per Day Price{" "}
                          <Typography
                            variant="h6"
                            color="error"
                            display={"inline"}
                          >
                            *
                          </Typography>
                        </>
                      }
                      variant="outlined"
                      size="small"
                      name="perdayprice"
                      type="text"
                      data-has-error={!!errors.perdayprice} // Add this line
                      sx={{ width: "100%" }}
                      value={values.perdayprice}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      helperText={touched.perdayprice && errors.perdayprice}
                      error={Boolean(touched.perdayprice && errors.perdayprice)}
                    />
                  </Stack>

                  <Stack direction={"row"} spacing={3}>
                    <TextField
                      label={
                        <>
                          Total Days{" "}
                          <Typography
                            variant="h6"
                            color="error"
                            display={"inline"}
                          >
                            *
                          </Typography>
                        </>
                      }
                      variant="outlined"
                      size="small"
                      name="total_days"
                      type="text"
                      data-has-error={!!errors.total_days} // Add this line
                      disabled
                      sx={{ width: "100%" }}
                      value={values.total_days}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      helperText={touched.total_days && errors.total_days}
                      error={Boolean(touched.total_days && errors.total_days)}
                    />

                    <TextField
                      label={
                        <>
                          Discount{" "}
                          <Typography
                            variant="h6"
                            color="error"
                            display={"inline"}
                          >
                            *
                          </Typography>
                        </>
                      }
                      variant="outlined"
                      size="small"
                      name="discount"
                      value={values.discount}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      data-has-error={!!errors.discount} // Add this line
                      type="number"
                      onWheel={numberInputOnWheelPreventChange}
                      sx={{ width: "100%" }}
                      helperText={touched.discount && errors.discount}
                      error={Boolean(touched.discount && errors.discount)}
                    />
                  </Stack>

                  <Stack direction={"row"} spacing={3}>
                    <TextField
                      label={
                        <>
                          Taxable Price{" "}
                          <Typography
                            variant="h6"
                            color="error"
                            display={"inline"}
                          >
                            *
                          </Typography>
                        </>
                      }
                      variant="outlined"
                      size="small"
                      disabled
                      name="taxable_price"
                      data-has-error={!!errors.taxable_price} // Add this line
                      type="number"
                      onWheel={numberInputOnWheelPreventChange}
                      sx={{ width: "100%" }}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      value={values.taxable_price}
                      helperText={touched.taxable_price && errors.taxable_price}
                      error={Boolean(
                        touched.taxable_price && errors.taxable_price
                      )}
                    />

                    <FormControl
                      sx={{ width: "100%" }}
                      error={Boolean(touched.gst_status && errors.gst_status)}
                      size="small"
                    >
                      <InputLabel id="demo-simple-select-label2">
                        GST Status
                        <Typography
                          variant="h6"
                          color="error"
                          display={"inline"}
                        >
                          *
                        </Typography>
                      </InputLabel>
                      <Select
                        labelId="demo-simple-select-label2"
                        id="demo-simple-select2"
                        label="Select person"
                        name="gst_status"
                        value={values.gst_status}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        data-has-error={!!errors.gst_status} // Add this line
                      >
                        <MenuItem value={true}>WITH GST</MenuItem>
                        <MenuItem value={false}>WITHOUT GST</MenuItem>
                      </Select>
                      {touched.gst_status && errors.gst_status && (
                        <Typography
                          variant="caption"
                          color={"error"}
                          style={{
                            marginTop: "3px",
                            marginLeft: "14px",
                            marginRight: "14px",
                            marginBottom: "0px",
                          }}
                        >
                          {errors.gst_status}
                        </Typography>
                      )}
                    </FormControl>
                  </Stack>

                  <Stack direction={"row"} spacing={3}>
                    <TextField
                      label={
                        <>
                          CGST{" "}
                          <Typography
                            variant="h6"
                            color="error"
                            display={"inline"}
                          >
                            *
                          </Typography>
                        </>
                      }
                      variant="outlined"
                      name="cgst"
                      size="small"
                      type="number"
                      onWheel={numberInputOnWheelPreventChange}
                      data-has-error={!!errors.cgst} // Add this line
                      onChange={handleChange}
                      onBlur={handleBlur}
                      sx={{ width: "100%" }}
                      disabled
                      value={values.cgst}
                      helperText={touched.cgst && errors.cgst}
                      error={Boolean(touched.cgst && errors.cgst)}
                    />

                    <TextField
                      label={
                        <>
                          SGST{" "}
                          <Typography
                            variant="h6"
                            color="error"
                            display={"inline"}
                          >
                            *
                          </Typography>
                        </>
                      }
                      disabled
                      variant="outlined"
                      name="sgst"
                      size="small"
                      data-has-error={!!errors.sgst} // Add this line
                      type="number"
                      onWheel={numberInputOnWheelPreventChange}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      sx={{ width: "100%" }}
                      value={values.sgst}
                      helperText={touched.sgst && errors.sgst}
                      error={Boolean(touched.sgst && errors.sgst)}
                    />
                  </Stack>
                  <Stack direction={"row"} spacing={3}>
                    <TextField
                      label={
                        <>
                          IGST{" "}
                          <Typography
                            variant="h6"
                            color="error"
                            display={"inline"}
                          >
                            *
                          </Typography>
                        </>
                      }
                      variant="outlined"
                      name="igst"
                      size="small"
                      type="number"
                      onWheel={numberInputOnWheelPreventChange}
                      data-has-error={!!errors.igst} // Add this line
                      onChange={handleChange}
                      onBlur={handleBlur}
                      sx={{ width: "100%" }}
                      value={values.igst}
                      helperText={touched.igst && errors.igst}
                      error={Boolean(touched.igst && errors.igst)}
                      disabled
                    />

                    <FormControl
                      sx={{ width: "100%" }}
                      error={Boolean(
                        touched.payment_type && errors.payment_type
                      )}
                      size="small"
                    >
                      <InputLabel id="demo-simple-select-label2">
                        Payment Type
                        <Typography
                          variant="h6"
                          color="error"
                          display={"inline"}
                        >
                          *
                        </Typography>
                      </InputLabel>
                      <Select
                        labelId="demo-simple-select-label2"
                        id="demo-simple-select2"
                        label="Select person"
                        name="payment_type"
                        value={values.payment_type}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        data-has-error={!!errors.payment_type} // Add this line
                      >
                        <MenuItem value={"CASH"}>Cash</MenuItem>
                        <MenuItem value={"UPI"}>UPI</MenuItem>
                        <MenuItem value={"CARD"}>CARD</MenuItem>
                        <MenuItem value={"CHEQUE"}>CHEQUE</MenuItem>
                      </Select>
                      {touched.payment_type && errors.payment_type && (
                        <Typography
                          variant="caption"
                          color={"error"}
                          style={{
                            marginTop: "3px",
                            marginLeft: "14px",
                            marginRight: "14px",
                            marginBottom: "0px",
                          }}
                        >
                          {errors.payment_type}
                        </Typography>
                      )}
                    </FormControl>
                  </Stack>
                  <Stack direction={"row"} spacing={3}>
                    {/* <TextField
                      label={
                        <>
                          After discount price{" "}
                          <Typography
                            variant="h6"
                            color="error"
                            display={"inline"}
                          >
                            *
                          </Typography>
                        </>
                      }
                      variant="outlined"
                      size="small"
                      name="after_discount_price"
                      value={values.after_discount_price}
                      onChange={handleChange}
                      disabled
                      onBlur={handleBlur}
                      data-has-error={!!errors.after_discount_price} // Add this line
                      type="number"
                      onWheel={numberInputOnWheelPreventChange}
                      sx={{ width: "100%" }}
                      helperText={
                        touched.after_discount_price &&
                        errors.after_discount_price
                      }
                      error={Boolean(
                        touched.after_discount_price &&
                          errors.after_discount_price
                      )}
                    /> */}
                  </Stack>
                  <Divider />

                  <Stack direction={"row"} spacing={3} mb={3}>
                    <FormControl
                      sx={{ flex: 1 }}
                      error={Boolean(
                        touched.payment_status && errors.payment_status
                      )}
                      size="small"
                    >
                      <InputLabel id="demo-simple-select-label3">
                        Payment status
                        <Typography
                          variant="h6"
                          color="error"
                          display={"inline"}
                        >
                          *
                        </Typography>
                      </InputLabel>
                      <Select
                        labelId="demo-simple-select-label3"
                        id="demo-simple-select"
                        label="Payment status"
                        name="payment_status"
                        value={values.payment_status}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        data-has-error={!!errors.payment_status} // Add this line
                      >
                        <MenuItem value={"PAID"}>PAID</MenuItem>
                        <MenuItem value={"UNPAID"}>UNPAID</MenuItem>
                        <MenuItem value={"PARTIAL"}>PARTIAL</MenuItem>
                      </Select>
                      {touched.payment_status && errors.payment_status && (
                        <Typography
                          variant="caption"
                          color={"error"}
                          style={{
                            marginTop: "3px",
                            marginLeft: "14px",
                            marginRight: "14px",
                            marginBottom: "0px",
                          }}
                        >
                          {errors.payment_status}
                        </Typography>
                      )}
                    </FormControl>

                    <TextField
                      label={
                        <>
                          Advance Payment{" "}
                          <Typography
                            variant="h6"
                            color="error"
                            display={"inline"}
                          >
                            *
                          </Typography>
                        </>
                      }
                      name="adv_payment"
                      variant="outlined"
                      size="small"
                      type="number"
                      onWheel={numberInputOnWheelPreventChange}
                      disabled={
                        values.payment_status === "PARTIAL" ? false : true
                      }
                      onChange={handleChange}
                      data-has-error={!!errors.adv_payment} // Add this line
                      onBlur={handleBlur}
                      sx={{ flex: 1 }}
                      value={values.adv_payment}
                      helperText={touched.adv_payment && errors.adv_payment}
                      error={Boolean(touched.adv_payment && errors.adv_payment)}
                    />
                  </Stack>

                  <Stack direction={"row"} spacing={3}>
                    <TextField
                      label={
                        <>
                          Remaining Amount{" "}
                          <Typography
                            variant="h6"
                            color="error"
                            display={"inline"}
                          >
                            *
                          </Typography>
                        </>
                      }
                      name="remaining_amount"
                      variant="outlined"
                      size="small"
                      type="number"
                      onWheel={numberInputOnWheelPreventChange}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      sx={{ width: "100%" }}
                      value={values.remaining_amount}
                      data-has-error={!!errors.remaining_amount} // Add this line
                      disabled
                      helperText={
                        touched.remaining_amount && errors.remaining_amount
                      }
                      error={Boolean(
                        touched.remaining_amount && errors.remaining_amount
                      )}
                    />

                    <TextField
                      label={
                        <>
                          Total{" "}
                          <Typography
                            variant="h6"
                            color="error"
                            display={"inline"}
                          >
                            *
                          </Typography>
                        </>
                      }
                      name="total_price"
                      variant="outlined"
                      size="small"
                      type="number"
                      onWheel={numberInputOnWheelPreventChange}
                      disabled
                      onChange={handleChange}
                      data-has-error={!!errors.total_price} // Add this line
                      onBlur={handleBlur}
                      sx={{ width: "100%" }}
                      value={values.total_price}
                      helperText={touched.total_price && errors.total_price}
                      error={Boolean(touched.total_price && errors.total_price)}
                    />
                  </Stack>
                </Box>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    gap: 20,
                    justifyContent: "center",
                    marginTop: 25,
                  }}
                >
                  <Button
                    variant={"contained"}
                    type="submit"
                    color="success"
                    disabled={!status ? true : false}
                  >
                    submit
                  </Button>
                  <Button
                    variant="contained"
                    type="button"
                    color="error"
                    onClick={ModelClose}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </Box>

            {openWebCam && (
              <SimpleDialog
                open={openWebCam}
                handleClose={handlewebcamClose}
                setselectedvalue={setselectedvalue}
                index={personIndex}
                mode={"MULTIPLE"}
              />
            )}
          </ModalContent>
        </Fade>
      </Modal>
    </div>
  );
}

// Edit Booking Model
export function EditBookingModel({ handleClose, open, EditData }) {
  const IsMobile = useMediaQuery("(min-width:600px)");
  const dispatch = useDispatch();
  const Token = Cookies.get("Token");
  let checkOut = Cookies.get("checkout");
  console.log("EditData :>>", EditData);
  const { title } = EditData.roommaster;
  const { company_gst } = EditData?.mainGuest;
  const { id, room_id } = EditData;

  const initialValues = {
    booking_date: null,
    payment_type: "",
    check_in: null,
    check_out: null,
    perdayprice: 0,
    total_days: 0,
    total_price: 0,
    payment_status: "",
    gst_status: null,
    adv_payment: 0,
    cgst: 0,
    sgst: 0,
    igst: 0,
    taxable_price: 0,
    remaining_amount: "",
    discount: 0,
  };

  const {
    values,
    errors,
    handleBlur,
    handleChange,
    handleSubmit,
    setFieldValue,
    touched,
    setValues,
    setFieldError,
  } = useFormik({
    initialValues,
    validationSchema: editBookingSchema,
    onSubmit: async (values) => {
      try {
        const formdata = new FormData();
        Object.entries(values).forEach(([key, val]) => {
          formdata.append(key, val); // Include the file name
        });

        MySwal.fire({
          title: "Do you want to save the changes?",
          showDenyButton: true,
          showCancelButton: true,
          confirmButtonText: "Save",
          denyButtonText: `Don't save`,
        }).then(async (result) => {
          if (result.isConfirmed) {
            await dispatch(PutBookingAPI({ formdata, Token, id }));
            await dispatch(Get_ReservationApi_BYID({ Token, id: room_id }));
            await dispatch(GetAllBookingRecord({ Token }));
          } else if (result.isDenied) {
            MySwal.fire("Changes are not saved", "", "info");
          }
        });
        handleClose();
      } catch (error) {
        console.error("error", error);
        return error;
      }
    },
  });

  const [initValidation, setInitValidation] = useState(false);

  useEffect(() => {
    // Scroll and focus on the first field with an error
    if (initValidation && Object.keys(errors).length > 0) {
      const errorField = document.querySelector('[data-has-error="true"]');
      if (errorField) {
        errorField.scrollIntoView({ behavior: "smooth" });
        errorField.focus();
        setInitValidation(false);
      }
    }
  }, [errors, initValidation]);

  useEffect(() => {
    let perdayprice = +values.perdayprice;
    let total_days = +values.total_days;
    let discount = +values?.discount || 0;

    let taxable_price = +total_days * +perdayprice;
    let afterDiscount = taxable_price - discount;

    setFieldValue("taxable_price", afterDiscount);
    let total = 0,
      cgst,
      sgst,
      igst;

    if (values.gst_status) {
      if (!company_gst || company_gst?.startsWith("24")) {
        cgst = Math.ceil((afterDiscount * 6) / 100);
        sgst = Math.ceil((afterDiscount * 6) / 100);
        igst = 0;
        total += afterDiscount + cgst + sgst + igst;
        setFieldValue("cgst", cgst.toFixed(2));
        setFieldValue("sgst", sgst.toFixed(2));
        setFieldValue("igst", igst.toFixed(2));
      } else {
        cgst = 0;
        sgst = 0;
        igst = Math.ceil((afterDiscount * 12) / 100);
        total += afterDiscount + cgst + sgst + igst;
        setFieldValue("cgst", cgst.toFixed(2));
        setFieldValue("sgst", sgst.toFixed(2));
        setFieldValue("igst", igst.toFixed(2));
      }
    } else {
      cgst = 0;
      sgst = 0;
      igst = 0;
      total += afterDiscount + cgst + sgst + igst;
      setFieldValue("cgst", cgst.toFixed(2));
      setFieldValue("sgst", sgst.toFixed(2));
      setFieldValue("igst", igst.toFixed(2));
    }

    let advance_payment = +values.adv_payment || 0;

    let remaining_amount = total - advance_payment;

    setFieldValue("remaining_amount", remaining_amount.toFixed(2));
    setFieldValue("total_price", total.toFixed(2));
  }, [
    company_gst,
    values.total_days,
    values.perdayprice,
    values.adv_payment,
    values.discount,
    values.gst_status,
  ]);

  useEffect(() => {
    if (values.payment_status === "PAID") {
      setFieldValue("adv_payment", +values.total_price);
    } else if (values.payment_status === "UNPAID") {
      setFieldValue("adv_payment", 0);
    } else {
      let total = parseFloat(
        +values.taxable_price + +values.cgst + +values.sgst + +values.igst
      );
      let remaining_amount = parseFloat(total - +values.adv_payment);
      setFieldValue("total_price", total.toFixed(2));
      setFieldValue("remaining_amount", remaining_amount.toFixed(2));
    }
  }, [values.payment_status, values.adv_payment, values.total_price]);

  useEffect(() => {
    if (EditData) {
      const Booking = EditData
        ? dayjs(EditData.booking_date).toISOString()
        : null;
      const CheckIn = EditData ? dayjs(EditData.check_in).toISOString() : null;
      const Checkout = EditData
        ? dayjs(EditData.check_out).toISOString()
        : null;

      setValues((prevValues) => ({
        ...prevValues,
        booking_date: Booking,
        payment_type: EditData.payment_type,
        check_in: CheckIn,
        check_out: Checkout,
        perdayprice: EditData.perdayprice || 0,
        total_days: EditData.total_days,
        taxable_price: EditData.taxable_price,
        cgst: EditData.cgst,
        sgst: EditData.sgst,
        igst: EditData.igst,
        payment_status: EditData.payment_status,
        gst_status: EditData.gst_status,
        adv_payment: EditData.adv_payment,
        discount: EditData.discount,
        remaining_amount: EditData.remaining_amount,
        total_price: EditData.total_price,
      }));
    }
  }, [EditData]);

  const [status, setStatus] = useState(true);
  const [message, setMessage] = useState("");

  const handleRoomSearch = async ({
    check_in = values.check_in,
    check_out = values.check_out,
  }) => {
    const headers = {
      "Content-type": "application/json",
      Authorization: `Bearer ${Token}`,
    };
    let data = {
      check_in: check_in,
      check_out: check_out,
    };

    axios
      .post(
        `${process.env.REACT_APP_API_URL}/extend/checkout/${id}/${room_id}`,
        data,
        {
          headers,
        }
      )
      .then((response) => {
        if (response.data.status === true) {
          setStatus(true);
          setMessage(response.data.message);

          let startDate = new Date(check_in);
          let endDate = new Date(check_out);

          if (!isNaN(startDate) && !isNaN(endDate)) {
            if (endDate <= startDate) {
              endDate.setDate(endDate.getDate() + 1);
            }

            let difference = endDate.getTime() - startDate.getTime();
            let total_days = Math.ceil(difference / (1000 * 60 * 60 * 24));

            // if (total_days === 0) {
            //   total_days += 1;
            // } else {
            //   total_days = Math.ceil(difference / (1000 * 60 * 60 * 24));
            // }

            // endDate = dayjs(endDate).format("HH:mm");
            // checkOut = dayjs(checkOut).format("HH:mm");
            // // Compare the times
            // const isendDateGreater = dayjs(endDate, "HH:mm").isAfter(
            //   dayjs(checkOut, "HH:mm")
            // );
            // if (isendDateGreater) {
            //   total_days += 1;
            // }

            setFieldValue("perdayprice", +values?.perdayprice);
            setFieldValue("total_days", total_days);

            // let taxable_price = +total_days * +perdayprice
          }
        } else {
          setStatus(false);
          setMessage(response.data.message);
        }
      })
      .catch((error) => {
        setStatus(false);
        setMessage(error.response.data.message);
        console.error("error", error);
      });
  };

  return (
    <div>
      <Modal
        aria-labelledby="transition-modal-title"
        aria-describedby="transition-modal-description"
        open={open}
        onClose={(event, reason) => {
          if (reason !== "backdropClick") {
            handleClose();
          }
        }}
        closeAfterTransition
        slots={{ backdrop: StyledBackdrop }}
      >
        <Fade in={open}>
          <ModalContent sx={style}>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: IsMobile ? 2 : 20,
                height: "550px",
                overflow: "auto",
                "::-webkit-scrollbar": {
                  width: "0px",
                },
              }}
            >
              <form
                onSubmit={(e) => {
                  setInitValidation(true);
                  handleSubmit(e);
                }}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: IsMobile ? 2 : 1,
                }}
              >
                <Box
                  display={"flex"}
                  flexDirection={"column"}
                  gap={3}
                  mt={2}
                  width={"100%"}
                >
                  <Stack
                    direction={"row"}
                    spacing={2}
                    width={"100%"}
                    justifyContent={"space-between"}
                  >
                    <Typography variant="h5">Update Booking </Typography>
                    <Typography variant="h6">Edit :- {title} </Typography>
                  </Stack>

                  <Stack direction={"row"} spacing={3}>
                    <Box sx={{ flex: 1, width: "100%" }}>
                      <LocalizationProvider
                        dateAdapter={AdapterDayjs}
                        sx={{ flex: 1 }}
                      >
                        <DateTimePicker
                          label={
                            <>
                              Check In{" "}
                              <Typography
                                variant="h6"
                                color="error"
                                display={"inline"}
                              >
                                *
                              </Typography>
                            </>
                          }
                          format="DD/MM/YYYY hh:mm A"
                          name="check_in"
                          sx={{
                            width: "100%",
                            flex: 1,
                            "& .MuiInputBase-root": {
                              height: "2.7rem",
                            },
                          }}
                          data-has-error={!!errors.check_in} // Add this line
                          value={
                            values.check_in ? dayjs(values.check_in) : null
                          }
                          onChange={(value) => {
                            const isValidDate = dayjs(value).isValid();
                            if (!isValidDate) {
                              setFieldError("check_in", "invalid date");
                              setFieldValue("check_in", null);
                              return;
                            }
                            const formattedDate = dayjs(value).toISOString();
                            setFieldValue("check_in", formattedDate);
                            handleRoomSearch({ check_in: formattedDate });
                          }}
                          onBlur={handleBlur}
                          views={["year", "month", "day", "hours", "minutes"]}
                        />
                      </LocalizationProvider>

                      {errors.check_in && (
                        <Typography
                          variant="caption"
                          color={"error"}
                          style={{
                            marginTop: "3px",
                            marginLeft: "14px",
                            marginRight: "14px",
                            marginBottom: "0px",
                          }}
                        >
                          {errors.check_in}
                        </Typography>
                      )}
                      {status === false && (
                        <Typography
                          variant="caption"
                          color={"error"}
                          style={{
                            marginTop: "3px",
                            marginLeft: "14px",
                            marginRight: "14px",
                            marginBottom: "0px",
                          }}
                        >
                          {message}
                        </Typography>
                      )}
                    </Box>

                    <Box sx={{ flex: 1, width: "100%" }}>
                      <LocalizationProvider
                        dateAdapter={AdapterDayjs}
                        sx={{ flex: 1 }}
                      >
                        <DateTimePicker
                          label={
                            <>
                              Check Out{" "}
                              <Typography
                                variant="h6"
                                color="error"
                                display={"inline"}
                              >
                                *
                              </Typography>
                            </>
                          }
                          name="check_out"
                          format="DD/MM/YYYY hh:mm A"
                          value={
                            values.check_out ? dayjs(values.check_out) : null
                          }
                          onChange={(value) => {
                            const isValidDate = dayjs(value).isValid();
                            if (!isValidDate) {
                              setFieldError("check_out", "invalid date");
                              setFieldValue("check_out", null);
                              return;
                            }
                            const formattedDate = dayjs(value).toISOString();
                            setFieldValue("check_out", formattedDate);
                            handleRoomSearch({ check_out: formattedDate });
                          }}
                          data-has-error={!!errors.check_out} // Add this line
                          sx={{
                            width: "100%",
                            flex: 1,
                            "& .MuiInputBase-root": {
                              height: "2.7rem",
                            },
                          }}
                          views={["year", "month", "day", "hours", "minutes"]}
                        />
                      </LocalizationProvider>
                      {errors.check_out && (
                        <Typography
                          variant="caption"
                          color={"error"}
                          style={{
                            marginTop: "3px",
                            marginLeft: "14px",
                            marginRight: "14px",
                            marginBottom: "0px",
                          }}
                        >
                          {errors.check_out}
                        </Typography>
                      )}
                    </Box>
                  </Stack>

                  <Stack direction={"row"} spacing={3}>
                    <Box sx={{ width: "100%" }}>
                      <LocalizationProvider
                        dateAdapter={AdapterDayjs}
                        sx={{ flex: 1 }}
                      >
                        <DateTimePicker
                          label={
                            <>
                              Booking Date{" "}
                              <Typography
                                variant="h6"
                                color="error"
                                display={"inline"}
                              >
                                *
                              </Typography>
                            </>
                          }
                          name="booking_date"
                          format="DD/MM/YYYY hh:mm A"
                          value={
                            values.booking_date
                              ? dayjs(values.booking_date)
                              : dayjs(new Date())
                          }
                          data-has-error={!!errors.booking_date} // Add this line
                          onChange={(value) => {
                            const isValidDate = dayjs(value).isValid();
                            if (!isValidDate) {
                              setFieldError("booking_date", "invalid date");
                              setFieldValue("booking_date", null);
                              return;
                            }
                            const formattedDate = dayjs(value).toISOString();
                            setFieldValue("booking_date", formattedDate);
                          }}
                          onBlur={handleBlur}
                          sx={{
                            width: "100%",
                            flex: 1,
                            "& .MuiInputBase-root": {
                              height: "2.7rem",
                            },
                          }}
                          views={["year", "month", "day", "hours", "minutes"]}
                        />
                      </LocalizationProvider>
                      {errors.booking_date && (
                        <Typography
                          variant="caption"
                          color={"error"}
                          style={{
                            marginTop: "3px",
                            marginLeft: "14px",
                            marginRight: "14px",
                            marginBottom: "0px",
                          }}
                        >
                          {errors.booking_date}
                        </Typography>
                      )}
                    </Box>

                    <TextField
                      label={
                        <>
                          Total Days{" "}
                          <Typography
                            variant="h6"
                            color="error"
                            display={"inline"}
                          >
                            *
                          </Typography>
                        </>
                      }
                      variant="outlined"
                      size="small"
                      name="total_days"
                      type="number"
                      onWheel={numberInputOnWheelPreventChange}
                      disabled
                      sx={{ width: "100%" }}
                      data-has-error={!!errors.total_days} // Add this line
                      onChange={handleChange}
                      onBlur={handleBlur}
                      value={values.total_days}
                      helperText={touched.total_days && errors.total_days}
                      error={touched.total_days && errors.total_days}
                    />
                  </Stack>

                  <Stack direction={"row"} spacing={3}>
                    <TextField
                      label={
                        <>
                          Per Day Price{" "}
                          <Typography
                            variant="h6"
                            color="error"
                            display={"inline"}
                          >
                            *
                          </Typography>
                        </>
                      }
                      variant="outlined"
                      size="small"
                      name="perdayprice"
                      type="text"
                      data-has-error={!!errors.perdayprice} // Add this line
                      sx={{ width: "100%" }}
                      value={values.perdayprice}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      helperText={touched.perdayprice && errors.perdayprice}
                      error={Boolean(touched.perdayprice && errors.perdayprice)}
                    />

                    <TextField
                      label={
                        <>
                          Discount{" "}
                          <Typography
                            variant="h6"
                            color="error"
                            display={"inline"}
                          >
                            *
                          </Typography>
                        </>
                      }
                      variant="outlined"
                      size="small"
                      name="discount"
                      value={values.discount}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      data-has-error={!!errors.discount} // Add this line
                      type="number"
                      onWheel={numberInputOnWheelPreventChange}
                      sx={{ width: "100%" }}
                      helperText={touched.discount && errors.discount}
                      error={touched.discount && errors.discount}
                    />
                  </Stack>
                  <Stack direction={"row"} spacing={3}>
                    <TextField
                      label={
                        <>
                          Taxable Price{" "}
                          <Typography
                            variant="h6"
                            color="error"
                            display={"inline"}
                          >
                            *
                          </Typography>
                        </>
                      }
                      variant="outlined"
                      size="small"
                      name="taxable_price"
                      type="number"
                      disabled
                      onWheel={numberInputOnWheelPreventChange}
                      data-has-error={!!errors.taxable_price} // Add this line
                      sx={{ width: "100%" }}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      value={values.taxable_price || ""}
                      helperText={touched.taxable_price && errors.taxable_price}
                      error={touched.taxable_price && errors.taxable_price}
                    />
                    <FormControl
                      sx={{ width: "100%" }}
                      error={Boolean(touched.gst_status && errors.gst_status)}
                      size="small"
                    >
                      <InputLabel id="demo-simple-select-label2">
                        GST Status
                        <Typography
                          variant="h6"
                          color="error"
                          display={"inline"}
                        >
                          *
                        </Typography>
                      </InputLabel>
                      <Select
                        labelId="demo-simple-select-label2"
                        id="demo-simple-select2"
                        label="Select person"
                        name="gst_status"
                        value={values.gst_status}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        data-has-error={!!errors.gst_status} // Add this line
                      >
                        <MenuItem value={true}>WITH GST</MenuItem>
                        <MenuItem value={false}>WITHOUT GST</MenuItem>
                      </Select>
                      {touched.gst_status && errors.gst_status && (
                        <Typography
                          variant="caption"
                          color={"error"}
                          style={{
                            marginTop: "3px",
                            marginLeft: "14px",
                            marginRight: "14px",
                            marginBottom: "0px",
                          }}
                        >
                          {errors.gst_status}
                        </Typography>
                      )}
                    </FormControl>
                  </Stack>

                  <Stack direction={"row"} spacing={3}>
                    <TextField
                      label={
                        <>
                          CGST{" "}
                          <Typography
                            variant="h6"
                            color="error"
                            display={"inline"}
                          >
                            *
                          </Typography>
                        </>
                      }
                      variant="outlined"
                      name="cgst"
                      size="small"
                      type="number"
                      onWheel={numberInputOnWheelPreventChange}
                      data-has-error={!!errors.cgst} // Add this line
                      onChange={handleChange}
                      onBlur={handleBlur}
                      sx={{ width: "100%" }}
                      disabled
                      value={values.cgst}
                      helperText={touched.cgst && errors.cgst}
                      error={touched.cgst && errors.cgst}
                    />

                    <TextField
                      label={
                        <>
                          SGST{" "}
                          <Typography
                            variant="h6"
                            color="error"
                            display={"inline"}
                          >
                            *
                          </Typography>
                        </>
                      }
                      disabled
                      variant="outlined"
                      name="sgst"
                      size="small"
                      type="number"
                      onWheel={numberInputOnWheelPreventChange}
                      data-has-error={!!errors.sgst} // Add this line
                      onChange={handleChange}
                      onBlur={handleBlur}
                      sx={{ width: "100%" }}
                      value={values.sgst}
                      helperText={touched.sgst && errors.sgst}
                      error={touched.sgst && errors.sgst}
                    />
                  </Stack>

                  <Stack direction={"row"} spacing={3}>
                    <TextField
                      label={
                        <>
                          IGST{" "}
                          <Typography
                            variant="h6"
                            color="error"
                            display={"inline"}
                          >
                            *
                          </Typography>
                        </>
                      }
                      variant="outlined"
                      name="igst"
                      size="small"
                      type="number"
                      onWheel={numberInputOnWheelPreventChange}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      data-has-error={!!errors.igst} // Add this line
                      sx={{ width: "100%" }}
                      value={values.igst}
                      helperText={touched.igst && errors.igst}
                      error={touched.igst && errors.igst}
                      disabled
                    />

                    <FormControl
                      sx={{ width: "100%" }}
                      error={touched.payment_type && errors.payment_type}
                      size="small"
                    >
                      <InputLabel id="demo-simple-select-label">
                        Payment Type
                        <Typography
                          variant="h6"
                          color="error"
                          display={"inline"}
                        >
                          *
                        </Typography>
                      </InputLabel>
                      <Select
                        sx={{ width: "100%" }}
                        labelId="demo-simple-select-label"
                        id="demo-simple-select"
                        label="Select person"
                        name="payment_type"
                        value={values.payment_type}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        data-has-error={!!errors.payment_type} // Add this line
                      >
                        <MenuItem value={"CASH"}>Cash</MenuItem>
                        <MenuItem value={"UPI"}>UPI</MenuItem>
                        <MenuItem value={"CARD"}>CARD</MenuItem>
                        <MenuItem value={"CHEQUE"}>CHEQUE</MenuItem>
                      </Select>
                      {touched.payment_type && errors.payment_type && (
                        <Typography
                          variant="caption"
                          color={"error"}
                          style={{
                            marginTop: "3px",
                            marginLeft: "14px",
                            marginRight: "14px",
                            marginBottom: "0px",
                          }}
                        >
                          {errors.payment_type}
                        </Typography>
                      )}
                    </FormControl>
                  </Stack>
                  <Divider />

                  <Stack direction={"row"} spacing={3} mb={3}>
                    <FormControl
                      sx={{ flex: 1 }}
                      helperText={
                        touched.payment_status && errors.payment_status
                      }
                      error={touched.payment_status && errors.payment_status}
                      size="small"
                    >
                      <InputLabel id="demo-simple-select-label">
                        Payment status
                        <Typography
                          variant="h6"
                          color="error"
                          display={"inline"}
                        >
                          *
                        </Typography>
                      </InputLabel>
                      <Select
                        labelId="demo-simple-select-label"
                        id="demo-simple-select"
                        label="Payment status"
                        name="payment_status"
                        value={values.payment_status}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        data-has-error={!!errors.payment_status} // Add this line
                        disabled
                      >
                        <MenuItem value={"PAID"}>PAID</MenuItem>
                        <MenuItem value={"UNPAID"}>UNPAID</MenuItem>
                        <MenuItem value={"PARTIAL"}>PARTIAL</MenuItem>
                      </Select>
                      {touched.payment_status && errors.payment_status && (
                        <Typography
                          variant="caption"
                          color={"error"}
                          style={{
                            marginTop: "3px",
                            marginLeft: "14px",
                            marginRight: "14px",
                            marginBottom: "0px",
                          }}
                        >
                          {errors.payment_status}
                        </Typography>
                      )}
                    </FormControl>

                    <TextField
                      label={
                        <>
                          Advance Payment{" "}
                          <Typography
                            variant="h6"
                            color="error"
                            display={"inline"}
                          >
                            *
                          </Typography>
                        </>
                      }
                      variant="outlined"
                      size="small"
                      name="adv_payment"
                      value={values.adv_payment}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      data-has-error={!!errors.adv_payment} // Add this line
                      disabled
                      type="number"
                      onWheel={numberInputOnWheelPreventChange}
                      sx={{ flex: 1 }}
                      helperText={touched.adv_payment && errors.adv_payment}
                      error={touched.adv_payment && errors.adv_payment}
                    />
                  </Stack>

                  {/* 
                  <Stack direction={"row"} spacing={3}>

                    <TextField
                      label={
                        <>
                          After discount price{" "}
                          <Typography
                            variant="h6"
                            color="error"
                            display={"inline"}
                          >
                            *
                          </Typography>
                        </>
                      }
                      variant="outlined"
                      size="small"
                      name="after_discount_price"
                      value={values.after_discount_price}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      data-has-error={!!errors.after_discount_price} // Add this line
                      type="number"
                      disabled
                      onWheel={numberInputOnWheelPreventChange}
                      sx={{ width: "48%" }}
                      helperText={
                        touched.after_discount_price &&
                        errors.after_discount_price
                      }
                      error={Boolean(
                        touched.after_discount_price &&
                          errors.after_discount_price
                      )}
                    /> 
                  </Stack>
                    */}
                  <Stack direction={"row"} spacing={3}>
                    <TextField
                      label={
                        <>
                          Rmaining Amount{" "}
                          <Typography
                            variant="h6"
                            color="error"
                            display={"inline"}
                          >
                            *
                          </Typography>
                        </>
                      }
                      name="remaining_amount"
                      variant="outlined"
                      size="small"
                      type="number"
                      onWheel={numberInputOnWheelPreventChange}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      sx={{ width: "100%" }}
                      value={values.remaining_amount}
                      data-has-error={!!errors.remaining_amount} // Add this line
                      helperText={
                        touched.remaining_amount && errors.remaining_amount
                      }
                      error={
                        touched.remaining_amount && errors.remaining_amount
                      }
                      disabled
                    />
                    <TextField
                      label={
                        <>
                          Total{" "}
                          <Typography
                            variant="h6"
                            color="error"
                            display={"inline"}
                          >
                            *
                          </Typography>
                        </>
                      }
                      name="total_price"
                      variant="outlined"
                      size="small"
                      type="number"
                      onWheel={numberInputOnWheelPreventChange}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      sx={{ width: "100%" }}
                      value={values.total_price}
                      helperText={touched.total_price && errors.total_price}
                      error={touched.total_price && errors.total_price}
                      data-has-error={!!errors.total_price} // Add this line
                      disabled
                    />
                  </Stack>
                </Box>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    gap: 20,
                    justifyContent: "center",
                    marginTop: 25,
                  }}
                >
                  <Button
                    variant={"contained"}
                    type="submit"
                    color="success"
                    disabled={!status ? true : false}
                  >
                    submit
                  </Button>
                  <Button
                    variant="contained"
                    type="button"
                    color="error"
                    onClick={handleClose}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </Box>
          </ModalContent>
        </Fade>
      </Modal>
    </div>
  );
}

export function AddCompany({ handleClose, open }) {
  const IsMobile = useMediaQuery("(min-width:600px)");
  const Token = Cookies.get("Token");
  const dispatch = useDispatch();

  const initialValues = {
    company_name: "",
    company_gst: "",
  };
  const {
    errors,
    values,
    handleBlur,
    handleChange,
    handleSubmit,
    touched,
    setFieldError,
  } = useFormik({
    initialValues,
    validationSchema: CompanySchema,
    onSubmit: async (values) => {
      try {
        const formdata = new FormData();
        Object.entries(values).forEach(([key, val]) => {
          formdata.append(key, val);
        });

        await dispatch(PostCompanyApi({ Token, values }));
        await dispatch(GetCompanyApi({ Token }));
      } catch (error) {
        console.error("error", error);
        return error;
      }
      handleClose();
    },
  });

  const [initValidation, setInitValidation] = useState(false);

  useEffect(() => {
    // Scroll and focus on the first field with an error
    if (initValidation && Object.keys(errors).length > 0) {
      const errorField = document.querySelector('[data-has-error="true"]');
      if (errorField) {
        errorField.scrollIntoView({ behavior: "smooth" });
        errorField.focus();
        setInitValidation(false);
      }
    }
  }, [errors, initValidation]);

  return (
    <div>
      <Modal
        aria-labelledby="transition-modal-title"
        aria-describedby="transition-modal-description"
        open={open}
        onClose={(event, reason) => {
          if (reason !== "backdropClick") {
            handleClose();
          }
        }}
        closeAfterTransition
        slots={{ backdrop: StyledBackdrop }}
      >
        <Fade in={open}>
          <ModalContent sx={style}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: IsMobile ? 30 : 20,
              }}
            >
              <Typography
                variant="h6"
                sx={{ textAlign: "center", textTransform: "capitalize" }}
              >
                Add Company
              </Typography>
              <form
                onSubmit={(e) => {
                  setInitValidation(true);
                  handleSubmit(e);
                }}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: IsMobile ? 30 : 20,
                }}
              >
                <Stack direction={"column"} spacing={2} sx={{ marginTop: 1 }}>
                  <TextField
                    label={
                      <>
                        Company Name{" "}
                        <Typography
                          variant="h6"
                          color="error"
                          display={"inline"}
                        >
                          *
                        </Typography>
                      </>
                    }
                    variant="outlined"
                    size="small"
                    name="company_name"
                    type="text"
                    sx={{
                      width: "100%",
                      "& .MuiFormLabel-root": {
                        fontSize: "16px",
                      },
                    }}
                    value={values.company_name}
                    data-has-error={!!errors.company_name} // Add this line
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={touched.company_name && errors.company_name}
                    helperText={touched.company_name && errors.company_name}
                  />

                  <TextField
                    label={
                      <>
                        GST Number{" "}
                        <Typography
                          variant="h6"
                          color="error"
                          display={"inline"}
                        >
                          *
                        </Typography>
                      </>
                    }
                    variant="outlined"
                    size="small"
                    name="company_gst"
                    type="text"
                    sx={{
                      width: "100%",
                      "& .MuiFormLabel-root": {
                        fontSize: "16px",
                      },
                    }}
                    value={values.company_gst}
                    data-has-error={!!errors.company_gst} // Add this line
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={touched.company_gst && errors.company_gst}
                    helperText={touched.company_gst && errors.company_gst}
                  />
                </Stack>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    gap: 5,
                    justifyContent: "center",
                  }}
                >
                  <Button variant={"contained"} type="submit" color="success">
                    submit
                  </Button>
                  <Button
                    type="button"
                    variant="contained"
                    color="error"
                    onClick={handleClose}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </div>
          </ModalContent>
        </Fade>
      </Modal>
    </div>
  );
}

export function EditCompany({ handleClose, open, data }) {
  const IsMobile = useMediaQuery("(min-width:600px)");
  const dispatch = useDispatch();
  const Token = Cookies.get("Token");
  const { id } = data;
  const initialValues = {
    company_name: "",
    company_gst: "",
  };
  const {
    errors,
    values,
    handleBlur,
    handleChange,
    handleSubmit,
    touched,
    setValues,
    setFieldError,
  } = useFormik({
    initialValues,
    validationSchema: CompanySchema,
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
            await dispatch(PutCompanyApi({ Token, values, id }));
            await dispatch(GetCompanyApi({ Token }));
          } else if (result.isDenied) {
            MySwal.fire("Changes are not saved", "", "info");
          }
        });
      } catch (error) {
        console.error("error", error);
        return error;
      }
      handleClose();
    },
  });

  useEffect(() => {
    setValues({
      ...values,
      company_name: data.company_name ? data.company_name : "",
      company_gst: data.company_gst ? data.company_gst : "",
    });
  }, [data]);

  const [initValidation, setInitValidation] = useState(false);

  useEffect(() => {
    // Scroll and focus on the first field with an error
    if (initValidation && Object.keys(errors).length > 0) {
      const errorField = document.querySelector('[data-has-error="true"]');
      if (errorField) {
        errorField.scrollIntoView({ behavior: "smooth" });
        errorField.focus();
        setInitValidation(false);
      }
    }
  }, [errors, initValidation]);

  return (
    <div>
      <Modal
        aria-labelledby="transition-modal-title"
        aria-describedby="transition-modal-description"
        open={open}
        onClose={(event, reason) => {
          if (reason !== "backdropClick") {
            handleClose();
          }
        }}
        closeAfterTransition
        slots={{ backdrop: StyledBackdrop }}
      >
        <Fade in={open}>
          <ModalContent sx={style}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: IsMobile ? 30 : 20,
              }}
            >
              <Typography
                variant="h6"
                sx={{ textAlign: "center", textTransform: "capitalize" }}
              >
                Edit Company
              </Typography>
              <form
                onSubmit={(e) => {
                  setInitValidation(true);
                  handleSubmit(e);
                }}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: IsMobile ? 30 : 20,
                }}
              >
                <Stack direction={"column"} spacing={2} sx={{ marginTop: 1 }}>
                  <TextField
                    label={
                      <>
                        Name{" "}
                        <Typography
                          variant="h6"
                          color="error"
                          display={"inline"}
                        >
                          *
                        </Typography>
                      </>
                    }
                    variant="outlined"
                    size="small"
                    name="company_name"
                    data-has-error={!!errors.company_name} // Add this line
                    type="text"
                    sx={{
                      width: "100%",
                      "& .MuiFormLabel-root": {
                        fontSize: "16px",
                      },
                    }}
                    value={values.company_name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={touched.company_name && errors.company_name}
                    helperText={touched.company_name && errors.company_name}
                  />
                  <TextField
                    label={
                      <>
                        GST Number{" "}
                        <Typography
                          variant="h6"
                          color="error"
                          display={"inline"}
                        >
                          *
                        </Typography>
                      </>
                    }
                    variant="outlined"
                    size="small"
                    name="company_gst"
                    type="text"
                    sx={{
                      width: "100%",
                      "& .MuiFormLabel-root": {
                        fontSize: "16px",
                      },
                    }}
                    value={values.company_gst}
                    data-has-error={!!errors.company_gst} // Add this line
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={touched.company_gst && errors.company_gst}
                    helperText={touched.company_gst && errors.company_gst}
                  />
                </Stack>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    gap: 5,
                    justifyContent: "center",
                  }}
                >
                  <Button variant={"contained"} type="submit" color="success">
                    submit
                  </Button>
                  <Button
                    type="button"
                    variant="contained"
                    color="error"
                    onClick={handleClose}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </div>
          </ModalContent>
        </Fade>
      </Modal>
    </div>
  );
}
// export function AddCategory({ handleClose, open }) {
//   const IsMobile = useMediaQuery("(min-width:600px)");
//   const Token = Cookies.get("Token");
//   const dispatch = useDispatch();

//   const initialValues = {
//     name: "",
//   };
//   const { errors, values, handleBlur, handleChange, handleSubmit, touched } =
//     useFormik({
//       initialValues,
//       validationSchema: FoodCategorySchema,
//       onSubmit: async (values) => {
//         try {
//           const formdata = new FormData();
//           Object.entries(values).forEach(([key, val]) => {
//             formdata.append(key, val);
//           });

//           await dispatch(PostCategoryApi({ Token, values }));
//           await dispatch(GetCategoryApi({ Token }));
//         } catch (error) {
//           console.error("error", error);
//           return error;
//         }
//         handleClose();
//       },
//     });

//   const [initValidation, setInitValidation] = useState(false);

//   useEffect(() => {
//     // Scroll and focus on the first field with an error
//     if (initValidation && Object.keys(errors).length > 0) {
//       const errorField = document.querySelector('[data-has-error="true"]');
//       if (errorField) {
//         errorField.scrollIntoView({ behavior: "smooth" });
//         errorField.focus();
//         setInitValidation(false);
//       }
//     }
//   }, [errors, initValidation]);

//   return (
//     <div>
//       <Modal
//         aria-labelledby="transition-modal-title"
//         aria-describedby="transition-modal-description"
//         open={open}
//         onClose={(event, reason) => {
//           if (reason !== "backdropClick") {
//             handleClose();
//           }
//         }}
//         closeAfterTransition
//         slots={{ backdrop: StyledBackdrop }}
//       >
//         <Fade in={open}>
//           <ModalContent sx={style}>
//             <div
//               style={{
//                 display: "flex",
//                 flexDirection: "column",
//                 gap: IsMobile ? 30 : 20,
//               }}
//             >
//               <Typography
//                 variant="h6"
//                 sx={{ textAlign: "center", textTransform: "capitalize" }}
//               >
//                 Add Category
//               </Typography>
//               <form
//                 onSubmit={(e) => {
//                   setInitValidation(true);
//                   handleSubmit(e);
//                 }}
//                 style={{
//                   display: "flex",
//                   flexDirection: "column",
//                   gap: IsMobile ? 30 : 20,
//                 }}
//               >
//                 <Stack direction={"column"} spacing={2} sx={{ marginTop: 1 }}>
//                   <TextField
//                     label=" Category Name"
//                     variant="outlined"
//                     size="small"
//                     name="name"
//                     type="text"
//                     sx={{ width: "100%" }}
//                     value={values.name}
//                     data-has-error={!!errors.name} // Add this line
//                     onChange={handleChange}
//                     onBlur={handleBlur}
//                     error={touched.name && errors.name}
//                     helperText={touched.name && errors.name}
//                   />
//                 </Stack>

//                 <div
//                   style={{
//                     display: "flex",
//                     flexDirection: "row",
//                     gap: 5,
//                     justifyContent: "center",
//                   }}
//                 >
//                   <Button variant={"contained"} type="submit" color="success">
//                     submit
//                   </Button>
//                   <Button
//                     type="button"
//                     variant="contained"
//                     color="error"
//                     onClick={handleClose}
//                   >
//                     Cancel
//                   </Button>
//                 </div>
//               </form>
//             </div>
//           </ModalContent>
//         </Fade>
//       </Modal>
//     </div>
//   );
// }

// export function EditCategory({ handleClose, open, data }) {
//   const IsMobile = useMediaQuery("(min-width:600px)");
//   const dispatch = useDispatch();
//   const Token = Cookies.get("Token");
//   const { id } = data;
//   const initialValues = {
//     name: "",
//   };
//   const {
//     errors,
//     values,
//     handleBlur,
//     handleChange,
//     handleSubmit,
//     touched,
//     setValues,
//   } = useFormik({
//     initialValues,
//     validationSchema: FoodCategorySchema,
//     onSubmit: async (values) => {
//       try {
//         MySwal.fire({
//           title: "Do you want to save the changes?",
//           showDenyButton: true,
//           showCancelButton: true,
//           confirmButtonText: "Save",
//           denyButtonText: `Don't save`,
//         }).then(async (result) => {
//           if (result.isConfirmed) {
//             await dispatch(PutCategoryApi({ Token, values, id }));
//             await dispatch(GetCategoryApi({ Token }));
//           } else if (result.isDenied) {
//             MySwal.fire("Changes are not saved", "", "info");
//           }
//         });
//       } catch (error) {
//         console.error("error", error);
//         return error;
//       }
//       handleClose();
//     },
//   });

//   useEffect(() => {
//     setValues({
//       ...values,
//       name: data.name ? data.name : "",
//     });
//   }, [data]);

//   const [initValidation, setInitValidation] = useState(false);

//   useEffect(() => {
//     // Scroll and focus on the first field with an error
//     if (initValidation && Object.keys(errors).length > 0) {
//       const errorField = document.querySelector('[data-has-error="true"]');
//       if (errorField) {
//         errorField.scrollIntoView({ behavior: "smooth" });
//         errorField.focus();
//         setInitValidation(false);
//       }
//     }
//   }, [errors, initValidation]);

//   return (
//     <div>
//       <Modal
//         aria-labelledby="transition-modal-title"
//         aria-describedby="transition-modal-description"
//         open={open}
//         onClose={(event, reason) => {
//           if (reason !== "backdropClick") {
//             handleClose();
//           }
//         }}
//         closeAfterTransition
//         slots={{ backdrop: StyledBackdrop }}
//       >
//         <Fade in={open}>
//           <ModalContent sx={style}>
//             <div
//               style={{
//                 display: "flex",
//                 flexDirection: "column",
//                 gap: IsMobile ? 30 : 20,
//               }}
//             >
//               <Typography
//                 variant="h6"
//                 sx={{ textAlign: "center", textTransform: "capitalize" }}
//               >
//                 Edit Category
//               </Typography>
//               <form
//                 onSubmit={(e) => {
//                   setInitValidation(true);
//                   handleSubmit(e);
//                 }}
//                 style={{
//                   display: "flex",
//                   flexDirection: "column",
//                   gap: IsMobile ? 30 : 20,
//                 }}
//               >
//                 <Stack direction={"column"} spacing={2} sx={{ marginTop: 1 }}>
//                   <TextField
//                     label=" Name"
//                     variant="outlined"
//                     size="small"
//                     name="name"
//                     data-has-error={!!errors.name} // Add this line
//                     type="text"
//                     sx={{ width: "100%" }}
//                     value={values.name}
//                     onChange={handleChange}
//                     onBlur={handleBlur}
//                     error={touched.name && errors.name}
//                     helperText={touched.name && errors.name}
//                   />
//                 </Stack>

//                 <div
//                   style={{
//                     display: "flex",
//                     flexDirection: "row",
//                     gap: 5,
//                     justifyContent: "center",
//                   }}
//                 >
//                   <Button variant={"contained"} type="submit" color="success">
//                     submit
//                   </Button>
//                   <Button
//                     type="button"
//                     variant="contained"
//                     color="error"
//                     onClick={handleClose}
//                   >
//                     Cancel
//                   </Button>
//                 </div>
//               </form>
//             </div>
//           </ModalContent>
//         </Fade>
//       </Modal>
//     </div>
//   );
// }

export function AddExpense({ handleClose, open }) {
  const IsMobile = useMediaQuery("(min-width:600px)");
  const Token = Cookies.get("Token");
  const dispatch = useDispatch();
  const initialValues = {
    date: dayjs(new Date()).toISOString(),
    description: "",
    amount: "",
  };
  const {
    errors,
    values,
    handleBlur,
    handleChange,
    setFieldValue,
    handleSubmit,
    touched,
    setFieldError,
  } = useFormik({
    initialValues,
    validationSchema: ExpenseSchema,
    onSubmit: async (values) => {
      try {
        await dispatch(PostExpenseApi({ Token, values }));
        await dispatch(GetExpenseApi({ Token }));
      } catch (error) {
        console.error("error", error);
        return error;
      }
      handleClose();
    },
  });

  const [initValidation, setInitValidation] = useState(false);

  useEffect(() => {
    // Scroll and focus on the first field with an error
    if (initValidation && Object.keys(errors).length > 0) {
      const errorField = document.querySelector('[data-has-error="true"]');
      if (errorField) {
        errorField.scrollIntoView({ behavior: "smooth" });
        errorField.focus();
        setInitValidation(false);
      }
    }
  }, [errors, initValidation]);

  return (
    <div>
      <Modal
        aria-labelledby="transition-modal-title"
        aria-describedby="transition-modal-description"
        open={open}
        onClose={(event, reason) => {
          if (reason !== "backdropClick") {
            handleClose();
          }
        }}
        closeAfterTransition
        slots={{ backdrop: StyledBackdrop }}
      >
        <Fade in={open}>
          <ModalContent sx={style}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: IsMobile ? 10 : 5,
              }}
            >
              <Typography
                variant="h6"
                sx={{ textAlign: "center", textTransform: "capitalize" }}
              >
                Add Expense
              </Typography>
              <form
                onSubmit={(e) => {
                  setInitValidation(true);
                  handleSubmit(e);
                }}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: IsMobile ? 30 : 20,
                }}
              >
                <Stack direction={"column"} spacing={2} sx={{ marginTop: 1 }}>
                  <Box sx={{ width: "100%" }}>
                    <LocalizationProvider
                      dateAdapter={AdapterDayjs}
                      sx={{ flex: 1 }}
                    >
                      <DateTimePicker
                        label={
                          <>
                            Date{" "}
                            <Typography
                              variant="h6"
                              color="error"
                              display={"inline"}
                            >
                              *
                            </Typography>
                          </>
                        }
                        name="date"
                        format="DD/MM/YYYY hh:mm A"
                        value={
                          values.date ? dayjs(values.date) : dayjs(new Date())
                        }
                        data-has-error={!!errors.date} // Add this line
                        onChange={(value) => {
                          const isValidDate = dayjs(value).isValid();
                          if (!isValidDate) {
                            setFieldError("date", "invalid date");
                            setFieldValue("date", null);
                            return;
                          }
                          const formattedDate = dayjs(value).toISOString();
                          setFieldValue("date", formattedDate);
                        }}
                        onBlur={handleBlur}
                        sx={{ width: "100%", flex: 1 }}
                        views={["year", "month", "day", "hours", "minutes"]}
                      />
                    </LocalizationProvider>
                    {errors.date && (
                      <Typography
                        variant="caption"
                        color={"error"}
                        style={{
                          marginTop: "3px",
                          marginLeft: "14px",
                          marginRight: "14px",
                          marginBottom: "0px",
                        }}
                      >
                        {errors.date}
                      </Typography>
                    )}
                  </Box>

                  <TextField
                    label={
                      <>
                        Amount{" "}
                        <Typography
                          variant="h6"
                          color="error"
                          display={"inline"}
                        >
                          *
                        </Typography>
                      </>
                    }
                    variant="outlined"
                    name="amount"
                    type="number"
                    onWheel={numberInputOnWheelPreventChange}
                    sx={{
                      width: "100%",
                      "& .MuiFormLabel-root": {
                        fontSize: "16px",
                      },
                    }}
                    value={values.amount}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    data-has-error={!!errors.amount} // Add this line
                    error={touched.amount && errors.amount}
                    helperText={touched.amount && errors.amount}
                  />

                  <TextField
                    label={
                      <>
                        Description{" "}
                        <Typography
                          variant="h6"
                          color="error"
                          display={"inline"}
                        >
                          *
                        </Typography>
                      </>
                    }
                    variant="outlined"
                    name="description"
                    type="text"
                    sx={{
                      width: "100%",
                      "& .MuiFormLabel-root": {
                        fontSize: "16px",
                      },
                    }}
                    value={values.description}
                    data-has-error={!!errors.description} // Add this line
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={touched.description && errors.description}
                    helperText={touched.description && errors.description}
                  />
                </Stack>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    gap: 5,
                    justifyContent: "center",
                  }}
                >
                  <Button variant={"contained"} type="submit" color="success">
                    submit
                  </Button>
                  <Button
                    type="button"
                    variant="contained"
                    color="error"
                    onClick={handleClose}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </div>
          </ModalContent>
        </Fade>
      </Modal>
    </div>
  );
}

export function EditExpense({ handleClose, open, data }) {
  const IsMobile = useMediaQuery("(min-width:600px)");
  const dispatch = useDispatch();
  const Token = Cookies.get("Token");
  const { id } = data;
  const initialValues = {
    date: "",
    description: "",
    amount: "",
  };
  const {
    errors,
    values,
    handleBlur,
    handleChange,
    handleSubmit,
    setFieldValue,
    touched,
    setValues,
    setFieldError,
  } = useFormik({
    initialValues,
    validationSchema: ExpenseSchema,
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
            await dispatch(PutExpenseApi({ Token, values, id }));
            await dispatch(GetExpenseApi({ Token }));
          } else if (result.isDenied) {
            MySwal.fire("Changes are not saved", "", "info");
          }
        });
      } catch (error) {
        console.error("error", error);
        return error;
      }
      handleClose();
    },
  });

  useEffect(() => {
    const expenseDate =
      data && data?.date ? dayjs(data?.date).toISOString() : null;
    setValues({
      ...values,
      description: data.description ? data.description : "",
      amount: data.amount ? data.amount : "",
      date: expenseDate,
    });
  }, [data]);

  const [initValidation, setInitValidation] = useState(false);

  useEffect(() => {
    // Scroll and focus on the first field with an error
    if (initValidation && Object.keys(errors).length > 0) {
      const errorField = document.querySelector('[data-has-error="true"]');
      if (errorField) {
        errorField.scrollIntoView({ behavior: "smooth" });
        errorField.focus();
        setInitValidation(false);
      }
    }
  }, [errors, initValidation]);

  return (
    <div>
      <Modal
        aria-labelledby="transition-modal-title"
        aria-describedby="transition-modal-description"
        open={open}
        onClose={(event, reason) => {
          if (reason !== "backdropClick") {
            handleClose();
          }
        }}
        closeAfterTransition
        slots={{ backdrop: StyledBackdrop }}
      >
        <Fade in={open}>
          <ModalContent sx={style}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: IsMobile ? 10 : 5,
              }}
            >
              <Typography
                variant="h6"
                sx={{ textAlign: "center", textTransform: "capitalize" }}
              >
                Edit Expense
              </Typography>
              <form
                onSubmit={(e) => {
                  setInitValidation(true);
                  handleSubmit(e);
                }}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: IsMobile ? 30 : 20,
                }}
              >
                <Stack direction={"column"} spacing={2} sx={{ marginTop: 1 }}>
                  <Box sx={{ width: "100%" }}>
                    <LocalizationProvider
                      dateAdapter={AdapterDayjs}
                      sx={{ flex: 1 }}
                    >
                      <DateTimePicker
                        label={
                          <>
                            Date{" "}
                            <Typography
                              variant="h6"
                              color="error"
                              display={"inline"}
                            >
                              *
                            </Typography>
                          </>
                        }
                        name="date"
                        format="DD/MM/YYYY hh:mm A"
                        value={
                          values.date ? dayjs(values.date) : dayjs(new Date())
                        }
                        data-has-error={!!errors.date} // Add this line
                        onChange={(value) => {
                          const isValidDate = dayjs(value).isValid();
                          if (!isValidDate) {
                            setFieldError("date", "invalid date");
                            setFieldValue("date", null);
                            return;
                          }
                          const formattedDate = dayjs(value).toISOString();
                          setFieldValue("date", formattedDate);
                        }}
                        onBlur={handleBlur}
                        sx={{ width: "100%", flex: 1 }}
                        views={["year", "month", "day", "hours", "minutes"]}
                      />
                    </LocalizationProvider>
                    {errors.date && (
                      <Typography
                        variant="caption"
                        color={"error"}
                        style={{
                          marginTop: "3px",
                          marginLeft: "14px",
                          marginRight: "14px",
                          marginBottom: "0px",
                        }}
                      >
                        {errors.date}
                      </Typography>
                    )}
                  </Box>

                  <TextField
                    label={
                      <>
                        Amount{" "}
                        <Typography
                          variant="h6"
                          color="error"
                          display={"inline"}
                        >
                          *
                        </Typography>
                      </>
                    }
                    variant="outlined"
                    name="amount"
                    type="number"
                    onWheel={numberInputOnWheelPreventChange}
                    sx={{
                      width: "100%",
                      "& .MuiFormLabel-root": {
                        fontSize: "16px",
                      },
                    }}
                    value={values.amount}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={touched.amount && errors.amount}
                    helperText={touched.amount && errors.amount}
                    data-has-error={!!errors.amount} // Add this line
                  />

                  <TextField
                    label={
                      <>
                        Description{" "}
                        <Typography
                          variant="h6"
                          color="error"
                          display={"inline"}
                        >
                          *
                        </Typography>
                      </>
                    }
                    variant="outlined"
                    name="description"
                    type="text"
                    sx={{
                      width: "100%",
                      "& .MuiFormLabel-root": {
                        fontSize: "16px",
                      },
                    }}
                    value={values.description}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={touched.description && errors.description}
                    helperText={touched.description && errors.description}
                    data-has-error={!!errors.description} // Add this line
                  />
                </Stack>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    gap: 5,
                    justifyContent: "center",
                  }}
                >
                  <Button variant={"contained"} type="submit" color="success">
                    submit
                  </Button>
                  <Button
                    type="button"
                    variant="contained"
                    color="error"
                    onClick={handleClose}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </div>
          </ModalContent>
        </Fade>
      </Modal>
    </div>
  );
}

// Edit Booking Model
export function EditBillingModel({ handleClose, open, EditData }) {
  const IsMobile = useMediaQuery("(min-width:600px)");
  const dispatch = useDispatch();
  const Token = Cookies.get("Token");

  const { perdayprice = 0, bill_id, id, room_id } = EditData;
  const { title, tax_type } = EditData.room;

  useEffect(() => {
    const FetchData = async () => {
      try {
        await dispatch(GetCompanyApi({ Token }));
      } catch (error) {
        console.error("error", error);
        return error;
      }
    };
    FetchData();
  }, [Token, dispatch]);

  const { CompanyData } = useSelector((state) => state.CompanyStore);

  const initialValues = {
    invoice_date: null,
    fullname: "",
    phone_number: "",
    email: "",
    company_name: "",
    company_gst: "",
    booking_date: null,
    payment_type: "",
    check_in: null,
    check_out: null,
    perdayprice: 0,
    total_days: 0,
    total_price: 0,
    payment_status: "",
    gst_status: null,
    adv_payment: 0,
    cgst: 0,
    sgst: 0,
    igst: 0,
    taxable_price: 0,
    remaining_amount: "",
    discount: 0,
  };

  const {
    values,
    errors,
    handleBlur,
    handleChange,
    handleSubmit,
    setFieldValue,
    touched,
    setValues,
    setFieldError,
  } = useFormik({
    initialValues,
    validationSchema: editBillingSchema,
    onSubmit: async (values) => {
      try {
        console.log("values", values);
        MySwal.fire({
          title: "Do you want to save the changes?",
          showDenyButton: true,
          showCancelButton: true,
          confirmButtonText: "Save",
          denyButtonText: `Don't save`,
        }).then(async (result) => {
          if (result.isConfirmed) {
            await dispatch(Edit_Bill({ Token, values, id: bill_id }));
            await dispatch(GetAllBilling({ Token }));
          } else if (result.isDenied) {
            MySwal.fire("Changes are not saved", "", "info");
          }
        });
        handleClose();
      } catch (error) {
        console.error("error", error);
        return error;
      }
    },
  });

  const [initValidation, setInitValidation] = useState(false);

  useEffect(() => {
    // Scroll and focus on the first field with an error
    if (initValidation && Object.keys(errors).length > 0) {
      const errorField = document.querySelector('[data-has-error="true"]');
      if (errorField) {
        errorField.scrollIntoView({ behavior: "smooth" });
        errorField.focus();
        setInitValidation(false);
      }
    }
  }, [errors, initValidation]);

  useEffect(() => {
    let perdayprice = +values?.perdayprice;
    let total_days = +values?.total_days;
    let discount = +values?.discount || 0;

    let taxable_price = +total_days * +perdayprice;
    let afterDiscount = taxable_price - discount;

    setFieldValue("taxable_price", afterDiscount);
    let total = 0,
      cgst,
      sgst,
      igst;

    if (values?.gst_status) {
      if (!values?.company_gst || values?.company_gst.startsWith("24")) {
        cgst = Math.ceil((afterDiscount * 6) / 100);
        sgst = Math.ceil((afterDiscount * 6) / 100);
        igst = 0;
        total += afterDiscount + cgst + sgst + igst;
        setFieldValue("cgst", cgst.toFixed(2));
        setFieldValue("sgst", sgst.toFixed(2));
        setFieldValue("igst", igst.toFixed(2));
      } else {
        cgst = 0;
        sgst = 0;
        igst = Math.ceil((afterDiscount * 12) / 100);
        total += afterDiscount + cgst + sgst + igst;
        setFieldValue("cgst", cgst.toFixed(2));
        setFieldValue("sgst", sgst.toFixed(2));
        setFieldValue("igst", igst.toFixed(2));
      }
    } else {
      cgst = 0;
      sgst = 0;
      igst = 0;
      total += afterDiscount + cgst + sgst + igst;
      setFieldValue("cgst", cgst.toFixed(2));
      setFieldValue("sgst", sgst.toFixed(2));
      setFieldValue("igst", igst.toFixed(2));
    }

    let advance_payment = +values?.adv_payment || 0;

    let remaining_amount = total - advance_payment;

    setFieldValue("remaining_amount", remaining_amount.toFixed(2));
    setFieldValue("total_price", total.toFixed(2));
  }, [
    values?.company_gst,
    values?.total_days,
    values?.perdayprice,
    values?.adv_payment,
    values?.discount,
    values?.gst_status,
  ]);

  useEffect(() => {
    if (values?.payment_status === "PAID") {
      setFieldValue("adv_payment", +values?.total_price);
    } else if (values?.payment_status === "UNPAID") {
      setFieldValue("adv_payment", 0);
    } else {
      let total = parseFloat(
        +values?.taxable_price + +values.cgst + +values.sgst + +values.igst
      );
      let remaining_amount = parseFloat(total - +values?.adv_payment);
      setFieldValue("total_price", total.toFixed(2));
      setFieldValue("remaining_amount", remaining_amount.toFixed(2));
    }
  }, [values?.payment_status, values?.adv_payment, values?.total_price]);

  const [companyDisplayValue, setCompanyDisplayValue] = useState("");
  useEffect(() => {
    if (EditData) {
      const invoiceDate =
        EditData && EditData?.invoice_date
          ? dayjs(EditData.invoice_date).toISOString()
          : dayjs(new Date()).toISOString();
      const Booking = EditData
        ? dayjs(EditData.booking_date).toISOString()
        : null;
      const CheckIn = EditData ? dayjs(EditData.check_in).toISOString() : null;
      const Checkout = EditData
        ? dayjs(EditData.check_out).toISOString()
        : null;

      setValues((prevValues) => ({
        ...prevValues,
        invoice_date: invoiceDate,
        invoice_num: EditData.invoice_num,
        fullname: EditData.fullname,
        phone_number: EditData.phone_number,
        email: EditData?.email || "",
        company_name: EditData.company_name || "",
        company_gst: EditData.company_gst || "",
        booking_date: Booking,
        payment_type: EditData.payment_type,
        check_in: CheckIn,
        check_out: Checkout,
        perdayprice: EditData.perdayprice || 0,
        total_days: EditData.total_days,
        taxable_price: EditData.taxable_price,
        cgst: EditData.cgst,
        sgst: EditData.sgst,
        igst: EditData.igst,
        payment_status: EditData.payment_status,
        gst_status: EditData?.gst_status,
        adv_payment: EditData.adv_payment,
        discount: EditData.discount,
        remaining_amount: EditData.remaining_amount,
        total_price: EditData.total_price,
      }));
    }
  }, [EditData]);

  const [status, setStatus] = useState(true);
  const [message, setMessage] = useState("");

  const handleRoomSearch = async ({
    check_in = values.check_in,
    check_out = values.check_out,
  }) => {
    const headers = {
      "Content-type": "application/json",
      Authorization: `Bearer ${Token}`,
    };
    let data = {
      check_in: check_in,
      check_out: check_out,
    };

    axios
      .post(
        `${process.env.REACT_APP_API_URL}/extend/checkout/${id}/${room_id}`,
        data,
        {
          headers,
        }
      )
      .then((response) => {
        if (response.data.status === true) {
          setStatus(true);
          setMessage(response.data.message);

          let startDate = new Date(check_in);
          let endDate = new Date(check_out);

          if (!isNaN(startDate) && !isNaN(endDate)) {
            if (endDate <= startDate) {
              endDate.setDate(endDate.getDate() + 1);
            }

            let difference = endDate.getTime() - startDate.getTime();
            let total_days = Math.ceil(difference / (1000 * 60 * 60 * 24));

            // if (total_days === 0) {
            //   total_days += 1;
            // } else {
            //   total_days = Math.ceil(difference / (1000 * 60 * 60 * 24));
            // }

            // endDate = dayjs(endDate).format("HH:mm");
            // checkOut = dayjs(checkOut).format("HH:mm");
            // // Compare the times
            // const isendDateGreater = dayjs(endDate, "HH:mm").isAfter(
            //   dayjs(checkOut, "HH:mm")
            // );
            // if (isendDateGreater) {
            //   total_days += 1;
            // }

            setFieldValue("perdayprice", +values?.perdayprice);
            setFieldValue("total_days", total_days);

            // let taxable_price = +total_days * +perdayprice
          }
        } else {
          setStatus(false);
          setMessage(response.data.message);
        }
      })
      .catch((error) => {
        setStatus(false);
        setMessage(error.response.data.message);
        console.error("error", error);
      });
  };

  const [filteredCompanies, setFilteredCompanies] = useState(null);

  const panelFooterTemplate = () => {
    const isCountrySelected = (filteredCompanies || []).some(
      (country) => country["company_name"] === values?.company_name
    );
    return (
      <div className="py-2 px-3">
        {isCountrySelected ? (
          <span>
            <b>{values?.company_name}</b> selected.
          </span>
        ) : (
          "No company selected."
        )}
      </div>
    );
  };

  const search = (event) => {
    // Timeout to emulate a network connection
    setTimeout(() => {
      let _filteredCountries;

      if (!event.query.trim().length) {
        _filteredCountries = [...CompanyData];
      } else {
        _filteredCountries = CompanyData.filter((country) => {
          return country.company_name
            .toLowerCase()
            .startsWith(event.query.toLowerCase());
        });
      }

      setFilteredCompanies(_filteredCountries);
    }, 250);
  };

  const handleNewCompanyCheck = (e) => {
    if (e.value?.id) {
      setFieldValue("company_name", e.value?.company_name);
      setTimeout(() => {
        setFieldValue("company_gst", e.value?.company_gst);
      }, 250);
    } else {
      setFieldValue("company_name", e.value);
      setTimeout(() => {
        setFieldValue("company_gst", "");
      }, 250);
    }
  };

  return (
    <div>
      <Modal
        aria-labelledby="transition-modal-title"
        aria-describedby="transition-modal-description"
        open={open}
        onClose={(event, reason) => {
          if (reason !== "backdropClick") {
            handleClose();
          }
        }}
        closeAfterTransition
        slots={{ backdrop: StyledBackdrop }}
      >
        <Fade in={open}>
          <ModalContent sx={style}>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: IsMobile ? 2 : 20,
                height: "550px",
                overflow: "auto",
                "::-webkit-scrollbar": {
                  width: "0px",
                },
              }}
            >
              <form
                onSubmit={(e) => {
                  setInitValidation(true);
                  handleSubmit(e);
                }}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: IsMobile ? 2 : 1,
                }}
              >
                <Box
                  display={"flex"}
                  flexDirection={"column"}
                  gap={3}
                  mt={2}
                  width={"100%"}
                >
                  <Stack
                    direction={"row"}
                    spacing={2}
                    width={"100%"}
                    justifyContent={"space-between"}
                  >
                    <Typography variant="h5">Edit Billing </Typography>
                  </Stack>

                  <Stack direction={"row"} spacing={3}>
                    <Box sx={{ width: "100%" }}>
                      <LocalizationProvider
                        dateAdapter={AdapterDayjs}
                        sx={{ width: "100%" }}
                      >
                        <DateTimePicker
                          label={
                            <>
                              Invoice Date{" "}
                              <Typography
                                variant="h6"
                                color="error"
                                display={"inline"}
                              >
                                *
                              </Typography>
                            </>
                          }
                          name="invoice_date"
                          format="DD/MM/YYYY hh:mm A"
                          sx={{
                            width: "100%",
                            "& .MuiInputBase-root": {
                              height: "2.7rem",
                            },
                          }}
                          value={
                            values.invoice_date
                              ? dayjs(values.invoice_date)
                              : null
                          }
                          onChange={(value) => {
                            const isValidDate = dayjs(value).isValid();
                            if (!isValidDate) {
                              setFieldError("invoice_date", "invalid date");
                              setFieldValue("invoice_date", null);
                              return;
                            }
                            const formattedDate = dayjs(value).toISOString();
                            setFieldValue("invoice_date", formattedDate);
                            setFieldValue("check_out", formattedDate);
                            handleRoomSearch({ check_out: formattedDate });
                          }}
                          data-has-error={!!errors.invoice_date} // Add this line
                          onBlur={handleBlur}
                          views={["year", "month", "day", "hours", "minutes"]}
                        />
                      </LocalizationProvider>

                      {errors.invoice_date && (
                        <Typography
                          variant="caption"
                          color={"error"}
                          style={{
                            marginTop: "3px",
                            marginLeft: "14px",
                            marginRight: "14px",
                            marginBottom: "0px",
                          }}
                        >
                          {errors.invoice_date}
                        </Typography>
                      )}
                    </Box>
                    <TextField
                      label={
                        <>
                          Full Name{" "}
                          <Typography
                            variant="h6"
                            color="error"
                            display={"inline"}
                          >
                            *
                          </Typography>
                        </>
                      }
                      variant="outlined"
                      size="small"
                      name="fullname"
                      type="text"
                      sx={{ width: "100%" }}
                      value={values.fullname}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      data-has-error={!!errors.fullname}
                      helperText={touched.fullname && errors?.fullname}
                      error={Boolean(touched?.fullname && errors?.fullname)}
                      // InputLabelProps={{ shrink: !!item.fullname }}
                    />
                  </Stack>

                  <Stack direction={"row"} spacing={3}>
                    <TextField
                      label={
                        <>
                          Mobile{" "}
                          <Typography
                            variant="h6"
                            color="error"
                            display={"inline"}
                          >
                            *
                          </Typography>
                        </>
                      }
                      sx={{ width: "100%" }}
                      name="phone_number"
                      value={values.phone_number}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      type="number"
                      size="small"
                      onWheel={numberInputOnWheelPreventChange}
                      data-has-error={!!errors?.phone_number}
                      helperText={touched?.phone_number && errors?.phone_number}
                      error={Boolean(
                        touched?.phone_number && errors?.phone_number
                      )}
                    />

                    <TextField
                      label="Email"
                      variant="outlined"
                      size="small"
                      name="email"
                      data-has-error={!!errors?.email}
                      helperText={touched.email && errors?.email}
                      error={Boolean(touched.email && errors?.email)}
                      type="text"
                      value={values.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      sx={{ width: "100%" }}
                      InputLabelProps={{ shrink: !!values.email }}
                    />
                  </Stack>

                  <Stack direction={"row"} spacing={3}>
                    {/* <Autocomplete
                      sx={{ width: "100%" }}
                      // id="free-solo-demo5"
                      freeSolo
                      options={companyOptions}
                      getOptionLabel={(option) => option} // Show the phone_number
                      filterOptions={
                        (options, { inputValue }) => {
                          if (inputValue === "") {
                            return options;
                          }
                          let query = inputValue.toLowerCase();
                          let newdata = fuseObj
                            .search(query)
                            .map((result) => result.item);

                          return newdata;
                        }
                        // options.filter((option) =>
                        //   option
                        //     .toLowerCase()
                        //     .startsWith(inputValue.toLowerCase())
                        // )
                      }
                      onChange={(e, newValue) => {
                        handleNewCompanyCheck(e, newValue);
                      }}
                      value={companyDisplayValue}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          label="Company"
                          name={`company_name`}
                          onBlur={(event) => handleNewCompanyBlur(event)}
                          type="text"
                          size="small"
                          data-has-error={!!errors?.company_name}
                          onChange={handleChange}
                          helperText={
                            touched?.company_name && errors?.company_name
                          }
                          error={Boolean(
                            touched?.company_name && errors?.company_name
                          )}
                        />
                      )}
                    /> */}
                    <BaseAutoComplete
                      placeholder="Company"
                      field="company_name"
                      invalid={Boolean(
                        touched?.company_name && errors?.company_name
                      )}
                      value={values.company_name}
                      suggestions={filteredCompanies}
                      completeMethod={search}
                      onChange={(e) => handleNewCompanyCheck(e)}
                      dropdown
                      dropdownMode="current"
                      panelFooterTemplate={panelFooterTemplate}
                    />

                    <TextField
                      label="GST Number"
                      variant="outlined"
                      size="small"
                      name={`company_gst`}
                      data-has-error={!!errors?.company_gst}
                      helperText={touched?.company_gst && errors?.company_gst}
                      error={Boolean(
                        touched?.company_gst && errors?.company_gst
                      )}
                      type="text"
                      value={values.company_gst}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      sx={{ width: "100%" }}
                      InputLabelProps={{
                        shrink: !!values.company_gst,
                      }}
                    />
                  </Stack>
                  <Divider />
                  <Stack direction={"row"} spacing={3}>
                    <Box sx={{ flex: 1, width: "100%" }}>
                      <LocalizationProvider
                        dateAdapter={AdapterDayjs}
                        sx={{ flex: 1 }}
                      >
                        <DateTimePicker
                          label={
                            <>
                              Check In{" "}
                              <Typography
                                variant="h6"
                                color="error"
                                display={"inline"}
                              >
                                *
                              </Typography>
                            </>
                          }
                          format="DD/MM/YYYY hh:mm A"
                          name="check_in"
                          sx={{
                            width: "100%",
                            flex: 1,
                            "& .MuiInputBase-root": {
                              height: "2.7rem",
                            },
                          }}
                          data-has-error={!!errors.check_in} // Add this line
                          value={
                            values.check_in ? dayjs(values.check_in) : null
                          }
                          onChange={(value) => {
                            const isValidDate = dayjs(value).isValid();
                            if (!isValidDate) {
                              setFieldError("check_in", "invalid date");
                              setFieldValue("check_in", null);
                              return;
                            }
                            const formattedDate = dayjs(value).toISOString();
                            setFieldValue("check_in", formattedDate);
                            handleRoomSearch({ check_in: formattedDate });
                          }}
                          onBlur={handleBlur}
                          views={["year", "month", "day", "hours", "minutes"]}
                        />
                      </LocalizationProvider>

                      {errors.check_in && (
                        <Typography
                          variant="caption"
                          color={"error"}
                          style={{
                            marginTop: "3px",
                            marginLeft: "14px",
                            marginRight: "14px",
                            marginBottom: "0px",
                          }}
                        >
                          {errors.check_in}
                        </Typography>
                      )}
                      {status === false && (
                        <Typography
                          variant="caption"
                          color={"error"}
                          style={{
                            marginTop: "3px",
                            marginLeft: "14px",
                            marginRight: "14px",
                            marginBottom: "0px",
                          }}
                        >
                          {message}
                        </Typography>
                      )}
                    </Box>

                    <Box sx={{ flex: 1, width: "100%" }}>
                      <LocalizationProvider
                        dateAdapter={AdapterDayjs}
                        sx={{ flex: 1 }}
                      >
                        <DateTimePicker
                          label={
                            <>
                              Check Out{" "}
                              <Typography
                                variant="h6"
                                color="error"
                                display={"inline"}
                              >
                                *
                              </Typography>
                            </>
                          }
                          name="check_out"
                          format="DD/MM/YYYY hh:mm A"
                          value={
                            values.check_out ? dayjs(values.check_out) : null
                          }
                          onChange={(value) => {
                            const isValidDate = dayjs(value).isValid();
                            if (!isValidDate) {
                              setFieldError("check_out", "invalid date");
                              setFieldValue("check_out", null);
                              return;
                            }
                            const formattedDate = dayjs(value).toISOString();
                            setFieldValue("check_out", formattedDate);
                            setFieldValue("invoice_date", formattedDate);
                            handleRoomSearch({ check_out: formattedDate });
                          }}
                          data-has-error={!!errors.check_out} // Add this line
                          sx={{
                            width: "100%",
                            flex: 1,
                            "& .MuiInputBase-root": {
                              height: "2.7rem",
                            },
                          }}
                          views={["year", "month", "day", "hours", "minutes"]}
                        />
                      </LocalizationProvider>
                      {errors.check_out && (
                        <Typography
                          variant="caption"
                          color={"error"}
                          style={{
                            marginTop: "3px",
                            marginLeft: "14px",
                            marginRight: "14px",
                            marginBottom: "0px",
                          }}
                        >
                          {errors.check_out}
                        </Typography>
                      )}
                    </Box>
                  </Stack>

                  <Stack direction={"row"} spacing={3}>
                    <Box sx={{ width: "100%" }}>
                      <LocalizationProvider
                        dateAdapter={AdapterDayjs}
                        sx={{ flex: 1 }}
                      >
                        <DateTimePicker
                          label={
                            <>
                              Booking Date{" "}
                              <Typography
                                variant="h6"
                                color="error"
                                display={"inline"}
                              >
                                *
                              </Typography>
                            </>
                          }
                          name="booking_date"
                          format="DD/MM/YYYY hh:mm A"
                          value={
                            values.booking_date
                              ? dayjs(values.booking_date)
                              : dayjs(new Date())
                          }
                          data-has-error={!!errors.booking_date} // Add this line
                          onChange={(value) => {
                            const isValidDate = dayjs(value).isValid();
                            if (!isValidDate) {
                              setFieldError("booking_date", "invalid date");
                              setFieldValue("booking_date", null);
                              return;
                            }
                            const formattedDate = dayjs(value).toISOString();
                            setFieldValue("booking_date", formattedDate);
                          }}
                          onBlur={handleBlur}
                          sx={{
                            width: "100%",
                            flex: 1,
                            "& .MuiInputBase-root": {
                              height: "2.7rem",
                            },
                          }}
                          views={["year", "month", "day", "hours", "minutes"]}
                        />
                      </LocalizationProvider>
                      {errors.booking_date && (
                        <Typography
                          variant="caption"
                          color={"error"}
                          style={{
                            marginTop: "3px",
                            marginLeft: "14px",
                            marginRight: "14px",
                            marginBottom: "0px",
                          }}
                        >
                          {errors.booking_date}
                        </Typography>
                      )}
                    </Box>

                    <TextField
                      label={
                        <>
                          Total Days{" "}
                          <Typography
                            variant="h6"
                            color="error"
                            display={"inline"}
                          >
                            *
                          </Typography>
                        </>
                      }
                      variant="outlined"
                      size="small"
                      name="total_days"
                      type="number"
                      onWheel={numberInputOnWheelPreventChange}
                      disabled
                      sx={{ width: "100%" }}
                      data-has-error={!!errors.total_days} // Add this line
                      onChange={handleChange}
                      onBlur={handleBlur}
                      value={values.total_days}
                      helperText={touched.total_days && errors.total_days}
                      error={touched.total_days && errors.total_days}
                    />
                  </Stack>

                  <Stack direction={"row"} spacing={3}>
                    <TextField
                      label={
                        <>
                          Per Day Price{" "}
                          <Typography
                            variant="h6"
                            color="error"
                            display={"inline"}
                          >
                            *
                          </Typography>
                        </>
                      }
                      variant="outlined"
                      size="small"
                      name="perdayprice"
                      type="text"
                      data-has-error={!!errors.perdayprice} // Add this line
                      sx={{ width: "100%" }}
                      value={values.perdayprice}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      helperText={touched.perdayprice && errors.perdayprice}
                      error={Boolean(touched.perdayprice && errors.perdayprice)}
                    />

                    <TextField
                      label={
                        <>
                          Discount{" "}
                          <Typography
                            variant="h6"
                            color="error"
                            display={"inline"}
                          >
                            *
                          </Typography>
                        </>
                      }
                      variant="outlined"
                      size="small"
                      name="discount"
                      value={values.discount}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      data-has-error={!!errors.discount} // Add this line
                      type="number"
                      onWheel={numberInputOnWheelPreventChange}
                      sx={{ width: "100%" }}
                      helperText={touched.discount && errors.discount}
                      error={touched.discount && errors.discount}
                    />
                  </Stack>
                  <Stack direction={"row"} spacing={3}>
                    <TextField
                      label={
                        <>
                          Taxable Price{" "}
                          <Typography
                            variant="h6"
                            color="error"
                            display={"inline"}
                          >
                            *
                          </Typography>
                        </>
                      }
                      variant="outlined"
                      size="small"
                      name="taxable_price"
                      type="number"
                      disabled
                      onWheel={numberInputOnWheelPreventChange}
                      data-has-error={!!errors.taxable_price} // Add this line
                      sx={{ width: "100%" }}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      value={values.taxable_price || ""}
                      helperText={touched.taxable_price && errors.taxable_price}
                      error={touched.taxable_price && errors.taxable_price}
                    />

                    <FormControl
                      sx={{ width: "100%" }}
                      error={Boolean(touched.gst_status && errors.gst_status)}
                      size="small"
                    >
                      <InputLabel id="demo-simple-select-label2">
                        GST Status
                        <Typography
                          variant="h6"
                          color="error"
                          display={"inline"}
                        >
                          *
                        </Typography>
                      </InputLabel>
                      <Select
                        labelId="demo-simple-select-label2"
                        id="demo-simple-select2"
                        label="Select person"
                        name="gst_status"
                        value={values.gst_status}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        data-has-error={!!errors.gst_status} // Add this line
                      >
                        <MenuItem value={true}>WITH GST</MenuItem>
                        <MenuItem value={false}>WITHOUT GST</MenuItem>
                      </Select>
                      {touched.gst_status && errors.gst_status && (
                        <Typography
                          variant="caption"
                          color={"error"}
                          style={{
                            marginTop: "3px",
                            marginLeft: "14px",
                            marginRight: "14px",
                            marginBottom: "0px",
                          }}
                        >
                          {errors.gst_status}
                        </Typography>
                      )}
                    </FormControl>
                  </Stack>

                  <Stack direction={"row"} spacing={3}>
                    <TextField
                      label={
                        <>
                          CGST{" "}
                          <Typography
                            variant="h6"
                            color="error"
                            display={"inline"}
                          >
                            *
                          </Typography>
                        </>
                      }
                      variant="outlined"
                      name="cgst"
                      size="small"
                      type="number"
                      onWheel={numberInputOnWheelPreventChange}
                      data-has-error={!!errors.cgst} // Add this line
                      onChange={handleChange}
                      onBlur={handleBlur}
                      sx={{ width: "100%" }}
                      disabled
                      value={values.cgst}
                      helperText={touched.cgst && errors.cgst}
                      error={touched.cgst && errors.cgst}
                    />

                    <TextField
                      label={
                        <>
                          SGST{" "}
                          <Typography
                            variant="h6"
                            color="error"
                            display={"inline"}
                          >
                            *
                          </Typography>
                        </>
                      }
                      disabled
                      variant="outlined"
                      name="sgst"
                      size="small"
                      type="number"
                      onWheel={numberInputOnWheelPreventChange}
                      data-has-error={!!errors.sgst} // Add this line
                      onChange={handleChange}
                      onBlur={handleBlur}
                      sx={{ width: "100%" }}
                      value={values.sgst}
                      helperText={touched.sgst && errors.sgst}
                      error={touched.sgst && errors.sgst}
                    />
                  </Stack>

                  <Stack direction={"row"} spacing={3}>
                    <TextField
                      label={
                        <>
                          IGST{" "}
                          <Typography
                            variant="h6"
                            color="error"
                            display={"inline"}
                          >
                            *
                          </Typography>
                        </>
                      }
                      variant="outlined"
                      name="igst"
                      size="small"
                      type="number"
                      onWheel={numberInputOnWheelPreventChange}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      data-has-error={!!errors.igst} // Add this line
                      sx={{ width: "100%" }}
                      value={values.igst}
                      helperText={touched.igst && errors.igst}
                      error={touched.igst && errors.igst}
                      disabled
                    />

                    <FormControl
                      sx={{ width: "100%" }}
                      error={touched.payment_type && errors.payment_type}
                      size="small"
                    >
                      <InputLabel id="demo-simple-select-label">
                        Payment Type
                        <Typography
                          variant="h6"
                          color="error"
                          display={"inline"}
                        >
                          *
                        </Typography>
                      </InputLabel>
                      <Select
                        sx={{ width: "100%" }}
                        labelId="demo-simple-select-label"
                        id="demo-simple-select"
                        label="Select person"
                        name="payment_type"
                        value={values.payment_type}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        data-has-error={!!errors.payment_type} // Add this line
                      >
                        <MenuItem value={"CASH"}>Cash</MenuItem>
                        <MenuItem value={"UPI"}>UPI</MenuItem>
                        <MenuItem value={"CARD"}>CARD</MenuItem>
                        <MenuItem value={"CHEQUE"}>CHEQUE</MenuItem>
                      </Select>
                      {touched.payment_type && errors.payment_type && (
                        <Typography
                          variant="caption"
                          color={"error"}
                          style={{
                            marginTop: "3px",
                            marginLeft: "14px",
                            marginRight: "14px",
                            marginBottom: "0px",
                          }}
                        >
                          {errors.payment_type}
                        </Typography>
                      )}
                    </FormControl>
                  </Stack>
                  <Divider />

                  <Stack direction={"row"} spacing={3} mb={3}>
                    <FormControl
                      sx={{ flex: 1 }}
                      helperText={
                        touched.payment_status && errors.payment_status
                      }
                      error={touched.payment_status && errors.payment_status}
                      size="small"
                    >
                      <InputLabel id="demo-simple-select-label">
                        Payment status
                        <Typography
                          variant="h6"
                          color="error"
                          display={"inline"}
                        >
                          *
                        </Typography>
                      </InputLabel>
                      <Select
                        labelId="demo-simple-select-label"
                        id="demo-simple-select"
                        label="Payment status"
                        name="payment_status"
                        value={values.payment_status}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        data-has-error={!!errors.payment_status} // Add this line
                        disabled
                      >
                        <MenuItem value={"PAID"}>PAID</MenuItem>
                        <MenuItem value={"UNPAID"}>UNPAID</MenuItem>
                        <MenuItem value={"PARTIAL"}>PARTIAL</MenuItem>
                      </Select>
                      {touched.payment_status && errors.payment_status && (
                        <Typography
                          variant="caption"
                          color={"error"}
                          style={{
                            marginTop: "3px",
                            marginLeft: "14px",
                            marginRight: "14px",
                            marginBottom: "0px",
                          }}
                        >
                          {errors.payment_status}
                        </Typography>
                      )}
                    </FormControl>

                    <TextField
                      label={
                        <>
                          Advance Payment{" "}
                          <Typography
                            variant="h6"
                            color="error"
                            display={"inline"}
                          >
                            *
                          </Typography>
                        </>
                      }
                      variant="outlined"
                      size="small"
                      name="adv_payment"
                      value={values.adv_payment}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      data-has-error={!!errors.adv_payment} // Add this line
                      disabled
                      type="number"
                      onWheel={numberInputOnWheelPreventChange}
                      sx={{ flex: 1 }}
                      helperText={touched.adv_payment && errors.adv_payment}
                      error={touched.adv_payment && errors.adv_payment}
                    />
                  </Stack>

                  {/* 
                  <Stack direction={"row"} spacing={3}>
                    <TextField
                      label={
                        <>
                          After discount price{" "}
                          <Typography
                            variant="h6"
                            color="error"
                            display={"inline"}
                          >
                            *
                          </Typography>
                        </>
                      }
                      variant="outlined"
                      size="small"
                      name="after_discount_price"
                      value={values.after_discount_price}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      data-has-error={!!errors.after_discount_price} // Add this line
                      type="number"
                      disabled
                      onWheel={numberInputOnWheelPreventChange}
                      sx={{ width: "48%" }}
                      helperText={
                        touched.after_discount_price &&
                        errors.after_discount_price
                      }
                      error={Boolean(
                        touched.after_discount_price &&
                          errors.after_discount_price
                      )}
                    /> 
                  </Stack>
                    */}
                  <Stack direction={"row"} spacing={3}>
                    <TextField
                      label={
                        <>
                          Rmaining Amount{" "}
                          <Typography
                            variant="h6"
                            color="error"
                            display={"inline"}
                          >
                            *
                          </Typography>
                        </>
                      }
                      name="remaining_amount"
                      variant="outlined"
                      size="small"
                      type="number"
                      onWheel={numberInputOnWheelPreventChange}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      sx={{ width: "100%" }}
                      value={values.remaining_amount}
                      data-has-error={!!errors.remaining_amount} // Add this line
                      helperText={
                        touched.remaining_amount && errors.remaining_amount
                      }
                      error={
                        touched.remaining_amount && errors.remaining_amount
                      }
                      disabled
                    />
                    <TextField
                      label={
                        <>
                          Total{" "}
                          <Typography
                            variant="h6"
                            color="error"
                            display={"inline"}
                          >
                            *
                          </Typography>
                        </>
                      }
                      name="total_price"
                      variant="outlined"
                      size="small"
                      type="number"
                      onWheel={numberInputOnWheelPreventChange}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      sx={{ width: "100%" }}
                      value={values.total_price}
                      helperText={touched.total_price && errors.total_price}
                      error={touched.total_price && errors.total_price}
                      data-has-error={!!errors.total_price} // Add this line
                      disabled
                    />
                  </Stack>
                </Box>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    gap: 20,
                    justifyContent: "center",
                    marginTop: 25,
                  }}
                >
                  <Button
                    variant={"contained"}
                    type="submit"
                    color="success"
                    disabled={!status ? true : false}
                  >
                    submit
                  </Button>
                  <Button
                    variant="contained"
                    type="button"
                    color="error"
                    onClick={handleClose}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </Box>
          </ModalContent>
        </Fade>
      </Modal>
    </div>
  );
}

// export function SlectBilling({ handleClose, open, billingId }) {
//   const IsMobile = useMediaQuery("(min-width:600px)");

//   return (
//     <div>
//       <Modal
//         aria-labelledby="transition-modal-title"
//         aria-describedby="transition-modal-description"
//         open={open}
//         onClose={(event, reason) => {
//   if (reason !== 'backdropClick') {
//     handleClose();
//   }
// }}
//         closeAfterTransition
//         slots={{ backdrop: StyledBackdrop }}
//       >
//         <Fade in={open}>
//           <ModalContent sx={style}>
//             <div
//               style={{
//                 display: "flex",
//                 flexDirection: "column",
//                 gap: IsMobile ? 30 : 20,
//               }}
//             >
//               <Typography
//                 variant="h6"
//                 sx={{ textAlign: "center", textTransform: "capitalize" }}
//               >
//                 Select Billing
//               </Typography>
//               <Box
//                 style={{
//                   display: "flex",
//                   flexDirection: "column",
//                   gap: IsMobile ? 30 : 20,
//                 }}
//               >
//                 <Stack
//                   direction={"row"}
//                   spacing={2}
//                   sx={{ marginTop: 1 }}
//                   display={"flex"}
//                   justifyContent={"center"}
//                   alignItems={"center"}
//                 >
//                   <NavLink to={`/room-invoice/${billingId}`}>
//                     <Button
//                       variant={"contained"}
//                       type="button"
//                       sx={{
//                         background: "#655CC9",
//                         color: "#fff",
//                         "&:hover": {
//                           background: "#655CC9",
//                         },
//                       }}
//                     >
//                       {" "}
//                       Room Invoice
//                     </Button>
//                   </NavLink>

//                   <NavLink to={`/order-invoice/${billingId}`}>
//                     <Button variant={"contained"} type="button" color="success">
//                       {" "}
//                       Order Invoice
//                     </Button>
//                   </NavLink>
//                   <NavLink to={`/both-invoice/${billingId}`}>
//                     <Button variant="contained" type="button" color="error">
//                       {" "}
//                       Both Invoice{" "}
//                     </Button>
//                   </NavLink>
//                 </Stack>
//               </Box>
//             </div>
//           </ModalContent>
//         </Fade>
//       </Modal>
//     </div>
//   );
// }

export function DataUploadForm({ handleClose, open, demoFile, uploadType }) {
  const Token = Cookies.get("Token");
  const dispatch = useDispatch();
  const IsMobile = useMediaQuery("(min-width:600px)");
  const steps = [
    "Download Demo Excel File",
    "Upload the file with data filled in it",
  ];

  const [activeStep, setActiveStep] = useState(0);

  const handleNext = () => {
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const initialValues = {
    excelFile: null,
  };
  const { errors, handleSubmit, touched, setFieldValue, setFieldError } =
    useFormik({
      initialValues,
      validationSchema: fileUploadSchema,
      onSubmit: async (values) => {
        try {
          values.excelFile = file;
          const formdata = new FormData();
          Object.entries(values).forEach(([key, val]) => {
            formdata.append(key, val); // Include the file name
          });

          console.log("...formdata", ...formdata);

          switch (uploadType) {
            case "CATEGORY":
              await dispatch(PostBulkCategoryApi({ Token, formdata }));
              await dispatch(GetCategoryApi({ Token }));
              break;
            case "FOOD":
              await dispatch(PostBulkFoodApi({ Token, formdata }));
              await dispatch(GetFoodApi({ Token }));
              break;
            case "GUEST":
              await dispatch(PostBulkGuestData({ Token, formdata }));
              await dispatch(GetAllGuestData({ Token }));
              break;
            case "EXPENSE":
              await dispatch(PostBulkExpenseData({ Token, formdata }));
              await dispatch(GetExpenseApi({ Token }));
              break;
            case "COMPANY":
              await dispatch(PostBulkCompanyApi({ Token, formdata }));
              await dispatch(GetCompanyApi({ Token }));
              break;
            case "ROOM":
              const checkIn = new Date().toLocaleDateString();
              const checkOut = new Date();
              checkOut.setDate(checkOut.getDate() + 7);
              const data = {
                check_in: checkIn,
                check_out: checkOut.toLocaleDateString(),
              };
              await dispatch(AddBulkRoomApi({ Token, formdata }));
              await dispatch(GetRoomApi({ Token, data }));
              break;
            default:
              console.error("invalid module for bulk upload", uploadType);
          }
        } catch (error) {
          console.error("error", error);
          return error;
        }
        handleClose();
      },
    });

  const [file, setFile] = useState(null);
  const [rejectedError, setRejectedError] = useState(null);

  const onDrop = useCallback((acceptedFiles, rejectedFiles) => {
    if (acceptedFiles.length) {
      const file = acceptedFiles[0];
      setRejectedError(null);
      setFile(file);
    }

    if (rejectedFiles.length) {
      setFile(null);
      setRejectedError("only xlsx files are allowed");
      // Handle rejected files if needed
    }
  }, []);

  let maxSize = 5 * 1024 * 1024; //5mb max size

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "application/vnd.ms-excel": [".xls", ".xlsx"],
    }, // Accept any excel file
    maxFiles: 1, // Limit to only one file,
    maxSize: maxSize,
  });

  useEffect(() => {
    setFieldValue("excelFile", file);
  }, [file]);

  return (
    <div>
      <Modal
        aria-labelledby="transition-modal-title"
        aria-describedby="transition-modal-description"
        open={open}
        onClose={(event, reason) => {
          if (reason !== "backdropClick") {
            handleClose();
          }
        }}
        closeAfterTransition
        slots={{ backdrop: StyledBackdrop }}
      >
        <Fade in={open}>
          <ModalContent sx={style}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: IsMobile ? 30 : 20,
                justifyContent: "space-between",
              }}
            >
              <Stack direction={"row"}>
                <Box
                  sx={{ width: "100%" }}
                  display={"flex"}
                  justifyContent={"flex-start"}
                  alignContent={"start"}
                  alignItems={"start"}
                >
                  <Typography
                    variant="h6"
                    sx={{
                      textAlign: "center",
                      textTransform: "capitalize",
                    }}
                  >
                    {uploadType === "CATEGORY" && "Add Category"}
                    {uploadType === "FOOD" && "Add Food"}
                    {uploadType === "GUEST" && "Add Guest"}
                    {uploadType === "ROOM" && "Add Room"}
                    {uploadType === "COMPANY" && "Add Company"}
                    {uploadType === "EXPENSE" && "Add Expense"}
                  </Typography>
                </Box>
                <Box
                  sx={{ width: "100%" }}
                  display={"flex"}
                  justifyContent={"flex-end"}
                  alignContent={"end"}
                  alignItems={"end"}
                >
                  <Tooltip title="Close">
                    <IconButton onClick={handleClose}>
                      <AddIcon
                        sx={{
                          transform: "rotate(135deg)",
                          transition: "0.5s",
                          "&:hover": {
                            transform: "rotate(360deg)",
                          },
                        }}
                      />
                    </IconButton>
                  </Tooltip>
                </Box>
              </Stack>
            </div>

            {activeStep !== steps.length && (
              <>
                <Typography sx={{ mb: 1 }}>Step {activeStep + 1}</Typography>
              </>
            )}

            <Stepper activeStep={activeStep}>
              {steps.map((label, index) => {
                return (
                  <Step key={index}>
                    <StepLabel>{label}</StepLabel>
                  </Step>
                );
              })}
            </Stepper>

            {activeStep === 0 && uploadType === "ROOM" && (
              <>
                <Typography variant="h6">Note : </Typography>
                <ul>
                  <li>
                    <Typography variant="subtitle2">
                      Room number must be unique
                    </Typography>
                  </li>
                  <li>
                    <Typography variant="subtitle2">
                      Room Size must be either SMALL or BIG
                    </Typography>
                  </li>
                  <li>
                    <Typography variant="subtitle2">
                      Bed type must be either SINGLE , DOUBLE or OTHER
                    </Typography>
                  </li>
                  {/* <li>
                    <Typography variant="subtitle2">
                      Tax type must be either INCLUDE , EXCLUDE or NONE
                    </Typography>
                  </li> */}
                  <li>
                    <Typography variant="subtitle2">
                      Above field values must be in capital
                    </Typography>
                  </li>
                </ul>
              </>
            )}
            {activeStep === 0 && uploadType === "GUEST" && (
              <>
                <Typography variant="h6">Note : </Typography>
                <ul>
                  <li>
                    <Typography variant="subtitle2">
                      gender must be either MALE , FEMALE or CHILD and must be
                      in capital
                    </Typography>
                  </li>
                </ul>
              </>
            )}
            {activeStep === 0 && uploadType === "EXPESNE" && (
              <>
                <Typography variant="h6">Note : </Typography>
                <ul>
                  <li>
                    <Typography variant="subtitle2">
                      date format must be : DD/MM/YYYY .
                    </Typography>
                  </li>
                </ul>
              </>
            )}
            {/* {activeStep === 0 && uploadType === "FOOD" && (
              <>
                <Typography variant="h6">Note : </Typography>
                <ul>
                  <li>
                    <Typography variant="subtitle2">
                      Item code must be unique.
                    </Typography>
                  </li>
                  <li>
                    <Typography variant="subtitle2">
                      Category id must be from existing categories.
                    </Typography>
                  </li>
                  <li>
                    <Typography variant="subtitle2">
                      Tax type must be either INCLUDE , EXCLUDE or NONE and must
                      be in capital
                    </Typography>
                  </li>
                </ul>
              </>
            )} */}

            {activeStep === 0 && (
              <Button
                variant="outlined"
                color="success"
                href={`${process.env.PUBLIC_URL}/${demoFile}`}
                download={"Demo.xlsx"}
                sx={{
                  "&:hover": {
                    textDecoration: "none",
                  },
                }}
              >
                Download
              </Button>
            )}
            {activeStep === steps.length - 1 && (
              <>
                <form
                  onSubmit={handleSubmit}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: IsMobile ? 2 : 1,
                  }}
                >
                  <FileUploadDropZone
                    getRootProps={getRootProps}
                    getInputProps={getInputProps}
                    isDragActive={isDragActive}
                    file={file}
                  />
                  {touched.excelFile && errors.excelFile && (
                    <Typography
                      variant="caption"
                      color={"error"}
                      style={{
                        marginTop: "3px",
                        marginLeft: "14px",
                        marginRight: "14px",
                        marginBottom: "0px",
                      }}
                    >
                      {errors.excelFile}
                    </Typography>
                  )}
                  {rejectedError && (
                    <Typography
                      variant="caption"
                      color={"error"}
                      style={{
                        marginTop: "3px",
                        marginLeft: "14px",
                        marginRight: "14px",
                        marginBottom: "0px",
                      }}
                    >
                      {rejectedError}
                    </Typography>
                  )}
                  <Box sx={{ display: "flex", flexDirection: "row", pt: 2 }}>
                    <Button
                      color="inherit"
                      disabled={activeStep === 0}
                      onClick={handleBack}
                      sx={{ mr: 1 }}
                    >
                      Back
                    </Button>
                    <Box sx={{ flex: "1 1 auto" }} />

                    {activeStep === steps.length - 1 ? (
                      <Button type="submit">Finish</Button>
                    ) : (
                      <Button onClick={handleNext}>Next</Button>
                    )}
                  </Box>
                </form>
              </>
            )}
            {activeStep !== steps.length - 1 && (
              <>
                <Box sx={{ display: "flex", flexDirection: "row", pt: 2 }}>
                  <Button
                    color="inherit"
                    disabled={activeStep === 0}
                    onClick={handleBack}
                    sx={{ mr: 1 }}
                  >
                    Back
                  </Button>
                  <Box sx={{ flex: "1 1 auto" }} />

                  <Button onClick={handleNext}>Next</Button>
                </Box>
              </>
            )}
          </ModalContent>
        </Fade>
      </Modal>
    </div>
  );
}

export function CustomSnackBar({ open, setOpen, message }) {
  // const [open, setOpen] = useState(false);

  // const handleClick = () => {
  //   setOpen(true);
  // };

  const handleClose = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }
    setOpen(false);
  };

  return (
    <div>
      <Snackbar
        open={open}
        autoHideDuration={3000}
        onClose={(event, reason) => {
          if (reason !== "backdropClick") {
            handleClose();
          }
        }}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert
          onClose={(event, reason) => {
            if (reason !== "backdropClick") {
              handleClose();
            }
          }}
          severity="success"
          variant="filled"
          sx={{ width: "100%" }}
        >
          {message}
        </Alert>
      </Snackbar>
    </div>
  );
}

const Backdrop = React.forwardRef((props, ref) => {
  const { open, ...other } = props;
  return (
    <Fade in={open}>
      <div ref={ref} {...other} />
    </Fade>
  );
});

// const blue = {
//   200: "#99CCFF",
//   300: "#66B2FF",
//   400: "#3399FF",
//   500: "#007FFF",
//   600: "#0072E5",
//   700: "#0066CC",
// };

const grey = {
  50: "#F3F6F9",
  100: "#E5EAF2",
  200: "#DAE2ED",
  300: "#C7D0DD",
  400: "#B0B8C4",
  500: "#9DA8B7",
  600: "#6B7A90",
  700: "#434D5B",
  800: "#303740",
  900: "#1C2025",
};

const Modal = styled(BaseModal)`
  position: fixed;
  z-index: 1300;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const StyledBackdrop = styled(Backdrop)`
  z-index: -1;
  position: fixed;
  inset: 0;
  background-color: rgb(0 0 0 / 0.5);
  -webkit-tap-highlight-color: transparent;
`;

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "90%",
  maxWidth: "600px",
};

const ModalContent = styled(Box)(
  ({ theme }) => `
    display: flex;
    flex-direction: column;
    gap: 8px;
    overflow: hidden;
     background-color:#ffffff;
    border-radius: 8px;
    // border: 1px solid ${
      theme.palette.mode === "dark" ? grey[700] : grey[200]
    };
    box-shadow: 0px 4px 12px ${
      theme.palette.mode === "dark" ? "rgba(0,0,0, 0.50)" : "rgba(0,0,0, 0.20)"
    };
    padding: 1rem;
    color: ${theme.palette.mode === "dark" ? grey[50] : grey[900]};
    font-family: IBM Plex Sans, sans-serif;
    font-weight: 500;
    text-align: start;
    position: relative;
  
  
    & .modal-title {
      margin: 0;
      line-height: 1.5rem;
      margin-right: 0.5rem;
    }
  
    & .modal-description {
      margin: 0;
      line-height: 1.5rem;
      font-weight: 400;
      color: ${theme.palette.mode === "dark" ? grey[400] : grey[800]};
    }
    `
);
