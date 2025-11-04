import React, { useEffect, useState } from "react";
import {
  Paper,
  TextField,
  Box,
  Stack,
  Typography,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  useMediaQuery,
  Autocomplete,
} from "@mui/material";
import { AutoComplete as BaseAutoComplete } from "primereact/autocomplete";
import CollapsedBreadcrumbs from "../../Include/Breadcrumb";
import { DateTimePicker } from "@mui/x-date-pickers";
import { DatePicker } from "@mui/x-date-pickers";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import { useFormik } from "formik";
import dayjs from "dayjs";
import { editRoomServiceSchema } from "../../../../schema/Schema";
import HighlightOffIcon from "@mui/icons-material/HighlightOff";
import { useDispatch, useSelector } from "react-redux";
import Cookies from "js-cookie";
import { AvailableRoomApi } from "../../../../store/Slice/RoomsSlice/RoomSlice";
import {
  GetRoomServiceByIdApi,
  PutRoomServiceApi,
  DeleteRoomServiceItemApi,
} from "../../../../store/Slice/RoomServiceSlice/RoomServiceSlice";
import { GetFoodApi } from "../../../../store/Slice/FoodSlice/FoodSlice";
import { NavLink, useParams } from "react-router-dom";
import { MySwal } from "../../../../Model/Alert/SuccessAlert";
import { GetAllGuestData } from "../../../../store/Slice/GuestSlice/GuestDataTableSlice";
const BreadCrumbLink = [
  {
    id: 1,
    name: "Home",
    link: "/",
  },
  {
    id: 1,
    name: "Service",
    link: "/room-service",
  },
  {
    id: 1,
    name: "edit-Service",
    link: "edit-service",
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

const EditService = () => {
  //ROOM-SERVICE ID
  let { id } = useParams();
  const dispatch = useDispatch();
  const Token = Cookies.get("Token");
  const IsMobile = useMediaQuery("(min-width:900px)");

  // const { AvailableRoomData } = useSelector((state) => state.RoomStore);
  const { GuestDatatableData } = useSelector((state) => state.UserStore);
  const { FoodData } = useSelector((state) => state.FoodStore);
  const { SingleRoomServiceData } = useSelector(
    (state) => state.RoomServiceStore
  );

  const initialValues = {
    // room_id: "",
    invoice_num: "",
    order_date: "",
    check_in: "",
    check_out: "",
    phone_number: "",
    fullname: "",
    // cgst: "",
    // sgst: "",
    // igst: "",
    sub_total: "",
    concession: 0,
    total: "",
    field: [
      {
        id: "",
        item_id: "",
        item_name: "",
        tax_type: "",
        price: "",
        quantity: 1,
        // cgst: "",
        // sgst: "",
        // igst: "",
        total: "",
      },
    ],
  };

  const {
    errors,
    values,
    touched,
    handleChange,
    handleBlur,
    handleSubmit,
    setFieldValue,
    setValues,
    setFieldError,
  } = useFormik({
    initialValues,
    validationSchema: editRoomServiceSchema,
    onSubmit: async (values) => {
      if (values.user_id === null) {
        delete values.user_id;
      }

      let {
        field,
        concession,
        fullname,
        invoice_num,
        order_date,
        check_in,
        check_out,
        phone_number,
        sub_total,
        total,
      } = values;

      let fields = field.map((item) => {
        let { tax_type, ...val } = item;
        if (item.item_id === null) {
          delete item.item_id;
        }
        val.total = parseFloat(val.total);
        return { ...val };
      });
      values = {
        concession,
        fullname,
        invoice_num,
        order_date,
        check_in,
        check_out,
        phone_number,
        sub_total,
        total,
        service_items: fields,
      };

      MySwal.fire({
        title: "Do you want to save the changes?",
        showDenyButton: true,
        showCancelButton: true,
        confirmButtonText: "Save",
        denyButtonText: `Don't save`,
      }).then(async (result) => {
        if (result.isConfirmed) {
          await dispatch(PutRoomServiceApi({ Token, values, id }));
        } else if (result.isDenied) {
          MySwal.fire("Changes are not saved", "", "info");
        }
      });
    },
  });

  useEffect(() => {
    const FetchData = async () => {
      try {
        const data = {
          order_date: values.order_date ? values.order_date : null,
        };
        await dispatch(AvailableRoomApi({ Token, data }));
        await dispatch(GetFoodApi({ Token }));
        await dispatch(GetRoomServiceByIdApi({ Token, id }));
        await dispatch(GetAllGuestData({ Token }));
      } catch (error) {
        console.error("error", error);
        return error;
      }
    };
    FetchData();
  }, [dispatch, Token]);

  useEffect(() => {
    if (SingleRoomServiceData) {
      // Ensure that record is defined
      setValues({
        ...values,
        // room_id: SingleRoomServiceData?.room_id || "",
        invoice_num: SingleRoomServiceData?.invoice_num || "",
        order_date: SingleRoomServiceData?.order_date || "",
        check_in: SingleRoomServiceData?.check_in || "",
        check_out: SingleRoomServiceData?.check_out || "",
        fullname: SingleRoomServiceData?.fullname || "",
        phone_number: SingleRoomServiceData?.phone_number || "",
        // cgst: SingleRoomServiceData?.cgst || "",
        // sgst: SingleRoomServiceData?.sgst || "",
        // igst: SingleRoomServiceData?.igst || "",
        sub_total: SingleRoomServiceData?.sub_total || "",
        concession: SingleRoomServiceData?.concession || 0,
        total: SingleRoomServiceData?.total || "",
        field: SingleRoomServiceData?.field || [],
      });
    }
  }, [SingleRoomServiceData]);

  // useEffect(() => {
  //   const FetchData = async () => {
  //     try {
  //       const data = {
  //         order_date: values.order_date ? values.order_date : null,
  //       };
  //       await dispatch(AvailableRoomApi({ Token, data }));
  //     } catch (error) {
  //       console.error("error", error);
  //       return error;
  //     }
  //   };
  //   FetchData();
  // }, [values.order_date]);

  const AddField = () => {
    setFieldValue("field", [
      ...values.field,
      {
        id: 0,
        item_id: null,
        item_name: "",
        tax_type: "",
        price: "",
        quantity: 1,
        // cgst: "",
        // sgst: "",
        // igst: "",
        total: "",
      },
    ]);
  };

  const removeField = async (index) => {
    let fieldsInArray = [...values.field];
    if (fieldsInArray[index]?.id) {
      MySwal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Yes, delete it!",
        confirmButtonColor: "#28a745",
        cancelButtonColor: "#dc3545",
        cancelButtonText: "No, cancel!",
      }).then(async (result) => {
        if (result.isConfirmed) {
          let service_item_id = fieldsInArray[index]?.id;
          await dispatch(
            DeleteRoomServiceItemApi({ Token, id: service_item_id })
          );
          fieldsInArray = fieldsInArray.filter((_, i) => +i !== +index);
          setFieldValue("field", fieldsInArray);
        } else if (result.dismiss === MySwal.DismissReason.cancel) {
          MySwal.fire({
            title: "Cancelled",
            text: "Your data is safe.",
            icon: "error",
            confirmButtonText: "OK",
            confirmButtonColor: "#dc3545",
          });
        }
      });
    } else {
      fieldsInArray.splice(index, 1);
      setFieldValue("field", fieldsInArray);
    }
  };

  const fetchItemData = async (itemCode) => {
    const response = await fetch(
      `${process.env.REACT_APP_API_URL}/getspecific/fooditem/${itemCode}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${Token}`,
          "Content-Type": "application/json",
        },
      }
    );

    if (!response.ok) {
      throw new Error("Network response was not ok");
    }

    const data = await response.json();
    return data;
  };

  // const handleItemCodeChange = async (event, index) => {
  //   const { value } = event.target;
  //   setFieldValue(`field[${index}].item_id`, value);

  //   // Fetch and update the price based on selected item code
  //   const fetchedData = await fetchItemData(value);
  //   const { result } = fetchedData;

  //   setFieldValue(`field[${index}].price`, result.price);
  //   setFieldValue(`field[${index}].tax_type`, result.tax_type);
  // };

  useEffect(() => {
    values.field.forEach((item, i) => {
      let total = +item.total;
      // let cgst = +item.cgst;
      // let sgst = +item.sgst;
      // let igst = +item.igst;

      // if (item.tax_type === "INCLUDE") {
      //   total = +item.price * +item.quantity;
      //   cgst = Math.ceil((total * 2.5) / 100);
      //   sgst = Math.ceil((total * 2.5) / 100);
      //   igst = 0;
      //   setFieldValue(`field[${i}].cgst`, cgst.toFixed(2));
      //   setFieldValue(`field[${i}].sgst`, sgst.toFixed(2));
      //   setFieldValue(`field[${i}].igst`, igst.toFixed(2));
      //   setFieldValue(`field[${i}].total`, total.toFixed(2));
      // } else if (item.tax_type === "EXCLUDE") {
      //   total = +item.price * +item.quantity;
      //   cgst = Math.ceil((total * 2.5) / 100);
      //   sgst = Math.ceil((total * 2.5) / 100);
      //   igst = 0;
      //   total += cgst + sgst + igst;
      //   setFieldValue(`field[${i}].cgst`, cgst.toFixed(2));
      //   setFieldValue(`field[${i}].sgst`, sgst.toFixed(2));
      //   setFieldValue(`field[${i}].igst`, igst.toFixed(2));
      //   setFieldValue(`field[${i}].total`, total.toFixed(2));
      // } else {
      total = +item.price * +item.quantity;
      // cgst = 0;
      // sgst = 0;
      // igst = 0;
      // total += cgst + sgst + igst;
      // setFieldValue(`field[${i}].cgst`, cgst.toFixed(2));
      // setFieldValue(`field[${i}].sgst`, sgst.toFixed(2));
      // setFieldValue(`field[${i}].igst`, igst.toFixed(2));
      setFieldValue(`field[${i}].total`, total.toFixed(2));
      // }
    });
  }, [values.field]);

  useEffect(() => {
    if (values?.field) {
      let sub_total = +values.field.reduce(
        (sum, item) => {
          return +sum + +item.total;
        },
        [0]
      );

      // let cgst = +values.field.reduce(
      //   (total, item) => {
      //     return +total + +item.cgst;
      //   },
      //   [0]
      // );

      // let sgst = +values.field.reduce(
      //   (total, item) => {
      //     return +total + +item.sgst;
      //   },
      //   [0]
      // );

      // let igst = +values.field.reduce(
      //   (total, item) => {
      //     return +total + +item.igst;
      //   },
      //   [0]
      // );

      let concession = +values.concession;

      // let total = sub_total + cgst + sgst + igst - concession;
      let total = sub_total - concession;

      setFieldValue("sub_total", sub_total.toFixed(2));
      // setFieldValue("cgst", cgst.toFixed(2));
      // setFieldValue("sgst", sgst.toFixed(2));
      // setFieldValue("igst", igst.toFixed(2));
      setFieldValue("total", total.toFixed(2));
    }
  }, [values.field, values.concession]);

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

  const [filteredPhones, setFilteredPhones] = useState(null);
  const [filteredFoods, setFilteredFoods] = useState(null);

  const panelPhoneFooterTemplate = () => {
    const isPhoneSelected = (filteredPhones || []).some(
      (company) => company["phone_number"] === values?.phone_number
    );
    return (
      <div className="py-2 px-3">
        {isPhoneSelected ? (
          <span>
            <b>{values?.phone_number}</b> selected.
          </span>
        ) : (
          "No phone number selected."
        )}
      </div>
    );
  };

  const panelFoodFooterTemplate = (index) => {
    const isFoodSelected = (filteredFoods || []).some(
      (food) => food["item_name"] === values?.field?.[index]?.item_name
    );
    return (
      <div className="py-2 px-3">
        {isFoodSelected ? (
          <span>
            <b>{values?.field?.[index]?.item_name}</b> selected.
          </span>
        ) : (
          "No food item selected."
        )}
      </div>
    );
  };

  const handleFoodSearch = (event) => {
    // Timeout to emulate a network connection
    setTimeout(() => {
      let _filteredFoods;

      if (!event.query.trim().length) {
        _filteredFoods = [...FoodData];
      } else {
        _filteredFoods = FoodData.filter((foods) => {
          return foods.item_name
            .toLowerCase()
            .startsWith(event.query.toLowerCase());
        });
      }

      setFilteredFoods(_filteredFoods);
    }, 250);
  };

  const handlePhoneSearch = (event) => {
    // Timeout to emulate a network connection
    setTimeout(() => {
      let _filteredPhones;

      if (!event.query.trim().length) {
        _filteredPhones = [...GuestDatatableData];
      } else {
        _filteredPhones = GuestDatatableData.filter((company) => {
          return company.phone_number
            .toLowerCase()
            .startsWith(event.query.toLowerCase());
        });
      }

      setFilteredPhones(_filteredPhones);
    }, 250);
  };

  const handleNewPhoneCheck = (e) => {
    if (e.value?.id) {
      setFieldValue(`phone_number`, e.value?.phone_number);
      setTimeout(() => {
        setFieldValue(`user_id`, e.value?.id);
        setFieldValue(`fullname`, e.value?.fullname || "");
      }, 250);
    } else {
      setFieldValue(`phone_number`, e.value);
      setTimeout(() => {
        setFieldValue(`user_id`, null);
        setFieldValue(`fullname`, "");
      }, 250);
    }
  };

  const handleNewFoodCheck = (e, index) => {
    if (e.value?.id) {
      setFieldValue(`field[${index}].item_name`, e.value?.item_name || "");
      setTimeout(() => {
        setFieldValue(`field[${index}].item_id`, e.value?.id || "");
        setFieldValue(`field[${index}].price`, e.value?.price || "");
        setFieldValue(`field[${index}].tax_type`, e.value?.tax_type || "");
      }, 250);
    } else {
      setFieldValue(`field[${index}].item_name`, e.value);
      setTimeout(() => {
        setFieldValue(`field[${index}].item_id`, null);
        setFieldValue(`field[${index}].price`, "");
        setFieldValue(`field[${index}].tax_type`, "");
      }, 250);
    }
  };

  return (
    <Box sx={{ padding: "20px", width: "100%" }}>
      <Stack
        direction={IsMobile ? "row" : "column"}
        justifyContent={"space-between"}
      >
        <Typography variant="h6">Edit Service</Typography>
        <CollapsedBreadcrumbs data={BreadCrumbLink} />
      </Stack>

      <Paper
        sx={{
          marginTop: "20px",
          marginX: { lg: "100px", md: "60px", sm: "inherit", xs: "inherit" },
          padding: "20px",
          maxHeight: "63vh",
          overflow: "auto",
        }}
      >
        <Box display={"flex"} flexDirection={"column"} gap={4}>
          <form
            onSubmit={(e) => {
              setInitValidation(true);
              handleSubmit(e);
            }}
            style={{ display: "flex", gap: "20px", flexDirection: "column" }}
          >
            <Stack direction={IsMobile ? "row" : "column"} spacing={4}>
              <Typography variant="h5" fontWeight={"300"}>
                Order Details
              </Typography>
            </Stack>
            <Stack direction={IsMobile ? "row" : "column"} spacing={4}>
              <TextField
                label={
                  <>
                    Invoice No{" "}
                    <Typography variant="h6" color="error" display={"inline"}>
                      *
                    </Typography>
                  </>
                }
                variant="outlined"
                size="small"
                name={`invoice_num`}
                value={values.invoice_num}
                data-has-error={!!errors.invoice_num}
                type="number"
                onWheel={numberInputOnWheelPreventChange}
                onChange={handleChange}
                onBlur={handleBlur}
                sx={{ width: "100%" }}
                disabled
                helperText={touched.invoice_num && errors.invoice_num}
                error={Boolean(touched.invoice_num && errors.invoice_num)}
                InputLabelProps={{ shrink: !!values.invoice_num }}
              />
              <Stack direction={"column"} sx={{ width: "100%" }}>
                <BaseAutoComplete
                  placeholder="Mobile"
                  field={`phone_number`}
                  invalid={values.phone_number.length !== 10}
                  value={values.phone_number}
                  data-has-error={!!errors?.phone_number}
                  suggestions={filteredPhones}
                  completeMethod={handlePhoneSearch}
                  onChange={(e) => handleNewPhoneCheck(e)}
                  dropdown
                  dropdownMode="current"
                  panelFooterTemplate={panelPhoneFooterTemplate}
                />
                {errors.phone_number && (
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
                    {errors.phone_number}
                  </Typography>
                )}
              </Stack>

              <TextField
                label={
                  <>
                    Name{" "}
                    <Typography variant="h6" color="error" display={"inline"}>
                      *
                    </Typography>
                  </>
                }
                variant="outlined"
                size="small"
                name="fullname"
                value={values.fullname}
                data-has-error={!!errors.fullname}
                type="text"
                onChange={handleChange}
                onBlur={handleBlur}
                sx={{ width: "100%" }}
                helperText={touched.fullname && errors.fullname}
                error={Boolean(touched.fullname && errors.fullname)}
                InputLabelProps={{ shrink: !!values.fullname }}
              />
            </Stack>
            <Stack direction={IsMobile ? "row" : "column"} spacing={4}>
              <Box sx={{ width: "100%" }}>
                <LocalizationProvider
                  dateAdapter={AdapterDayjs}
                  sx={{ width: "100%" }}
                >
                  <DatePicker
                    label={
                      <>
                        Order Date{" "}
                        <Typography
                          variant="h6"
                          color="error"
                          display={"inline"}
                        >
                          *
                        </Typography>
                      </>
                    }
                    name="order_date"
                    format="DD/MM/YYYY"
                    value={values.order_date ? dayjs(values.order_date) : null}
                    data-has-error={!!(touched.order_date && errors.order_date)} // Add this line
                    onChange={(value) => {
                      const isValidDate = dayjs(value).isValid();
                      if (!isValidDate) {
                        setFieldError("order_date", "invalid date");
                        setFieldValue("order_date", null);
                        return;
                      }
                      const formattedDate = dayjs(value).toISOString();
                      setFieldValue("order_date", formattedDate);
                    }}
                    sx={{
                      width: "100%",
                      "& .MuiInputBase-root": {
                        height: "2.5rem",
                      },
                    }}
                    // size="small"
                    renderInput={(params) => <TextField {...params} />}
                  />
                </LocalizationProvider>
                {errors.order_date && (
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
                    {errors.order_date}
                  </Typography>
                )}
              </Box>
              <Box sx={{ width: "100%" }}>
                <LocalizationProvider
                  dateAdapter={AdapterDayjs}
                  sx={{ width: "100%" }}
                >
                  <DatePicker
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
                    format="DD/MM/YYYY"
                    value={values.check_in ? dayjs(values.check_in) : null}
                    data-has-error={!!(touched.check_in && errors.check_in)} // Add this line
                    onChange={(value) => {
                      const isValidDate = dayjs(value).isValid();
                      if (!isValidDate) {
                        setFieldError("check_in", "invalid date");
                        setFieldValue("check_in", null);
                        return;
                      }
                      const formattedDate = dayjs(value).toISOString();
                      setFieldValue("check_in", formattedDate);
                    }}
                    sx={{
                      width: "100%",
                      "& .MuiInputBase-root": {
                        height: "2.5rem",
                      },
                    }}
                    // size="small"
                    renderInput={(params) => <TextField {...params} />}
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
              </Box>
              <Box sx={{ width: "100%" }}>
                <LocalizationProvider
                  dateAdapter={AdapterDayjs}
                  sx={{ width: "100%" }}
                >
                  <DatePicker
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
                    format="DD/MM/YYYY"
                    value={values.check_out ? dayjs(values.check_out) : null}
                    data-has-error={!!(touched.check_out && errors.check_out)} // Add this line
                    onChange={(value) => {
                      const isValidDate = dayjs(value).isValid();
                      if (!isValidDate) {
                        setFieldError("check_out", "invalid date");
                        setFieldValue("check_out", null);
                        return;
                      }
                      const formattedDate = dayjs(value).toISOString();
                      setFieldValue("check_out", formattedDate);
                    }}
                    sx={{
                      width: "100%",
                      "& .MuiInputBase-root": {
                        height: "2.5rem",
                      },
                    }}
                    // size="small"
                    renderInput={(params) => <TextField {...params} />}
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

            <Stack
              sx={{
                display: "flex",
              }}
              display="flex"
              justifyContent={"start"}
              alignContent={IsMobile ? "end" : "start"}
              alignItems={IsMobile ? "end" : "start"}
              direction={IsMobile ? "row" : "column"}
              gap={IsMobile ? "" : 1}
            >
              <Stack display={"flex"} justifyContent={"start"}>
                <Typography variant="h5" fontWeight={"300"}>
                  Order Items
                </Typography>
              </Stack>
            </Stack>

            <Stack>
              <TableContainer component={Paper}>
                <Table sx={{ minWidth: "900px" }} aria-label="Item Table">
                  <TableHead>
                    <TableRow>
                      <TableCell sx={{ width: "5%" }}>Sr</TableCell>
                      <TableCell sx={{ width: "30%" }}>Item</TableCell>
                      <TableCell align="right">Price</TableCell>
                      <TableCell align="right">Quantity</TableCell>
                      {/* <TableCell align="right">CGST</TableCell>
                      <TableCell align="right">SGST</TableCell>
                      <TableCell align="right">IGST</TableCell> */}
                      <TableCell align="right">Sub Total</TableCell>
                      <TableCell sx={{ width: "1%" }} align="right"></TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {values.field &&
                      values.field.length > 0 &&
                      values.field.map((item, index) => (
                        <TableRow
                          key={index}
                          sx={{
                            "&:last-child td, &:last-child th": { border: 0 },
                          }}
                        >
                          <TableCell sx={{ textAlign: "center" }}>
                            {+index + 1}
                          </TableCell>
                          <TableCell>
                            <TextField
                              hidden
                              size="small"
                              name={`field[${index}].id`}
                              value={item.id}
                              type="hidden"
                              sx={{ width: "100%" }}
                              data-has-error={
                                !!(
                                  touched.field &&
                                  touched.field[index] &&
                                  errors.field?.[index]?.id
                                )
                              }
                              helperText={
                                touched.field &&
                                touched.field[index] &&
                                touched.field[index].id &&
                                errors.field &&
                                errors.field[index] &&
                                errors.field[index].id
                              }
                              error={
                                touched.field &&
                                touched.field[index] &&
                                touched.field[index].id &&
                                errors.field &&
                                errors.field[index] &&
                                errors.field[index].id
                              }
                            />
                            {/* <FormControl
                              sx={{ width: "100%" }}
                              helperText={
                                touched.field &&
                                touched.field[index] &&
                                touched.field[index]?.item_id &&
                                errors.field &&
                                errors.field[index] &&
                                errors.field[index]?.item_id
                              }
                              error={
                                touched.field &&
                                touched.field[index] &&
                                touched.field[index]?.item_id &&
                                errors.field &&
                                errors.field[index] &&
                                errors.field[index]?.item_id
                              }
                            >
                              <InputLabel id="demo-simple-select-label">
                                Item
                              </InputLabel>
                              <Select
                                labelId="demo-simple-select-label"
                                id="demo-simple-select"
                                label="Item"
                                name={`field[${index}].item_id`}
                                size="small"
                                // onChange={handleChange}
                                onChange={(event) =>
                                  handleItemCodeChange(event, index)
                                }
                                onBlur={handleBlur}
                                value={item.item_id}
                                data-has-error={
                                  !!(
                                    touched.field &&
                                    touched.field[index] &&
                                    errors.field?.[index]?.item_id
                                  )
                                }
                              >
                                {FoodData &&
                                  FoodData.length > 0 &&
                                  FoodData.map((i, index) => (
                                    <MenuItem key={index} value={i.id}>
                                      {`${i.item_code}-${i.item_name}`}
                                    </MenuItem>
                                  ))}
                              </Select>
                              {touched.field &&
                                touched.field[index] &&
                                touched.field[index]?.item_id &&
                                errors.field &&
                                errors.field[index] &&
                                errors.field[index]?.item_id && (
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
                                    {errors.field[index]?.item_id}
                                  </Typography>
                                )}
                            </FormControl> */}
                            <Stack direction={"column"} sx={{ width: "100%" }}>
                              <BaseAutoComplete
                                placeholder="Item"
                                field={`item_name`}
                                invalid={Boolean(
                                  values?.field?.[index]?.item_name?.length < 1
                                )}
                                value={item.item_name}
                                data-has-error={
                                  !!errors.field?.[index]?.item_name
                                }
                                suggestions={filteredFoods}
                                completeMethod={handleFoodSearch}
                                onChange={(e) => handleNewFoodCheck(e, index)}
                                dropdown
                                dropdownMode="current"
                                panelFooterTemplate={panelFoodFooterTemplate(
                                  index
                                )}
                              />
                              {errors?.field?.[index]?.item_name && (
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
                                  {errors?.field?.[index]?.item_name}
                                </Typography>
                              )}
                            </Stack>
                          </TableCell>
                          <TableCell align="right">
                            <TextField
                              hidden
                              size="small"
                              name={`field[${index}].tax_type`}
                              value={item.tax_type}
                              type="hidden"
                              sx={{ width: "100%" }}
                              data-has-error={
                                !!(
                                  touched.field &&
                                  touched.field[index] &&
                                  errors.field?.[index]?.tax_type
                                )
                              }
                              helperText={
                                touched.field &&
                                touched.field[index] &&
                                touched.field[index].tax_type &&
                                errors.field &&
                                errors.field[index] &&
                                errors.field[index].tax_type
                              }
                              error={
                                touched.field &&
                                touched.field[index] &&
                                touched.field[index].tax_type &&
                                errors.field &&
                                errors.field[index] &&
                                errors.field[index].tax_type
                              }
                            />

                            <TextField
                              label={
                                <>
                                  ₹ Price{" "}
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
                              name={`field[${index}].price`}
                              value={item.price}
                              type="number"
                              onWheel={numberInputOnWheelPreventChange}
                              onChange={handleChange}
                              onBlur={handleBlur}
                              sx={{ width: "100%" }}
                              data-has-error={
                                !!(
                                  touched.field &&
                                  touched.field[index] &&
                                  errors.field?.[index]?.price
                                )
                              }
                              helperText={
                                touched.field &&
                                touched.field[index] &&
                                touched.field[index].price &&
                                errors.field &&
                                errors.field[index] &&
                                errors.field[index].price
                              }
                              error={
                                touched.field &&
                                touched.field[index] &&
                                touched.field[index].price &&
                                errors.field &&
                                errors.field[index] &&
                                errors.field[index].price
                              }
                            />
                          </TableCell>
                          <TableCell align="right">
                            <TextField
                              label={
                                <>
                                  Quantity{" "}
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
                              name={`field[${index}].quantity`}
                              value={item.quantity}
                              type="text"
                              onChange={handleChange}
                              onBlur={handleBlur}
                              sx={{ width: "100%" }}
                              data-has-error={
                                !!(
                                  touched.field &&
                                  touched.field[index] &&
                                  errors.field?.[index]?.quantity
                                )
                              }
                              helperText={
                                touched.field &&
                                touched.field[index] &&
                                touched.field[index].quantity &&
                                errors.field &&
                                errors.field[index] &&
                                errors.field[index].quantity
                              }
                              error={
                                touched.field &&
                                touched.field[index] &&
                                touched.field[index].quantity &&
                                errors.field &&
                                errors.field[index] &&
                                errors.field[index].quantity
                              }
                            />
                          </TableCell>
                          {/* <TableCell align="right">
                            <TextField
                              label="CGST"
                              variant="outlined"
                              size="small"
                              name={`field[${index}].cgst`}
                              disabled={Boolean(item.cgst)}
                              value={item.cgst}
                              type="number"
                              onWheel={numberInputOnWheelPreventChange}
                              onChange={handleChange}
                              onBlur={handleBlur}
                              sx={{ width: "100%" }}
                              data-has-error={
                                !!(
                                  touched.field &&
                                  touched.field[index] &&
                                  errors.field?.[index]?.cgst
                                )
                              }
                              helperText={
                                touched.field &&
                                touched.field[index] &&
                                touched.field[index].cgst &&
                                errors.field &&
                                errors.field[index] &&
                                errors.field[index].cgst
                              }
                              error={
                                touched.field &&
                                touched.field[index] &&
                                touched.field[index].cgst &&
                                errors.field &&
                                errors.field[index] &&
                                errors.field[index].cgst
                              }
                            />
                          </TableCell>
                          <TableCell align="right">
                            <TextField
                              label="SGST"
                              variant="outlined"
                              size="small"
                              name={`field[${index}].sgst`}
                              disabled={Boolean(item.sgst)}
                              value={item.sgst}
                              onWheel={numberInputOnWheelPreventChange}
                              type="number"
                              onChange={handleChange}
                              onBlur={handleBlur}
                              sx={{ width: "100%" }}
                              data-has-error={
                                !!(
                                  touched.field &&
                                  touched.field[index] &&
                                  errors.field?.[index]?.sgst
                                )
                              }
                              helperText={
                                touched.field &&
                                touched.field[index] &&
                                touched.field[index].sgst &&
                                errors.field &&
                                errors.field[index] &&
                                errors.field[index].sgst
                              }
                              error={
                                touched.field &&
                                touched.field[index] &&
                                touched.field[index].sgst &&
                                errors.field &&
                                errors.field[index] &&
                                errors.field[index].sgst
                              }
                            />
                          </TableCell>
                          <TableCell align="right">
                            <TextField
                              label="IGST"
                              variant="outlined"
                              size="small"
                              name={`field[${index}].igst`}
                              value={item.igst}
                              disabled={Boolean(item.igst)}
                              type="number"
                              onWheel={numberInputOnWheelPreventChange}
                              onChange={handleChange}
                              onBlur={handleBlur}
                              sx={{ width: "100%" }}
                              data-has-error={
                                !!(
                                  touched.field &&
                                  touched.field[index] &&
                                  errors.field?.[index]?.igst
                                )
                              }
                              helperText={
                                touched.field &&
                                touched.field[index] &&
                                touched.field[index].igst &&
                                errors.field &&
                                errors.field[index] &&
                                errors.field[index].igst
                              }
                              error={
                                touched.field &&
                                touched.field[index] &&
                                touched.field[index].igst &&
                                errors.field &&
                                errors.field[index] &&
                                errors.field[index].igst
                              }
                            />
                          </TableCell> */}
                          <TableCell align="right">
                            <TextField
                              label={
                                <>
                                  Sub Total{" "}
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
                              name={`field[${index}].total`}
                              data-has-error={
                                !!(
                                  touched.field &&
                                  touched.field[index] &&
                                  errors.field?.[index]?.total
                                )
                              }
                              value={item.total}
                              disabled={Boolean(item.total)}
                              type="number"
                              onWheel={numberInputOnWheelPreventChange}
                              onChange={handleChange}
                              onBlur={handleBlur}
                              sx={{ width: "100%" }}
                              helperText={
                                touched.field &&
                                touched.field[index] &&
                                touched.field[index].total &&
                                errors.field &&
                                errors.field[index] &&
                                errors.field[index].total
                              }
                              error={Boolean(
                                touched.field &&
                                  touched.field[index] &&
                                  touched.field[index].total &&
                                  errors.field &&
                                  errors.field[index] &&
                                  errors.field[index].total
                              )}
                            />
                          </TableCell>
                          <TableCell align="right">
                            <Box
                              sx={{
                                display: "flex",
                                justifyContent: "flex-end",
                                width: "100%",
                              }}
                            >
                              <IconButton
                                color="secondary"
                                onClick={() => {
                                  removeField(index);
                                }}
                                disabled={Boolean(values?.field.length === 1)}
                              >
                                <HighlightOffIcon />
                              </IconButton>
                            </Box>
                          </TableCell>
                        </TableRow>
                      ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Stack>

            <Stack
              sx={{
                width: "100%",
              }}
              display="flex"
              justifyContent={IsMobile ? "end" : "start"}
              alignContent={IsMobile ? "end" : "start"}
              alignItems={IsMobile ? "end" : "start"}
              direction={IsMobile ? "row" : "column"}
              gap={IsMobile ? "" : 1}
            >
              <Button
                variant="outlined"
                color="secondary"
                onClick={AddField}
                fullWidth={IsMobile ? false : true}
              >
                Add Food
              </Button>
            </Stack>

            <Box
              sx={{
                width: "100%",
                display: "flex",
                justifyContent: {
                  lg: "end",
                  md: "end",
                  xs: "center",
                  sm: "center",
                },
              }}
            >
              <Stack
                direction={"column"}
                spacing={2}
                sx={{
                  width: {
                    xs: "100%",
                    sm: "100%",
                    md: "26%",
                    lg: "26%",
                  },
                }}
              >
                <Stack direction={IsMobile ? "row" : "column"} spacing={4}>
                  <TextField
                    label={
                      <>
                        Sub Total{" "}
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
                    name="sub_total"
                    value={values.sub_total}
                    data-has-error={!!errors.sub_total} // Add this line
                    type="number"
                    onWheel={numberInputOnWheelPreventChange}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    disabled={Boolean(values.sub_total)}
                    sx={{ width: "100%" }}
                    helperText={touched.sub_total && errors.sub_total}
                    error={touched.sub_total && errors.sub_total}
                  />
                </Stack>
                {/* <Stack direction={IsMobile ? "row" : "column"} spacing={4}>
                  <TextField
                    label="SGST"
                    variant="outlined"
                    size="small"
                    name="sgst"
                    value={values.sgst}
                    disabled={Boolean(values.sgst)}
                    data-has-error={!!errors.sgst} // Add this line
                    type="number"
                    onWheel={numberInputOnWheelPreventChange}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    sx={{ width: "100%" }}
                    helperText={touched.sgst && errors.sgst}
                    error={touched.sgst && errors.sgst}
                  />

                  <TextField
                    label="IGST"
                    variant="outlined"
                    size="small"
                    name="igst"
                    value={values.igst}
                    data-has-error={!!errors.igst} // Add this line
                    type="number"
                    onWheel={numberInputOnWheelPreventChange}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    sx={{ width: "100%" }}
                    disabled={Boolean(values.igst)}
                    helperText={touched.igst && errors.igst}
                    error={touched.igst && errors.igst}
                  />
                </Stack> */}
                <Stack direction={IsMobile ? "row" : "column"} spacing={4}>
                  {/* <TextField
                    label="CGST"
                    variant="outlined"
                    size="small"
                    name="cgst"
                    value={values.cgst}
                    disabled={Boolean(values.cgst)}
                    data-has-error={!!errors.cgst} // Add this line
                    type="number"
                    onChange={handleChange}
                    onWheel={numberInputOnWheelPreventChange}
                    onBlur={handleBlur}
                    sx={{ width: "100%" }}
                    helperText={touched.cgst && errors.cgst}
                    error={touched.cgst && errors.cgst}
                  /> */}

                  <TextField
                    label={
                      <>
                        Concession{" "}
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
                    name="concession"
                    value={values.concession}
                    data-has-error={!!errors.concession} // Add this line
                    type="number"
                    onChange={handleChange}
                    onWheel={numberInputOnWheelPreventChange}
                    onBlur={handleBlur}
                    sx={{ width: "100%" }}
                    helperText={touched.concession && errors.concession}
                    error={touched.concession && errors.concession}
                  />
                </Stack>
                <Stack direction={IsMobile ? "row" : "column"} spacing={4}>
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
                    variant="outlined"
                    size="small"
                    name="total"
                    disabled={Boolean(values.total)}
                    data-has-error={!!errors.total} // Add this line
                    value={values.total}
                    type="number"
                    onWheel={numberInputOnWheelPreventChange}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    sx={{ width: "100%" }}
                    helperText={touched.total && errors.total}
                    error={touched.total && errors.total}
                  />
                </Stack>
              </Stack>
            </Box>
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
                <NavLink to={"/room-service"}>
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
          </form>
        </Box>
      </Paper>
    </Box>
  );
};

export default EditService;
