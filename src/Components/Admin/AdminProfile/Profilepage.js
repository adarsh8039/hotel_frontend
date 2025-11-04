import { Box, Grid, Paper, Stack, Typography } from "@mui/material";
import React, { useEffect } from "react";
import CollapsedBreadcrumbs from "../Include/Breadcrumb";
import EditAdminProfile from "./EditProfile";
import ProfileDetail from "./ProfileDetail";
import Cookies from "js-cookie";
import { useDispatch } from "react-redux";
import { GetApiAdmin } from "../../../store/Slice/AdminProfileSlice/AdminSlice";
import PrivacySetting from "./PrivacySetting";
import EditInvoiceStampAndSignForm from "./EditInvoiceStampAndSignForm";
const BreadCrumbLink = [
  { id: 1, name: "Home", link: "/" },
  { id: 1, name: "Admin-Profile", link: "/profile" },
];

const AdminProfile = () => {
  const id = Cookies.get("userid");
  const Token = Cookies.get("Token");

  const dispatch = useDispatch();
  useEffect(() => {
    const FetchData = async () => {
      try {
        await dispatch(GetApiAdmin({ Token, id }));
      } catch (error) {
        console.error("error", error);
        return error;
      }
    };

    FetchData();
  }, [dispatch, id, Token]);

  return (
    <>
      <Box sx={{ padding: "20px", width: "100%" }}>
        <Stack direction={"row"} justifyContent={"space-between"}>
          <Typography variant="h6">Admin Profile</Typography>
          <CollapsedBreadcrumbs data={BreadCrumbLink} />
        </Stack>
        <Box sx={{ marginTop: "40px", paddingLeft: "10px" }}>
          <Grid container spacing={2}>
            <Grid container item md={6} sm={12} mt={-3} xs={12}>
              <Grid item md={12} sm={12} xs={12}>
                <Paper>
                  <ProfileDetail />
                </Paper>
              </Grid>
              <Grid item md={12} sm={12} xs={12}>
                <EditInvoiceStampAndSignForm />
              </Grid>
            </Grid>

            <Grid container item md={6} sm={12} mt={-3} xs={12}>
              <Grid item md={12} sm={12} xs={12}>
                <EditAdminProfile />
              </Grid>
              {/* <Grid item md={12} sm={12} xs={12}>
                <PrivacySetting />
              </Grid> */}
            </Grid>
          </Grid>
        </Box>
      </Box>
      <Paper></Paper>
    </>
  );
};
export default AdminProfile;
