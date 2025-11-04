import React, { useEffect, useMemo, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  Box,
  Grid,
  Paper,
  Stack,
  TextField,
  Typography,
  IconButton,
  Button,
  useMediaQuery,
  Tooltip,
  Avatar,
} from "@mui/material";
import { GrStatusDisabled } from "react-icons/gr";
import ArrowBackTwoToneIcon from "@mui/icons-material/ArrowBackTwoTone";
import ArrowForwardTwoToneIcon from "@mui/icons-material/ArrowForwardTwoTone";
import { GrStatusGood } from "react-icons/gr";
import { FaBed } from "react-icons/fa";
import DataTable from "../../../DataTable";
import { LazyLoadImage } from "react-lazy-load-image-component";
import "react-lazy-load-image-component/src/effects/blur.css";
import CollapsedBreadcrumbs from "../../Include/Breadcrumb";
import AddIcon from "@mui/icons-material/Add";
import { RiFileExcel2Line } from "react-icons/ri";
import EditIcon from "@mui/icons-material/Edit";
import UploadIcon from "@mui/icons-material/Upload";
import BorderColorOutlinedIcon from "@mui/icons-material/BorderColorOutlined";
import placeholderImage from "../../../../Assets/img/room-placeholder.webp";
import FilterListIcon from "@mui/icons-material/FilterList";
import FilterMenu from "./FilterMenu";
import EditRoadOutlinedIcon from "@mui/icons-material/EditRoadOutlined";
import BasicTabs from "./Details/Room_User_Detail";
import GridViewOutlinedIcon from "@mui/icons-material/GridViewOutlined";
import TocOutlinedIcon from "@mui/icons-material/TocOutlined";
import RoomCard from "../../Include/RoomsCard";
import SwipableDrawer from "../../Include/SwipableDrawer";
import handleExcelConversion from "../Reports/ExcellsFormat";
import { DateTimePicker, LocalizationProvider } from "@mui/x-date-pickers";
import SpeedDial from "@mui/material/SpeedDial";
import SpeedDialIcon from "@mui/material/SpeedDialIcon";
import SpeedDialAction from "@mui/material/SpeedDialAction";
import SearchIcon from "@mui/icons-material/Search";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import Cookies from "js-cookie";
import { useSelector, useDispatch } from "react-redux";
import {
  DisableRoomApi,
  GetRoomApi,
} from "../../../../store/Slice/RoomsSlice/RoomSlice";
import { useFormik } from "formik";
import dayjs from "dayjs";
import handleFilter from "../../../Searching";
import { bookingAvailability_Schema } from "../../../../schema/Schema";
import {
  AddBookingModel,
  CustomSnackBar,
  DataUploadForm,
} from "../../../../Model/Model";
import { MySwal } from "../../../../Model/Alert/SuccessAlert";
import ImageViewer from "../../Include/ImageViewer";

const BreadCrumbLink = [
  {
    id: 1,
    name: "Home",
    link: "/",
  },
  {
    id: 1,
    name: "Rooms",
    link: "/rooms",
  },
];

const ViewAllRooms = () => {
  const Token = Cookies.get("Token");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { RoomData } = useSelector((state) => state.RoomStore);
  const [handlegridrow, sethandlegridrow] = useState(null);
  const [filterMenuOPen, setfilterMenuOPen] = useState(null);
  const [filterid, setfilterid] = useState(3);
  const [AllRoomRecord, setAllRoomRecord] = useState([]);
  const IsMobile = useMediaQuery("(min-width:56.25rem)");

  const checkIn = new Date();
  const checkOut = new Date(dayjs(new Date()).add(1, "day"));
  // checkOut.setDate(checkOut.getDate() + 7);
  const [filterDate, setfilterDate] = useState({
    check_in: checkIn,
    check_out: checkOut,
  });

  useEffect(() => {
    const FetchData = async () => {
      try {
        const data = filterDate;
        await dispatch(GetRoomApi({ Token, data }));
      } catch (error) {
        console.error("error", error);
        return error;
      }
    };
    FetchData();
  }, [dispatch, Token]);

  useEffect(() => {
    const FetchData = async () => {
      try {
        const data = filterDate;
        await dispatch(GetRoomApi({ Token, data }));
      } catch (error) {
        console.error("error", error);
        return error;
      }
    };
    FetchData();
  }, [filterDate]);

  const datawithSerialNumber = useMemo(() => {
    if (RoomData && RoomData.length > 0) {
      return RoomData.map((item, index) => ({
        ...item,
        serialNumber: index + 1,
      }));
    } else {
      return [];
    }
  }, [RoomData]);

  useEffect(() => {
    setAllRoomRecord(datawithSerialNumber);
  }, [datawithSerialNumber]);

  // %%%%%%%%%%%%%%% AVIALABLE ROOM API HANDLE DATA %%%%%%%%%%%%%%

  const columnsRooms = useMemo(
    () => [
      {
        field: "serialNumber",
        headerName: "S.R",
        width: 20,
        headerAlign: "center",
        align: "center",
        visible: true,
      },
      // {
      //   field: "images",
      //   visible: true,
      //   headerName: "Images",
      //   align: "center",
      //   headerAlign: "center",
      //   width: 130,
      //   renderCell: (param) => {
      //     const image =
      //       param.row && param.row?.images && param.row?.images[0]
      //         ? `${process.env.REACT_APP_API_URL}/uploads/rooms/${param.row?.images[0]}`
      //         : placeholderImage;

      //     return (
      //       <LazyLoadImage
      //         effect="blur"
      //         loading="lazy"
      //         onClick={() => handleRowClick(param.row)}
      //         src={image}
      //         style={{
      //           height: "2.5rem",
      //           width: "4.375rem",
      //           borderRadius: "0.625rem",
      //           cursor: "pointer",
      //           marginBottom: "0.625rem",
      //           marginTop: "0.313rem",
      //         }}
      //       />
      //     );
      //   },
      // },
      {
        field: "title",
        headerName: "Title",
        width: 60,
        headerAlign: "center",
        align: "center",
        visible: true,
        renderCell: (param) => (
          <Typography
            variant="subtitle"
            sx={{
              color: "#027cff",
              "&:hover": {
                color: "#0059b8",
                textDecoration: "underline",
                textDecorationColor: "#027cff",
                cursor: "pointer",
              },
            }}
            onClick={() => {
              handleRowClick(param.row);
            }}
          >
            {param.row.title}
          </Typography>
        ),
      },

      {
        field: "room_size",
        headerName: "Room Size",
        width: 100,
        headerAlign: "center",
        align: "center",
        visible: true,
      },

      {
        field: "floor_no",
        headerName: "Floor No",
        width: 100,
        headerAlign: "center",
        align: "center",
        visible: true,
      },
      {
        field: "bed_type",
        headerName: "Bed Type",
        width: 100,
        headerAlign: "center",
        align: "center",
        visible: true,
      },

      {
        field: "perdayprice",
        headerName: "Price",
        width: 100,
        headerAlign: "center",
        align: "center",
        visible: true,
      },

      {
        field: "status",
        headerName: "Status",
        width: 120,
        headerAlign: "center",
        align: "center",
        visible: true,
        renderCell: (param) => (
          <div>
            {param.row.disabled ? (
              <Button variant="outlined" color="error" size="small">
                MAINTAINANCE
              </Button>
            ) : param.row.bookingStatus === "AVAILABLE" ? (
              <Button variant="outlined" size="small" color="info">
                AVAILABLE
              </Button>
            ) : (
              <Button variant="outlined" color="error" size="small">
                UNAVAILABLE
              </Button>
            )}
          </div>
        ),
      },
      {
        field: "Action",
        headerName: "Action",
        width: 150,
        headerAlign: "center",
        align: "center",
        visible: true,
        renderCell: (param) => (
          <div>
            <Tooltip title="Book Room" arrow>
              <span>
                <IconButton
                  onClick={() => handleBookingModel(param.row)}
                  disabled={
                    param.row.bookingStatus === "UNAVAILABLE" ||
                    param.row.disabled
                      ? true
                      : false
                  }
                >
                  <FaBed
                    style={{
                      color:
                        param.row.bookingStatus === "UNAVAILABLE" ||
                        param.row.disabled
                          ? "grey"
                          : "#34a853",
                      fontSize: "1.7rem",
                    }}
                  />
                </IconButton>
              </span>
            </Tooltip>

            <Tooltip title="Edit Room" arrow>
              <span>
                <NavLink to={`/edit-rooms/${param.row.id}`}>
                  <IconButton>
                    <BorderColorOutlinedIcon
                      sx={{ color: "#6d75eb", fontSize: "1.7rem" }}
                    />
                  </IconButton>
                </NavLink>
              </span>
            </Tooltip>
            {!param.row.disabled ? (
              <Tooltip title="Disable Room" arrow>
                <span>
                  <IconButton
                    onClick={() => {
                      handleRoomDisable(param.row.id, true);
                    }}
                    disabled={
                      param.row.bookingStatus === "AVAILABLE" ? false : true
                    }
                  >
                    <GrStatusDisabled
                      style={{
                        color:
                          param.row.bookingStatus === "AVAILABLE"
                            ? "#ff5757"
                            : "grey",
                        fontSize: "1.7rem",
                      }}
                    />
                  </IconButton>
                </span>
              </Tooltip>
            ) : (
              <Tooltip title="Enable Room" arrow>
                <span>
                  <IconButton
                    onClick={() => {
                      handleRoomDisable(param.row.id, false);
                    }}
                    disabled={
                      param.row.bookingStatus === "AVAILABLE" ? false : true
                    }
                  >
                    <GrStatusGood
                      style={{
                        color:
                          param.row.bookingStatus === "AVAILABLE"
                            ? "#34a853"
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
    ],
    []
  );

  const [DataTableColumn, setDataTableColumn] = useState([]);
  const [DataTablerow, setDataTablerow] = useState([]);

  useEffect(() => {
    if (filterid === 1) {
      // AvailabelRoom()
      const AvialableData = AllRoomRecord.filter(
        (room) => room.bookingStatus === "AVAILABLE"
      );
      setDataTableColumn(columnsRooms);
      setDataTablerow(AvialableData);
    } else if (filterid === 2) {
      const AvialableData = AllRoomRecord.filter(
        (room) => room.bookingStatus === "UNAVAILABLE"
      );
      setDataTableColumn(columnsRooms);
      setDataTablerow(AvialableData);
    } else {
      setDataTableColumn(columnsRooms);
      setDataTablerow(AllRoomRecord);
    }
  }, [filterid, AllRoomRecord, columnsRooms]);

  const handleToggleColumn = (field) => {
    setDataTableColumn((prevColumns) =>
      prevColumns.map((col) =>
        col.field === field ? { ...col, visible: !col.visible } : col
      )
    );
  };

  const [ExcelCovertData, setExcelCovertData] = useState([]);
  useEffect(() => {
    if (DataTablerow) {
      const excelldata = DataTablerow.map(
        ({
          images,
          user_id,
          created_at,
          updated_at,
          serialNumber,
          ...rest
        }) => {
          return {
            serialNumber,
            ...rest,
          };
        }
      );
      setExcelCovertData(excelldata);
    }
  }, [DataTablerow]);

  // const handleRowClick = () =>  sethandlegridrow((previous) => !previous);

  // Filter
  const FilterDropMenu = [
    { id: 1, name: "Available" },
    { id: 2, name: "Unavailable" },
    { id: 3, name: "All Rooms" },
  ];

  const speedDialActions = [
    {
      icon: <TocOutlinedIcon sx={{ fontSize: "1.7rem" }} />,
      name: "Table View",
      action: () => HandleViwerTab(),
    },
    {
      icon: <GridViewOutlinedIcon sx={{ fontSize: "1.7rem" }} />,
      name: "Card View",
      action: () => HandleViwerCard(),
    },
    {
      icon: <EditRoadOutlinedIcon sx={{ fontSize: "1.7rem" }} />,
      name: "Table Edit",
      action: () => handleDrawerOpen(),
    },
    {
      icon: <FilterListIcon sx={{ fontSize: "1.7rem" }} />,
      name: "Filters",
      action: (e) => handleFilterMenuOpen(e),
    },
    {
      icon: <AddIcon sx={{ fontSize: "1.7rem" }} />,
      name: "Room Add",
      action: () => navigate("/add-rooms"),
    },
    {
      icon: <RiFileExcel2Line style={{ fontSize: "1.7rem" }} />,
      name: "Convert To Excel",
      action: () => handleExcelConversion(ExcelCovertData),
    },
    {
      icon: <UploadIcon sx={{ fontSize: "1.7rem" }} />,
      name: "Bulk Upload",
      action: () => handlUploadModelOpen(),
    },
  ];

  // const [speedDialOpen, setSpeedDialOpen] = useState(false);
  // const handlespeedDialOpen = () => setSpeedDialOpen(true);
  // const handlespeedDialClose = () => setSpeedDialOpen(false);

  const handleFilterMenuOpen = (event) =>
    setfilterMenuOPen(event.currentTarget);
  const handleFilterMenuClose = () => setfilterMenuOPen(null);

  const [DataTableDrawer, setDataTableDrawer] = useState(false);
  const handleDrawerOpen = () => setDataTableDrawer(true);
  const handleDrawerClose = () => setDataTableDrawer(false);

  const [CardTabView, setCardTabView] = useState(true);
  const HandleViwerCard = () => setCardTabView(true);
  const HandleViwerTab = () => setCardTabView(false);
  const [toastOpen, setToastOpen] = useState(false);

  const initialValues = {
    check_in: checkIn,
    check_out: checkOut,
  };

  const {
    errors,
    values,
    handleBlur,
    handleSubmit,
    touched,
    setFieldValue,
    setFieldError,
  } = useFormik({
    initialValues,
    validationSchema: bookingAvailability_Schema,
    onSubmit: async (values) => {
      try {
        const data = {
          check_in: values.check_in,
          check_out: values.check_out,
        };
        setfilterDate(data);
        await dispatch(GetRoomApi({ Token, data }));
        setToastOpen(true);
      } catch (error) {
        console.error("error", error);
        return error;
      }
    },
  });

  // const [UserData, setUserData] = useState({});
  const [Roomdata, setRoomdata] = useState({});

  const [otherdispalynone, setotherdispalynone] = useState(false);
  const TabClose = () => {
    setotherdispalynone((previous) => !previous);
    sethandlegridrow((previos) => !previos);
  };

  const handleRowClick = (userdata) => {
    const {
      title,
      bed_type,
      room_size,
      bookingStatus,
      description,
      facilities,
      floor_no,
      images,
      perdayprice,
    } = userdata;

    // if (data.guest) {
    //   const { fullname, email, phone_number, address, document, created_at } =
    //     data.guest;

    //   setUserData({
    //     Name: fullname,
    //     Email: email,
    //     "Mobile No": phone_number,
    //     Address: address,
    //     Documents: document,
    //     "Created Date": new Date(created_at).toDateString(),
    //   });

    //   setRoomdata({
    //     "Room No": title,
    //     "Bed Type": bed_type,
    //     status: bookingStatus,
    //     Description: description,
    //     Facilities: facilities,
    //     "Floor No": floor_no,
    //     images: images,
    //     "Per Day Rent": perdayprice,
    //   });
    // } else {
    //   const {
    //     title,
    //     bed_type,
    //     bookingStatus,
    //     description,
    //     facilities,
    //     floor_no,
    //     images,
    //     perdayprice,
    //   } = data;
    // }

    setRoomdata({
      Title: title,
      "Room Size": room_size,
      "Bed Type": bed_type,
      status: bookingStatus,
      Facilities: facilities,
      "Floor No": floor_no,
      images: images,
      "Per Day Rent": perdayprice,
      Description: description,
    });
    sethandlegridrow((previos) => !previos);
    setotherdispalynone((previous) => !previous);
  };

  const [dataUploadModelOpen, setdataUploadModelOpen] = useState(false);
  const handlUploadModelOpen = () => setdataUploadModelOpen(true);
  const handlUploadModelClose = () => setdataUploadModelOpen(false);

  const handleRoomDisable = async (id, disabled) => {
    try {
      MySwal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: `Yes, ${disabled ? "disable" : "enable"} it!`,
        confirmButtonColor: "#28a745",
        cancelButtonColor: "#dc3545",
        cancelButtonText: "No, cancel!",
      }).then(async (result) => {
        if (result.isConfirmed) {
          await dispatch(DisableRoomApi({ Token, id, values: { disabled } }));
          await dispatch(GetRoomApi({ Token, data: filterDate }));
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

  const [BookingModelOpen, setBookingModelOpen] = useState(false);
  const handleBookingModel = (data) => {
    setBookingModelOpen(true);
    setRoomdata(data);
  };
  const handleBookingModelclose = () => setBookingModelOpen(false);

  const keys_search = [
    "serialNumber",
    "title",
    "floor_no",
    "bed_type",
    "room_size",
    "perdayprice",
    "description",
    "tax_type",
    "disabled",
    "bookingStatus",
    "facilities",
    "created_at",
  ];

  const [imgOpen, setImgOpen] = useState(false);
  const [imgUrl, setImgUrl] = useState(null);

  const handleImgOpen = (url) => {
    setImgOpen(true);
    setImgUrl(url);
  };

  useEffect(() => {
    setFieldValue("check_in", filterDate.check_in);
    setFieldValue("check_out", filterDate.check_out);
  }, [filterDate]);

  return (
    <>
      <Box sx={{ width: "100%" }}>
        {/* <Stack
          direction={IsMobile ? "row" : "column"}
          justifyContent={"space-between"}
        >
          <Typography variant="h6">Rooms</Typography>
          <CollapsedBreadcrumbs data={BreadCrumbLink} />
        </Stack> */}
        <Grid container>
          <Grid item xs={12}>
            <Paper
              sx={{
                paddingTop: "0.625rem",
                paddingX: "0.625rem",
                marginTop: "1.25rem",
                borderRadius: "0.625rem",
              }}
            >
              <Grid container>
                {/*for alignment purposes */}

                <Grid item lg={9} md={9} sm={12} xs={12}>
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
                        <Stack direction={"column"} width={"60%"}>
                          <TextField
                            label="Search"
                            placeholder="Search Anything"
                            size="small"
                            onChange={(event) => {
                              handleFilter({
                                event,
                                dataWithSerialNumber: datawithSerialNumber,
                                setrecord: setAllRoomRecord,
                                keys_search,
                              });
                            }}
                            sx={{
                              bgcolor: "#dae1f3",
                              borderRadius: "0.625rem",
                              // textAlign: "center",
                              width: "100%",
                              height: "2.7rem",
                              "& fieldset": { border: "none" },
                            }}
                          />
                        </Stack>
                        <Stack direction={"column"} width={"70%"}>
                          <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <DateTimePicker
                              label="Check In"
                              format="DD/MM/YYYY hh:mm A"
                              name="check_in"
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
                                  top: values.check_in ? "0px" : "-10px",
                                  fontSize: "16px",
                                },
                              }}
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
                                const formattedDate =
                                  dayjs(value).toISOString();
                                setFieldValue("check_in", formattedDate);
                              }}
                              renderInput={(params) => (
                                <TextField {...params} sx={{ flex: 1 }} />
                              )}
                              onBlur={handleBlur}
                            />
                            {errors.check_in && (
                              <Typography
                                variant="caption"
                                color={"error"}
                                style={{
                                  marginTop: "0.188rem",
                                  marginLeft: "0.875rem",
                                  marginRight: "0.875rem",
                                  marginBottom: "0rem",
                                }}
                              >
                                {errors.check_in}
                              </Typography>
                            )}
                          </LocalizationProvider>
                        </Stack>
                        <Stack direction={"column"} width={"70%"}>
                          <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <DateTimePicker
                              label="Check Out"
                              name="check_out"
                              format="DD/MM/YYYY hh:mm A"
                              value={
                                values.check_out
                                  ? dayjs(values.check_out)
                                  : null
                              }
                              onChange={(value) => {
                                const isValidDate = dayjs(value).isValid();
                                if (!isValidDate) {
                                  setFieldError("check_out", "invalid date");
                                setFieldValue("check_out", null);
                                  return;
                                }
                                const formattedDate =
                                  dayjs(value).toISOString();
                                setFieldValue("check_out", formattedDate);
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
                                  top: values.check_out ? "0px" : "-10px",
                                  fontSize: "16px",
                                },
                              }}
                            />
                            {errors.check_out && (
                              <Typography
                                variant="caption"
                                color={"error"}
                                style={{
                                  marginTop: "0.188rem",
                                  marginLeft: "0.875rem",
                                  marginRight: "0.875rem",
                                  marginBottom: "0rem",
                                }}
                              >
                                {errors.check_out}
                              </Typography>
                            )}
                          </LocalizationProvider>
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
                        <Stack
                          direction={"row"}
                          width={"65%"}
                          sx={{ position: "relative" }}
                        >
                          <Box
                            sx={{
                              position: "absolute",
                              top: -8,
                            }}
                          >
                            <SpeedDial
                              ariaLabel="SpeedDial Menu"
                              sx={{
                                "& .MuiFab-root": {
                                  width: "35px",
                                  minWidth: "35px",
                                  height: "10px",
                                },
                              }}
                              icon={
                                <SpeedDialIcon
                                  icon={
                                    <ArrowForwardTwoToneIcon
                                      sx={{ fontSize: "1.7rem" }}
                                    />
                                  }
                                  openIcon={
                                    <ArrowBackTwoToneIcon
                                      sx={{ fontSize: "1.7rem" }}
                                    />
                                  }
                                />
                              }
                              direction={"right"}
                              // direction={IsMobile ? "down" : "right"}
                            >
                              {speedDialActions.map((action) => (
                                <SpeedDialAction
                                  key={action.name}
                                  icon={action.icon}
                                  tooltipTitle={action.name}
                                  onClick={action.action}
                                />
                              ))}
                            </SpeedDial>
                          </Box>
                        </Stack>
                        {/* <Button
                            variant="contained"
                            size="small"
                            color="secondary"
                            type="submit"
                            sx={{ height: "2.5rem" }}
                          >
                            Search
                          </Button> */}
                      </Stack>
                    </form>
                  </Box>
                </Grid>
                {/* <Grid item lg={4} md={4} sm={12} xs={12}>
                  
                    <Stack
                      direction={IsMobile ? "row" : "column"}
                      // gap={3}
                      width={"100%"}
                    >
                      <Box
                        sx={
                          IsMobile
                            ? {
                                position: "absolute",
                                top: -5,
                                left: 0,
                                mt: 2,
                                mr: 2,
                                zIndex: 2000, // Ensure it is above other content
                              }
                            : {
                                position: "absolute",
                                top: 260,
                                left: 0,
                                mb: 1,
                                ml: 1,
                                zIndex: 2000, // Ensure it is above other content
                              }
                        }
                      > */}
                {/* <Avatar sx={{ background: "#F5584D" }}>
                      <Tooltip title="Table View">
                        <IconButton onClick={HandleViwerTab}>
                          <TocOutlinedIcon sx={{ color: "#fff" }} />
                        </IconButton>
                      </Tooltip>
                    </Avatar>

                    <Avatar sx={{ background: "#F5584D" }}>
                      <Tooltip title="Card View">
                        <IconButton onClick={HandleViwerCard}>
                          <GridViewOutlinedIcon sx={{ color: "#fff" }} />
                        </IconButton>
                      </Tooltip>
                    </Avatar>

                    <Avatar sx={{ background: "#6970E2" }}>
                      <Tooltip title="Table Edit">
                        <IconButton onClick={handleDrawerOpen}>
                          <EditRoadOutlinedIcon sx={{ color: "#fff" }} />
                        </IconButton>
                      </Tooltip>
                    </Avatar>

                    <Avatar sx={{ background: "#6d75eb" }}>
                      <Tooltip title="Filters">
                        <IconButton
                          onClick={(event) => {
                            handleFilterMenuOpen(event);
                          }}
                        >
                          <FilterListIcon sx={{ color: "#fff" }} />
                        </IconButton>
                      </Tooltip>
                    </Avatar>

                    <Avatar sx={{ background: "#EA82A6" }}>
                      <Tooltip title="Room Add">
                        <NavLink to={"/add-rooms"}>
                          <IconButton>
                            <AddIcon sx={{ color: "#fff" }} />
                          </IconButton>
                        </NavLink>
                      </Tooltip>
                    </Avatar>

                    <Avatar
                      src={ExcellIcon}
                      onClick={() => {
                        handleExcelConversion(ExcelCovertData);
                      }}
                    ></Avatar>
                    <Avatar sx={{ background: "#58c2ff" }}>
                      <Tooltip title="Bulk Upload">
                        <IconButton onClick={handlUploadModelOpen}>
                          <UploadIcon sx={{ color: "#fff" }} />
                        </IconButton>
                      </Tooltip>
                    </Avatar> */}
                {/* </Box>
                    </Stack>
                  </Box>
                </Grid> */}
              </Grid>
            </Paper>
          </Grid>
        </Grid>

        <Box sx={{ marginTop: "1.25rem" }}>
          {/* <Box sx={{ marginTop: "1.25rem", marginLeft: IsMobile ? "4.375rem" : "0rem" }}> */}
          <Grid
            container
            spacing={2}
            alignContent={"stretch"}
            alignItems={"stretch"}
          >
            {otherdispalynone && (
              <Grid sm={12}>
                <Box
                  sx={{ display: "flex", justifyContent: "flex-end", mt: 2 }}
                >
                  <Button variant="contained" color="error" onClick={TabClose}>
                    Close
                  </Button>
                </Box>
              </Grid>
            )}

            <Grid
              item
              lg={handlegridrow ? 6 : 12}
              sm={12}
              mt={-3}
              xs={handlegridrow || 12}
            >
              {CardTabView ? (
                <Box sx={{ marginTop: "1.563rem" }}>
                  <RoomCard
                    data={DataTablerow}
                    sethandlegridrow={sethandlegridrow}
                    handlegridrow={handlegridrow}
                    filterDate={filterDate}
                    setfilterDate={setfilterDate}
                    setRoomdata={setRoomdata}
                    setotherdispalynone={setotherdispalynone}
                    otherdispalynone={otherdispalynone}
                  />
                </Box>
              ) : (
                <Paper sx={{ marginTop: "1.375rem" }}>
                  <DataTable columns={DataTableColumn} rows={DataTablerow} />
                </Paper>
              )}
            </Grid>

            <Grid item lg={handlegridrow ? 6 : 12} xs={handlegridrow || 12}>
              {handlegridrow && (
                <Paper
                  sx={{
                    borderRadius: "0.625rem",
                    marginTop: "0.75rem",
                    height: "38rem",
                  }}
                >
                  <BasicTabs
                    MainImage={placeholderImage}
                    data={Roomdata}
                    tab={"room"}
                    sethandlegridrow={sethandlegridrow}
                    handleImgOpen={handleImgOpen}
                  />
                </Paper>
              )}
            </Grid>
          </Grid>
        </Box>

        {BookingModelOpen && (
          <AddBookingModel
            RoomNo={Roomdata}
            open={BookingModelOpen}
            handleBookingModelclose={handleBookingModelclose}
            filterDate={filterDate}
            setfilterDate={setfilterDate}
          />
        )}

        {filterMenuOPen && (
          <FilterMenu
            open={Boolean(filterMenuOPen)}
            anchorEl={filterMenuOPen}
            handleFilterMenuClose={handleFilterMenuClose}
            FilterDropMenu={FilterDropMenu}
            setfilterid={setfilterid}
          />
        )}

        {dataUploadModelOpen && (
          <DataUploadForm
            open={dataUploadModelOpen}
            handleClose={handlUploadModelClose}
            uploadType={"ROOM"}
            demoFile={"Room_Demo.xlsx"}
          />
        )}

        <SwipableDrawer
          open={DataTableDrawer}
          close={handleDrawerClose}
          columns={DataTableColumn}
          handleToggleColumn={handleToggleColumn}
        />

        <CustomSnackBar
          open={toastOpen}
          setOpen={setToastOpen}
          message={"Search has initiated"}
        />

        <ImageViewer
          imgOpen={imgOpen}
          setImgOpen={setImgOpen}
          imgUrl={imgUrl}
          tab={"room"}
        />
      </Box>
    </>
  );
};
export default ViewAllRooms;
