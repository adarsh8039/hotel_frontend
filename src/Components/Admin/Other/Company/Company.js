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
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import DataTable from "../../../DataTable";
import CollapsedBreadcrumbs from "../../Include/Breadcrumb";
import { Avatar } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import UploadIcon from "@mui/icons-material/Upload";
import ExcellIcon from "../../../../Assets/img/Exellicon.png";
import BorderColorOutlinedIcon from "@mui/icons-material/BorderColorOutlined";
import {
  AddCompany,
  DataUploadForm,
  EditCompany,
  CustomSnackBar,
} from "../../../../Model/Model";
import SwipableDrawer from "../../Include/SwipableDrawer";
import EditRoadOutlinedIcon from "@mui/icons-material/EditRoadOutlined";
import handleExcelConversion from "../Reports/ExcellsFormat";
import { useDispatch, useSelector } from "react-redux";
import Cookies from "js-cookie";
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
import {
  DeleteCompanyApi,
  GetAllCompanyRecordPOST,
  GetCompanyApi,
} from "../../../../store/Slice/CompanySlice/CompanySlice";
import handleFilter from "../../../Searching";
import dayjs from "dayjs";
import { MySwal } from "../../../../Model/Alert/SuccessAlert";
import {
  allFilter_Schema,
  bookingAvailability_Schema,
} from "../../../../schema/Schema";
import { GetAllBookingRecordPOST } from "../../../../store/Slice/BookingRecordSlice/BookingRecordSlice";
import { useFormik } from "formik";
import { DateTimePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
const BreadCrumbLink = [
  {
    id: 1,
    name: "Home",
    link: "/",
  },
  {
    id: 1,
    name: "Company",
    link: "/company",
  },
];
const Company = () => {
  const Token = Cookies.get("Token");
  const dispatch = useDispatch();
  const { CompanyData } = useSelector((state) => state.CompanyStore);
  const [record, setrecord] = useState([]);
  const [toastOpen, setToastOpen] = useState(false);
  const IsMobile = useMediaQuery("(min-width:900px)");

  useEffect(() => {
    const FetchData = async () => {
      try {
        await dispatch(GetCompanyApi({ Token }));
      } catch (error) {
        console.error("error", error);
        return error;
      }
    };
    FetchData();
  }, [Token, dispatch]);

  const datawithSerialNumber = useMemo(() => {
    // Ensure CompanyData is an array before mapping
    return CompanyData
      ? CompanyData.map((item, index) => ({
          ...item,
          serialNumber: index + 1,
        }))
      : [];
  }, [CompanyData]);

  useEffect(() => {
    setrecord(datawithSerialNumber);
  }, [datawithSerialNumber]);

  // const [handlegridrow, sethandlegridrow] = useState(null);

  const [AddModelOpen, setAddModelOpen] = useState(false);
  const handlModelopen = () => setAddModelOpen(true);
  const handlModelClose = () => setAddModelOpen(false);
  const [dataUploadModelOpen, setdataUploadModelOpen] = useState(false);
  const handlUploadModelOpen = () => setdataUploadModelOpen(true);
  const handlUploadModelClose = () => setdataUploadModelOpen(false);

  const [updatedata, setupdatedata] = useState({});
  const [EditModelOpen, setEditModelOpen] = useState(false);

  const handlModelopenEdit = (data) => {
    setEditModelOpen(true);
    setupdatedata(data);
  };
  const handlModelCloseEdit = () => setEditModelOpen(false);

  const handleDeleteCompany = async (id) => {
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
        await dispatch(DeleteCompanyApi({ Token, id }));
        await dispatch(GetCompanyApi({ Token }));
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
  };

  const [columns, setColumns] = useState([
    {
      field: "serialNumber",
      headerName: "SR.No",
      width: 20,
      headerAlign: "center",
      align: "center",
      visible: true,
      // marginLeft:"20px"
    },
    {
      field: "created_at",
      headerName: "Date",
      visible: true,
      align: "center",
      headerAlign: "center",
      width: 150,
      renderCell: (param) => (
        <div>
          {dayjs(new Date(param.row.created_at)).format("DD/MM/YYYY hh:mm A")}
        </div>
      ),
    },
    {
      field: "company_name",
      headerName: "Company",
      width: 100,
      headerAlign: "center",
      align: "center",
      visible: true,
    },
    {
      field: "company_gst",
      headerName: "GST Number",
      width: 120,
      headerAlign: "center",
      align: "center",
      visible: true,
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
          <IconButton
            sx={{
              "&:hover": {
                background: "#f1f2f3b4",
              },
            }}
            onClick={() => {
              handlModelopenEdit(param.row);
            }}
          >
            <BorderColorOutlinedIcon sx={{ color: "#6d75eb" }} />
          </IconButton>
          <IconButton onClick={() => handleDeleteCompany(param.row.id)}>
            <DeleteOutlinedIcon sx={{ color: "#ff5757" }} />
          </IconButton>
        </div>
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

  // const [companyDetail, setcompanyDetail] = useState({});

  // const handleRowClick = (data) => {
  //   const { name } = data;
  //   setcompanyDetail({
  //     Name: name,
  //   });
  //   sethandlegridrow((previos) => !previos);
  // };

  // const UserData = [
  //   { primary: "name", secondary: "Noodels" },
  //   // { primary: "Code", secondary: "$123" },
  //   // { primary: "Price", secondary: "₹ 500" },
  // ];

  // const icons = [
  //   <AutorenewIcon />,
  //   <PersonOutlineIcon />,
  //   <MailOutlineIcon />,
  //   <LocalPhoneIcon />,
  //   <AddCardIcon />,
  //   <AddCardIcon />,
  //   <AddCardIcon />,
  //   <BusinessIcon />,
  // ];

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
          GetAllCompanyRecordPOST({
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
    "company_name",
    "company_gst",
    "created_at",
  ];

  return (
    <>
      <Box sx={{ padding: "20px", width: "100%" }}>
        <Stack
          direction={IsMobile ? "row" : "column"}
          justifyContent={"space-between"}
        >
          <Typography variant="h6">Company</Typography>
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
                              label="To"
                              format="DD/MM/YYYY hh:mm A"
                              name="to"
                              value={values.to ? dayjs(values.to) : null}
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
                      sx={{ background: "#EA82A6", width: 35, height: 35 }}
                    >
                      <Tooltip title="Add Company">
                        <IconButton onClick={handlModelopen}>
                          <AddIcon sx={{ color: "#fff", fontSize: "1.7rem" }} />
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
                    <Avatar
                      sx={{ background: "#58c2ff", width: 35, height: 35 }}
                    >
                      <Tooltip title="Bulk Upload">
                        <IconButton onClick={handlUploadModelOpen}>
                          <UploadIcon
                            sx={{ color: "#fff", fontSize: "1.7rem" }}
                          />
                        </IconButton>
                      </Tooltip>
                    </Avatar>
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
                    userDetails={companyDetail}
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
        {AddModelOpen && (
          <AddCompany open={AddModelOpen} handleClose={handlModelClose} />
        )}

        {dataUploadModelOpen && (
          <DataUploadForm
            open={dataUploadModelOpen}
            handleClose={handlUploadModelClose}
            uploadType={"COMPANY"}
            demoFile={"Company_Demo.xlsx"}
          />
        )}

        {EditModelOpen && (
          <EditCompany
            open={EditModelOpen}
            handleClose={handlModelCloseEdit}
            data={updatedata}
          />
        )}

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
export default Company;
