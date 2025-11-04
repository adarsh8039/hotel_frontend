import { useEffect, useState, useMemo } from "react";
import {
  Box,
  Grid,
  Paper,
  Stack,
  TextField,
  Typography,
  Tooltip,
  IconButton,
  useMediaQuery,
  Button,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import DataTable from "../../DataTable";
import CollapsedBreadcrumbs from "../Include/Breadcrumb";
import { Avatar } from "@mui/material";
import ExcellIcon from "../../../Assets/img/Exellicon.png";
import BorderColorOutlinedIcon from "@mui/icons-material/BorderColorOutlined";
import SwipableDrawer from "../../Admin/Include/SwipableDrawer";
import EditRoadOutlinedIcon from "@mui/icons-material/EditRoadOutlined";
import handleExcelConversion from "../Other/Reports/ExcellsFormat";
import { useDispatch, useSelector } from "react-redux";
import Cookies from "js-cookie";
import { GetAllLogRecordPOST, GetLogApi } from "../../../store/Slice/LogPageSlice/LogPageSlice";
import handleFilter from "../../Searching";
import dayjs from "dayjs";
import { useFormik } from "formik";
import { DateTimePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { allFilter_Schema, bookingAvailability_Schema } from "../../../schema/Schema";
import { GetAllBookingRecordPOST } from "../../../store/Slice/BookingRecordSlice/BookingRecordSlice";
import { CustomSnackBar } from "../../../Model/Model";
const BreadCrumbLink = [
  {
    id: 1,
    name: "Home",
    link: "/",
  },
  {
    id: 1,
    name: "Log",
  },
];
const LogPage = () => {
  const Token = Cookies.get("Token");
  const dispatch = useDispatch();
  const { LogData } = useSelector((state) => state.LogPageStore);
  const [record, setrecord] = useState([]);
  const [toastOpen, setToastOpen] = useState(false);
  const IsMobile = useMediaQuery("(min-width:900px)");

  useEffect(() => {
    const FetchData = async () => {
      try {
        await dispatch(GetLogApi({ Token }));
      } catch (error) {
        console.error("error", error);
        return error;
      }
    };
    FetchData();
  }, [Token, dispatch]);

  const datawithSerialNumber = useMemo(() => {
    // Ensure LogData is an array before mapping
    return LogData
      ? LogData.map((item, index) => ({
          ...item,
          serialNumber: index + 1,
        }))
      : [];
  }, [LogData]);

  useEffect(() => {
    setrecord(datawithSerialNumber);
  }, [datawithSerialNumber]);

  const [columns, setColumns] = useState([
    {
      field: "serialNumber",
      headerName: "Sr. No.",
      width: 0,
      headerAlign: "center",
      align: "center",
      visible: true,
      // marginLeft:"20px"
    },
    {
      field: "datetime",
      headerName: "Date",
      visible: true,
      align: "center",
      headerAlign: "center",
      width: 100,
      renderCell: (param) => (
        <div>
          {dayjs(new Date(param.row.datetime)).format("DD/MM/YYYY hh:mm A")}
        </div>
      ),
    },
    {
      field: "module",
      headerName: "Module",
      width: 100,
      headerAlign: "center",
      align: "center",
      visible: true,
    },
    {
      field: "operation",
      headerName: "Operation",
      width: 100,
      headerAlign: "center",
      align: "center",
      visible: true,
    },
    {
      field: "fields",
      headerName: "Fields",
      width: 100,
      headerAlign: "center",
      align: "center",
      visible: true,
    },
    {
      field: "oldvalue",
      headerName: "Old Value",
      width: 100,
      headerAlign: "center",
      align: "center",
      visible: true,
    },
    {
      field: "newvalue",
      headerName: "New Value",
      width: 120,
      headerAlign: "center",
      align: "center",
      visible: true,
    },
    {
      field: "status",
      headerName: "Status",
      width: 100,
      headerAlign: "center",
      align: "center",
      visible: true,
      renderCell: (param) => (
        <>
          {param.row?.status === "SUCCESS" ? (
            <Button variant="outlined" size="small" color="success">
              {param.row?.status}
            </Button>
          ) : (
            <Button variant="outlined" size="small" color="error">
              {param.row?.status}
            </Button>
          )}
        </>
      ),
    },
  ]);

  const handleToggleColumn = (field) => {
    setColumns((prevColumns) =>
      prevColumns.map((col) =>
        col.field === field ? { ...col, visible: !col.visible } : col
      )
    );
  };

  const [Swipeopen, setSwipeopen] = useState(false);
  const HandleSwipeOpen = () => setSwipeopen(true);
  const HandleSwipeClose = () => setSwipeopen(false);

  const initialValues = {
    from: null,
    to: null,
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
    validationSchema: allFilter_Schema,
    onSubmit: async (values) => {
      try {
        const data = {
          from: values.from,
          to: values.to,
        };
        dispatch(
          GetAllLogRecordPOST({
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
    "datetime",
    "module",
    "operation",
    "fields",
    "oldvalue",
    "newvalue",
    "status",
  ];

  return (
    <>
      <Box sx={{ padding: "20px", width: "100%" }}>
        <Stack
          direction={IsMobile ? "row" : "column"}
          justifyContent={"space-between"}
        >
          <Typography variant="h6">Logs</Typography>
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
                              label="Check In"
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
                              value={
                                values.from ? dayjs(values.from) : null
                              }
                              onChange={(value) => {
                                const isValidDate = dayjs(value).isValid();
                                if (!isValidDate) {
                                  setFieldError("from", "invalid date");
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
                              label="Check Out"
                              format="DD/MM/YYYY hh:mm A"
                              name="to"
                              value={
                                values.to
                                  ? dayjs(values.to)
                                  : null
                              }
                              onChange={(value) => {
                                const isValidDate = dayjs(value).isValid();
                                if (!isValidDate) {
                                  setFieldError("to", "invalid date");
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
                    {/* <Avatar sx={{ background: "#58c2ff",width: 35, height: 35}}>
                      <Tooltip title="Bulk Upload">
                        <IconButton onClick={handlUploadModelOpen}>
                          <UploadIcon sx={{ color: "#fff" }} />
                        </IconButton>
                      </Tooltip>
                    </Avatar> */}
                  </Stack>
                </Grid>
              </Grid>
            </Paper>
          </Grid>
        </Grid>

        <Box sx={{ marginTop: "30px", paddingLeft: "10px" }}>
          <Grid container spacing={2}>
            {/* <Grid item lg={handlegridrow ? 6 : 12} xs={12} mt={-3}> */}
            <Grid item lg={12} xs={12} mt={-3}>
              <Paper sx={{ mt: 2 }}>
                <DataTable columns={columns} rows={record} />
              </Paper>
            </Grid>
            {/* </Grid> */}

            {/* <Grid item lg={handlegridrow ? 6 : 4} xs={handlegridrow || 12}>
              {handlegridrow && (
                <Paper sx={{ borderRadius: "10px" }}>
                  <GuestDetail
                    userDetails={LogPageDetail}
                    icons={icons}
                    MainImage={Icecream}
                    sethandlegridrow={sethandlegridrow}
                  />
                </Paper>
              )}
            </Grid> */}
          </Grid>
        </Box>
      </Box>
      <Paper>
        <SwipableDrawer
          open={Swipeopen}
          close={HandleSwipeClose}
          columns={columns}
          handleToggleColumn={handleToggleColumn}
        />
        <CustomSnackBar
          open={toastOpen}
          setOpen={setToastOpen}
          message={"Search has Initiated"}
        />
      </Paper>
    </>
  );
};
export default LogPage;
