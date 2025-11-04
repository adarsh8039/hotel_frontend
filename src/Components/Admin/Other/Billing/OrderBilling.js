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
} from "@mui/material";
import DataTable from "../../../DataTable";
import "react-lazy-load-image-component/src/effects/blur.css";
import ExcellIcon from "../../../../Assets/img/Exellicon.png";
import PrintIcon from "@mui/icons-material/Print";
import SwipableDrawer from "../../Include/SwipableDrawer";
import EditRoadOutlinedIcon from "@mui/icons-material/EditRoadOutlined";
import Cookies from "js-cookie";
import { useSelector, useDispatch } from "react-redux";
import {
  GetRoomServiceApi,
  OrderInvoicePayment_Status,
} from "../../../../store/Slice/BillingSlice/BillingSlice";
import handleExcelConversion from "../Reports/ExcellsFormat";
import { NavLink, useNavigate } from "react-router-dom";
import handleFilter from "../../../Searching";
import dayjs from "dayjs";
import { MySwal } from "../../../../Model/Alert/SuccessAlert";
import BorderColorOutlinedIcon from "@mui/icons-material/BorderColorOutlined";
import CreditScoreTwoToneIcon from "@mui/icons-material/CreditScoreTwoTone";

const OrderBilling = () => {
  const navigate = useNavigate();
  const Token = Cookies.get("Token");
  const dispatch = useDispatch();
  const { AllBillingData } = useSelector((state) => state.BillingStore);
  const [record, setrecord] = useState([]);
  const IsMobile = useMediaQuery("(min-width:900px)");

  useEffect(() => {
    const FetchData = async () => {
      try {
        await dispatch(GetRoomServiceApi({ Token }));
      } catch (error) {
        console.error("error", error);
        return error;
      }
    };
    FetchData();
  }, [Token, dispatch]);

  const datawithSerialNumber = useMemo(
    () =>
      AllBillingData
        ? AllBillingData.map((item, index) => ({
            ...item,
            serialNumber: index + 1,
          }))
        : [],
    [AllBillingData]
  );

  useEffect(() => {
    setrecord(datawithSerialNumber);
  }, [datawithSerialNumber]);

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

  // const [handlegridrow, sethandlegridrow] = useState(null);

  const [orderColumns, setOrderColumns] = useState([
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
      width: 150,
      headerAlign: "center",
      visible: true,
      align: "center",
      renderCell: (param) => (
        <div>
          <Tooltip title="Print" arrow>
            <span>
              <IconButton
                sx={{ background: "#F1F2F3" }}
                onClick={() => {
                  navigate(`/order-invoice/${param.row.id}`);
                }}
              >
                <PrintIcon sx={{ fontSize: "1.7rem", color: "#3B3F5C" }} />
              </IconButton>
            </span>
          </Tooltip>
          <Tooltip title={"Edit Room Service"} placement="top" arrow>
            <NavLink to={`/edit-service/${param.row?.id}`}>
              <span>
                <IconButton
                  // disabled={param.row?.payment_status !== "PAID" ? false : true}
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
                      param.row?.payment_status !== "PAID" ? "#34a853" : "grey"
                    }`,
                  }}
                />
              </IconButton>
            </span>
          </Tooltip>
        </div>
      ),
    },
    {
      field: "invoice_num",
      headerName: "Invoce No",
      width: 100,
      headerAlign: "center",
      align: "center",
      visible: true,
    },
    {
      field: "order_date",
      headerName: "Order Date",
      visible: true,
      width: 100,
      renderCell: (params) =>
        params.row.order_date ? (
          <div>
            {dayjs(new Date(params.row.order_date)).format(
              "DD/MM/YYYY"
            )}
          </div>
        ) : null,
    },
    {
      field: "check_in",
      headerName: "Check In",
      visible: true,
      width: 100,
      renderCell: (params) =>
        params.row.check_in ? (
          <div>
            {dayjs(new Date(params.row.check_in)).format(
              "DD/MM/YYYY"
            )}
          </div>
        ) : null,
    },
    {
      field: "check_out",
      headerName: "Check Out",
      visible: true,
      width: 100,
      renderCell: (params) =>
        params.row.check_out ? (
          <div>
            {dayjs(new Date(params.row.check_out)).format(
              "DD/MM/YYYY"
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
    },

    {
      field: "phone_number",
      headerName: "Phone Number",
      width: 100,
      headerAlign: "center",
      visible: true,
      align: "center",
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
              {param.row.payment_status}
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
      field: "concession",
      headerName: "Concession",
      width: 100,
      headerAlign: "center",
      visible: true,
      align: "center",
    },

    {
      field: "total",
      headerName: "Total",
      width: 100,
      headerAlign: "center",
      visible: true,
      align: "center",
    },
  ]);
  const handleToggleColumn = (field) => {
    setOrderColumns((prevColumns) =>
      prevColumns.map((col) =>
        col.field === field ? { ...col, visible: !col.visible } : col
      )
    );
  };

  // const RoomsubImages = [images1, images2, images3, images4, images5];

  // const handleRowClick = () => sethandlegridrow((previous) => !previous);

  // const [BillingModelStatus, setBillingModelStatus] = useState(false);
  // const [billingId, setbillingId] = useState(false);
  // const handleBillingModelOpen = (id) => {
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
  //       dispatch(OrderInvoicePayment_Status({ Token, id }));
  //       navigate(`/order-invoice/${id}`);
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
    "order_date",
    "fullname",
    "phone_number",
    "payment_status",
    "concession",
    "total",
  ];

  return (
    <>
      <Box>
        <Grid container>
          <Grid item xs={12}>
            <Paper sx={{ padding: "10px", borderRadius: "10px" }}>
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
                        size="small"
                        placeholder="Search Anything"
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
                      sx={{ background: "#6970E2", width: 35, height: 35 }}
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
                      src={ExcellIcon}
                      sx={{ width: 35, height: 35 }}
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
            <Grid item lg={12} xs={12} mt={-3}>
              <Paper>
                <DataTable columns={orderColumns} rows={record} />
              </Paper>
            </Grid>
          </Grid>
        </Box>

        <SwipableDrawer
          open={Swipeopen}
          close={HandleSwipeClose}
          columns={orderColumns}
          handleToggleColumn={handleToggleColumn}
        />
      </Box>
    </>
  );
};
export default OrderBilling;
