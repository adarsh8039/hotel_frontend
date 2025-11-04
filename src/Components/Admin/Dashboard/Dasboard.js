import React, { useCallback, useEffect, useMemo, useState } from "react";
import "../ViewButton.css";
import {
  Box,
  Grid,
  IconButton,
  Paper,
  Stack,
  Typography,
  MenuItem,
  Menu,
  TextField,
} from "@mui/material";
import { BarChartExample, MyPieChart, SparklineChart } from "./Chart";
import Visibility from "@mui/icons-material/Visibility";
import MoreHorizOutlinedIcon from "@mui/icons-material/MoreHorizOutlined";
import MoreVertTwoToneIcon from "@mui/icons-material/MoreVertTwoTone";
import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import * as Yup from "yup";
import Cookies from "js-cookie";
import {
  DasboardsDetails,
  GetRoomSales,
  GetTotalVisitors,
} from "../../../store/Slice/DashBoardSlice.js/DashboardSlice";
import DataTable from "../../DataTable";
import { CustomSnackBar } from "../../../Model/Model";
import dayjs from "dayjs";
import PrivacyBackDrop from "../Include/PrivacyBackDrop";
import { GetSingleGuestData } from "../../../store/Slice/GuestSlice/GuestDataTableSlice";
import { GetPrivacyApi } from "../../../store/Slice/DrawerSlice/DrawerSlice";
import { useFormik } from "formik";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { allFilter_Schema } from "../../../schema/Schema";
import moment from "moment";

const DashBoard = () => {
  const dispatch = useDispatch();
  const Token = Cookies.get("Token");
  const id = Cookies.get("userid");
  const {
    CardDetails,
    RecentBookings,
    RecentCheckIns,
    RecentOrders,
    RoomSales,
    Visitors,
  } = useSelector((state) => state.DashBoardStore);
  const { privacyOpen } = useSelector((state) => state.DrawerStore);
  const [CardDetailsRecord, setCardDetailsRecord] = useState({});
  const [RecentBookingsRecord, setRecentBookingsRecord] = useState({});
  const [RecentCheckInsRecord, setRecentCheckInsRecord] = useState({});

  const [RecentOrdersRecord, setRecentOrdersRecord] = useState([]);
  const [RoomSalesRecord, setRoomSalesRecord] = useState({});
  const [VisitorsRecords, setVisitorsRecords] = useState([]);

  let navigate = useNavigate();

  //CHECKED
  useEffect(() => {
    const Fetchdata = async () => {
      try {
        await dispatch(DasboardsDetails({ Token }));
        await dispatch(GetPrivacyApi({ Token }));
      } catch (error) {
        console.error("error", error);
        return error;
      }
    };
    Fetchdata();
  }, [dispatch, Token]);

  const RecentBookingswithSerialNumber = useMemo(
    () =>
      RecentBookings
        ? RecentBookings.map((item, index) => ({
            serialNumber: index + 1,
            ...item,
          }))
        : [],
    [RecentBookings]
  );
  const RecentCheckInswithSerialNumber = useMemo(
    () =>
      RecentCheckIns
        ? RecentCheckIns.map((item, index) => ({
            serialNumber: index + 1,
            ...item,
          }))
        : [],
    [RecentCheckIns]
  );
  const RecentOrderswithSerialNumber = useMemo(
    () =>
      RecentOrders
        ? RecentOrders.map((item, index) => ({
            serialNumber: index + 1,
            ...item,
          }))
        : [],
    [RecentOrders]
  );

  //CHECKED
  useEffect(() => {
    if (CardDetails) {
      setCardDetailsRecord(CardDetails);
    }
    setRecentBookingsRecord(RecentBookingswithSerialNumber || []);
    setRecentCheckInsRecord(RecentCheckInswithSerialNumber || []);
    setRecentOrdersRecord(RecentOrderswithSerialNumber || []);
    setRoomSalesRecord(RoomSales || {});
    setVisitorsRecords(Visitors || []);
  }, [
    CardDetails,
    RecentBookingswithSerialNumber,
    RecentCheckInswithSerialNumber,
    RecentOrderswithSerialNumber,
    RoomSales,
    Visitors,
  ]);

  const handleDoubleClick = (path) => {
    navigate(path);
  };

  const BookingCoumns = useMemo(
    () => [
      {
        field: "serialNumber",
        headerName: "Sr.",
        width: 150,
        headerAlign: "center",
        align: "center",
        visible: true,
      },
      {
        field: "check_in",
        headerName: "Check In",
        visible: true,
        align: "center",
        headerAlign: "center",
        width: 150,
        renderCell: (param) => (
          // <div>{new Date(param.row.check_in).toLocaleDateString()}</div>
          <div
            onDoubleClick={() =>
              handleDoubleClick(`/room-invoice/${param.row.id}`)
            }
          >
            {dayjs(new Date(param.row?.check_in)).format("DD/MM/YYYY hh:mm A")}
          </div>
        ),
      },
      {
        field: "check_out",
        headerName: "Check Out",
        visible: true,
        align: "center",
        headerAlign: "center",
        width: 150,
        renderCell: (param) => (
          // <div>{new Date(param.row.check_in).toLocaleDateString()}</div>
          <div
            onDoubleClick={() =>
              handleDoubleClick(`/room-invoice/${param.row.id}`)
            }
          >
            {dayjs(new Date(param.row?.check_out)).format("DD/MM/YYYY hh:mm A")}
          </div>
        ),
      },

      {
        field: "guest_name",
        headerName: "Name",
        align: "center",
        headerAlign: "center",
        width: 180,
        visible: true,
        renderCell: (param) => {
          const RoomNo =
            param.row &&
            param.row?.guestmaster &&
            param.row?.guestmaster?.fullname
              ? param.row?.guestmaster?.fullname
              : "";
          return (
            <div
              onDoubleClick={() =>
                handleDoubleClick(`/room-invoice/${param.row?.id}`)
              }
            >
              <Typography variant="body">{RoomNo}</Typography>
            </div>
          );
        },
      },

      {
        field: "phone_number",
        headerName: "Phone",
        align: "center",
        headerAlign: "center",
        width: 180,
        visible: true,
        renderCell: (param) => {
          const RoomNo =
            param.row &&
            param.row?.guestmaster &&
            param.row?.guestmaster?.phone_number
              ? param.row?.guestmaster?.phone_number
              : "";
          return (
            <div
              onDoubleClick={() =>
                handleDoubleClick(`/room-invoice/${param.row?.id}`)
              }
            >
              <Typography variant="body">{RoomNo}</Typography>
            </div>
          );
        },
      },

      {
        field: "title",
        headerName: "Title",
        visible: true,
        align: "center",
        headerAlign: "center",
        width: 150,
        renderCell: (param) => {
          const RoomNo =
            param.row && param.row?.roommaster && param.row?.roommaster?.title
              ? param.row?.roommaster?.title
              : "";
          return (
            <div
              onDoubleClick={() =>
                handleDoubleClick(`/room-invoice/${param.row.id}`)
              }
            >
              <Typography variant="body">{RoomNo}</Typography>
            </div>
          );
        },
      },

      {
        field: "Action",
        headerName: "Action",
        visible: true,
        align: "center",
        headerAlign: "center",
        width: 150,
        borderRadius: "20px",
        renderCell: (param) => {
          return (
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignContent: "center",
                alignItems: "center",
                position: "relative",
              }}
            >
              <div
                className="viewBtn"
                style={{ position: "absolute", top: "5px" }}
              >
                <NavLink to={`/room-invoice/${param.row.id}`}>
                  <div className="viewBtn-wrapper">
                    <div className="text">view</div>
                    <span className="icon">
                      <Visibility />
                    </span>
                  </div>
                </NavLink>
              </div>
            </div>
          );
        },
      },
    ],
    []
  );

  // const CheckInColumns = useMemo(
  //   () => [
  //     {
  //       field: "booking_date",
  //       headerName: "Date",
  //       visible: true,
  //       align: "center",
  //       headerAlign: "center",
  //       width: 150,
  //       renderCell: (param) => (
  //         // <div>{new Date(param.row.check_in).toLocaleDateString()}</div>
  //         <div>
  //           {dayjs(new Date(param.row?.check_in)).format("DD/MM/YYYY hh:mm A")}
  //         </div>
  //       ),
  //     },

  //     {
  //       field: "guest_name",
  //       headerName: "Name",
  //       visible: true,
  //       align: "center",
  //       headerAlign: "center",
  //       width: 100,
  //       renderCell: (param) => {
  //         const RoomNo =
  //           param.row &&
  //           param.row?.guestmaster &&
  //           param.row?.guestmaster?.fullname
  //             ? param.row?.guestmaster?.fullname
  //             : "";
  //         return <Typography variant="body">{RoomNo}</Typography>;
  //       },
  //     },

  //     {
  //       field: "phone_number",
  //       headerName: "Phone",
  //       align: "center",
  //       headerAlign: "center",
  //       width: 100,
  //       visible: true,
  //       renderCell: (param) => {
  //         const RoomNo =
  //           param.row &&
  //           param.row?.guestmaster &&
  //           param.row?.guestmaster?.phone_number
  //             ? param.row?.guestmaster?.phone_number
  //             : "";
  //         return (
  //           <div
  //             onDoubleClick={() =>
  //               handleDoubleClick(`/room-invoice/${param.row?.id}`)
  //             }
  //           >
  //             <Typography variant="body">{RoomNo}</Typography>
  //           </div>
  //         );
  //       },
  //     },

  //     {
  //       field: "title",
  //       headerName: "Title",
  //       align: "center",
  //       headerAlign: "center",
  //       width: 100,
  //       visible: true,
  //       renderCell: (param) => {
  //         const RoomNo =
  //           param.row && param.row?.roommaster && param.row?.roommaster?.title
  //             ? param.row?.roommaster?.title
  //             : "";
  //         return <Typography variant="body">{RoomNo}</Typography>;
  //       },
  //     },
  //   ],
  //   []
  // );

  const recentOrderColumns = useMemo(
    () => [
      {
        field: "serialNumber",
        headerName: "Sr.",
        width: 20,
        headerAlign: "center",
        align: "center",
        visible: true,
      },
      {
        field: "order_date",
        width: 150,
        align: "center",
        headerAlign: "center",
        // width:140,
        headerName: "Order Date",
        visible: true,
        renderCell: (param) => (
          <div onDoubleClick={() => handleDoubleClick("/room-service")}>
            {dayjs(new Date(param.row?.order_date)).format("DD/MM/YYYY")}
          </div>
        ),
      },

      {
        field: "fullname",
        width: 100,
        align: "center",
        headerAlign: "center",
        headerName: "Name",
        visible: true,
        renderCell: (param) => {
          const name =
            param.row && param.row?.fullname ? param.row?.fullname : "";
          return (
            <div onDoubleClick={() => handleDoubleClick("/room-service")}>
              <Typography variant="body">{name}</Typography>
            </div>
          );
        },
      },

      {
        field: "phone_number",
        width: 100,
        align: "center",
        headerAlign: "center",
        headerName: "Phone",
        visible: true,
        renderCell: (param) => {
          const num =
            param.row && param.row?.phone_number ? param.row?.phone_number : "";
          return (
            <div onDoubleClick={() => handleDoubleClick("/room-service")}>
              <Typography variant="body">{num}</Typography>
            </div>
          );
        },
      },

      {
        field: "sub_total",
        headerName: "Sub Total",
        width: 100,
        headerAlign: "center",
        align: "center",
        visible: true,
      },

      {
        field: "concession",
        headerName: "Concession",
        width: 100,
        headerAlign: "center",
        align: "center",
        visible: true,
      },

      {
        field: "total",
        headerName: "Total",
        width: 100,
        headerAlign: "center",
        align: "center",
        visible: true,
      },

      {
        field: "Action",
        width: 100,
        align: "center",
        headerAlign: "center",
        headerName: "Action",
        visible: true,
        renderCell: (param) => {
          return (
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignContent: "center",
                alignItems: "center",
                position: "relative",
              }}
            >
              <div
                className="viewBtn"
                style={{ position: "absolute", top: "5px" }}
              >
                <NavLink to={"/room-service"}>
                  <div className="viewBtn-wrapper">
                    <div className="text">view</div>
                    <span className="icon">
                      <Visibility />
                    </span>
                  </div>
                </NavLink>
              </div>
            </div>
          );
        },
      },
    ],
    []
  );

  const [OpneMenu, setOpneMenu] = useState(null);
  const [menuType, setMenuType] = useState("");
  const [timeFrame, setTimeFrame] = useState({
    totalRental: "weekly",
    totalPendingRental: "weekly",
    totalRoomService: "weekly",
    totalIncome: "weekly",
    totalExpense: "weekly",
  });
  const [toastOpen, setToastOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  const handleClick = (event, type) => {
    setOpneMenu(event.currentTarget);
    setMenuType(type);
  };

  const handleClose = (selectedTimeFrame) => {
    if (selectedTimeFrame) {
      setTimeFrame((prev) => ({ ...prev, [menuType]: selectedTimeFrame }));
      setToastMessage(`${menuType} set to ${selectedTimeFrame}`);
      setToastOpen(true);
    }
    setOpneMenu(null);
    setMenuType("");
  };

  // Bar Chart
  const getMonthName = (dateString) => {
    const date = new Date(dateString);
    const monthNames = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];
    return monthNames[date.getMonth()];
  };

  //CHECKED
  useEffect(() => {
    const transformedData = Visitors
      ? Visitors.map((item) => ({
          ...item,
          month: getMonthName(item.month),
        }))
      : [];
    setVisitorsRecords(transformedData);
  }, [Visitors]);

    const {
    errors: barErrors,
    values: barValues,
    handleBlur: barHandleBlur,
    handleSubmit: barHandleSubmit,
    handleChange: barHandleChange,
    touched: barTouched,
    setFieldValue: barSetFieldValue,
    setFieldError: barSetFieldError,
  } = useFormik({
    initialValues: {
      year: new Date(),
    },
    validationSchema: Yup.object({
      year: Yup.date().required("Year is required"),
    }),
    onSubmit: async (values) => {
      try {
        setTimeout(() => {
          dispatch(
            GetTotalVisitors({
              Token,
              values,
            })
          );
          setToastMessage(`Changed to ${moment(values.year).format("YYYY")}`);
          setToastOpen(true);
        }, 1000);
      } catch (error) {
        console.error("error", error);
        return error;
      }
    },
  });

  const {
    errors: pieErrors,
    values: pieValues,
    handleBlur: pieHandleBlur,
    handleSubmit: pieHandleSubmit,
    handleChange: pieHandleChange,
    touched: pieTouched,
    setFieldValue: pieSetFieldValue,
    setFieldError: pieSetFieldError,
  } = useFormik({
    initialValues: {
      time: new Date(),
    },
    validationSchema: Yup.object({
      time: Yup.date().required("time is required"),
    }),
    onSubmit: async (values) => {
      try {
        setTimeout(() => {
          dispatch(
            GetRoomSales({
              Token,
              values,
            })
          );
          setToastMessage(
            `Changed to ${moment(values.time).format("MMMM YYYY")}`
          );
          setToastOpen(true);
        }, 700);
      } catch (error) {
        console.error("error", error);
        return error;
      }
    },
  });

  return (
    <Box sx={{ width: "100%" }}>
      <div style={{ marginBottom: "30px" }}>
        <Grid container spacing={3}>
          <Grid item lg={12} sm={12} xs={12}>
            <Paper sx={{ padding: "20px" }}>
              <Typography variant="h6" mb={2}>
                Live Occupied Rooms
              </Typography>
              <DataTable
                columns={BookingCoumns}
                rows={RecentBookingsRecord || []}
                pageSize={8}
              />
            </Paper>
          </Grid>

          {/* <Grid item lg={6} sm={12} xs={12}>
            <Paper sx={{ padding: "20px", width: "100%" }}>
              <Typography variant="h6" mb={2}>
                Recent Orders
              </Typography>
              <DataTable
                columns={recentOrderColumns}
                rows={RecentOrdersRecord || []}
                pageSize={4}
              />
            </Paper>
          </Grid> */}

          {/* <Grid item lg={6} sm={12} xs={12}>
            <Paper sx={{ padding: "20px" }}>
              <Typography variant="h6" mb={2}>
                Recently Check In
              </Typography>
              <DataTable
                columns={CheckInColumns}
                rows={RecentCheckInsRecord || []}
              />
            </Paper>
          </Grid> */}
        </Grid>
      </div>

      <Grid container spacing={3}>
        <Grid container item xs={12} spacing={3}>
          <Grid item lg={3} md={6} sm={12} xs={12}>
            <Paper
              sx={{
                padding: "20px",
                paddingTop: "10px",
                borderRadius: "10px",
                transition: "0.3s",
                height: "100%",
                width: "100%",
                display: "flex",
                flexDirection: "column",
                flexWrap: "wrap",
                justifyContent: "space-between",
                alignContent: "center",
                alignItems: "stretch",
                "&:hover": {
                  transform: "translateY(-5px)",
                },
              }}
            >
              <Stack
                direction={"row"}
                spacing={1}
                display={"flex"}
                alignContent={"start"}
                alignItems={"start"}
                pb={2}
                width={"100%"}
              >
                <Typography
                  variant="h6"
                  sx={{ color: "#00AB55", width: "100%" }}
                >
                  Total Rental - {timeFrame["totalRental"]}
                </Typography>
                <Typography
                  variant="h6"
                  sx={{ color: "#00AB55", width: "25%", textAlign: "right" }}
                >
                  ₹{CardDetailsRecord.totalRental?.[timeFrame.totalRental] ?? 0}
                </Typography>
                <Stack
                  direction={"row"}
                  justifyContent={"center"}
                  sx={{ width: "1%" }}
                >
                  <IconButton
                    onClick={(event) => {
                      handleClick(event, "totalRental");
                    }}
                  >
                    <MoreVertTwoToneIcon />
                  </IconButton>
                </Stack>
              </Stack>
              <SparklineChart color={"#00AB55"} />
            </Paper>
          </Grid>

          <Grid item lg={3} md={6} sm={12} xs={12}>
            <Paper
              sx={{
                padding: "20px",
                paddingTop: "10px",
                borderRadius: "10px",
                transition: "0.3s",
                height: "100%",
                width: "100%",
                display: "flex",
                flexDirection: "column",
                flexWrap: "wrap",
                justifyContent: "space-between",
                alignContent: "center",
                alignItems: "stretch",
                "&:hover": {
                  transform: "translateY(-5px)",
                },
              }}
            >
              <Stack
                direction={"row"}
                spacing={1}
                display={"flex"}
                alignContent={"start"}
                alignItems={"start"}
                width={"100%"}
                pb={2}
              >
                <Typography
                  variant="h6"
                  sx={{ color: "#ed4d6e", width: "100%" }}
                >
                  Total Pending Rental - {timeFrame["totalPendingRental"]}
                </Typography>
                <Typography
                  variant="h6"
                  sx={{ color: "#ed4d6e", width: "25%", textAlign: "right" }}
                >
                  ₹
                  {CardDetailsRecord.totalPendingRental?.[
                    timeFrame.totalPendingRental
                  ] ?? 0}
                </Typography>
                <Stack
                  direction={"row"}
                  justifyContent={"center"}
                  sx={{ width: "1%" }}
                >
                  <IconButton
                    onClick={(event) => {
                      handleClick(event, "totalPendingRental");
                    }}
                  >
                    <MoreVertTwoToneIcon />
                  </IconButton>
                </Stack>
              </Stack>
              <SparklineChart color={"#ed4d6e"} />
            </Paper>
          </Grid>

          {/* <Grid item lg={4} md={12} sm={12} xs={12}>
            <Paper
              sx={{
                padding: "20px",
                paddingTop: "10px",
                borderRadius: "10px",
                transition: "0.3s",
                height: "100%",
                width: "100%",
                "&:hover": {
                  transform: "translateY(-5px)",
                },
              }}
            >
              <Stack
                direction={"row"}
                spacing={1}
                display={"flex"}
                alignContent={"center"}
                alignItems={"center"}
                pb={2}
              >
                <Typography
                  variant="h6"
                  sx={{ color: "#FEAC68", width: "100%" }}
                >
                  Total Room Service - {timeFrame["totalRoomService"]}
                </Typography>
                <Typography
                  variant="h6"
                  sx={{ color: "#FEAC68", width: "25%", textAlign: "right" }}
                >
                  ₹
                  {CardDetailsRecord.totalRoomService?.[
                    timeFrame.totalRoomService
                  ] ?? 0}
                </Typography>
                <Stack
                  direction={"row"}
                  justifyContent={"center"}
                  sx={{ width: "1%" }}
                >
                  <IconButton
                    onClick={(event) => {
                      handleClick(event, "totalRoomService");
                    }}
                  >
                    <MoreVertTwoToneIcon />
                  </IconButton>
                </Stack>
              </Stack>

              <SparklineChart color={"#FEAC68"} />
            </Paper>
          </Grid> */}

          <Grid item lg={3} md={6} sm={12} xs={12}>
            <Paper
              sx={{
                padding: "20px",
                paddingTop: "10px",
                borderRadius: "10px",
                transition: "0.3s",
                height: "100%",
                width: "100%",
                display: "flex",
                flexDirection: "column",
                flexWrap: "wrap",
                justifyContent: "space-between",
                alignContent: "center",
                alignItems: "stretch",
                "&:hover": {
                  transform: "translateY(-5px)",
                },
              }}
            >
              <Stack
                direction={"row"}
                spacing={1}
                display={"flex"}
                alignContent={"start"}
                alignItems={"start"}
                width={"100%"}
                pb={2}
              >
                <Typography
                  variant="h6"
                  sx={{ color: "#6F42C1", width: "100%" }}
                >
                  Total Income - {timeFrame["totalIncome"]}
                </Typography>
                <Typography
                  variant="h6"
                  sx={{ color: "#6F42C1", width: "25%", textAlign: "right" }}
                >
                  ₹
                  {CardDetailsRecord.totalIncome?.[timeFrame.totalIncome] &&
                  CardDetailsRecord.totalIncome?.[timeFrame.totalIncome] <= 0
                    ? 0
                    : CardDetailsRecord.totalIncome?.[timeFrame.totalIncome]}
                </Typography>
                <Stack
                  direction={"row"}
                  justifyContent={"center"}
                  sx={{ width: "1%" }}
                >
                  <IconButton
                    onClick={(event) => {
                      handleClick(event, "totalIncome");
                    }}
                  >
                    <MoreVertTwoToneIcon />
                  </IconButton>
                </Stack>
              </Stack>
              <SparklineChart color={"#6F42C1"} />
            </Paper>
          </Grid>

          <Grid item lg={3} md={6} sm={12} xs={12}>
            <Paper
              sx={{
                padding: "20px",
                paddingTop: "10px",
                borderRadius: "10px",
                transition: "0.3s",
                height: "100%",
                width: "100%",
                display: "flex",
                flexDirection: "column",
                flexWrap: "wrap",
                justifyContent: "space-between",
                alignContent: "center",
                alignItems: "stretch",
                "&:hover": {
                  transform: "translateY(-5px)",
                },
              }}
            >
              <Stack
                direction={"row"}
                spacing={1}
                display={"flex"}
                alignContent={"start"}
                alignItems={"start"}
                width={"100%"}
                pb={2}
              >
                <Typography
                  variant="h6"
                  sx={{ color: "#33C5FF", width: "100%" }}
                >
                  Total Expense - {timeFrame["totalExpense"]}
                </Typography>
                <Typography
                  variant="h6"
                  sx={{ color: "#33C5FF", width: "25%", textAlign: "right" }}
                >
                  ₹
                  {CardDetailsRecord.totalExpense?.[timeFrame.totalExpense] ??
                    0}
                </Typography>
                <Stack
                  direction={"row"}
                  justifyContent={"center"}
                  sx={{ width: "1%" }}
                >
                  <IconButton
                    onClick={(event) => {
                      handleClick(event, "totalExpense");
                    }}
                  >
                    <MoreVertTwoToneIcon />
                  </IconButton>
                </Stack>
              </Stack>

              <SparklineChart color={"#33C5FF"} />
            </Paper>
          </Grid>
        </Grid>
        {/* <Grid
          container
          item
          xs={12}
          display={"flex"}
          justifyContent={"space-evenly"}
        >
          <Grid item lg={5} md={12} sm={12} xs={12}>
            <Paper
              sx={{
                padding: "20px",
                paddingTop: "10px",
                borderRadius: "10px",
                transition: "0.3s",
                height: "100%",
                width: "100%",
                "&:hover": {
                  transform: "translateY(-5px)",
                },
              }}
            >
              <Stack
                direction={"row"}
                spacing={1}
                display={"flex"}
                alignContent={"center"}
                alignItems={"center"}
                pb={2}
              >
                <Typography
                  variant="h6"
                  sx={{ color: "#6F42C1", width: "100%" }}
                >
                  Total Income - {timeFrame["totalIncome"]}
                </Typography>
                <Typography
                  variant="h6"
                  sx={{ color: "#6F42C1", width: "25%", textAlign: "right" }}
                >
                  ₹{" "}
                  {CardDetailsRecord.totalIncome?.[timeFrame.totalIncome] &&
                  CardDetailsRecord.totalIncome?.[timeFrame.totalIncome] <= 0
                    ? 0
                    : CardDetailsRecord.totalIncome?.[timeFrame.totalIncome]}
                </Typography>
                <Stack
                  direction={"row"}
                  justifyContent={"center"}
                  sx={{ width: "1%" }}
                >
                  <IconButton
                    onClick={(event) => {
                      handleClick(event, "totalIncome");
                    }}
                  >
                    <MoreVertTwoToneIcon />
                  </IconButton>
                </Stack>
              </Stack>

              <SparklineChart color={"#6F42C1"} />
            </Paper>
          </Grid>

          <Grid item lg={5} md={12} sm={12} xs={12}>
            <Paper
              sx={{
                padding: "20px",
                paddingTop: "10px",
                borderRadius: "10px",
                transition: "0.3s",
                height: "100%",
                width: "100%",
                "&:hover": {
                  transform: "translateY(-5px)",
                },
              }}
            >
              <Stack
                direction={"row"}
                spacing={1}
                display={"flex"}
                alignContent={"center"}
                alignItems={"center"}
                pb={2}
              >
                <Typography
                  variant="h6"
                  sx={{ color: "#33C5FF", width: "100%" }}
                >
                  Total Expense - {timeFrame["totalExpense"]}
                </Typography>
                <Typography
                  variant="h6"
                  sx={{ color: "#33C5FF", width: "25%", textAlign: "right" }}
                >
                  ₹
                  {CardDetailsRecord.totalExpense?.[timeFrame.totalExpense] ??
                    0}
                </Typography>
                <Stack
                  direction={"row"}
                  justifyContent={"center"}
                  sx={{ width: "1%" }}
                >
                  <IconButton
                    onClick={(event) => {
                      handleClick(event, "totalExpense");
                    }}
                  >
                    <MoreVertTwoToneIcon />
                  </IconButton>
                </Stack>
              </Stack>

              <SparklineChart color={"#33C5FF"} />
            </Paper>
          </Grid>
        </Grid> */}
         <Grid item lg={7} md={12} sm={12} xs={12}>
          <Paper
            style={{ padding: "20px", overflow: "visible", height: "100%" }}
          >
            <Box display={"flex"} justifyContent={"space-between"}>
              <Typography variant="h6">Total Visitors Over The Year</Typography>
              <Stack direction={"column"} width={"20%"}>
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <DatePicker
                    label="Year"
                    // format="DD/MM/YYYY hh:mm A"
                    views={["year"]}
                    name="year"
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
                        top: barValues.year ? "0px" : "-10px",
                        fontSize: "16px",
                      },
                    }}
                    value={barValues.year ? dayjs(barValues.year) : null}
                    onChange={(value) => {
                      const isValidDate = dayjs(value).isValid();
                      if (!isValidDate) {
                        barSetFieldValue("year", null);
                        return;
                      }

                      const formattedDate = dayjs(value)
                        .startOf("month")
                        .add(1, "day") // Add one day
                        .toISOString();
                      barSetFieldValue("year", formattedDate);

                      barHandleSubmit();
                    }}
                    renderInput={(params) => (
                      <TextField {...params} sx={{ flex: 1 }} />
                    )}
                    onBlur={barHandleBlur}
                  />
                  {barErrors.from && (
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
                      {barErrors.from}
                    </Typography>
                  )}
                </LocalizationProvider>
              </Stack>
            </Box>
            <BarChartExample monthlyData={VisitorsRecords} />
          </Paper>
        </Grid>
        <Grid item lg={5} sm={12} xs={12}>
          <Paper sx={{ padding: "20px" }}>
            <Box display={"flex"} justifyContent={"space-between"}>
              <Typography variant="h6">Room Sales By Category</Typography>
              <Stack direction={"column"} width={"30%"}>
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <DatePicker
                    label="Time"
                    // format="DD/MM/YYYY hh:mm A"
                    views={["month", "year"]}
                    name="time"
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
                        top: pieValues.time ? "0px" : "-10px",
                        fontSize: "16px",
                      },
                    }}
                    value={pieValues.time ? dayjs(pieValues.time) : null}
                    onChange={(value) => {
                      const isValidDate = dayjs(value).isValid();
                      if (!isValidDate) {
                        pieSetFieldValue("time", null);
                        return;
                      }

                      const formattedDate = dayjs(value)
                        .startOf("month")
                        .add(1, "day") // Add one day
                        .toISOString();
                      pieSetFieldValue("time", formattedDate);

                      pieHandleSubmit();
                    }}
                    renderInput={(params) => (
                      <TextField {...params} sx={{ flex: 1 }} />
                    )}
                    onBlur={pieHandleBlur}
                  />
                  {pieErrors.time && (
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
                      {pieErrors.time}
                    </Typography>
                  )}
                </LocalizationProvider>
              </Stack>
            </Box>
            <MyPieChart data={RoomSalesRecord} />
          </Paper>
        </Grid>
      </Grid>

      <Menu
        id="basic-menu"
        anchorEl={OpneMenu}
        open={Boolean(OpneMenu)}
        onClose={() => handleClose(null)}
        MenuListProps={{
          "aria-labelledby": "basic-button",
        }}
      >
        <MenuItem onClick={() => handleClose("weekly")}>Weekly</MenuItem>
        <MenuItem onClick={() => handleClose("monthly")}>Monthly</MenuItem>
        <MenuItem onClick={() => handleClose("yearly")}>Yearly</MenuItem>
      </Menu>

      <CustomSnackBar
        open={toastOpen}
        setOpen={setToastOpen}
        message={toastMessage}
      />
      <PrivacyBackDrop privacyOpen={privacyOpen} />
    </Box>
  );
};

export default DashBoard;
