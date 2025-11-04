import React, { useCallback, useState, useEffect } from "react";
import axios from "axios";
import {
  Paper,
  TextField,
  Box,
  Stack,
  Typography,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  useMediaQuery,
  Checkbox,
  Autocomplete,
} from "@mui/material";
import CollapsedBreadcrumbs from "../../Include/Breadcrumb";
import ImageDropZone from "./ImageDropZone";
import { useDropzone } from "react-dropzone";
import { RoomSchema } from "../../../../schema/Schema";
import { useFormik } from "formik";
import Cookies from "js-cookie";
import { useDispatch } from "react-redux";
import { AddRoomApi } from "../../../../store/Slice/RoomsSlice/RoomSlice";
import { NavLink } from "react-router-dom";
import CheckBoxOutlineBlankIcon from "@mui/icons-material/CheckBoxOutlineBlank";
import CheckBoxIcon from "@mui/icons-material/CheckBox";
import { FACILITIES } from "./Data/Data";
import FacilityChip from "./FacilityChip";
import { useDebounce } from "../../../hooks/useDebounce";
const Base_url = process.env.REACT_APP_API_URL + "/check/room-no/rooms";
const BreadCrumbLink = [
  {
    id: 1,
    name: "Home",
    link: "/",
  },
  {
    id: 2,
    name: "rooms",
    link: "/rooms",
  },
  {
    id: 3,
    name: "Add-Rooms",
    link: "/add-rooms",
  },
];

const numberInputOnWheelPreventChange = (e) => {
  // Prevent the input value change
  e.target.blur();

  // Refocus immediately, on the next tick (after the current function is done)
  setTimeout(() => {
    e.target.focus();
  }, 0);
};

const AddRooms = () => {
  const Token = Cookies.get("Token");
  const dispatch = useDispatch();
  const IsMobile = useMediaQuery("(min-width:900px)");

  //Image Uplodaing
  const [images, setImages] = useState([]);
  const onDrop = useCallback((acceptedFiles, rejectedFiles) => {
    if (acceptedFiles.length) {
      setImages((previous) => [
        ...previous,
        ...acceptedFiles.map((item) =>
          Object.assign(item, { Preview: URL.createObjectURL(item) })
        ),
      ]);
    }

    if (rejectedFiles.length) {
      if (rejectedFiles.length > 5) {
        setFieldError("images", "Maximum 5 images can be uploaded");
      } else {
        setFieldError(
          "images",
          "Only jpg , jpeg , webp , svg , png files are allowed"
        );
      }
    }
  }, []);
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/*": [],
    },
    maxFiles: 5,
    multiple: true,
  });

  // FORM HANDLING
  const initialValues = {
    title: "",
    perdayprice: 0,
    floor_no: "",
    bed_type: "",
    room_size: "",
    // tax_type: "",
    description: "",
    facilities: [],
    images: [],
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
    validationSchema: RoomSchema,
    onSubmit: async (values, action) => {
      try {
        values.images = images;
        const formdata = new FormData();
        for (let key in values) {
          if (key === "images") {
            values.images.forEach((image, index) => {
              formdata.append(`images`, image);
            });
          } else {
            formdata.append(key, values[key]);
          }
        }
        await dispatch(AddRoomApi({ formdata, Token }));
      } catch (error) {
        console.error("error", error);
        return error;
      }
    },
  });

  useEffect(() => {
    setFieldValue("images", images);
  }, [images]);

  // const [status, setStatus] = useState(true);
  // const [message, setMessage] = useState("");
  // const [roomNo, setRoomNo] = useState("");

  // const handleRoomNoChange = async (e) => {
  //   handleChange(e);
  //   setRoomNo(() => e.target.value);
  //   setStatus(() => true);
  //   setMessage(() => "");
  // };

  // let debounceRoomNo = useDebounce(roomNo, 500);

  // useEffect(() => {
  //   const headers = {
  //     "Content-type": "application/json",
  //     Authorization: `Bearer ${Token}`,
  //   };
  //   axios
  //     .post(Base_url, { title: debounceRoomNo }, { headers })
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
  // }, [debounceRoomNo]);

  const [selectedFacilities, setSelectedFacilities] = useState([]);

  const handleFacilityChange = (newValue) => {
    setSelectedFacilities(newValue);
  };

  useEffect(() => {
    setFieldValue(
      "facilities",
      selectedFacilities.map((item) => item.id)
    );
  }, [selectedFacilities]);

  //DON'T REMOVE THE EXTRA PARAMETER FUNCTION
  const handleDelete = (Id) => () => {
    setSelectedFacilities((facilities) =>
      facilities.filter((facility) => facility.id !== Id)
    );
  };

  const [initValidation, setInitValidation] = useState(false);

  useEffect(() => {
    // Scroll and focus on the first field with an error
    if (initValidation && Object.keys(errors).length > 0) {
      const errorField = document.querySelector('[data-has-error="true"]');
      if (errorField) {
        errorField.scrollIntoView({ behavior: "smooth" });
        errorField.focus();
        errorField.autofocus = true;
        setInitValidation(false);
      }
    }
  }, [errors, initValidation]);

  return (
    <Box sx={{ padding: "20px", width: "100%" }}>
      <Stack
        direction={IsMobile ? "row" : "column"}
        justifyContent={"space-between"}
      >
        <Typography variant="h6">Add Rooms</Typography>
        <CollapsedBreadcrumbs data={BreadCrumbLink} />
      </Stack>
      <Paper
        sx={{
          maxHeight: "63vh",
          overflow: "auto",
          marginTop: "20px",
          padding: "30px",
        }}
      >
        <form
          onSubmit={(e) => {
            setInitValidation(true);
            handleSubmit(e);
          }}
        >
          <Box display={"flex"} flexDirection={"column"} gap={4}>
            <Stack direction={IsMobile ? "row" : "column"} spacing={4}>
              <Stack direction={"column"} sx={{ width: "100%" }}>
                <TextField
                  label={
                  <>
                    Title{" "}
                    <Typography variant="h6" color="error" display={"inline"}>
                      *
                    </Typography>
                  </>
                }
                  variant="outlined"
                  size="small"
                  name="title"
                  type="text"
                  data-has-error={!!errors.title} // Add this line
                  value={values.title}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  sx={{ width: "100%" }}
                  error={Boolean(touched.title && errors.title)}
                  helperText={touched.title && errors.title}
                />
              </Stack>

              <TextField
                label={
                  <>
                    Per Day Price{" "}
                    <Typography variant="h6" color="error" display={"inline"}>
                      *
                    </Typography>
                  </>
                }
                variant="outlined"
                size="small"
                name="perdayprice"
                type="number"
                onWheel={numberInputOnWheelPreventChange}
                value={values.perdayprice}
                data-has-error={!!errors.perdayprice} // Add this line
                onChange={handleChange}
                onBlur={handleBlur}
                sx={{ width: "100%" }}
                error={Boolean(touched.perdayprice && errors.perdayprice)}
                helperText={touched.perdayprice && errors.perdayprice}
              />
            </Stack>

            <Stack direction={IsMobile ? "row" : "column"} spacing={4}>
              <TextField
                label="Floor No"
                variant="outlined"
                size="small"
                name="floor_no"
                type="text"
                value={values.floor_no}
                onChange={handleChange}
                data-has-error={!!errors.floor_no} // Add this line
                onBlur={handleBlur}
                sx={{ width: "100%" }}
                error={Boolean(touched.floor_no && errors.floor_no)}
                helperText={touched.floor_no && errors.floor_no}
              />

              <FormControl
                fullWidth
                size={"small"}
                error={Boolean(touched.bed_type && errors.bed_type)}
              >
                <InputLabel id="demo-simple-select-label">Bed Type
                 </InputLabel>
                <Select
                  labelId="demo-simple-select-label"
                  id="demo-simple-select"
                  label="bed_type"
                  name="bed_type"
                  value={values.bed_type}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  data-has-error={!!errors.bed_type} // Add this line
                >
                  <MenuItem value={"SINGLE"}>SINGLE</MenuItem>
                  <MenuItem value={"DOUBLE"}>DOUBLE</MenuItem>
                  <MenuItem value={"OTHER"}>OTHER</MenuItem>
                </Select>
                {touched.bed_type && errors.bed_type && (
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
                    {errors.bed_type}
                  </Typography>
                )}
              </FormControl>
            </Stack>

            <Stack direction={IsMobile ? "row" : "column"} spacing={4}>
              {/* <FormControl
                fullWidth
                error={Boolean(touched.tax_type && errors.tax_type)}
              >
                <InputLabel id="demo-simple-select-label">Tax Type</InputLabel>
                <Select
                  labelId="demo-simple-select-label"
                  id="demo-simple-select"
                  label="tax_type"
                  name="tax_type"
                  value={values.tax_type}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  data-has-error={!!errors.tax_type} // Add this line
                >
                  <MenuItem value={"INCLUDE"}>INCLUDE</MenuItem>
                  <MenuItem value={"EXCLUDE"}>EXCLUDE</MenuItem>
                  <MenuItem value={"NONE"}>NONE</MenuItem>
                </Select>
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
                )}
              </FormControl> */}

              <FormControl
                fullWidth
                size={"small"}
                error={Boolean(touched.room_size && errors.room_size)}
              >
                <InputLabel id="demo-simple-select-label">Room Size</InputLabel>
                <Select
                  labelId="demo-simple-select-label"
                  id="demo-simple-select"
                  label="room_size"
                  name="room_size"
                  value={values.room_size}
                  onChange={handleChange}
                  data-has-error={!!errors.room_size} // Add this line
                  onBlur={handleBlur}
                >
                  <MenuItem value={"SMALL"}>SMALL</MenuItem>
                  <MenuItem value={"BIG"}>BIG</MenuItem>
                </Select>
                {touched.room_size && errors.room_size && (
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
                    {errors.room_size}
                  </Typography>
                )}
              </FormControl>

              <TextField
                type="text"
                label="Description"
                placeholder="Description"
                name="description"
                sx={{ width: "100%" }}
                multiline
                value={values.description}
                data-has-error={!!errors.description} // Add this line
                onChange={handleChange}
                onBlur={handleBlur}
                rows={2}
                fullWidth
                error={Boolean(touched.description && errors.description)}
                helperText={touched.description && errors.description}
              />
            </Stack>

            <Stack direction={IsMobile ? "row" : "column"} spacing={4}>
              <Autocomplete
                multiple
                disableCloseOnSelect
                sx={{ width: "100%" }}
                options={FACILITIES}
                getOptionLabel={(option) => option.label}
                value={selectedFacilities}
                onChange={(e, newValue) => handleFacilityChange(newValue)}
                onBlur={handleBlur}
                renderTags={(value, getTagProps) =>
                  value.map((option, index) => (
                    <FacilityChip
                      key={option.id}
                      id={option.id}
                      icon={option.icon}
                      label={option.label}
                      onDelete={handleDelete(option.id)}
                      {...getTagProps({ index })}
                    />
                  ))
                }
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="Facilities"
                    name="facilities"
                    variant="outlined"
                    data-has-error={!!errors.facilities} // Add this line
                    error={Boolean(touched.facilities && errors.facilities)}
                    helperText={touched.facilities && errors.facilities}
                  />
                )}
                renderOption={(props, option, { selected }) => {
                  const { key, ...optionProps } = props;
                  return (
                    <li key={key} {...optionProps}>
                      <Checkbox
                        icon={<CheckBoxOutlineBlankIcon fontSize="small" />}
                        checkedIcon={<CheckBoxIcon fontSize="small" />}
                        style={{ marginRight: 8 }}
                        checked={selected}
                      />
                      {option.label}
                    </li>
                  );
                }}
              />
            </Stack>

            <Stack direction={IsMobile ? "row" : "column"} spacing={4}>
              <ImageDropZone
                getRootProps={getRootProps}
                getInputProps={getInputProps}
                isDragActive={isDragActive}
                images={images}
                onChange={handleChange}
                onBlur={handleBlur}
                setImages={setImages}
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
              )}
            </Stack>

            <Stack
              direction={IsMobile ? "row" : "column"}
              display={"flex"}
              justifyContent={"center"}
              width={"100%"}
            >
              <Stack
                direction={IsMobile ? "row" : "column"}
                gap={4}
                width={IsMobile ? "initial" : "100%"}
              >
                <Button
                  variant="contained"
                  color="success"
                  type="submit"
                >
                  Submit
                </Button>
                <NavLink to={"/rooms"}>
                  <Button
                    variant="contained"
                    fullWidth={IsMobile ? false : true}
                    color="error"
                  >
                    Cancel
                  </Button>
                </NavLink>
              </Stack>
            </Stack>
          </Box>
        </form>
      </Paper>
    </Box>
  );
};

export default AddRooms;
