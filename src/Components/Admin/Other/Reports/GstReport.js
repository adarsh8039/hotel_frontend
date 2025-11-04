import React, { useEffect, useMemo, useState } from "react";
import { NavLink } from "react-router-dom";
import {
  Box,
  Grid,
  Paper,
  Stack,
  TextField,
  Typography,
  Tooltip,
  IconButton,
  Button,
  Avatar,
  useMediaQuery,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";
import DataTable from "../../../DataTable";
import EventBusyTwoToneIcon from "@mui/icons-material/EventBusyTwoTone";
import HighlightOffIcon from "@mui/icons-material/HighlightOff";
import ViewListIcon from "@mui/icons-material/ViewList";
import CreditScoreTwoToneIcon from "@mui/icons-material/CreditScoreTwoTone";
import { GrStatusGood } from "react-icons/gr";
import "react-lazy-load-image-component/src/effects/blur.css";
import CollapsedBreadcrumbs from "../../Include/Breadcrumb";
import ExcellIcon from "../../../../Assets/img/Exellicon.png";
import BorderColorOutlinedIcon from "@mui/icons-material/BorderColorOutlined";
import EditRoadOutlinedIcon from "@mui/icons-material/EditRoadOutlined";
import FilterListIcon from "@mui/icons-material/FilterList";
import FilterMenu from "../Rooms/FilterMenu";
import SwipableDrawer from "../../Include/SwipableDrawer";
import handleExcelConversion, {
  handleGstExcelConversion,
} from "./ExcellsFormat";
import {
  DatePicker,
  DateTimePicker,
  LocalizationProvider,
} from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import Cookies from "js-cookie";
import { useSelector, useDispatch } from "react-redux";
import { useFormik } from "formik";
import UploadIcon from "@mui/icons-material/Upload";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import LocalPhoneIcon from "@mui/icons-material/LocalPhone";
import AddCardIcon from "@mui/icons-material/AddCard";
import BusinessIcon from "@mui/icons-material/Business";
import SearchIcon from "@mui/icons-material/Search";
import AutorenewIcon from "@mui/icons-material/Autorenew";
import ArrowBackTwoToneIcon from "@mui/icons-material/ArrowBackTwoTone";
import ArrowForwardTwoToneIcon from "@mui/icons-material/ArrowForwardTwoTone";
import dayjs from "dayjs";
import handleFilter from "../../../Searching";
import {
  GetAllBookingRecord,
  GetAllBookingRecordPOST,
} from "../../../../store/Slice/BookingRecordSlice/BookingRecordSlice";
import { MySwal } from "../../../../Model/Alert/SuccessAlert";
import { CancelBookApi } from "../../../../store/Slice/Booking/BookingSlice";
import { CustomSnackBar, EditBookingModel } from "../../../../Model/Model";
import {
  allFilter_Schema,
  bookingAvailability_Schema,
} from "../../../../schema/Schema";
// import BookingDropDownView from "./BookingDropDownView";
import {
  GstRoomInvoicePayment_Status,
  OrderInvoicePayment_Status,
  RoomInvoiceCancel,
  RoomInvoiceComplete_Status,
} from "../../../../store/Slice/BillingSlice/BillingSlice";
import BasicTabs from "../Rooms/Details/Room_User_Detail";
import ImageViewer from "../../Include/ImageViewer";
import { GetApiAdmin } from "../../../../store/Slice/AdminProfileSlice/AdminSlice";
const BreadCrumbLink = [
  { id: 1, name: "Home", link: "/" },
  { id: 2, name: "GSTR1 Report", link: "/gstr1/report" },
];

const GstReport = () => {
  const id = Cookies.get("userid");
  const Token = Cookies.get("Token");
  const IsMobile = useMediaQuery("(min-width:900px)");
  const dispatch = useDispatch();
  const { BookingRecordData } = useSelector(
    (state) => state.BookingrecordStore
  );
  const { AdminData } = useSelector((state) => state.AdminStore);
  const [AllRoomRecord, setAllRoomRecord] = useState([]);
  const [toastOpen, setToastOpen] = useState(false);

  useEffect(() => {
    const FetchData = async () => {
      try {
        await dispatch(GetAllBookingRecord({ Token }));
        await dispatch(GetApiAdmin({ Token, id }));
      } catch (error) {
        console.error("error", error);
        return error;
      }
    };
    FetchData();
  }, [dispatch, id, Token]);

  const datawithSerialNumber = useMemo(() => {
    if (BookingRecordData && BookingRecordData.length > 0) {
      const AvialableData = BookingRecordData.map((item, index) => ({
        ...item,
        serialNumber: index + 1,
      }));
      return AvialableData.filter((room) => room.status === "COMPLETED");
    } else {
      return [];
    }
  }, [BookingRecordData]);

  useEffect(() => {
    setAllRoomRecord(datawithSerialNumber);
  }, [datawithSerialNumber]);
  const [ExcelCovertData, setExcelCovertData] = useState([]);

  useEffect(() => {
    if (AllRoomRecord) {
      const excelldata = AllRoomRecord.map(
        ({
          id,
          user_id,
          room_id,
          created_at,
          updated_at,
          serialNumber,
          guestmaster,
          roommaster,
          ...rest
        }) => {
          return { serialNumber, ...guestmaster, ...roommaster, ...rest };
        }
      );
      setExcelCovertData(excelldata);
    }
  }, [AllRoomRecord]);

  const columnsRooms = useMemo(
    () => [
      {
        field: "serialNumber",
        headerName: "Sr. No.",
        visible: true,
        width: 50,
        headerAlign: "center",
        align: "center",
      },

      {
        field: "invoice_num",
        headerName: "Invoice No",
        width: 100,
        visible: true,
        renderCell: (param) => (
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignContent: "center",
              alignItems: "center",
              textAlign: "center",
            }}
          >
            <NavLink to={`/room-invoice/${param.row?.id}`}>
              <Typography variant="subtitle">
                {param.row?.invoice_num}
              </Typography>
            </NavLink>
          </div>
        ),
      },
      {
        field: "fullname",
        headerName: "Name",
        headerAlign: "center",
        visible: true,
        renderCell: (param) => {
          let name = param.row?.mainGuest?.fullname
            ? param.row?.mainGuest?.fullname
            : "";
          return (
            <div>
              <Typography variant="subtitle">{name}</Typography>
            </div>
          );
        },
      },

      {
        field: "phone_number",
        headerName: "Mobile",
        align: "center",
        visible: true,
        renderCell: (param) => {
          let name = param.row?.mainGuest?.phone_number
            ? param.row?.mainGuest?.phone_number
            : "";
          return (
            <div>
              <Typography variant="subtitle">{name}</Typography>
            </div>
          );
        },
      },

      // {
      //   field: "booking_date",
      //   headerName: "Booking Date",
      //   width: 150,
      //   headerAlign: "center",
      //   align: "center",
      //   visible: true,
      //   renderCell: (param) => (
      //     <div>
      //       {dayjs(new Date(param.row?.booking_date)).format(
      //         "DD/MM/YYYY hh:mm A"
      //       )}
      //     </div>
      //   ),
      // },

      {
        field: "status",
        headerName: "Status",
        width: 100,
        headerAlign: "center",
        align: "center",
        visible: true,
        renderCell: (param) => (
          <Typography variant="subtitle">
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
          </Typography>
        ),
      },

      {
        field: "remaining_amount",
        headerName: "Remaining",
        width: 100,
        headerAlign: "center",
        align: "center",
        visible: true,
      },

      {
        field: "payment_status",
        headerName: "Payment Status",
        width: 100,
        headerAlign: "center",
        align: "center",
        visible: true,
        renderCell: (param) => (
          <Typography variant="subtitle">
            {param.row?.payment_status === "PAID" && (
              <Button variant="outlined" size="small" color="success">
                {param.row?.payment_status}
              </Button>
            )}
            {param.row?.payment_status === "PARTIAL" && (
              <Button variant="outlined" size="small" color="info">
                {param.row.payment_status}
              </Button>
            )}

            {param.row?.payment_status === "UNPAID" && (
              <Button variant="outlined" color="error" size="small">
                {param.row?.payment_status}
              </Button>
            )}
          </Typography>
        ),
      },

      {
        field: "title",
        headerName: "Title",
        width: 100,
        headerAlign: "center",
        align: "center",
        visible: true,
        renderCell: (param) => {
          let title = param.row?.roommaster?.title
            ? param.row?.roommaster?.title
            : "";
          return (
            <div>
              <Typography variant="subtitle">{title}</Typography>
            </div>
          );
        },
      },

      {
        field: "company_name",
        headerName: "Company",
        headerAlign: "center",
        visible: true,
        renderCell: (param) => {
          let name = param.row?.mainGuest?.company_name
            ? param.row?.mainGuest?.company_name
            : "";
          return (
            <div>
              <Typography variant="subtitle">{name}</Typography>
            </div>
          );
        },
      },
      {
        field: "company_gst",
        headerName: "GST Number",
        headerAlign: "center",
        visible: true,
        renderCell: (param) => {
          let name = param.row?.mainGuest?.company_gst
            ? param.row?.mainGuest?.company_gst
            : "";
          return (
            <div>
              <Typography variant="subtitle">{name}</Typography>
            </div>
          );
        },
      },

      {
        field: "check_in",
        headerName: "Check In",
        width: 150,
        headerAlign: "center",
        align: "center",
        visible: true,
        renderCell: (param) => (
          <div>
            {param.row?.check_in &&
              dayjs(new Date(param.row?.check_in)).format("DD/MM/YYYY hh:mm A")}
          </div>
        ),
      },

      {
        field: "check_out",
        headerName: "Check Out",
        visible: true,
        width: 150,
        headerAlign: "center",
        align: "center",
        renderCell: (param) => (
          // <div>{new Date(param.row.check_in).toLocaleDateString()}</div>
          <div>
            {param.row?.check_out &&
              dayjs(new Date(param.row?.check_out)).format(
                "DD/MM/YYYY hh:mm A"
              )}
          </div>
        ),
      },

      {
        field: "perdayprice",
        headerName: "Per Day Price",
        width: 100,
        headerAlign: "center",
        align: "center",
        visible: true,
      },

      {
        field: "total_days",
        headerName: "Total  Days",
        width: 100,
        headerAlign: "center",
        align: "center",
        visible: true,
      },

      {
        field: "taxable_price",
        headerName: "Price",
        width: 100,
        headerAlign: "center",
        align: "center",
        visible: true,
      },

      {
        field: "cgst",
        headerName: "CGST",
        width: 100,
        headerAlign: "center",
        align: "center",
        visible: true,
      },

      {
        field: "sgst",
        headerName: "SGST",
        width: 100,
        headerAlign: "center",
        align: "center",
        visible: true,
      },

      {
        field: "igst",
        headerName: "IGST",
        width: 100,
        headerAlign: "center",
        align: "center",
        visible: true,
      },

      {
        field: "discount",
        headerName: "Discount",
        width: 100,
        headerAlign: "center",
        align: "center",
        visible: true,
      },

      {
        field: "total_price",
        headerName: "Total Price",
        width: 100,
        visible: true,
      },

      {
        field: "adv_payment",
        headerName: "Advance Payment",
        headerAlign: "center",
        visible: true,
      },

      {
        field: "payment_type",
        headerName: "Payment Type",
        align: "center",
        visible: true,
      },

      {
        field: "departure_time",
        headerName: "Departure Time",
        visible: true,
        width: 150,
        headerAlign: "center",
        align: "center",
        renderCell: (param) => (
          <div>
            {param.row?.departure_time &&
              dayjs(new Date(param.row?.departure_time)).format(
                "DD/MM/YYYY hh:mm A"
              )}
          </div>
        ),
      },

      {
        field: "cancel_date",
        headerName: "Cancel Date",
        width: 150,
        headerAlign: "center",
        align: "center",
        visible: true,
        renderCell: (param) => (
          <div>
            {param.row?.cancel_date &&
              dayjs(new Date(param.row?.cancel_date)).format(
                "DD/MM/YYYY hh:mm A"
              )}
          </div>
        ),
      },
    ],
    []
  );

  const [DataTableColumn, setDataTableColumn] = useState([]);
  const [DataTablerow, setDataTablerow] = useState([]);

  useEffect(() => {
    setDataTableColumn(columnsRooms);
    setDataTablerow(AllRoomRecord);
  }, [AllRoomRecord]);

  const handleToggleColumn = (field) => {
    setDataTableColumn((prevColumns) =>
      prevColumns.map((col) =>
        col.field === field ? { ...col, visible: !col.visible } : col
      )
    );
  };

  const [DataTableDrawer, setDataTableDrawer] = useState(false);
  const handleDrawerOpen = () => setDataTableDrawer(true);
  const handleDrawerClose = () => setDataTableDrawer(false);

  const initialValues = {
    from: null,
    to: null,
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

        console.log(values.from)
        console.log(values.to)
        const data = {
          from: values.from,
          to: values.to,
          criteria: "check_out",
        };
        dispatch(
          GetAllBookingRecordPOST({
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

  const keys_search = [
    "serialNumber",
    "invoice_num",
    "mainGuest.fullname",
    "mainGuest.phone_number",
    "mainGuest.address",
    "mainGuest.email",
    "mainGuest.company_gst",
    "mainGuest.company_name",
    // "booking_date",
    "status",
    "remaining_amount",
    "payment_status",
    "roommaster.title",
    "roommaster.floor_no",
    "check_in",
    "check_out",
    "total_days",
    "roommaster.perdayprice",
    "taxable_price",
    "sgst",
    "cgst",
    "igst",
    "discount",
    "total_price",
    "adv_payment",
    "payment_type",
    "departure_time",
    "cancel_time",
  ];

  return (
    <>
      <Box sx={{ padding: "20px", width: "100%" }}>
        <Stack
          direction={IsMobile ? "row" : "column"}
          justifyContent={"space-between"}
        >
          <Typography variant="h6">GSTR1 Report</Typography>
          <CollapsedBreadcrumbs data={BreadCrumbLink} />
        </Stack>
        <Grid container>
          <Grid item xs={12}>
            <Paper
              sx={{ padding: "10px", marginTop: "20px", borderRadius: "10px" }}
            >
              <Grid container>
                <Grid
                  item
                  lg={10}
                  md={10}
                  sm={10}
                  xs={12}
                  mt={IsMobile ? 0 : 2}
                >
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
                            size="small"
                            placeholder="Search Anything"
                            label="Search"
                            onChange={(event) => {
                              handleFilter({
                                event,
                                dataWithSerialNumber: AllRoomRecord,
                                setrecord: setDataTablerow,
                                keys_search,
                              });
                            }}
                            sx={{
                              bgcolor: "#dae1f3",
                              borderRadius: "10px",
                              width: "100%",
                              "& fieldset": { border: "none" },
                            }}
                          />
                        </Stack>
                        <Stack direction={"column"} width={"100%"}>
                          <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <DatePicker
                              label="From"
                              // format="DD/MM/YYYY hh:mm A"
                              views={["month", "year"]}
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

                                const formattedDate = dayjs(value)
                                  .startOf("month")
                                  .add(1, "day")
                                  .toISOString();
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
                            <DatePicker
                              label="To"
                              views={["month", "year"]}
                              // format="DD/MM/YYYY hh:mm A"
                              name="to"
                              value={values.to ? dayjs(values.to) : null}
                              onChange={(value) => {
                                const isValidDate = dayjs(value).isValid();
                                if (!isValidDate) {
                                  setFieldValue("to", null);
                                  return;
                                }
                                const formattedDate = dayjs(value)
                                  .endOf("month")
                                  .toISOString();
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
                        {/* <Stack direction={"column"} width={"100%"}>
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
                              <MenuItem value={"check_in"}>CHECK IN</MenuItem>
                              <MenuItem value={"check_out"}>CHECK OUT</MenuItem>
                              <MenuItem value={"cancel_date"}>
                                CANCEL DATE
                              </MenuItem>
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
                        </Stack> */}
                        <Stack direction={"row"} gap={2}>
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

                          <Avatar
                            sx={{
                              background: "#6970E2",
                              width: 35,
                              height: 35,
                              textAlign: "center",
                            }}
                          >
                            <Tooltip title="Table Edit">
                              <IconButton onClick={handleDrawerOpen}>
                                <EditRoadOutlinedIcon
                                  sx={{ color: "#fff", fontSize: "1.7rem" }}
                                />
                              </IconButton>
                            </Tooltip>
                          </Avatar>

                          <Avatar
                            sx={{
                              width: 35,
                              height: 35,
                              textAlign: "center",
                            }}
                            src={ExcellIcon}
                            onClick={() => {
                              handleGstExcelConversion(
                                ExcelCovertData,
                                {
                                  from: values.from,
                                  to: values.to,
                                },
                                AdminData
                              );
                            }}
                          ></Avatar>
                        </Stack>
                      </Stack>
                    </form>
                  </Box>
                </Grid>
              </Grid>
            </Paper>
          </Grid>
        </Grid>

        <Box sx={{ marginTop: "20px", paddingLeft: "10px" }}>
          <Grid container spacing={2}>
            <Grid item lg={12} sm={12} mt={-3} xs={12}>
              <Paper sx={{ marginTop: "22px" }}>
                <DataTable columns={DataTableColumn} rows={DataTablerow} />
              </Paper>
            </Grid>
          </Grid>
        </Box>

        <SwipableDrawer
          open={DataTableDrawer}
          close={handleDrawerClose}
          columns={DataTableColumn}
          handleToggleColumn={handleToggleColumn}
        />

        <CustomSnackBar
          open={toastOpen}
          setOpen={setToastOpen}
          message={"Search has Initiated"}
        />
      </Box>
    </>
  );
};
export default GstReport;
