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
import DataTable from "../../../DataTable";
import { useEffect, useMemo, useState } from "react";
import CollapsedBreadcrumbs from "../../Include/Breadcrumb";
import placeholderImage from "../../../../Assets/img/room-placeholder.webp";
import { Avatar } from "@mui/material";
import { LazyLoadImage } from "react-lazy-load-image-component";
import ExcellIcon from "../../../../Assets/img/Exellicon.png";
import { CustomSnackBar, DataUploadForm } from "../../../../Model/Model";
import { NavLink } from "react-router-dom";
import BorderColorOutlinedIcon from "@mui/icons-material/BorderColorOutlined";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import UploadIcon from "@mui/icons-material/Upload";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import LocalPhoneIcon from "@mui/icons-material/LocalPhone";
import AddCardIcon from "@mui/icons-material/AddCard";
import BusinessIcon from "@mui/icons-material/Business";
import AutorenewIcon from "@mui/icons-material/Autorenew";
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
import AddIcon from "@mui/icons-material/Add";
import EditRoadOutlinedIcon from "@mui/icons-material/EditRoadOutlined";
import SwipableDrawer from "../../Include/SwipableDrawer";
import handleExcelConversion from "../Reports/ExcellsFormat";
import { useDispatch, useSelector } from "react-redux";
import SearchIcon from "@mui/icons-material/Search";
import Cookies from "js-cookie";
import {
  DeletGuestData,
  GetAllGuestData,
  GetAllGuestRecordPOST,
} from "../../../../store/Slice/GuestSlice/GuestDataTableSlice";
import handleFilter from "../../../Searching";
import BasicTabs from "../Rooms/Details/Room_User_Detail";
import ImageViewer from "../../Include/ImageViewer";
import dayjs from "dayjs";
import { MySwal } from "../../../../Model/Alert/SuccessAlert";
import { useFormik } from "formik";
import { DateTimePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import {
  allFilter_Schema,
  bookingAvailability_Schema,
} from "../../../../schema/Schema";
import { GetAllBookingRecordPOST } from "../../../../store/Slice/BookingRecordSlice/BookingRecordSlice";
const BreadCrumbLink = [
  { id: 1, name: "Home", link: "/" },
  { id: 1, name: "Guests" },
];
const ViewAllGuest = () => {
  const Token = Cookies.get("Token");
  const id = Cookies.get("userid");
  const dispatch = useDispatch();
  const { GuestDatatableData } = useSelector((state) => state.UserStore);
  const [record, setrecord] = useState([]);
  const IsMobile = useMediaQuery("(min-width:900px)");

  useEffect(() => {
    const FetchData = async () => {
      try {
        await dispatch(GetAllGuestData({ Token }));
      } catch (error) {
        console.error("error", error);
        return error;
      }
    };
    FetchData();
  }, [Token, dispatch]);

  const datawithSerialNumber = useMemo(
    () =>
      GuestDatatableData.map((item, index) => ({
        ...item,
        serialNumber: index + 1,
      })),
    [GuestDatatableData]
  );

  const RemoveAdminData = useMemo(
    () => datawithSerialNumber.filter((val) => val.id !== id),
    [datawithSerialNumber]
  );

  useEffect(() => {
    setrecord(RemoveAdminData);
  }, [RemoveAdminData]);

  const [ExcelCovertData, setExcelCovertData] = useState([]);
  useEffect(() => {
    if (record) {
      const excelldata = record.map(
        ({
          password,
          role_id,
          document_images,
          created_at,
          updated_at,
          serialNumber,
          image,
          default_checkin,
          default_checkout,
          ...rest
        }) => {
          return { serialNumber, ...rest };
        }
      );
      setExcelCovertData(excelldata);
    }
  }, [record]);

  const [handlegridrow, sethandlegridrow] = useState(null);
  const [toastOpen, setToastOpen] = useState(false);
  const [columns, setColumns] = useState([
    {
      field: "serialNumber",
      headerName: "SR.No",
      width: 20,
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
      width: 150,
      renderCell: (param) => (
        // <div>{new Date(param.row.from).toLocaleDateString()}</div>
        <div>
          {dayjs(new Date(param.row?.created_at)).format("DD/MM/YYYY hh:mm A")}
        </div>
      ),
    },

    // {
    //   field: "image",
    //   headerName: "images",
    //   width: 0,
    //   headerAlign: "center",
    //   align: "center",
    //   visible: true,
    //   renderCell: (param) => (
    //     // <IconButton  >
    //     <Avatar
    //       onClick={() => {
    //         handleRowClick(param.row);
    //       }}
    //       sx={{ mt: 1 }}
    //       src={`${process.env.REACT_APP_API_URL}/uploads/guests/${param.row.image}`}
    //     />
    //     // </IconButton>
    //   ),
    // },
    {
      field: "fullname",
      headerName: "Name",
      width: 100,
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
          {param.row.fullname}
        </Typography>
      ),
    },

    {
      field: "phone_number",
      headerName: "Mobile",
      width: 100,
      headerAlign: "center",
      align: "center",
      visible: true,
    },

    {
      field: "address",
      headerName: "Address",
      width: 100,
      headerAlign: "center",
      align: "center",
      visible: true,
    },

    {
      field: "email",
      headerName: "Email",
      width: 100,
      headerAlign: "center",
      align: "center",
      visible: true,
    },
    {
      field: "document",
      headerName: "Document",
      width: 100,
      headerAlign: "center",
      align: "center",
      visible: true,
    },
    // {
    //   field: "document_images",
    //   headerName: "Image",
    //   width: 120,
    //   headerAlign: "center",
    //   align: "center",
    //   visible: true,
    //   renderCell: (param) => {
    //     const imageUrl =
    //       param.row && param.row?.document_images
    //         ? `${process.env.REACT_APP_API_URL}/uploads/guests/${param.row?.document_images}`
    //         : placeholderImage;

    //     return (
    //       <LazyLoadImage
    //         effect="blur"
    //         loading="lazy"
    //         onClick={() => {
    //           handleRowClick(param.row);
    //         }}
    //         src={imageUrl}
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
      field: "Action",
      headerName: "Action",
      width: 100,
      headerAlign: "center",
      align: "center",
      visible: true,
      renderCell: (param) => (
        <div>
          <NavLink to={`/guest-Edit/${param.row.id}`}>
            <IconButton
              sx={{
                "&:hover": {
                  background: "#f1f2f3b4",
                },
              }}
            >
              <BorderColorOutlinedIcon
                sx={{ color: "#6d75eb", fontSize: "1.7rem" }}
              />
            </IconButton>
          </NavLink>

          <IconButton
            sx={{
              "&:hover": {
                background: "#f1f2f3b4",
              },
            }}
            onClick={() => {
              handleDeletUser(param.row.id);
            }}
          >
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

  const handleDeletUser = async (id) => {
    try {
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
          await dispatch(DeletGuestData({ Token, id }));
          await dispatch(GetAllGuestData({ Token }));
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
      throw error;
    }
  };

  const [UserData, setUserData] = useState({});
  const handleRowClick = (userdata) => {
    const {
      fullname,
      email,
      phone_number,
      address,
      document,
      document_images,
      created_at,
    } = userdata;
    setUserData({
      Name: fullname,
      Email: email,
      "Mobile No": phone_number,
      Address: address,
      Documents: document,
      document_images: document_images,
      "Created Date": new Date(created_at).toDateString(),
    });
    sethandlegridrow((previos) => !previos);
  };

  const [Swipeopen, setSwipeopen] = useState(false);
  const HandleSwipeOpen = () => setSwipeopen(true);
  const HandleSwipeClose = () => setSwipeopen(false);

  const [dataUploadModelOpen, setdataUploadModelOpen] = useState(false);
  const handlUploadModelOpen = () => setdataUploadModelOpen(true);
  const handlUploadModelClose = () => setdataUploadModelOpen(false);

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
          GetAllGuestRecordPOST({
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
    "fullname",
    "serialNumber",
    "email",
    "phone_number",
    "document",
    "address",
    "created_at",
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
          <Typography variant="h6">View Guest</Typography>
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
                                dataWithSerialNumber: RemoveAdminData,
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
                      sx={{
                        background: "#EA82A6",
                        width: 35,
                        height: 35,
                        textAlign: "center",
                      }}
                    >
                      <Tooltip title="Add Guest">
                        <NavLink to={"/guest-add"}>
                          <IconButton>
                            <AddIcon
                              sx={{ color: "#fff", fontSize: "1.7rem" }}
                            />
                          </IconButton>
                        </NavLink>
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
                        <IconButton onClick={HandleSwipeOpen}>
                          <EditRoadOutlinedIcon
                            sx={{ color: "#fff", fontSize: "1.7rem" }}
                          />
                        </IconButton>
                      </Tooltip>
                    </Avatar>
                    <Avatar
                      sx={{ width: 35, height: 35, textAlign: "center" }}
                      src={ExcellIcon}
                      onClick={() => {
                        handleExcelConversion(ExcelCovertData);
                      }}
                    ></Avatar>
                    <Avatar
                      sx={{
                        background: "#58c2ff",
                        width: 35,
                        height: 35,
                        textAlign: "center",
                      }}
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

        <Box sx={{ marginTop: "20px", paddingLeft: "10px" }}>
          <Grid container spacing={2}>
            <Grid item lg={handlegridrow ? 6 : 12} sm={12} mt={-3} xs={12}>
              <Paper sx={{ marginTop: "22px" }}>
                <DataTable columns={columns} rows={record} />
              </Paper>
            </Grid>

            <Grid item lg={handlegridrow ? 6 : 12} xs={handlegridrow || 12}>
              {handlegridrow && (
                <Paper sx={{ marginTop: "22px" }}>
                  <BasicTabs
                    data={UserData}
                    tab={"guest"}
                    sethandlegridrow={sethandlegridrow}
                    handleImgOpen={handleImgOpen}
                  />
                </Paper>
              )}
            </Grid>
          </Grid>
        </Box>
      </Box>
      <Paper>
        {dataUploadModelOpen && (
          <DataUploadForm
            open={dataUploadModelOpen}
            handleClose={handlUploadModelClose}
            uploadType={"GUEST"}
            demoFile={"Guest_Demo.xlsx"}
          />
        )}
        <SwipableDrawer
          open={Swipeopen}
          close={HandleSwipeClose}
          columns={columns}
          handleToggleColumn={handleToggleColumn}
        />
      </Paper>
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
    </>
  );
};
export default ViewAllGuest;
