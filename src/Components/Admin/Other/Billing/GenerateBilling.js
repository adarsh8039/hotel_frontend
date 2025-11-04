import React, { useEffect, useMemo, useState } from "react";
import {
  Box,
  Grid,
  Paper,
  TextField,
  Tooltip,
  IconButton,
  Button,
  Avatar,
  Stack,
  useMediaQuery,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Typography,
} from "@mui/material";
import DataTable from "../../../DataTable";
import "react-lazy-load-image-component/src/effects/blur.css";
import ExcellIcon from "../../../../Assets/img/Exellicon.png";
import PrintIcon from "@mui/icons-material/Print";
import SwipableDrawer from "../../Include/SwipableDrawer";
import EditRoadOutlinedIcon from "@mui/icons-material/EditRoadOutlined";
import SearchIcon from "@mui/icons-material/Search";
import HighlightOffIcon from "@mui/icons-material/HighlightOff";
import BorderColorOutlinedIcon from "@mui/icons-material/BorderColorOutlined";
import CreditScoreTwoToneIcon from "@mui/icons-material/CreditScoreTwoTone";
import { GrStatusGood } from "react-icons/gr";
import Cookies from "js-cookie";
import { useSelector, useDispatch } from "react-redux";
import {
  GetAllBilling,
  GstRoomInvoicePayment_Status,
  RoomInvoiceComplete_Status,
  RoomInvoicePayment_Status,
  RoomInvoiceCancel,
  GetAllBillingPOST,
} from "../../../../store/Slice/BillingSlice/BillingSlice";
import handleExcelConversion from "../Reports/ExcellsFormat";
import { MySwal } from "../../../../Model/Alert/SuccessAlert";
import { useNavigate } from "react-router-dom";
import handleFilter from "../../../Searching";
import dayjs from "dayjs";
import {
  CustomSnackBar,
  EditBillingModel,
  EditBookingModel,
} from "../../../../Model/Model";
import { DateTimePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { useFormik } from "formik";
import { GetAllBookingRecordPOST } from "../../../../store/Slice/BookingRecordSlice/BookingRecordSlice";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { allFilter_Schema } from "../../../../schema/Schema";

const GenerateBilling = () => {
  const navigate = useNavigate();
  const Token = Cookies.get("Token");
  const dispatch = useDispatch();
  const { GetAllBillingData } = useSelector((state) => state.BillingStore);
  const [record, setrecord] = useState([]);
  const [toastOpen, setToastOpen] = useState(false);
  const IsMobile = useMediaQuery("(min-width:900px)");
  const initialValues = {
    from: null,
    to: null,
    criteria: "",
  };

  useEffect(() => {
    const FetchData = async () => {
      try {
        await dispatch(GetAllBilling({ Token, data: initialValues }));
      } catch (error) {
        console.error("error", error);
        return error;
      }
    };
    FetchData();
  }, [Token, dispatch]);

  const datawithSerialNumber = useMemo(() => {
    if (GetAllBillingData?.length > 0) {
      return GetAllBillingData.map((item, index) => ({
        serialNumber: index + 1,
        ...item,
      }));
    } else {
      return [];
    }
  }, [GetAllBillingData]);

  useEffect(() => {
    setrecord(datawithSerialNumber);
  }, [datawithSerialNumber]);

  const [EditBookingData, setEditBookingData] = useState([]);
  const [EditModelOpen, setEditModelOpen] = useState(false);
  const handleEditModelOpen = (data) => {
    setEditModelOpen(true);
    setEditBookingData(data);
  };

  const handleEditModelClose = () => {
    setEditModelOpen(false);
  };
  // const [handlegridrow, sethandlegridrow] = useState(null);

  const HandleBookingStatusPaid = async (rowData) => {
    try {
      const { id } = rowData;
      MySwal.fire({
        title: "Do you want to save the changes?",
        text: "Once you generate the bill, payment status will be paid!",
        showDenyButton: true,
        showCancelButton: true,
        confirmButtonText: "With GST",
        confirmButtonColor: "#28a745",
        denyButtonColor: "#dc3545",
        denyButtonText: `Without GST`,
      }).then(async (result) => {
        /* Read more about isConfirmed, isDenied below */
        let value = {
          gst_status: null,
        };
        if (result.isConfirmed) {
          // with gst
          value.gst_status = true;
          await dispatch(
            GstRoomInvoicePayment_Status({
              Token,
              value,
              id,
            })
          );
          let data = {
            from: values.from,
            to: values.to,
            criteria: values.criteria,
          };
          await dispatch(GetAllBilling({ Token, data }));
        } else if (result.isDenied) {
          // without gst
          value.gst_status = false;
          await dispatch(
            GstRoomInvoicePayment_Status({
              Token,
              value,
              id,
            })
          );
          let data = {
            from: values.from,
            to: values.to,
            criteria: values.criteria,
          };
          await dispatch(GetAllBilling({ Token, data }));
        }
      });
    } catch (error) {
      return error;
    }
  };

  const HandleBookingStatusComplete = async (rowData) => {
    try {
      const { id } = rowData;
      MySwal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: `Yes`,
        confirmButtonColor: "#28a745",
        cancelButtonColor: "#dc3545",
        cancelButtonText: "No, cancel!",
      }).then(async (result) => {
        if (result.isConfirmed) {
          await dispatch(RoomInvoiceComplete_Status({ Token, id }));
          let data = {
            from: values.from,
            to: values.to,
            criteria: values.criteria,
          };
          await dispatch(GetAllBilling({ Token, data }));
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
    } catch (error) {
      console.error("error", error);
      return error;
    }
  };

  const HandleCancelInvoice = async (rowData) => {
    try {
      const { id } = rowData;
      MySwal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: `Yes`,
        confirmButtonColor: "#28a745",
        cancelButtonColor: "#dc3545",
        cancelButtonText: "No, cancel!",
      }).then(async (result) => {
        if (result.isConfirmed) {
          await dispatch(RoomInvoiceCancel({ Token, id }));
          let data = {
            from: values.from,
            to: values.to,
            criteria: values.criteria,
          };
          await dispatch(GetAllBilling({ Token, data }));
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
    } catch (error) {
      console.error("error", error);
      return error;
    }
  };

  const [columnsBookedRooms, setcolumnsBookedRooms] = useState([
    {
      field: "serialNumber",
      headerName: "Sr. No.",
      width: 20,
      headerAlign: "center",
      align: "center",
      visible: true,
    },
    {
      field: "Action",
      headerName: "Action",
      width: 200,
      headerAlign: "center",
      visible: true,
      align: "center",
      renderCell: (param) => (
        <div>
          <Tooltip title="Print" arrow>
            <span>
              <IconButton
                sx={{
                  "&:hover": {
                    background: "#f1f2f3b4",
                  },
                }}
                onClick={() => {
                  navigate(`/room-invoice/${param.row.id}`);
                }}
              >
                <PrintIcon sx={{ fontSize: "1.7rem", color: "#3B3F5C" }} />
              </IconButton>
            </span>
          </Tooltip>
          <Tooltip title={"Edit Booking"} arrow>
            <span>
              <IconButton
                onClick={() => {
                  handleEditModelOpen(param.row);
                }}
                sx={{
                  "&:hover": {
                    background: "#f1f2f3b4",
                  },
                }}
                // disabled={param.row?.status === "BOOKED" ? false : true}
              >
                <BorderColorOutlinedIcon
                  sx={{
                    fontSize: "1.7rem",
                    color: `${
                      // param.row?.status === "BOOKED" ? "#6d75eb" : "grey"
                      "#6d75eb"
                    }`,
                  }}
                />
              </IconButton>
            </span>
          </Tooltip>
          <Tooltip title={"Mark as paid"} placement="top" arrow>
            <span>
              <IconButton
                sx={{
                  "&:hover": {
                    background: "#f1f2f3b4",
                  },
                }}
                onClick={() => {
                  HandleBookingStatusPaid(param.row);
                }}
                disabled={
                  param.row?.payment_status !== "PAID" &&
                  param.row?.status !== "CANCELLED"
                    ? false
                    : true
                }
              >
                <CreditScoreTwoToneIcon
                  sx={{
                    color: `${
                      param.row?.payment_status !== "PAID" &&
                      param.row?.status !== "CANCELLED"
                        ? "#34a853"
                        : "grey"
                    }`,
                    fontSize: "1.7rem",
                  }}
                />
              </IconButton>
            </span>
          </Tooltip>

          {param.row?.status === "COMPLETED" ? (
            <Tooltip title={"Cancel Invoice"} placement="top" arrow>
              <span>
                <IconButton
                  sx={{
                    "&:hover": {
                      background: "#f1f2f3b4",
                    },
                  }}
                  onClick={() => {
                    HandleCancelInvoice(param.row);
                  }}
                >
                  <HighlightOffIcon
                    style={{
                      color: "#ff5757",
                      fontSize: "1.7rem",
                    }}
                  />
                </IconButton>
              </span>
            </Tooltip>
          ) : (
            <Tooltip title={"Check Out"} placement="top" arrow>
              <span>
                <IconButton
                  sx={{
                    "&:hover": {
                      background: "#f1f2f3b4",
                    },
                  }}
                  onClick={() => {
                    HandleBookingStatusComplete(param.row);
                  }}
                  disabled={
                    param.row?.payment_status === "PAID" &&
                    param.row?.status === "BOOKED"
                      ? false
                      : true
                  }
                >
                  <GrStatusGood
                    style={{
                      color:
                        param.row?.payment_status === "PAID" &&
                        param.row?.status === "BOOKED"
                          ? "#ff9f0d"
                          : "grey",
                      fontSize: "1.7rem",
                    }}
                  />
                </IconButton>
              </span>
            </Tooltip>
          )}
        </div>
      ),
    },
    {
      field: "invoice_num",
      headerName: "Invoice No",
      width: 100,
      headerAlign: "center",
      align: "center",
      visible: true,
    },

    {
      field: "title",
      headerName: "Title",
      width: 70,
      headerAlign: "center",
      visible: true,
      align: "center",
      renderCell: (param) => {
        const title =
          param.row?.room && param.row?.room?.title
            ? param.row?.room?.title
            : "";
        return <div variant="h6">{title}</div>;
      },
    },
    {
      field: "invoice_date",
      headerName: "Invoice Date",
      visible: true,
      width: 150,
      headerAlign: "center",
      align: "center",
      renderCell: (params) =>
        params.row?.invoice_date ? (
          <div>
            {dayjs(new Date(params.row?.invoice_date)).format(
              "DD/MM/YYYY hh:mm A"
            )}
          </div>
        ) : null,
    },
    {
      field: "check_out",
      headerName: "Check Out",
      visible: true,
      width: 150,
      headerAlign: "center",
      align: "center",
      renderCell: (params) =>
        params.row?.check_out ? (
          <div>
            {dayjs(new Date(params.row?.check_out)).format(
              "DD/MM/YYYY hh:mm A"
            )}
          </div>
        ) : null,
    },

    {
      field: "fullname",
      headerName: "Name",
      width: 100,
      headerAlign: "center",
      visible: true,
      align: "center",
      renderCell: (param) => {
        const name = param.row?.fullname ? param.row?.fullname : "";
        return <div variant="h6">{name}</div>;
      },
    },

    {
      field: "phone_number",
      headerName: "Mobile",
      width: 100,
      headerAlign: "center",
      visible: true,
      align: "center",
      renderCell: (param) => {
        const Mobile = param.row?.phone_number ? param.row?.phone_number : "";
        return <div variant="h6">{Mobile}</div>;
      },
    },

    {
      field: "Email",
      headerName: "Email",
      width: 100,
      headerAlign: "center",
      visible: true,
      align: "center",
      renderCell: (param) => {
        const email = param.row?.email ? param.row?.email : "";
        return <div variant="h6">{email}</div>;
      },
    },

    {
      field: "status",
      headerName: "Status",
      width: 100,
      headerAlign: "center",
      align: "center",
      visible: true,
      renderCell: (param) => (
        <div>
          {param.row?.status === "BOOKED" && (
            <Button variant="outlined" size="small" color="success">
              {param.row?.status}
            </Button>
          )}
          {param.row?.status === "COMPLETED" && (
            <Button variant="outlined" size="small" color="warning">
              {param.row?.status}
            </Button>
          )}
          {param.row?.status === "CANCELLED" && (
            <Button variant="outlined" size="small" color="error">
              {param.row?.status}
            </Button>
          )}
        </div>
      ),
    },

    {
      field: "payment_status",
      headerName: "Payment Status",
      width: 150,
      headerAlign: "center",
      align: "center",
      visible: true,
      renderCell: (param) => (
        <div>
          {param.row?.payment_status === "PAID" && (
            <Button variant="outlined" size="small" color="success">
              {param.row?.payment_status}
            </Button>
          )}
          {param.row?.payment_status === "PARTIAL" && (
            <Button variant="outlined" size="small" color="info">
              {param.row?.payment_status}
            </Button>
          )}

          {param.row?.payment_status === "UNPAID" && (
            <Button variant="outlined" color="error" size="small">
              {param.row?.payment_status}
            </Button>
          )}
        </div>
      ),
    },
    {
      field: "remaining_amount",
      headerName: "Remaining Amount",
      width: 100,
      headerAlign: "center",
      align: "center",
      visible: true,
    },

    // { field: 'Price', headerName: 'Price', width: 120, headerAlign: 'center',visible: true, align: 'center' },
    // {
    //   field: "floo_No",
    //   headerName: "Floor No",
    //   width: 130,
    //   headerAlign: "center",
    //   visible: true,
    //   align: "center",
    //   renderCell: (param) => {
    //     const floor_no =
    //       param.row.room && param.row.room.floor_no
    //         ? param.row.room.floor_no
    //         : "";
    //     return <div variant="h6">{floor_no}</div>;
    //   },
    // },

    {
      field: "check_in",
      headerName: "Check In",
      visible: true,
      width: 150,
      headerAlign: "center",
      align: "center",
      renderCell: (params) =>
        params.row?.check_in ? (
          <div>
            {dayjs(new Date(params.row?.check_in)).format("DD/MM/YYYY hh:mm A")}
          </div>
        ) : null,
    },
    {
      field: "departure_time",
      headerName: "Departure Time",
      visible: true,
      width: 150,
      headerAlign: "center",
      align: "center",
      renderCell: (params) =>
        params.row?.departure_time ? (
          <div>
            {dayjs(new Date(params.row?.departure_time)).format(
              "DD/MM/YYYY hh:mm A"
            )}
          </div>
        ) : null,
    },
  ]);

  const handleToggleColumn = (field) => {
    setcolumnsBookedRooms((prevColumns) =>
      prevColumns.map((col) =>
        col.field === field ? { ...col, visible: !col.visible } : col
      )
    );
  };

  const {
    errors,
    values,
    handleBlur,
    handleSubmit,
    handleChange,
    touched,
    setFieldValue,
    setFieldError,
  } = useFormik({
    initialValues,
    validationSchema: allFilter_Schema,
    onSubmit: async (values) => {
      try {
        const data = {
          from: values.from,
          to: values.to,
          criteria: values.criteria,
        };
        dispatch(
          GetAllBilling({
            Token,
            data,
          })
        );
        setToastOpen(true);
      } catch (error) {
        console.error("error", error);
        return error;
      }
    },
  });

  // const handleRowClick = () => sethandlegridrow((previous) => !previous);

  // const [BillingModelStatus, setBillingModelStatus] = useState(false);
  // const [billingId, setbillingId] = useState(false);
  // let handleBillingModelOpen = (id) => {
  //   MySwal.fire({
  //     title: "Are you sure?",
  //     text: "Once you generate the bill, payment status will be paid!",
  //     icon: "warning",
  //     showCancelButton: true,
  //     confirmButtonText: "Yes, generate it!",
  //     confirmButtonColor: "#28a745",
  //     cancelButtonColor: "#dc3545",
  //     cancelButtonText: "No, cancel!",
  //   }).then(async (result) => {
  //     if (result.isConfirmed) {
  //       //CALL API TO CHANGE STATUS
  //       // setBillingModelStatus(true)
  //       // setbillingId(id)
  //       dispatch(RoomInvoicePayment_Status({ Token, id }));

  //       navigate(`/room-invoice/${id}`);
  //     } else if (result.dismiss === MySwal.DismissReason.cancel) {
  //       MySwal.fire({
  //         title: "Cancelled",
  //         text: "Your data is safe.",
  //         icon: "error",
  //         confirmButtonText: "OK",
  //         confirmButtonColor: "#dc3545",
  //       });
  //     }
  //   });
  // };

  // const handleBillingModelClose = () => setBillingModelStatus(false);

  const [Swipeopen, setSwipeopen] = useState(false);
  const HandleSwipeOpen = () => setSwipeopen(true);
  const HandleSwipeClose = () => setSwipeopen(false);

  const keys_search = [
    "serialNumber",
    "invoice_num",
    "room.title",
    "room.floor_no",
    "room.perdayprice",
    "invoice_date",
    "check_out",
    "check_in",
    "fullname",
    "email",
    "phone_number",
    "status",
    "payment_status",
    "remaining_amount",
    "departure_time",
  ];

  return (
    <>
      <Box>
        <Grid container>
          <Grid item xs={12}>
            <Paper sx={{ padding: "10px", borderRadius: "10px" }}>
              <Grid container>
                <Grid item lg={9} md={9} sm={12} xs={12} mt={IsMobile ? 0 : 2}>
                  <Box
                    sx={{
                      width: "100%",
                      display: "flex",
                      flexDirection: "row",
                      justifyContent: "space-between",
                      mb: IsMobile ? 1 : 7,
                    }}
                  >
                    <form
                      onSubmit={handleSubmit}
                      style={{
                        width: "100%",
                        display: "flex",
                        flexDirection: "row",
                      }}
                    >
                      <Stack
                        direction={IsMobile ? "row" : "column"}
                        gap={3}
                        width={"100%"}
                      >
                        <Stack direction={"column"} width={"100%"}>
                          <TextField
                            label="Search"
                            placeholder="Search Anything"
                            size="small"
                            onChange={(event) => {
                              handleFilter({
                                event,
                                dataWithSerialNumber: datawithSerialNumber,
                                setrecord,
                                keys_search,
                              });
                            }}
                            sx={{
                              bgcolor: "#dae1f3",
                              borderRadius: "10px",
                              width: { xs: "100%", sm: "230px" },

                              "& fieldset": { border: "none" },
                            }}
                          />
                        </Stack>
                        <Stack direction={"column"} width={"100%"}>
                          <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <DateTimePicker
                              label="From"
                              format="DD/MM/YYYY hh:mm A"
                              name="from"
                              sx={{
                                flex: 1,
                                "& .MuiInputBase-root": {
                                  height: "2.5rem",
                                },
                                "&:focus-within": {
                                  "& .MuiFormLabel-root": {
                                    top: "0px",
                                  },
                                },
                                "& .MuiFormLabel-root": {
                                  top: values.from ? "0px" : "-10px",
                                  fontSize: "16px",
                                },
                              }}
                              value={values.from ? dayjs(values.from) : null}
                              onChange={(value) => {
                                const isValidDate = dayjs(value).isValid();
                                if (!isValidDate) {
                                  setFieldValue("from", null);
                                  return;
                                }
                                const formattedDate =
                                  dayjs(value).toISOString();
                                setFieldValue("from", formattedDate);
                              }}
                              renderInput={(params) => (
                                <TextField {...params} sx={{ flex: 1 }} />
                              )}
                              onBlur={handleBlur}
                            />
                            {errors.from && (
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
                                {errors.from}
                              </Typography>
                            )}
                          </LocalizationProvider>
                        </Stack>
                        <Stack direction={"column"} width={"100%"}>
                          <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <DateTimePicker
                              label="To"
                              format="DD/MM/YYYY hh:mm A"
                              name="to"
                              value={values.to ? dayjs(values.to) : null}
                              onChange={(value) => {
                                const isValidDate = dayjs(value).isValid();
                                if (!isValidDate) {
                                  setFieldValue("to", null);
                                  return;
                                }
                                const formattedDate =
                                  dayjs(value).toISOString();
                                setFieldValue("to", formattedDate);
                              }}
                              renderInput={(params) => (
                                <TextField {...params} sx={{ flex: 1 }} />
                              )}
                              onBlur={handleBlur}
                              sx={{
                                flex: 1,
                                "& .MuiInputBase-root": {
                                  height: "2.5rem",
                                },
                                "&:focus-within": {
                                  "& .MuiFormLabel-root": {
                                    top: "0px",
                                  },
                                },
                                "& .MuiFormLabel-root": {
                                  top: values.to ? "0px" : "-10px",
                                  fontSize: "16px",
                                },
                              }}
                            />
                            {errors.to && (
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
                                {errors.to}
                              </Typography>
                            )}
                          </LocalizationProvider>
                        </Stack>
                        <Stack direction={"column"} width={"100%"}>
                          <FormControl
                            sx={{ flex: 1 }}
                            error={Boolean(touched.criteria && errors.criteria)}
                            size="small"
                          >
                            <InputLabel id="demo-simple-select-label3">
                              Search By
                            </InputLabel>
                            <Select
                              labelId="demo-simple-select-label3"
                              id="demo-simple-select"
                              label="Payment status"
                              name="criteria"
                              value={values.criteria}
                              onChange={handleChange}
                              onBlur={handleBlur}
                              data-has-error={!!errors.criteria} // Add this line
                            >
                              <MenuItem value={"invoice_date"}>
                                INVOICE DATE
                              </MenuItem>
                              <MenuItem value={"check_in"}>CHECK IN</MenuItem>
                              <MenuItem value={"check_out"}>CHECK OUT</MenuItem>
                              {/* <MenuItem value={"departure_time"}>
                                DEPARTURE TIME
                              </MenuItem> */}
                              <MenuItem value={""} selected>
                                NONE
                              </MenuItem>
                            </Select>
                            {touched.criteria && errors.criteria && (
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
                                {errors.criteria}
                              </Typography>
                            )}
                          </FormControl>
                        </Stack>
                        <Avatar
                          sx={{
                            background: "#9b27b0",
                            width: 35,
                            height: 35,
                            textAlign: "center",
                          }}
                        >
                          <Tooltip title="Search" arrow>
                            <IconButton type="submit">
                              <SearchIcon
                                sx={{ color: "#fff", fontSize: "1.7rem" }}
                              />
                            </IconButton>
                          </Tooltip>
                        </Avatar>
                      </Stack>
                    </form>
                  </Box>
                </Grid>
                <Grid
                  item
                  lg={2}
                  md={2}
                  sm={12}
                  xs={12}
                  mt={IsMobile ? 0 : 2}
                  ml={IsMobile ? 2 : 0}
                >
                  <Stack direction={"row"} gap={2}>
                    <Avatar
                      sx={{
                        background: "#6970E2",
                        width: 35,
                        height: 35,
                      }}
                    >
                      <Tooltip title="Table Edit">
                        <IconButton onClick={HandleSwipeOpen}>
                          <EditRoadOutlinedIcon
                            sx={{ color: "#fff", fontSize: "1.7rem" }}
                          />
                        </IconButton>
                      </Tooltip>
                    </Avatar>
                    <Avatar
                      sx={{ width: 35, height: 35 }}
                      src={ExcellIcon}
                      onClick={() => {
                        handleExcelConversion(record);
                      }}
                    ></Avatar>
                  </Stack>
                </Grid>
              </Grid>
            </Paper>
          </Grid>
        </Grid>

        <Box sx={{ marginTop: "40px", paddingLeft: "10px" }}>
          <Grid container spacing={3}>
            {/* <Grid item lg={handlegridrow ? 6 : 12} xs={12} mt={-3}> */}
            <Grid item lg={12} xs={12} mt={-3}>
              <Paper>
                <DataTable columns={columnsBookedRooms} rows={record} />
              </Paper>
            </Grid>

            {/* <Grid item lg={handlegridrow ? 6 : 4} xs={handlegridrow || 12}>
              {handlegridrow && (
                <Paper sx={{ borderRadius: "10px", marginTop: "-25px" }}>
                  <BasicTabs
                    handlegridrow={handlegridrow}
                    RoomsubImages={RoomsubImages}
                    MainImage={images2}
                    icons={Bookedicons}
                    data={BookedRoom_Data}
                    UserData={UserData}
                    iconsUser={iconsUser}
                    itemdata={itemdata}
                    Iccream={Iccream}
                    sethandlegridrow={sethandlegridrow}
                  />
                </Paper>
              )}
            </Grid> */}
          </Grid>
        </Box>

        {EditModelOpen && (
          <EditBillingModel
            EditData={EditBookingData}
            open={EditModelOpen}
            handleClose={handleEditModelClose}
          />
        )}
        {/* {BillingModelStatus && (
          <SlectBilling
            open={BillingModelStatus}
            billingId={billingId}
            handleClose={handleBillingModelClose}
          />
        )} */}

        <CustomSnackBar
          open={toastOpen}
          setOpen={setToastOpen}
          message={"Search has Initiated"}
        />

        <SwipableDrawer
          open={Swipeopen}
          close={HandleSwipeClose}
          columns={columnsBookedRooms}
          handleToggleColumn={handleToggleColumn}
        />
      </Box>
    </>
  );
};
export default GenerateBilling;
