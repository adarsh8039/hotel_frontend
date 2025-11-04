import React, { useEffect, useState } from "react";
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
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
  IconButton,
} from "@mui/material";
import CollapsedBreadcrumbs from "../../Include/Breadcrumb";
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
import { useSelector, useDispatch } from "react-redux";
import Cookies from "js-cookie";
import {
  GetSingleGuestData,
  PutGuestData,
} from "../../../../store/Slice/GuestSlice/GuestDataTableSlice";
import { NavLink, useParams } from "react-router-dom";
import { useFormik } from "formik";
import { GuestSchema } from "../../../../schema/Schema";
import SimpleDialog from "./Webcam/webcam";
import { MySwal } from "../../../../Model/Alert/SuccessAlert";
import { LazyLoadImage } from "react-lazy-load-image-component";
const BreadCrumbLink = [
  { id: 1, name: "Home", link: "/" },
  { id: 1, name: "Guests", link: "/guest" },
  { id: 1, name: "Edit" },
];

const numberInputOnWheelPreventChange = (e) => {
  e.target.blur();
  setTimeout(() => {
    e.target.focus();
  }, 0);
};

const EditGuest = () => {
  const Token = Cookies.get("Token");
  const { id } = useParams();
  const dispatch = useDispatch();
  const IsMobile = useMediaQuery("(min-width:900px)");
  const { SpecificGuestdata } = useSelector((state) => state.UserStore);

  useEffect(() => {
    const FetchData = async () => {
      try {
        await dispatch(GetSingleGuestData({ Token, id }));
      } catch (error) {
        console.error("error", error);
        return error;
      }
    };
    FetchData();
  }, [Token, dispatch]);

  const [openWebCam, setOpenWebCam] = useState(false);
  const [selectedvalue, setselectedvalue] = useState([]);
  const [displayValue, setDisplayValue] = useState([]);

  const handleWebCamOpen = () => setOpenWebCam(true);
  const handlewebcamClose = () => setOpenWebCam(false);

  // useEffect(() => {
  //   if (selectedvalue && typeof selectedvalue === "object") {
  //     const imageUrl = URL.createObjectURL(selectedvalue);
  //     setDisplayValue(imageUrl);
  //     return () => {
  //       URL.revokeObjectURL(imageUrl);
  //     };
  //   } else {
  //     setDisplayValue(selectedvalue);
  //   }
  // }, [selectedvalue]);

  // useEffect(() => {
  //   setFieldValue("document_images", selectedvalue);
  // }, [selectedvalue]);

  useEffect(() => {
    setDisplayValue([]);
    console.log("selectedvalue", selectedvalue);
    selectedvalue.forEach((item) => {
      if (item && typeof item === "object") {
        const imageUrl = URL.createObjectURL(item);
        setDisplayValue((prev) => [...prev, imageUrl]);
        return () => {
          URL.revokeObjectURL(imageUrl);
        };
      } else {
        setDisplayValue((prev) => [...prev, item]);
      }
    });
  }, [selectedvalue]);
  console.log("displayValue", displayValue);

  useEffect(() => {
    setFieldValue("document_images", [...selectedvalue]);
  }, [selectedvalue]);

  const handleremovefie = (event, index) => {
    event.stopPropagation();

    setselectedvalue((previous) => previous.filter((_, i) => i !== index));
  };

  const initialValues = {
    fullname: "",
    address: "",
    email: "",
    phone_number: "",
    document: "",
    image: null,
    nationality: "",
    gender: "",
    document_images: null,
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
  } = useFormik({
    initialValues,
    validationSchema: GuestSchema,
    onSubmit: async (values) => {
      try {
        values.image = null;
        values.document_images = selectedvalue;
        const formdata = new FormData();
        Object.entries(values).forEach(([key, val]) => {
          if (key === "document_images") {
            val.forEach((item) => {
              formdata.append(key, item);
            });
          } else {
            formdata.append(key, val);
          }
        });

        MySwal.fire({
          title: "Do you want to save the changes?",
          showDenyButton: true,
          showCancelButton: true,
          confirmButtonText: "Save",
          denyButtonText: `Don't save`,
        }).then(async (result) => {
          if (result.isConfirmed) {
            await dispatch(PutGuestData({ Token, formdata, id }));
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
    if (SpecificGuestdata) {
      setValues({
        ...values,
        fullname: SpecificGuestdata?.fullname || "",
        address: SpecificGuestdata?.address || "",
        email: SpecificGuestdata?.email || "",
        phone_number: SpecificGuestdata?.phone_number || "",
        document: SpecificGuestdata?.document || "",
        nationality: SpecificGuestdata?.nationality || "",
        gender: SpecificGuestdata?.gender || "",
        document_images: SpecificGuestdata?.document_images || [],
      });

      if (SpecificGuestdata?.document_images) {
        let arrayImages = SpecificGuestdata?.document_images
          ? SpecificGuestdata.document_images
          : [];
        setselectedvalue(arrayImages);
      }
    }
  }, [SpecificGuestdata]);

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
    <Box sx={{ padding: "20px", width: "100%" }}>
      <Stack
        direction={IsMobile ? "row" : "column"}
        justifyContent={"space-between"}
      >
        <Typography variant="h6">Edit Guest</Typography>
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
              <TextField
                label={
                  <>
                    Full Name{" "}
                    <Typography variant="h6" color="error" display={"inline"}>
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
                data-has-error={!!errors.fullname} // Add this line
                onChange={handleChange}
                onBlur={handleBlur}
                helperText={touched.fullname && errors.fullname}
                error={Boolean(touched.fullname && errors.fullname)}
                InputLabelProps={{ shrink: !!values.fullname }}
              />

              <TextField
                label="Email"
                variant="outlined"
                size="small"
                name="email"
                type="email"
                sx={{ width: "100%" }}
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                data-has-error={!!errors.email} // Add this line
                helperText={touched.email && errors.email}
                error={Boolean(touched.email && errors.email)}
                InputLabelProps={{ shrink: !!values.email }}
              />
            </Stack>

            <Stack direction={IsMobile ? "row" : "column"} spacing={4}>
              <TextField
                label={
                  <>
                    Mobile{" "}
                    <Typography variant="h6" color="error" display={"inline"}>
                      *
                    </Typography>
                  </>
                }
                variant="outlined"
                size="small"
                name="phone_number"
                type="number"
                onWheel={numberInputOnWheelPreventChange}
                sx={{ width: "100%" }}
                value={values.phone_number}
                onChange={handleChange}
                onBlur={handleBlur}
                data-has-error={!!errors.phone_number} // Add this line
                helperText={touched.phone_number && errors.phone_number}
                error={Boolean(touched.phone_number && errors.phone_number)}
                InputLabelProps={{ shrink: !!values.phone_number }}
              />

              <TextField
                label={
                  <>
                    Nationality{" "}
                    <Typography variant="h6" color="error" display={"inline"}>
                      *
                    </Typography>
                  </>
                }
                variant="outlined"
                size="small"
                name="nationality"
                type="text"
                sx={{ width: "100%" }}
                value={values.nationality}
                data-has-error={!!errors.nationality} // Add this line
                onChange={handleChange}
                onBlur={handleBlur}
                helperText={touched.nationality && errors.nationality}
                error={Boolean(touched.nationality && errors.nationality)}
                InputLabelProps={{ shrink: !!values.nationality }}
              />
            </Stack>

            <Stack direction={IsMobile ? "row" : "column"} spacing={4}>
              <TextField
                label={
                  <>
                    Address{" "}
                    <Typography variant="h6" color="error" display={"inline"}>
                      *
                    </Typography>
                  </>
                }
                variant="outlined"
                size="small"
                name="address"
                type="text"
                multiline
                rows={5}
                sx={{ width: "100%" }}
                value={values.address}
                onChange={handleChange}
                onBlur={handleBlur}
                data-has-error={!!errors.address} // Add this line
                helperText={touched.address && errors.address}
                error={Boolean(touched.address && errors.address)}
                InputLabelProps={{ shrink: !!values.address }}
              />

              <FormControl
                sx={{ width: "100%" }}
                error={Boolean(touched?.gender && errors?.gender)}
                data-has-error={!!errors?.gender}
                size="small"
              >
                <FormLabel
                  id="demo-controlled-radio-buttons-group"
                  sx={{ fontSize: "2rem" }}
                >
                  Gender
                </FormLabel>
                <RadioGroup
                  row
                  aria-labelledby="demo-controlled-radio-buttons-group"
                  name="controlled-radio-buttons-group"
                  value={values.gender}
                  onChange={handleChange}
                >
                  <FormControlLabel
                    value="MALE"
                    control={<Radio color="secondary" name="gender" />}
                    label="Male"
                  />
                  <FormControlLabel
                    value="FEMALE"
                    control={<Radio color="secondary" name="gender" />}
                    label="Female"
                  />
                  <FormControlLabel
                    value="CHILD"
                    control={<Radio color="secondary" name="gender" />}
                    label="Child"
                  />
                </RadioGroup>
                {touched?.gender && errors?.gender && (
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
                    {errors?.gender}
                  </Typography>
                )}
              </FormControl>
            </Stack>

            <Stack direction={IsMobile ? "row" : "column"} spacing={4}>
              <FormControl
                sx={{ width: "100%" }}
                error={Boolean(touched.document && errors.document)}
                size="small"
              >
                <InputLabel id="demo-simple-select-label">
                  Document{" "}
                  <Typography variant="h6" color="error" display={"inline"}>
                    *
                  </Typography>
                </InputLabel>
                <Select
                  labelId="demo-simple-select-label"
                  id="demo-simple-select"
                  label="Document"
                  name="document"
                  value={values.document}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  data-has-error={!!errors.document} // Add this line
                >
                  <MenuItem value={"Adhar Card"}>Adhar Card</MenuItem>
                  <MenuItem value={"Pan Card"}>Pan Card</MenuItem>
                  <MenuItem value={"Driving License"}>Driving License</MenuItem>
                  <MenuItem value={"Voting Card"}>Voting Card</MenuItem>
                </Select>
                {touched.document && errors.document && (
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
                    {errors.document}
                  </Typography>
                )}
              </FormControl>

              <Box sx={{ width: "100%" }}>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: { md: "start", sm: "center", xs: "center" },
                    alignContent: "center",
                    alignItems: "center",
                    width: "100%",
                  }}
                >
                  <Button
                    variant="contained"
                    color="secondary"
                    onClick={handleWebCamOpen}
                    sx={{ height: "35px", mb: 2 }}
                    fullWidth={IsMobile ? false : true}
                  >
                    Upload File
                  </Button>
                  {touched.document_images && errors.document_images && (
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
                      {errors.document_images}
                    </Typography>
                  )}
                </Box>

                {/* {displayValue && (
                  <Box
                    sx={{
                      width: "100%",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      p: 2,
                      border: "1px dashed #333",
                    }}
                  >
                    <LazyLoadImage
                      loading="lazy"
                      src={
                        displayValue?.startsWith("blob")
                          ? displayValue
                          : `${process.env.REACT_APP_API_URL}/uploads/guests/${displayValue}`
                      }
                      effect="blur"
                      height={"100px"}
                      width={"150px"}
                      alt="Selected Document"
                      style={{
                        borderRadius: "10px",
                        border: "1px solid #7b7b7cbb",
                      }}
                    />
                  </Box>
                )} */}
                <Stack
                  direction={"row"}
                  gap={3}
                  sx={{
                    width: "100%",
                    display: "flex",
                    justifyContent: "end",
                  }}
                >
                  {displayValue && displayValue?.length > 0 && (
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
                          displayValue.map((item, i) => (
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
                                src={
                                  item?.startsWith("blob")
                                    ? item
                                    : `${process.env.REACT_APP_API_URL}/uploads/guests/${item}`
                                }
                                alt="Selected document"
                                height={"100px"}
                                width={"150px"}
                                style={{
                                  borderRadius: "10px",
                                  border: "1px solid #7b7b7cbb",
                                }}
                              />
                              <IconButton
                                sx={{
                                  marginLeft: "-40px",
                                  marginTop: "-5px",
                                }}
                                onClick={(event) => {
                                  handleremovefie(event, i);
                                }}
                              >
                                <DeleteOutlinedIcon
                                  sx={{
                                    color: "#ff5757",
                                    fontSize: "29px",
                                  }}
                                />
                              </IconButton>
                            </li>
                          ))}
                      </ul>
                    </Box>
                  )}
                </Stack>
              </Box>
            </Stack>

            {/* <Stack direction={"column"} spacing={4}>
              <SingleImageDropZone
                getRootProps={getRootProps}
                getInputProps={getInputProps}
                isDragActive={isDragActive}
                images={image}
                onChange={handleChange}
                onBlur={handleBlur}
                setImages={setImage}
                uploadType={"GUEST"}
              />
              {touched.image && errors.image && (
                <Typography variant="body" color={"error"}>
                  {errors.image}
                </Typography>
              )}
            </Stack> */}

            {/* <Stack direction={IsMobile ? "row" : "column"}  spacing={4}>
              <TextField
                variant="outlined"
                size="small"
                name="image"
                type="file"
                onChange={(event) => {
                  const images = event.target.files[0];
                  setFieldValue("image", images);
                }}
                onBlur={handleBlur}
                sx={{ width: "100%" }}
              />
            </Stack> */}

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
                <Button variant="contained" color="success" type="submit">
                  Submit
                </Button>
                <NavLink to={"/guest"}>
                  <Button
                    variant="contained"
                    color="error"
                    fullWidth={IsMobile ? false : true}
                  >
                    Cancel
                  </Button>
                </NavLink>
              </Stack>
            </Stack>
          </Box>
        </form>
      </Paper>

      {openWebCam && (
        <SimpleDialog
          open={openWebCam}
          mode={"SINGLE"}
          handleClose={handlewebcamClose}
          setselectedvalue={setselectedvalue}
          selectedvalue={selectedvalue}
        />
      )}
    </Box>
  );
};

export default EditGuest;
