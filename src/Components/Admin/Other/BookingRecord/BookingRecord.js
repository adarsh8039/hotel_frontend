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
import handleExcelConversion from "../Reports/ExcellsFormat";
import { DateTimePicker, LocalizationProvider } from "@mui/x-date-pickers";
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
import BookingDropDownView from "./BookingDropDownView";
import {
  GstRoomInvoicePayment_Status,
  OrderInvoicePayment_Status,
  RoomInvoiceCancel,
  RoomInvoiceComplete_Status,
} from "../../../../store/Slice/BillingSlice/BillingSlice";
import BasicTabs from "../Rooms/Details/Room_User_Detail";
import ImageViewer from "../../Include/ImageViewer";
const BreadCrumbLink = [
  { id: 1, name: "Home", link: "/" },
  { id: 1, name: "Booking Record", link: "/booking-record" },
];

const Bookingrecord = () => {
  const Token = Cookies.get("Token");
  const IsMobile = useMediaQuery("(min-width:900px)");
  const dispatch = useDispatch();
  const { BookingRecordData } = useSelector(
    (state) => state.BookingrecordStore
  );
  const [handlegridrow, sethandlegridrow] = useState(null);
  const [filterMenuOPen, setfilterMenuOPen] = useState(null);
  const [filterid, setfilterid] = useState(1);
  const [AllRoomRecord, setAllRoomRecord] = useState([]);
  const [toastOpen, setToastOpen] = useState(false);

  useEffect(() => {
    const FetchData = async () => {
      try {
        await dispatch(GetAllBookingRecord({ Token }));
      } catch (error) {
        console.error("error", error);
        return error;
      }
    };
    FetchData();
  }, [dispatch, Token]);

  const datawithSerialNumber = useMemo(() => {
    if (BookingRecordData && BookingRecordData.length > 0) {
      return BookingRecordData.map((item, index) => ({
        ...item,
        serialNumber: index + 1,
      }));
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
          invoice_num,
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

  // %%%%%%%%%%%%%%% AVIALABLE ROOM API HANDLE DATA %%%%%%%%%%%%%%

  const [EditBookingData, setEditBookingData] = useState([]);
  const [EditModelOpen, setEditModelOpen] = useState(false);
  const handleEditModelOpen = (data) => {
    setEditModelOpen(true);
    setEditBookingData(data);
  };

  const handleEditModelClose = () => {
    setEditModelOpen(false);
  };

  const HandleBookingCancel = async (values) => {
    try {
      const { id } = values;
      MySwal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Yes, Cancel it!",
        confirmButtonColor: "#28a745",
        cancelButtonColor: "#dc3545",
        cancelButtonText: "No!",
      }).then(async (result) => {
        if (result.isConfirmed) {
          let controller = new AbortController();
          await dispatch(
            CancelBookApi({ Token, id, signal: controller.signal })
          );
          await dispatch(
            GetAllBookingRecord({ Token, signal: controller.signal })
          );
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
      // let data = filterDate;
    } catch (error) {
      return error;
    }
  };

  const HandleBookingStatusPaid = async (values) => {
    try {
      const { id } = values;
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
          await dispatch(GetAllBookingRecord({ Token }));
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
          await dispatch(GetAllBookingRecord({ Token }));
        }
      });
    } catch (error) {
      return error;
    }
  };

  const HandleBookingStatusComplete = async (values) => {
    try {
      const { id } = values;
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
          await dispatch(GetAllBookingRecord({ Token }));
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

  const HandleCancelInvoice = async (values) => {
    try {
      const { id } = values;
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
          await dispatch(GetAllBookingRecord({ Token }));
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

  const [UserData, setUserData] = useState({});
  const [roomServiceData, setRoomServiceData] = useState({});

  const handleRowClick = ({ guests, roomservicemaster }) => {
    setUserData(guests);
    setRoomServiceData(roomservicemaster);
  };

  const [submenuopen, setsubmenuopen] = useState(null);

  const handlesubmenuOPen = ({ id, guests, roomservicemaster }) => {
    setsubmenuopen((previous) => (previous === id ? null : id));
    sethandlegridrow((previos) => !previos);
    handleRowClick({ guests, roomservicemaster });
  };

  const columnsRooms = useMemo(
    () => [
      {
        field: "#",
        headerName: "#",
        width: 20,
        visible: true,
        headerAlign: "center",
        align: "center",
        renderCell: (param) => (
          // <div>{new Date(param.row.check_in).toLocaleDateString()}</div>
          <div>
            <Tooltip title={"See More"} placement="left" arrow>
              <IconButton
                aria-label="expand row"
                size="small"
                sx={{
                  "&:hover": {
                    background: "#f1f2f3b4",
                  },
                }}
                onClick={() =>
                  handlesubmenuOPen({
                    id: param.row?.id,
                    guests: param.row?.guests,
                    roomservicemaster: param.row?.roomservicemaster,
                  })
                }
              >
                <ViewListIcon sx={{ fontSize: "1.7rem" }} />
              </IconButton>
            </Tooltip>
          </div>
        ),
      },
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
            <NavLink
              to={`/room-invoice/${param.row?.id}`}
              // style={{ textDecoration: "none", color: "#333" }}
            >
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

      {
        field: "booking_date",
        headerName: "Booking Date",
        width: 150,
        headerAlign: "center",
        align: "center",
        visible: true,
        renderCell: (param) => (
          // <div>{new Date(param.row.check_in).toLocaleDateString()}</div>
          <div>
            {dayjs(new Date(param.row?.booking_date)).format(
              "DD/MM/YYYY hh:mm A"
            )}
          </div>
        ),
      },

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
        field: "check_in",
        headerName: "Check In",
        width: 150,
        headerAlign: "center",
        align: "center",
        visible: true,
        renderCell: (param) => (
          // <div>{new Date(param.row.check_in).toLocaleDateString()}</div>
          <div>
            {param.row?.check_in &&
              dayjs(new Date(param.row?.check_in)).format("DD/MM/YYYY hh:mm A")}
          </div>
        ),
      },

      // {
      //   field: "arrival_time",
      //   headerName: "Arrival Time",
      //   visible: true,
      //   width: 150,
      //   headerAlign: "center",
      //   align: "center",
      //   renderCell: (param) => {
      //     // <div>{new Date(param.row.check_in).toLocaleDateString()}</div>
      //     return (
      //       <div>
      //         {param.row?.arrival_time &&
      //           dayjs(new Date(param.row?.arrival_time)).format(
      //             "DD/MM/YYYY hh:mm A"
      //           )}
      //       </div>
      //     );
      //   },
      // },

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
          // <div>{new Date(param.row.check_in).toLocaleDateString()}</div>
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
          // <div>{new Date(param.row.check_in).toLocaleDateString()}</div>
          <div>
            {param.row?.cancel_date &&
              dayjs(new Date(param.row?.cancel_date)).format(
                "DD/MM/YYYY hh:mm A"
              )}
          </div>
        ),
      },

      {
        field: "Action",
        headerName: "Action",
        width: 200,
        headerAlign: "center",
        align: "center",
        visible: true,
        renderCell: (param) => (
          <div>
            {/* {item?.status === "BOOKED" && ( */}
            <Tooltip title={"Edit Booking"} placement="top" arrow>
              <span>
                <IconButton
                  sx={{
                    "&:hover": {
                      background: "#f1f2f3b4",
                    },
                  }}
                  onClick={() => {
                    handleEditModelOpen(param.row);
                  }}
                  // disabled={param.row?.status === "BOOKED" ? false : true}
                >
                  <BorderColorOutlinedIcon
                    sx={{
                      color: `${
                        // param.row?.status === "BOOKED" ? "#6d75eb" : "grey"
                        "#6d75eb"
                      }`,
                      fontSize: "1.7rem",
                    }}
                  />
                </IconButton>
              </span>
            </Tooltip>
            {/* )} */}
            {/* {!param.row?.arrival_time && param.row?.status === "BOOKED" && ( */}
            <Tooltip title={"Cancel Booking"} placement="top" arrow>
              <span>
                <IconButton
                  sx={{
                    "&:hover": {
                      background: "#f1f2f3b4",
                    },
                  }}
                  onClick={() => {
                    HandleBookingCancel(param.row);
                  }}
                  disabled={
                    !param.row?.arrival_time && param.row?.status === "BOOKED"
                      ? false
                      : true
                  }
                >
                  <EventBusyTwoToneIcon
                    sx={{
                      color: `${
                        !param.row?.arrival_time &&
                        param.row?.status === "BOOKED"
                          ? "#ff5757"
                          : "grey"
                      }`,
                      fontSize: "1.7rem",
                    }}
                  />
                </IconButton>
              </span>
            </Tooltip>
            {/* )} */}

            {/* {param.row?.payment_status !== "PAID" && ( */}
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
            {/* )} */}
            {/* <Button
            onClick={() => {
                HandleBookingCancel(param.row);
              }}
              variant="outlined"
              size="small"
              color="error"
            >
              Cancel Book
            </Button> */}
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
      const AvialableData = AllRoomRecord;
      setDataTableColumn(columnsRooms);
      setDataTablerow(AvialableData);
    } else if (filterid === 2) {
      // AvailabelRoom()
      const AvialableData = AllRoomRecord.filter(
        (room) => room.status === "COMPLETED"
      );
      setDataTableColumn(columnsRooms);
      setDataTablerow(AvialableData);
    } else if (filterid === 3) {
      // AvailabelRoom()
      const AvialableData = AllRoomRecord.filter(
        (room) => room.status === "BOOKED"
      );
      setDataTableColumn(columnsRooms);
      setDataTablerow(AvialableData);
    } else if (filterid === 4) {
      const BookedRoom = AllRoomRecord.filter(
        (room) => room.status === "CANCELLED"
      );
      setDataTableColumn(columnsRooms);
      setDataTablerow(BookedRoom);
    } else if (filterid === 5) {
      const BookedRoom = AllRoomRecord.filter(
        (room) => room.payment_status === "PAID"
      );
      setDataTableColumn(columnsRooms);
      setDataTablerow(BookedRoom);
    } else if (filterid === 6) {
      const BookedRoom = AllRoomRecord.filter(
        (room) => room.payment_status === "UNPAID"
      );
      setDataTableColumn(columnsRooms);
      setDataTablerow(BookedRoom);
    }
  }, [filterid, AllRoomRecord]);

  const handleToggleColumn = (field) => {
    setDataTableColumn((prevColumns) =>
      prevColumns.map((col) =>
        col.field === field ? { ...col, visible: !col.visible } : col
      )
    );
  };

  // const handleRowClick = () =>  sethandlegridrow((previous) => !previous);

  // Filter
  const FilterDropMenu = [
    { id: 1, name: "All" },
    { id: 2, name: "Completed" },
    { id: 3, name: "Booked" },
    { id: 4, name: "Cancel" },
    { id: 5, name: "Paid" },
    { id: 6, name: "Un-Paid" },
  ];

  const handleFilterMenuOpen = (event) =>
    setfilterMenuOPen(event.currentTarget);
  const handleFilterMenuClose = () => setfilterMenuOPen(null);

  const [DataTableDrawer, setDataTableDrawer] = useState(false);
  const handleDrawerOpen = () => setDataTableDrawer(true);
  const handleDrawerClose = () => setDataTableDrawer(false);

  const initialValues = {
    from: null,
    to: null,
    criteria: "",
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

  // const [UserData, setUserData] = useState({});
  // const [Roomdata, setRoomdata] = useState({});
  // const handleRowClick = (userdata) => {
  //   const {
  //     fullname,
  //     email,
  //     phone_number,
  //     address,
  //     document,
  //     created_at,
  //     document_images,
  //     persons,
  //   } = userdata;
  //   setUserData({
  //     Name: fullname,
  //     Email: email,
  //     "Mobile No": phone_number,
  //     Address: address,
  //     Documents: document,
  //     Image: images1,
  //     Document: document,
  //     "Document Images": document_images,
  //     Persons: persons,
  //     "Created Date": new Date(created_at).toDateString(),
  //   });
  //   sethandlegridrow((previos) => !previos);
  // };

  // const [otherdispalynone, setotherdispalynone] = useState(false);
  // const TabClose = () => {
  //   setotherdispalynone((previous) => !previous);
  //   sethandlegridrow((previos) => !previos);
  // };

  const keys_search = [
    "serialNumber",
    "invoice_num",
    "mainGuest.fullname",
    "mainGuest.phone_number",
    "mainGuest.address",
    "mainGuest.email",
    "booking_date",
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

  const [imgOpen, setImgOpen] = useState(false);
  const [imgUrl, setImgUrl] = useState(null);

  const handleImgOpen = (url) => {
    setImgOpen(true);
    setImgUrl(url);
  };

  return (
    <>
      <Box sx={{ padding: "20px", width: "100%" }}>
        <Stack
          direction={IsMobile ? "row" : "column"}
          justifyContent={"space-between"}
        >
          <Typography variant="h6">Booking record</Typography>
          <CollapsedBreadcrumbs data={BreadCrumbLink} />
        </Stack>
        <Grid container>
          <Grid item xs={12}>
            <Paper
              sx={{ padding: "10px", marginTop: "20px", borderRadius: "10px" }}
            >
              <Grid container>
                <Grid item lg={8} md={8} sm={12} xs={12} mt={IsMobile ? 0 : 2}>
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
                                dataWithSerialNumber: datawithSerialNumber,
                                setrecord: setAllRoomRecord,
                                keys_search,
                              });
                            }}
                            sx={{
                              bgcolor: "#dae1f3",
                              borderRadius: "10px",
                              // textAlign: "center",
                              width: "100%",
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
                              <MenuItem value={"booking_date"}>
                                BOOKING DATE
                              </MenuItem>
                              <MenuItem value={"check_in"}>CHECK IN</MenuItem>
                              <MenuItem value={"check_out"}>CHECK OUT</MenuItem>
                              <MenuItem value={"cancel_date"}>
                                CANCEL DATE
                              </MenuItem>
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
                  lg={4}
                  md={4}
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
                        background: "#EA82A6",
                        width: 35,
                        height: 35,
                        textAlign: "center",
                      }}
                    >
                      <Tooltip title="Filters">
                        <IconButton
                          onClick={(event) => {
                            handleFilterMenuOpen(event);
                          }}
                        >
                          <FilterListIcon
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
                        handleExcelConversion(ExcelCovertData);
                      }}
                    ></Avatar>
                  </Stack>
                </Grid>
              </Grid>
            </Paper>
          </Grid>
        </Grid>

        <Box sx={{ marginTop: "20px", paddingLeft: "10px" }}>
          <Grid container spacing={2}>
            {/* {otherdispalynone && (
              <Grid sm={12}>
                <Box
                  sx={{ display: "flex", justifyContent: "flex-end", mt: 2 }}
                >
                  <Button variant="contained" color="error" onClick={TabClose}>
                    Close
                  </Button>
                </Box>
              </Grid>
            )} */}

            <Grid item lg={handlegridrow ? 6 : 12} sm={12} mt={-3} xs={12}>
              <Paper sx={{ marginTop: "22px" }}>
                <DataTable columns={DataTableColumn} rows={DataTablerow} />
                {/* <BookingDropDownView
                  data={DataTablerow}
                  column={columnsRooms}
                  handleEditModelOpen={handleEditModelOpen}
                  HandleBookingStatusComplete={HandleBookingStatusComplete}
                  HandleBookingCancel={HandleBookingCancel}
                  HandleBookingStatusPaid={HandleBookingStatusPaid}
                  // HandleRoomServiceStatusPaid={HandleRoomServiceStatusPaid}
                  handleRowClick={handleRowClick}
                  setUserData={setUserData}
                /> */}
              </Paper>
            </Grid>

            <Grid item lg={handlegridrow ? 6 : 12} xs={handlegridrow || 12}>
              {handlegridrow && (
                <Paper sx={{ marginTop: "22px" }}>
                  <BasicTabs
                    data={UserData}
                    roomServiceData={roomServiceData}
                    tab={"booking"}
                    sethandlegridrow={sethandlegridrow}
                    handleImgOpen={handleImgOpen}
                  />
                </Paper>
              )}
            </Grid>
          </Grid>
        </Box>

        {filterMenuOPen && (
          <FilterMenu
            open={Boolean(filterMenuOPen)}
            anchorEl={filterMenuOPen}
            handleFilterMenuClose={handleFilterMenuClose}
            FilterDropMenu={FilterDropMenu}
            setfilterid={setfilterid}
          />
        )}

        {EditModelOpen && (
          <EditBookingModel
            EditData={EditBookingData}
            open={EditModelOpen}
            handleClose={handleEditModelClose}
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
          message={"Search has Initiated"}
        />

        <ImageViewer
          imgOpen={imgOpen}
          setImgOpen={setImgOpen}
          imgUrl={imgUrl}
          tab={"guest"}
        />
      </Box>
    </>
  );
};
export default Bookingrecord;
