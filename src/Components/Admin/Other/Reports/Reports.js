import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Box,
  Grid,
  Paper,
  Stack,
  TextField,
  Typography,
  Button,
  Avatar,
  useMediaQuery,
  Autocomplete,
  ButtonGroup,
  Popper,
  Grow,
  ClickAwayListener,
  MenuList,
  MenuItem,
} from "@mui/material";
import { AutoComplete as BaseAutoComplete } from "primereact/autocomplete";
import DataTable from "../../../DataTable";
import { LazyLoadImage } from "react-lazy-load-image-component";
import "react-lazy-load-image-component/src/effects/blur.css";
import CollapsedBreadcrumbs from "../../Include/Breadcrumb";
import ExcellIcon from "../../../../Assets/img/Exellicon.png";
import SwipableDrawer from "../../Include/SwipableDrawer";
import dayjs from "dayjs";
import handleFilter from "../../../Searching";
import Reportsfilter from "./Filter_Swipable_Drawer";
import { DateTimePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import handleExcelConversion from "./ExcellsFormat";
import DropDownDataTable from "./DropDownDataTable";
import Cookies from "js-cookie";
import { useDispatch, useSelector } from "react-redux";
import {
  GetAllBookedRoomReport,
  GetAllFoodReport,
  GetAllRoomCancelReport,
  GetAllUserReport,
  PostFoodOrderReport,
  PostBookedRoomDateAPI,
  PostCancelRoomDateAPI,
  PostUserReportWithHistory,
} from "../../../../store/Slice/ReportSlice/ReportSlice";
import { useFormik } from "formik";
import placeholderImage from "../../../../Assets/img/room-placeholder.webp";
import GuestDropDownTable from "./GuestDropDownTable";
import { CustomSnackBar } from "../../../../Model/Model";
import { NavLink } from "react-router-dom";
import ImageViewer from "../../Include/ImageViewer";
import {
  GetAllGuestData,
  GetGuestDataForDropdown,
} from "../../../../store/Slice/GuestSlice/GuestDataTableSlice";
import { color } from "echarts";
const BreadCrumbLink = [
  { id: 1, name: "Home", link: "/" },
  { id: 2, name: "Reports", link: "/reports" },
];

const numberInputOnWheelPreventChange = (e) => {
  // Prevent the input value change
  e.target.blur();

  // Refocus immediately, on the next tick (after the current function is done)
  setTimeout(() => {
    e.target.focus();
  }, 0);
};

const Reports = () => {
  const Token = Cookies.get("Token");
  const dispatch = useDispatch();
  const IsMobile = useMediaQuery("(min-width:900px)");
  const { BookedRoomReport, CancelRoomReport, FoodReport, UserReport } =
    useSelector((state) => state.ReportStore);
  const { GuestDatatableData } = useSelector((state) => state.UserStore);
  const [toastOpen, setToastOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  useEffect(() => {
    const FetchData = async () => {
      try {
        await dispatch(GetGuestDataForDropdown({ Token }));
      } catch (error) {
        console.error("error", error);
        return error;
      }
    };
    FetchData();
  }, [dispatch, Token]);
  // const [handlegridrow, sethandlegridrow] = useState(null);

  const columnsBookedRooms = [
    {
      field: "serialNumber",
      headerName: "Sr.No",
      width: 0,
      headerAlign: "center",
      align: "center",
      visible: true,
    },

    // {
    //   field: "SingleImages",
    //   headerName: "Image",
    //   align: "center",
    //   headerAlign: "center",
    //   visible: true,
    //   renderCell: (param) => {
    //     const image =
    //       param.row && param.row?.room && param.row?.room?.images
    //         ? `${process.env.REACT_APP_API_URL}/uploads/rooms/${
    //             param.row?.room?.images.split(",")[0]
    //           }`
    //         : placeholderImage;

    //     return (
    //       <LazyLoadImage
    //         effect="blur"
    // loading="lazy"
    //         // onClick={handleRowClick}
    //         src={image}
    //         style={{
    //           height: "40px",
    //           width: "70px",
    //           borderRadius: "10px",
    //           cursor: "pointer",
    //           marginBottom: "10px",
    //           marginTop: "5px",
    //         }}
    //       />
    //     );
    //   },
    // },

    {
      field: "invoice_num",
      headerName: "Invoice No",
      width: 125,
      headerAlign: "center",
      visible: true,
      align: "center",
      renderCell: (param) => {
        return (
          <NavLink to={`/room-invoice/${param.row?.id}`}>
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
              onClick={() => {}}
            >
              {param?.row?.invoice_num}
            </Typography>
          </NavLink>
        );
      },
    },
    {
      field: "BookingData",
      headerName: "Booking Date",
      width: 150,
      headerAlign: "center",
      visible: true,
      align: "center",
      renderCell: (param) => {
        const BookingDate = param.row?.booking_date
          ? dayjs(new Date(param.row?.booking_date)).format(
              "DD/MM/YYYY hh:mm A"
            )
          : "";
        return <div>{BookingDate}</div>;
      },
    },

    {
      field: "Name",
      headerName: "Name",
      width: 100,
      headerAlign: "center",
      visible: true,
      align: "center",
      renderCell: (param) => {
        const name =
          param.row && param.row?.guest && param.row?.guest?.fullname
            ? param.row?.guest?.fullname
            : "";
        return <div>{name}</div>;
      },
    },

    {
      field: "email",
      headerName: "Email",
      width: 100,
      headerAlign: "center",
      visible: true,
      align: "center",
      renderCell: (param) => {
        const Email =
          param.row && param.row?.guest && param.row?.guest?.email
            ? param.row?.guest?.email
            : "";
        return <div>{Email}</div>;
      },
    },
    {
      field: "Mobile",
      headerName: "Mobile",
      width: 150,
      headerAlign: "center",
      visible: true,
      align: "center",
      renderCell: (param) => {
        const Mobile =
          param.row && param.row?.guest && param.row?.guest?.phone_number
            ? param.row?.guest?.phone_number
            : "";
        return <div>{Mobile}</div>;
      },
    },

    {
      field: "title",
      headerName: "Title",
      width: 130,
      headerAlign: "center",
      visible: true,
      align: "center",
      renderCell: (param) => {
        const roomno =
          param.row && param.row?.room && param.row?.room?.title
            ? param.row?.room?.title
            : "";

        return <div variant="h6">{roomno}</div>;
      },
    },
    {
      field: "Price",
      headerName: "Price",
      width: 100,
      headerAlign: "center",
      visible: true,
      align: "center",
      renderCell: (param) => {
        const Price =
          param.row && param.row?.room && param.row?.room?.perdayprice
            ? param.row?.room?.perdayprice
            : "";

        return <div variant="h6">₹ {Price}</div>;
      },
    },
    {
      field: "check_in",
      headerName: "Check IN",
      visible: true,
      align: "center",
      headerAlign: "center",
      width: 190,
      renderCell: (param) =>
        param.row?.check_in ? (
          <div>
            {dayjs(new Date(param.row?.check_in)).format("DD/MM/YYYY hh:mm A")}
          </div>
        ) : null,
    },

    {
      field: "check_out",
      headerName: "Check out",
      visible: true,
      align: "center",
      headerAlign: "center",
      width: 190,
      renderCell: (param) =>
        // <div>{new Date(param.row.check_in).toLocaleDateString()}</div>
        param.row?.check_in ? (
          <div>
            {dayjs(new Date(param.row?.check_out)).format("DD/MM/YYYY hh:mm A")}
          </div>
        ) : null,
    },

    {
      field: "cgst",
      headerName: "CGST",
      width: 80,
      headerAlign: "center",
      visible: true,
      align: "center",
    },

    {
      field: "sgst",
      headerName: "SGST",
      width: 80,
      headerAlign: "center",
      visible: true,
      align: "center",
    },

    {
      field: "igst",
      headerName: "igst",
      width: 80,
      headerAlign: "center",
      visible: true,
      align: "center",
    },

    {
      field: "taxable_price",
      headerName: "Taxable Price",
      width: 80,
      headerAlign: "center",
      visible: true,
      align: "center",
    },

    {
      field: "total_days",
      headerName: "Total Days",
      width: 80,
      headerAlign: "center",
      visible: true,
      align: "center",
    },

    {
      field: "discount",
      headerName: "Discount",
      width: 140,
      headerAlign: "center",
      visible: true,
      align: "center",
    },

    {
      field: "adv_payment",
      headerName: "Advance Payment",
      width: 140,
      headerAlign: "center",
      visible: true,
      align: "center",
    },
    {
      field: "payment_type",
      headerName: "Payment Type",
      width: 120,
      headerAlign: "center",
      visible: true,
      align: "center",
    },

    {
      field: "total_price",
      headerName: "Total Price",
      width: 80,
      headerAlign: "center",
      visible: true,
      align: "center",
    },

    {
      field: "payment_status",
      headerName: "Payment Status",
      width: 140,
      headerAlign: "center",
      visible: true,
      align: "center",
      renderCell: (param) => {
        const Pstatus = param.row?.payment_status;
        return (
          <Typography variant="subtitle">
            {Pstatus === "PAID" && (
              <Button variant="outlined" size="small" color="success">
                {Pstatus}
              </Button>
            )}
            {Pstatus === "PARTIAL" && (
              <Button variant="outlined" size="small" color="info">
                {Pstatus}
              </Button>
            )}

            {Pstatus === "UNPAID" && (
              <Button variant="outlined" color="error" size="small">
                {Pstatus}
              </Button>
            )}
          </Typography>
        );
      },
    },

    {
      field: "status",
      headerName: "Status",
      // width:"300px",
      headerAlign: "center",
      visible: true,
      renderCell: (param) => {
        const status = param.row?.status;
        return (
          <Typography variant="subtitle">
            {status === "BOOKED" && (
              <Button variant="outlined" size="small" color="success">
                {status}
              </Button>
            )}
            {status === "COMPLETED" && (
              <Button variant="outlined" size="small" color="warning">
                {status}
              </Button>
            )}
            {status === "CANCELLED" && (
              <Button variant="outlined" size="small" color="error">
                {status}
              </Button>
            )}
          </Typography>
        );
      },
    },
  ];

  // const [columnsCancelRooms, setcolumnsCancelRooms] = useState([
  //   {
  //     field: "serialNumber",
  //     headerName: "Sr.No.",
  //     width: 0,
  //     headerAlign: "center",
  //     align: "center",
  //     visible: true,
  //   },
  //   {
  //     field: "BookingData",
  //     headerName: "Booking Date",
  //     width: 100,
  //     headerAlign: "center",
  //     visible: true,
  //     align: "center",
  //     renderCell: (param) => {
  //       const BookingDate = param.row?.booking_date
  //         ? new Date(param.row?.booking_date).toLocaleDateString()
  //         : "";
  //       return <div>{BookingDate}</div>;
  //     },
  //   },
  //   {
  //     field: "SingleImages",
  //     headerName: "Images",
  //     align: "center",
  //     headerAlign: "center",
  //     visible: true,
  //     renderCell: (param) => {
  //       const image =
  //         param.row && param.row?.room && param.row?.room?.images
  //           ? `${process.env.REACT_APP_API_URL}/uploads/rooms/${
  //               param.row?.room?.images.split(",")[0]
  //             }`
  //           : placeholderImage;
  //       return (
  //         <LazyLoadImage
  //           effect="blur"
  // loading="lazy"
  //           onClick={handleRowClick}
  //           src={image}
  //           style={{
  //             height: "40px",
  //             width: "70px",
  //             borderRadius: "10px",
  //             cursor: "pointer",
  //             marginBottom: "10px",
  //             marginTop: "5px",
  //           }}
  //         />
  //       );
  //     },
  //   },
  //   {
  //     field: "Room_No",
  //     headerName: "Room No",
  //     width: 100,
  //     headerAlign: "center",
  //     visible: true,
  //     align: "center",
  //     renderCell: (param) => {
  //       const roomno =
  //         param.row && param.row?.room && param.row?.room?.title
  //           ? param.row?.room?.title
  //           : "";

  //       return (
  //         <div variant="h6" onClick={handleRowClick}>
  //           {roomno}
  //         </div>
  //       );
  //     },
  //   },
  //   {
  //     field: "Price",
  //     headerName: "Price",
  //     width: 60,
  //     headerAlign: "center",
  //     visible: true,
  //     align: "center",
  //     renderCell: (param) => {
  //       const Price =
  //         param.row && param.row?.room && param.row?.room?.perdayprice
  //           ? param.row?.room?.perdayprice
  //           : "";

  //       return (
  //         <div variant="h6" onClick={handleRowClick}>
  //           ₹ {Price}
  //         </div>
  //       );
  //     },
  //   },
  //   {
  //     field: "floor_No",
  //     headerName: "Floor No",
  //     width: 60,
  //     headerAlign: "center",
  //     visible: true,
  //     align: "center",
  //     renderCell: (param) => {
  //       const Floor =
  //         param.row && param.row?.room && param.row?.room?.floor_no
  //           ? param.row?.room?.floor_no
  //           : "";

  //       return (
  //         <div variant="h6" onClick={handleRowClick}>
  //           {Floor}
  //         </div>
  //       );
  //     },
  //   },

  //   {
  //     field: "checkIn",
  //     headerName: "Check In Date",
  //     width: 100,
  //     headerAlign: "center",
  //     visible: true,
  //     align: "center",
  //     renderCell: (param) => {
  //       const CheckIn = param.row?.check_in
  //         ? new Date(param.row?.check_in).toLocaleDateString()
  //         : "";
  //       return <div>{CheckIn}</div>;
  //     },
  //   },
  //   {
  //     field: "checkOut",
  //     headerName: "Check Out Date",
  //     width: 100,
  //     headerAlign: "center",
  //     visible: true,
  //     align: "center",
  //     renderCell: (param) => {
  //       const CheckOUT = param.row?.check_out
  //         ? new Date(param.row?.check_out).toLocaleDateString()
  //         : "";
  //       return <div>{CheckOUT}</div>;
  //     },
  //   },
  //   {
  //     field: "status",
  //     headerName: "Status",
  //     // width:"300px",
  //     headerAlign: "center",
  //     visible: true,
  //     renderCell: (param) => (
  //       <Button variant="outlined" color="error" size="small">
  //         {param.row?.status}
  //       </Button>
  //     ),
  //   },
  //   {
  //     field: "adv_payment",
  //     headerName: "Advance Payment",
  //     width: 120,
  //     headerAlign: "center",
  //     visible: true,
  //     align: "center",
  //   },
  //   {
  //     field: "cgst",
  //     headerName: "CGST",
  //     width: 80,
  //     headerAlign: "center",
  //     visible: true,
  //     align: "center",
  //   },
  //   {
  //     field: "sgst",
  //     headerName: "SGST",
  //     width: 80,
  //     headerAlign: "center",
  //     visible: true,
  //     align: "center",
  //   },
  //   {
  //     field: "igst",
  //     headerName: "igst",
  //     width: 80,
  //     headerAlign: "center",
  //     visible: true,
  //     align: "center",
  //   },

  //   {
  //     field: "payment_status",
  //     headerName: "Payment Status",
  //     width: 100,
  //     headerAlign: "center",
  //     visible: true,
  //     align: "center",
  //   },

  //   {
  //     field: "payment_type",
  //     headerName: "Payment Type",
  //     width: 80,
  //     headerAlign: "center",
  //     visible: true,
  //     align: "center",
  //   },

  //   {
  //     field: "taxable_price",
  //     headerName: "Taxable Price",
  //     width: 80,
  //     headerAlign: "center",
  //     visible: true,
  //     align: "center",
  //   },

  //   {
  //     field: "total_days",
  //     headerName: "Total Days",
  //     width: 80,
  //     headerAlign: "center",
  //     visible: true,
  //     align: "center",
  //   },

  //   {
  //     field: "total_price",
  //     headerName: "Total Price",
  //     width: 80,
  //     headerAlign: "center",
  //     visible: true,
  //     align: "center",
  //   },

  //   {
  //     field: "name",
  //     headerName: "Name",
  //     width: 100,
  //     headerAlign: "center",
  //     visible: true,
  //     align: "center",
  //     renderCell: (param) => {
  //       const name =
  //         param.row && param.row?.guest && param.row?.guest?.fullname
  //           ? param.row?.guest?.fullname
  //           : "";
  //       return <div>{name}</div>;
  //     },
  //   },
  //   {
  //     field: "email",
  //     headerName: "Email",
  //     width: 100,
  //     headerAlign: "center",
  //     visible: true,
  //     align: "center",
  //     renderCell: (param) => {
  //       const Email =
  //         param.row && param.row?.guest && param.row?.guest?.email
  //           ? param.row?.guest?.email
  //           : "";
  //       return <div>{Email}</div>;
  //     },
  //   },
  //   {
  //     field: "Mobile",
  //     headerName: "Mobile",
  //     width: 150,
  //     headerAlign: "center",
  //     visible: true,
  //     align: "center",
  //     renderCell: (param) => {
  //       const Mobile =
  //         param.row && param.row?.guest && param.row?.guest?.phone_number
  //           ? param.row?.guest?.phone_number
  //           : "";
  //       return <div>{Mobile}</div>;
  //     },
  //   },
  // ]);

  const columnsUser = [
    {
      field: "#",
      headerName: "#",
      width: "25px",
      headerAlign: "center",
      align: "center",
      visible: true,
    },
    {
      field: "serialNumber",
      headerName: "Sr.No.",
      width: "40px",
      headerAlign: "center",
      align: "center",
      visible: true,
    },
    {
      field: "created_at",
      headerName: "Date",
      visible: true,
      align: "center",
      headerAlign: "center",
      width: "70px",
      renderCell: (param) => (
        // <div>{new Date(param.row.check_in).toLocaleDateString()}</div>
        <div>
          {dayjs(new Date(param.row?.created_at)).format("DD/MM/YYYY hh:mm A")}
        </div>
      ),
    },
    {
      field: "fullname",
      headerName: "Full Name",
      width: "120px",
      headerAlign: "center",
      align: "center",
      visible: true,
      renderCell: (param) => <div>{param.row?.fullname}</div>,
    },
    {
      field: "phone_number",
      headerName: "Mobile",
      width: "70px",
      headerAlign: "center",
      align: "center",
      visible: true,
    },
    {
      field: "address",
      headerName: "Address",
      width: "105px",
      headerAlign: "center",
      align: "center",
      visible: true,
    },
    {
      field: "email",
      headerName: "Email",
      width: "155px",
      headerAlign: "center",
      align: "center",
      visible: true,
    },
    {
      field: "document",
      headerName: "Document",
      width: "90px",
      headerAlign: "center",
      align: "center",
      visible: true,
    },
  ];

  // const handleRowClick = () => sethandlegridrow((previous) => !previous);

  // const [BillingModelStatus, setBillingModelStatus] = useState(false);
  // const handleBillingModelOpen = () => {
  //   setBillingModelStatus(true);
  // };

  // const handleBillingModelClose = () => setBillingModelStatus(false);

  const [Swipeopen, setSwipeopen] = useState(false);
  const [ReportSwipeopen, setReportSwipeopen] = useState(false);
  const HandleSwipeOpen = () => setSwipeopen(true);
  const HandleSwipeClose = () => setSwipeopen(false);

  const HandleReportSwipeOpen = () => setReportSwipeopen(true);
  const HandleReportSwipeClose = () => setReportSwipeopen(false);

  const ReportColumns = [
    { id: 1, name: "Booked Rooms", visible: false },
    { id: 3, name: "Room Cancel", visible: false },
    { id: 6, name: "Food Order Report", visible: false },
    { id: 5, name: "User", visible: false },
    // { id: 6, name: "All Booking ", visible: false },
  ];

  const [selectedReport, setSelectedReport] = useState(1);

  useEffect(() => {
    const FetchaBookedRoomData = async () => {
      try {
        await dispatch(GetAllBookedRoomReport({ Token }));
      } catch (error) {
        console.error("error", error);
        return error;
      }
    };

    const FetchaCancelRoomData = async () => {
      try {
        await dispatch(GetAllRoomCancelReport({ Token }));
      } catch (error) {
        console.error("error", error);
        return error;
      }
    };

    const FetchaFoodReport = async () => {
      try {
        await dispatch(GetAllFoodReport({ Token }));
      } catch (error) {
        console.error("error", error);
        return error;
      }
    };

    const FetchaUserReport = async () => {
      try {
        await dispatch(GetAllUserReport({ Token }));
      } catch (error) {
        console.error("error", error);
        return error;
      }
    };

    if (selectedReport === 1) {
      FetchaBookedRoomData();
    } else if (selectedReport === 3) {
      FetchaCancelRoomData();
    } else if (selectedReport === 6) {
      FetchaFoodReport();
    } else if (selectedReport === 5) {
      FetchaUserReport();
    }
  }, [selectedReport, dispatch, Token, selectedReport]);

  const [BookedRoomRecord, setBookedRoomRecord] = useState([]);
  const [CancelRoomRecord, setCancelRoomRecord] = useState([]);
  const [FoodRoomRecord, setFoodRoomRecord] = useState([]);
  const [UserRecord, setUserRecord] = useState([]);
  const [record, setRecord] = useState([]);

  const datawithSerialNumberBookedRoomReport = useMemo(() => {
    if (BookedRoomReport?.length === 0) {
      return [];
    }
    return BookedRoomReport.map((item, index) => ({
      ...item,
      serialNumber: index + 1,
    }));
  }, [BookedRoomReport]);

  useEffect(() => {
    setBookedRoomRecord(datawithSerialNumberBookedRoomReport);
  }, [datawithSerialNumberBookedRoomReport]);

  // Cancel Report Data Handle
  const datawithSerialNumberCancelRoomReport = useMemo(() => {
    if (CancelRoomReport?.length === 0) {
      return [];
    }
    return CancelRoomReport.map((item, index) => ({
      ...item,
      serialNumber: index + 1,
    }));
  }, [CancelRoomReport]);

  useEffect(() => {
    setCancelRoomRecord(datawithSerialNumberCancelRoomReport);
  }, [selectedReport, datawithSerialNumberCancelRoomReport]);

  const datawithSerialNumberfoodReport = useMemo(() => {
    if (FoodReport?.length === 0) {
      return [];
    }
    return FoodReport.map((item, index) => ({
      ...item,
      serialNumber: index + 1,
    }));
  }, [FoodReport]);

  useEffect(() => {
    setFoodRoomRecord(datawithSerialNumberfoodReport);
  }, [datawithSerialNumberfoodReport, selectedReport]);

  const datawithSerialNumberUserReport = useMemo(() => {
    if (UserReport?.length === 0) {
      return [];
    }
    return UserReport.map((item, index) => ({
      ...item,
      serialNumber: index + 1,
    }));
  }, [UserReport, selectedReport]);

  useEffect(() => {
    setUserRecord(datawithSerialNumberUserReport);
  }, [UserReport, selectedReport]);

  const handleToggleReport = (reportId) => setSelectedReport(reportId);
  const [DataTableColumn, setDataTableColumn] = useState([]);
  const [DataTablerow, setDataTablerow] = useState([]);
  const [filterstatus, setfilterstatus] = useState(true);
  const [userfilterstatus, usersetfilterstatus] = useState(true);

  useEffect(() => {
    if (selectedReport === 1) {
      setDataTableColumn(columnsBookedRooms);
      setDataTablerow(BookedRoomRecord);
      // setDataTablerow(rowsBooksRooms);
    }

    if (!userfilterstatus) {
      setDataTableColumn(columnsUser);
      setDataTablerow(UserRecord);
      // setDataTablerow(rowsUser);
    }
  }, [
    selectedReport,
    UserRecord,
    CancelRoomRecord,
    FoodRoomRecord,
    BookedRoomRecord,
    userfilterstatus,
  ]);

  const handleToggleColumn = (field) => {
    setDataTableColumn((prevColumns) =>
      prevColumns.map((col) =>
        col.field === field ? { ...col, visible: !col.visible } : col
      )
    );
  };

  const initialValues = {
    from: null,
    to: null,
    id: null,
    phone_number: "",
  };
  const [buttonClicked, setButtonClicked] = useState("bookedRoom");

  const {
    values,
    setFieldValue,
    handleBlur,
    handleChange,
    errors,
    touched,
    setFieldError,
    handleSubmit,
  } = useFormik({
    initialValues,
    onSubmit: async (values) => {
      let { from, to, id, phone_number } = values;
      values = { from, to, id, phone_number };
      try {
        switch (buttonClicked) {
          case "bookedRoom":
            await dispatch(PostBookedRoomDateAPI({ Token, values }));
            // setfilterstatus(false)
            setfilterstatus(true);
            usersetfilterstatus(true);
            setToastOpen(true);
            setToastMessage(`Searching for Booked Reservation`);
            break;
          case "cancelRoom":
            await dispatch(PostCancelRoomDateAPI({ Token, values }));
            // setfilterstatus(false)
            setfilterstatus(true);
            usersetfilterstatus(true);
            setToastOpen(true);
            setToastMessage(`Searching for Cancelled Reservation`);
            break;
          case "foodOrder":
            await dispatch(PostFoodOrderReport({ Token, values }));
            setfilterstatus(false);
            usersetfilterstatus(true);
            setToastOpen(true);
            setToastMessage(`Searching for Room services`);
            break;

          case "user":
            await dispatch(PostUserReportWithHistory({ Token, values }));
            setfilterstatus(false);
            usersetfilterstatus(true);
            setToastOpen(true);
            setToastMessage(`Searching for Guests`);
            // setfilterstatus(true);
            // usersetfilterstatus(false);
            break;
          default:
        }
      } catch (error) {
        console.error("error", error);
        return error;
      }
    },
  });

  const handleButtonClick = (buttonType) => {
    setButtonClicked(buttonType);
    handleSubmit();
  };

  const [imgOpen, setImgOpen] = useState(false);
  const [imgUrl, setImgUrl] = useState(null);

  const handleImgOpen = (url) => {
    setImgOpen(true);
    setImgUrl(url);
  };

  const handleNewUserCheck = (e, newValue) => {
    if (!newValue) {
      setFieldValue("id", null);
      setFieldValue("phone_number", null);
      return;
    }
    const phone = newValue.split(" - ")[0];
    const selectedUser = GuestDatatableData.find(
      (user) => user.phone_number === phone
    );
    if (selectedUser) {
      setFieldValue("id", selectedUser?.id || "");
      setFieldValue("phone_number", selectedUser?.phone_number || "");
    } else {
      setFieldValue("id", null);
      setFieldValue("phone_number", null);
    }
  };

  const [filteredPhones, setFilteredPhones] = useState(null);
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
  const customItemTemplate = (item) => {
    return (
      <div>
        <strong>{item.phone_number}</strong> - {item.fullname}
      </div>
    );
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
      setFieldValue("phone_number", e.value?.phone_number || "");
      setTimeout(() => {
        setFieldValue("id", e.value?.id || "");
      }, 250);
    } else {
      setFieldValue("phone_number", e.value);
      setTimeout(() => {
        setFieldValue("id", null);
      }, 250);
    }
  };

  const btnoptions = [
    {
      id: 0,
      title: "Complete Room Report",
      onClick: "bookedRoom",
      color: "info",
    },
    {
      id: 1,
      title: "Cancelled Room Report",
      onClick: "cancelRoom",
      color: "error",
    },
    // {
    //   id: 2,
    //   title: "Room Service Report",
    //   onClick: "foodOrder",
    //   color: "secondary",
    // },
    {
      id: 2,
      title: "Guest History Report",
      onClick: "user",
      color: "success",
    },
  ];
  const [open, setOpen] = useState(false);
  const anchorRef = useRef(null);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const handleMenuItemClick = (event, index) => {
    setSelectedIndex(index);
    setOpen(false);
  };

  const handleToggle = () => {
    setOpen((prevOpen) => !prevOpen);
  };

  const handleClose = (event) => {
    if (anchorRef.current && anchorRef.current.contains(event.target)) {
      return;
    }

    setOpen(false);
  };

  const [searchConfig, setSearchConfig] = useState({});

  useEffect(() => {
    let config = {
      dataWithSerialNumber: DataTablerow,
      setrecord: setRecord,
      keys_search: [
        "invoice_num",
        "check_in",
        "check_out",
        "booking_date",
        "guest.email",
        "guest.phone_number",
        "guest.fullname",
        "room.title",
        "perdayprice",
        "cgst",
        "sgst",
        "igst",
        "taxable_price",
        "total_price",
        "discount",
        "adv_payment",
        "payment_type",
        "payment_status",
        "status",
      ],
    };

    setSearchConfig(config);
    setRecord(DataTablerow);

    switch (buttonClicked) {
      case "bookedRoom":
        setSearchConfig(config);
        break;

      case "cancelRoom":
        setSearchConfig(config);

        break;

      case "foodOrder":
        config.keys_search = [
          "check_in",
          "check_out",
          "order_date",
          "fullname",
          "phone_number",
          "concession",
          "invoice_num",
          "payment_status",
          "sub_total",
          "total",
        ];
        setSearchConfig(config);

        break;

      case "user":
        config = {
          dataWithSerialNumber: UserRecord,
          setrecord: setRecord,
          keys_search: [
            "created_at",
            "email",
            "fullname",
            "phone_number",
            "address",
            "document",
            "gender",
            "nationality",
            "sub_total",
            "total",
          ],
        };
        setRecord(UserRecord);
        setSearchConfig(config);
        break;

      default:
        break;
    }
  }, [buttonClicked, DataTablerow, UserRecord]);

  return (
    <>
      <Box sx={{ padding: "20px", width: "100%" }}>
        <Stack
          direction={IsMobile ? "row" : "column"}
          justifyContent={"space-between"}
        >
          <Typography variant="h6">Reports</Typography>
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
                  lg={12}
                  md={12}
                  sm={12}
                  xs={12}
                  mt={IsMobile ? 0 : 2}
                >
                  <form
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
                              ...searchConfig,
                            });
                          }}
                          sx={{
                            bgcolor: "#dae1f3",
                            borderRadius: "10px",
                            // width: { xs: "100%", sm: "230px" },
                            "& fieldset": { border: "none" },
                          }}
                        />
                      </Stack>
                      <Stack direction={"column"} width={"100%"}>
                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                          <DateTimePicker
                            format="DD/MM/YYYY hh:mm A"
                            label="From"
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
                                setFieldError("from", "invalid date");
                                setFieldValue("from", null);
                                return;
                              }
                              const formattedDate = dayjs(value).toISOString();
                              setFieldValue("from", formattedDate);
                            }}
                            // renderInput={(params) => (
                            //   <TextField
                            //     {...params}
                            //     InputLabelProps={{
                            //       sx: {
                            //         top: "50%", // Start the label at 50% of the input height
                            //         transform: "translateY(-50%)", // Center the label by shifting it up 50% of its height
                            //         left: 0,
                            //         right: 0,
                            //         margin: "auto",
                            //         textAlign: "center",
                            //         position: "absolute",
                            //         width: "100%", // Ensure the label takes the full width of the input
                            //       },
                            //     }}
                            //     sx={{
                            //       flex: 1,
                            //       "& .MuiInputBase-root": {
                            //         height: "2.7rem",
                            //         display: "flex",
                            //         alignItems: "center", // Center the input text
                            //       },
                            //       "& .MuiInputLabel-root": {
                            //         height: "100%",
                            //         display: "flex",
                            //         justifyContent: "center",
                            //         alignItems: "center",
                            //       },
                            //     }}
                            //   />
                            // )}
                            onBlur={handleBlur}
                          />
                        </LocalizationProvider>
                      </Stack>
                      <Stack direction={"column"} width={"100%"}>
                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                          <DateTimePicker
                            label="To"
                            name="to"
                            format="DD/MM/YYYY hh:mm A"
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
                            value={values.to ? dayjs(values.to) : null}
                            onChange={(value) => {
                              const isValidDate = dayjs(value).isValid();
                              if (!isValidDate) {
                                setFieldError("tp", "invalid date");
                                setFieldValue("to", null);
                                return;
                              }
                              const formattedDate = dayjs(value).toISOString();
                              setFieldValue("to", formattedDate);
                            }}
                            renderInput={(params) => (
                              <TextField {...params} sx={{ flex: 1 }} />
                            )}
                            onBlur={handleBlur}
                          />
                        </LocalizationProvider>
                      </Stack>
                      <Stack direction={"column"} width={"100%"}>
                        {/* <Autocomplete
                          sx={{ width: "100%" }}
                          options={options}
                          getOptionLabel={(option) => option}
                          filterOptions={(options, { inputValue }) =>
                            options.filter((option) =>
                              option.startsWith(inputValue)
                            )
                          }
                          onChange={(e, newValue) => {
                            handleNewUserCheck(e, newValue);
                            handleChange(e);
                          }}
                          renderInput={(params) => (
                            <TextField
                              {...params}
                              label={<>Select Guest</>}
                              name="id"
                              type="text"
                              value={values.id || ""}
                              size="small"
                              onWheel={numberInputOnWheelPreventChange}
                              data-has-error={!!(touched.id && errors?.id)}
                              helperText={touched?.id && errors?.id}
                              error={Boolean(touched?.id && errors?.id)}
                            />
                          )}
                        /> */}
                        <BaseAutoComplete
                          placeholder="Select Guest"
                          field={`phone_number`}
                          invalid={
                            values.phone_number &&
                            values.phone_number.length !== 10
                          }
                          value={values.phone_number}
                          data-has-error={!!errors?.phone_number}
                          suggestions={filteredPhones}
                          completeMethod={handlePhoneSearch}
                          onChange={(e) => handleNewPhoneCheck(e)}
                          dropdown
                          dropdownMode="current"
                          panelFooterTemplate={panelPhoneFooterTemplate}
                          itemTemplate={customItemTemplate}
                        />
                      </Stack>
                      {values.from && values.to && (
                        <Stack direction={"column"} width={"100%"}>
                          {values.from && values.to && (
                            <Stack direction={"column"} width={"100%"}>
                              <ButtonGroup
                                variant="contained"
                                color={btnoptions[selectedIndex].color}
                                ref={anchorRef}
                              >
                                <Button
                                  fullWidth
                                  onClick={() =>
                                    handleButtonClick(
                                      btnoptions[selectedIndex].onClick
                                    )
                                  }
                                  sx={{ fontSize: "9px" }}
                                >
                                  {btnoptions[selectedIndex].title}
                                </Button>
                                <Button
                                  size="small"
                                  aria-controls={
                                    open ? "split-button-menu" : undefined
                                  }
                                  aria-expanded={open ? "true" : undefined}
                                  aria-label="select merge strategy"
                                  aria-haspopup="menu"
                                  onClick={handleToggle}
                                >
                                  <ArrowDropDownIcon />
                                </Button>
                              </ButtonGroup>

                              {/* Popper for the Dropdown */}
                              <Popper
                                placement={IsMobile ? "left-end" : "top-end"}
                                open={open}
                                anchorEl={anchorRef.current}
                                role={undefined}
                                transition
                                disablePortal
                              >
                                {({ TransitionProps, placement }) => (
                                  <Grow
                                    {...TransitionProps}
                                    style={{
                                      transformOrigin:
                                        placement === "bottom"
                                          ? "center top"
                                          : "center bottom",
                                    }}
                                  >
                                    <Paper>
                                      <ClickAwayListener
                                        onClickAway={handleClose}
                                      >
                                        <MenuList autoFocusItem>
                                          {btnoptions.map((option, index) => (
                                            <MenuItem
                                              key={option.id}
                                              selected={index === selectedIndex}
                                              onClick={(event) =>
                                                handleMenuItemClick(
                                                  event,
                                                  index
                                                )
                                              }
                                            >
                                              {option.title}
                                            </MenuItem>
                                          ))}
                                        </MenuList>
                                      </ClickAwayListener>
                                    </Paper>
                                  </Grow>
                                )}
                              </Popper>
                            </Stack>
                          )}
                        </Stack>
                      )}
                      <Avatar
                        src={ExcellIcon}
                        onClick={() => {
                          handleExcelConversion(DataTablerow);
                        }}
                      ></Avatar>
                    </Stack>
                  </form>
                </Grid>

                {/* <Grid item lg={2} md={2} sm={12} xs={12} mt={IsMobile ? 0 : 2}>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-around",
                      alignContent: "center",
                      alignItems: "center",
                    }}
                  >
                    {/* <Avatar sx={{ background: "#EB554A" }}>
                        <Tooltip title="Report Filteration">
                          <IconButton onClick={HandleReportSwipeOpen}>
                            <AssessmentIcon sx={{ color: "#fff" }} />
                          </IconButton>
                        </Tooltip>
                      </Avatar> 

                    <Avatar sx={{ background: "#6970E2" }}>
                      <Tooltip title="Table Edit">
                        <IconButton onClick={HandleSwipeOpen}>
                          <EditRoadOutlinedIcon sx={{ color: "#fff" }} />
                        </IconButton>
                      </Tooltip>
                    </Avatar>

                    <Avatar
                      src={ExcellIcon}
                      onClick={() => {
                        handleExcelConversion(DataTablerow);
                      }}
                    ></Avatar>
                  </Box>
                </Grid> */}
              </Grid>
            </Paper>
          </Grid>
        </Grid>

        <Box sx={{ marginTop: "40px", paddingLeft: "10px" }}>
          <Grid container spacing={3}>
            <Grid item lg={12} xs={12} mt={-3}>
              <Paper sx={{ overflow: "auto" }}>
                {buttonClicked === "foodOrder" ? (
                  <>
                    <DropDownDataTable data={record} />
                  </>
                ) : buttonClicked === "user" ? (
                  <>
                    <GuestDropDownTable
                      data={record}
                      handleImgOpen={handleImgOpen}
                      column={columnsUser}
                    />
                  </>
                ) : (
                  <>
                    <DataTable columns={DataTableColumn} rows={record} />
                  </>
                )}
              </Paper>
            </Grid>
          </Grid>
        </Box>

        {/* {BillingModelStatus && (
          <SlectBilling
            open={BillingModelStatus}
            handleClose={handleBillingModelClose}
          />
        )} */}

        <SwipableDrawer
          open={Swipeopen}
          close={HandleSwipeClose}
          columns={DataTableColumn}
          handleToggleColumn={handleToggleColumn}
        />

        <Reportsfilter
          open={ReportSwipeopen}
          close={HandleReportSwipeClose}
          columns={ReportColumns}
          handleToggleReport={handleToggleReport}
          selectedReport={selectedReport}
        />

        <CustomSnackBar
          open={toastOpen}
          setOpen={setToastOpen}
          message={toastMessage}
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
export default Reports;
