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
import DataTable from "../../../DataTable";
import CollapsedBreadcrumbs from "../../Include/Breadcrumb";
import { Avatar } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import UploadIcon from "@mui/icons-material/Upload";
import ExcellIcon from "../../../../Assets/img/Exellicon.png";
import BorderColorOutlinedIcon from "@mui/icons-material/BorderColorOutlined";
import { DataUploadForm } from "../../../../Model/Model";
import SwipableDrawer from "../../Include/SwipableDrawer";
import EditRoadOutlinedIcon from "@mui/icons-material/EditRoadOutlined";
import handleExcelConversion from "../Reports/ExcellsFormat";
import { useDispatch, useSelector } from "react-redux";
import Cookies from "js-cookie";
import { GetCategoryApi } from "../../../../store/Slice/FoodCategorySlice/FoodCategorySlice";
import handleFilter from "../../../Searching";
import dayjs from "dayjs";
const BreadCrumbLink = [
  {
    id: 1,
    name: "Home",
    link: "/",
  },
  {
    id: 1,
    name: "Category",
    link: "/category",
  },
];
const Category = () => {
  const Token = Cookies.get("Token");
  const dispatch = useDispatch();
  const { FoodCategoryData } = useSelector((state) => state.FoodCategoryStore);
  const [record, setrecord] = useState([]);
  const IsMobile = useMediaQuery("(min-width:900px)");

  useEffect(() => {
    const FetchData = async () => {
      try {
        await dispatch(GetCategoryApi({ Token }));
      } catch (error) {
        console.error("error", error);
        return error;
      }
    };
    FetchData();
  }, [Token, dispatch]);

  const datawithSerialNumber = useMemo(() => {
    // Ensure FoodCategoryData is an array before mapping
    return FoodCategoryData
      ? FoodCategoryData.map((item, index) => ({
          ...item,
          serialNumber: index + 1,
        }))
      : [];
  }, [FoodCategoryData]);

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

  // const handleDeleteCategory = async (id) => {
  //   MySwal.fire({
  //     title: "Are you sure?",
  //     text: "You won't be able to revert this!",
  //     icon: "warning",
  //     showCancelButton: true,
  //     confirmButtonText: "Yes, delete it!",
  //     confirmButtonColor: "#28a745",
  //     cancelButtonColor: "#dc3545",
  //     cancelButtonText: "No, cancel!",
  //   }).then(async (result) => {
  //     if (result.isConfirmed) {
  //       await dispatch(DeleteCategoryApi({ Token, id }));
  //       await dispatch(GetCategoryApi({ Token }));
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

  const [columns, setColumns] = useState([
    {
      field: "serialNumber",
      headerName: "SR.No",
      width: 0,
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
      width: 190,
      renderCell: (param) => (
        <div>
          {dayjs(new Date(param.row.created_at)).format("DD/MM/YYYY hh:mm A")}
        </div>
      ),
    },
    {
      field: "name",
      headerName: "Category",
      width: 200,
      headerAlign: "center",
      align: "center",
      visible: true,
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
          <IconButton
            onClick={() => {
              handlModelopenEdit(param.row);
            }}
          >
            <BorderColorOutlinedIcon sx={{ color: "#6d75eb" }} />
          </IconButton>
          {/* <IconButton onClick={() => handleDeleteCategory(param.row.id)}>
            <DeleteOutlinedIcon sx={{ color: "#ff5757" }} />
          </IconButton> */}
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

  // const [categoryDetail, setcategoryDetail] = useState({});

  // const handleRowClick = (data) => {
  //   const { name } = data;
  //   setcategoryDetail({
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

  const keys_search = ["name"];

  return (
    <>
      <Box sx={{ padding: "20px", width: "100%" }}>
        <Stack
          direction={IsMobile ? "row" : "column"}
          justifyContent={"space-between"}
        >
          <Typography variant="h6">Category</Typography>
          <CollapsedBreadcrumbs data={BreadCrumbLink} />
        </Stack>

        <Grid container>
          <Grid item xs={12}>
            <Paper
              sx={{ padding: "10px", marginTop: "20px", borderRadius: "10px" }}
            >
              <Grid container>
                <Grid item lg={9} md={9} sm={9} xs={12}>
                  <Box
                    sx={{
                      width: { xs: "100%", sm: "" },
                    }}
                  >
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
                </Grid>

                <Grid item lg={3} md={3} sm={3} xs={12}>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-around",
                      alignContent: "center",
                      alignItems: "center",
                      mt: { xs: 2, sm: 0 },
                    }}
                  >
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
                      <Tooltip title="Add Category">
                        <IconButton onClick={handlModelopen}>
                          <AddIcon sx={{ color: "#fff", fontSize: "1.7rem" }} />
                        </IconButton>
                      </Tooltip>
                    </Avatar>
                    <Avatar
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
                  </Box>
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
                    userDetails={categoryDetail}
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
        {/* {AddModelOpen && (
          <AddCategory open={AddModelOpen} handleClose={handlModelClose} />
        )} */}

        {dataUploadModelOpen && (
          <DataUploadForm
            open={dataUploadModelOpen}
            handleClose={handlUploadModelClose}
            uploadType={"CATEGORY"}
            demoFile={"Category_Demo.xlsx"}
          />
        )}

        {/* {EditModelOpen && (
          <EditCategory
            open={EditModelOpen}
            handleClose={handlModelCloseEdit}
            data={updatedata}
          />
        )} */}

        <SwipableDrawer
          open={Swipeopen}
          close={HandleSwipeClose}
          columns={columns}
          handleToggleColumn={handleToggleColumn}
        />
      </Paper>
    </>
  );
};
export default Category;
