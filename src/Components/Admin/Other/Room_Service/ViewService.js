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
  Avatar,
  Pagination,
  useMediaQuery,
  Button,
} from "@mui/material";
import ViewListIcon from "@mui/icons-material/ViewList";
import BorderColorOutlinedIcon from "@mui/icons-material/BorderColorOutlined";
import CreditScoreTwoToneIcon from "@mui/icons-material/CreditScoreTwoTone";
import "react-lazy-load-image-component/src/effects/blur.css";
import CollapsedBreadcrumbs from "../../Include/Breadcrumb";
import AddIcon from "@mui/icons-material/Add";
import ExcellIcon from "../../../../Assets/img/Exellicon.png";
import { data } from "../Rooms/Data/Data";
import { handleExcelDropdownConversion } from "../Reports/ExcellsFormat";
import DropDownView from "./DropDownView";
import Cookies from "js-cookie";
import { useDispatch, useSelector } from "react-redux";
import { GetRoomServiceApi } from "../../../../store/Slice/RoomServiceSlice/RoomServiceSlice";
import handleFilter from "../../../Searching";
import { OrderInvoicePayment_Status } from "../../../../store/Slice/BillingSlice/BillingSlice";
import { MySwal } from "../../../../Model/Alert/SuccessAlert";
import DataTable from "../../../DataTable";
import dayjs from "dayjs";
import BasicTabs from "../Rooms/Details/Room_User_Detail";
const BreadCrumbLink = [
  {
    id: 1,
    name: "Home",
    link: "/",
  },
  {
    id: 1,
    name: "Room Service",
    link: "/room-service",
  },
];

const ViewRoomService = () => {
  const Token = Cookies.get("Token");
  const dispatch = useDispatch();
  const { RoomServiceData } = useSelector((state) => state.RoomServiceStore);
  const [record, setrecord] = useState([]);
  const [handlegridrow, sethandlegridrow] = useState(null);
  const IsMobile = useMediaQuery("(min-width:900px)");

  useEffect(() => {
    const Fetchdata = async () => {
      try {
        await dispatch(GetRoomServiceApi({ Token }));
      } catch (error) {
        console.error("error", error);
        return error;
      }
    };

    Fetchdata();
  }, [dispatch, Token]);

  const datawithSerialNumber = useMemo(
    () =>
      RoomServiceData.map((item, index) => ({
        ...item,
        serialNumber: index + 1,
      })),
    [RoomServiceData]
  );

  useEffect(() => {
    setrecord(datawithSerialNumber);
  }, [datawithSerialNumber]);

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
                onClick={() => handlesubmenuOPen(param.row)}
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
              to={`/order-invoice/${param.row?.id}`}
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
        field: "order_date",
        headerName: "Order Date",
        width: 150,
        headerAlign: "center",
        align: "center",
        visible: true,
        renderCell: (param) => (
          // <div>{new Date(param.row.check_in).toLocaleDateString()}</div>
          <div>
            {dayjs(new Date(param.row?.order_date)).format(
              "DD/MM/YYYY"
            )}
          </div>
        ),
      },
      {
        field: "fullname",
        headerName: "Name",
        headerAlign: "center",
        visible: true,
        renderCell: (param) => {
          let name = param.row?.fullname ? param.row?.fullname : "";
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
          let name = param.row?.phone_number ? param.row?.phone_number : "";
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
        width: 100,
        headerAlign: "center",
        align: "center",
        visible: true,
        renderCell: (param) => (
          // <div>{new Date(param.row.check_in).toLocaleDateString()}</div>
          <div>
            {dayjs(new Date(param.row?.check_in)).format(
              "DD/MM/YYYY"
            )}
          </div>
        ),
      },
      {
        field: "check_out",
        headerName: "Check Out",
        width: 100,
        headerAlign: "center",
        align: "center",
        visible: true,
        renderCell: (param) => (
          // <div>{new Date(param.row.check_in).toLocaleDateString()}</div>
          <div>
            {dayjs(new Date(param.row?.check_out)).format(
              "DD/MM/YYYY"
            )}
          </div>
        ),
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
        field: "payment_status",
        headerName: "Status",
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
            {param.row?.payment_status === "UNPAID" && (
              <Button variant="outlined" size="small" color="error">
                {param.row?.payment_status}
              </Button>
            )}
          </Typography>
        ),
      },
      {
        field: "Action",
        headerName: "Action",
        width: 100,
        headerAlign: "center",
        align: "center",
        visible: true,
        renderCell: (param) => (
          <div>
            <Tooltip title={"Edit Booking"} placement="top" arrow>
              <NavLink to={`/edit-service/${param.row?.id}`}>
                <span>
                  <IconButton
                    // disabled={
                    //   param.row?.payment_status !== "PAID" ? false : true
                    // }
                  >
                    <BorderColorOutlinedIcon
                      sx={{
                        color: `${
                          "#6d75eb"
                          // param.row?.payment_status !== "PAID"
                          //   ? "#6d75eb"
                          //   : "grey"
                        }`,
                      }}
                    />
                  </IconButton>
                </span>
              </NavLink>
            </Tooltip>
            <Tooltip title={"Mark as paid"} placement="top" arrow>
              <span>
                <IconButton
                  onClick={() => {
                    HandleRoomServiceStatusPaid(param.row);
                  }}
                  disabled={param.row?.payment_status !== "PAID" ? false : true}
                >
                  <CreditScoreTwoToneIcon
                    sx={{
                      color: `${
                        param.row?.payment_status !== "PAID"
                          ? "#34a853"
                          : "grey"
                      }`,
                    }}
                  />
                </IconButton>
              </span>
            </Tooltip>
            {/* <IconButton onClick={() => handleDelete(param.row?.id)}>
                          <DeleteOutlinedIcon sx={{ color: "#ff5757" }} />
                        </IconButton> */}
          </div>
        ),
      },
    ],
    []
  );
  const [submenuopen, setsubmenuopen] = useState(null);
  const [foodData, setFoodData] = useState({});

  const handleRowClick = (data) => {
    setFoodData(data);
  };

  const handlesubmenuOPen = (data) => {
    setsubmenuopen((previous) => (previous === data.id ? null : data.id));
    sethandlegridrow((previos) => !previos);
    handleRowClick(data.room_service_items);
  };

  // const [filterMenuOPen, setfilterMenuOPen] = useState(null);
  // const [filterid, setfilterid] = useState(0);

  // const handleToggleColumn = (field) => {
  //   setcolumnsBookedRooms((prevColumns) =>
  //     prevColumns.map(
  //       (col) => (col.field === field ? { ...col, visible: !col.visible } : col)
  //     )
  //   );
  // };

  const HandleRoomServiceStatusPaid = async (values) => {
    try {
      const { id } = values;
      MySwal.fire({
        title: "Are you sure?",
        text: "Once you generate the bill, payment status will be paid!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Yes, generate it!",
        confirmButtonColor: "#28a745",
        cancelButtonColor: "#dc3545",
        cancelButtonText: "No, cancel!",
      }).then(async (result) => {
        if (result.isConfirmed) {
          await dispatch(OrderInvoicePayment_Status({ Token, id }));
          await dispatch(GetRoomServiceApi({ Token }));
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

  // const rows = useMemo(() => {
  //   const today = moment();

  //   if (filterid === 1) {
  //     // Previous day data
  //     return record.filter((row) =>
  //       moment(row.order_date).isSame(today.clone().subtract(1, "day"), "day")
  //     );
  //   } else if (filterid === 3) {
  //     // Previous month data
  //     return record.filter((row) =>
  //       moment(row.order_date).isSame(
  //         today.clone().subtract(1, "month"),
  //         "month"
  //       )
  //     );
  //   } else if (filterid === 4) {
  //     // Previous year data
  //     return record.filter((row) =>
  //       moment(row.order_date).isSame(today.clone().subtract(1, "year"), "year")
  //     );
  //   } else if (filterid === 5) {
  //     // This week data
  //     return record.filter((row) =>
  //       moment(row.order_date).isBetween(
  //         today.clone().startOf("week"),
  //         today.clone().endOf("week")
  //       )
  //     );
  //   } else if (filterid === 6) {
  //     // This month data
  //     return record.filter((row) =>
  //       moment(row.order_date).isSame(today, "month")
  //     );
  //   } else {
  //     // Current day data (default)
  //     return record;
  //   }
  // }, [filterid, record]);

  // Filter
  // const FilterDropMenu = [
  //   { id: 1, name: "Previous Day" },
  //   { id: 3, name: "Previosu Month" },
  //   { id: 4, name: "previous Year" },
  // ];

  // const handleFilterMenuOpen = (event) =>
  //   setfilterMenuOPen(event.currentTarget);
  // const handleFilterMenuClose = () => setfilterMenuOPen(null);

  // const [Swipeopen, setSwipeopen] = useState(false);
  // const HandleSwipeOpen = () => setSwipeopen(true);
  // const HandleSwipeClose = () => setSwipeopen(false);

  // const [page, setpage] = useState(1);
  // const perPageItem = 5;

  // const count = Math.ceil(record.length / perPageItem);
  // const displayData = record.slice(
  //   (page - 1) * perPageItem,
  //   page * perPageItem
  // );
  // const handleChange = (e, value) => setpage(value);

  const keys_search = [
    "serialNumber",
    "invoice_num",
    "order_date",
    "fullname",
    "phone_number",
    "concession",
    "total",
    "payment_status",
  ];
  return (
    <>
      <Box sx={{ padding: "20px", width: "100%" }}>
        <Stack
          direction={IsMobile ? "row" : "column"}
          justifyContent={"space-between"}
        >
          <Typography variant="h6">Rooms Service</Typography>
          <CollapsedBreadcrumbs data={BreadCrumbLink} />
        </Stack>
        <Grid container>
          <Grid item xs={12}>
            <Paper
              sx={{ padding: "10px", marginTop: "20px", borderRadius: "10px" }}
            >
              <Grid container>
                <Grid item lg={9} md={9} sm={9} xs={12}>
                  <Stack
                    direction={IsMobile ? "row" : "column"}
                    gap={2}
                    sx={{
                      width: "100%",
                    }}
                  >
                    <Box>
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
                    </Box>
                    <Avatar
                      sx={{ background: "#EA82A6", width: 35, height: 35 }}
                    >
                      <Tooltip title="Add Room Service">
                        <NavLink to={"/add-service"}>
                          <IconButton>
                            <AddIcon
                              sx={{ color: "#fff", fontSize: "1.7rem" }}
                            />
                          </IconButton>
                        </NavLink>
                      </Tooltip>
                    </Avatar>
                    <Avatar
                      sx={{ width: 35, height: 35 }}
                      src={ExcellIcon}
                      onClick={() => {
                        handleExcelDropdownConversion(datawithSerialNumber);
                      }}
                    ></Avatar>
                  </Stack>
                </Grid>
              </Grid>
            </Paper>
          </Grid>
        </Grid>

        <Box sx={{ marginTop: "35px", paddingLeft: "10px" }}>
          <Grid container spacing={3}>
            <Grid
              item
              lg={handlegridrow ? 6 : 12}
              xs={handlegridrow || 12}
              mt={-3}
            >
              <Paper sx={{ width: "100%", marginTop: "22px" }}>
                <DataTable columns={columnsRooms} rows={record} />
                {/* <DropDownView
                  data={displayData}
                  HandleRoomServiceStatusPaid={HandleRoomServiceStatusPaid}
                /> */}
              </Paper>
            </Grid>
            <Grid
              item
              lg={handlegridrow ? 6 : 12}
              xs={handlegridrow || 12}
              pt={IsMobile ? 0 : 2}
            >
              {handlegridrow && (
                <Paper sx={{ marginTop: "22px" }}>
                  <BasicTabs
                    data={foodData}
                    tab={"food"}
                    sethandlegridrow={sethandlegridrow}
                  />
                </Paper>
              )}
            </Grid>
          </Grid>
        </Box>

        {/* {filterMenuOPen && (
          <FilterMenu
            open={Boolean(filterMenuOPen)}
            anchorEl={filterMenuOPen}
            handleFilterMenuClose={handleFilterMenuClose}
            FilterDropMenu={FilterDropMenu}
            setfilterid={setfilterid}
            sethandlegridrow={sethandlegridrow}
          />
        )} */}

        {/* <SwipableDrawer
          open={Swipeopen}
          close={HandleSwipeClose}
          columns={columnsBookedRooms}
          handleToggleColumn={handleToggleColumn}
        /> */}
      </Box>
    </>
  );
};
export default ViewRoomService;
