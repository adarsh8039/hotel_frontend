import React from "react";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import { Box, Paper, IconButton, Tooltip, Button, Grid } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import LocalPhoneIcon from "@mui/icons-material/LocalPhone";
import AddCardIcon from "@mui/icons-material/AddCard";
import { NavLink } from "react-router-dom";
import { LazyLoadImage } from "react-lazy-load-image-component";
import { useSelector } from "react-redux";
const ProfileDetail = () => {
  const { AdminData } = useSelector((state) => state.AdminStore);

  return (
    <Box
      sx={{
        padding: "10px",
      }}
    >
      <Box sx={{ width: "100%" }} display={"flex"} justifyContent={"end"}>
        <Tooltip title="Close">
          <NavLink to={"/"}>
            <Button variant="contained" color="error">
              Close
            </Button>
            {/* <IconButton>
                <AddIcon
                  sx={{
                    transform: "rotate(120deg)",
                    transition: "0.5s",
                    "&:hover": {
                      transform: "rotate(360deg)",
                    },
                  }}
                />
              </IconButton> */}
          </NavLink>
        </Tooltip>
      </Box>
      <Box sx={{ width: "100%" }} display={"flex"} justifyContent={"center"}>
        {/* <Box
          sx={{
            borderRadius: "16px",
            boxShadow: "0px 15px 45px rgba(9, 0, 0, 0.1)",
          }}
        > */}
        <LazyLoadImage
          effect="blur"
          loading="lazy"
          src={
            AdminData?.image
              ? `${process.env.REACT_APP_API_URL}/uploads/guests/${AdminData?.image}`
              : null
          }
          style={{
            height: "200px",
            width: " 170px",
            borderRadius: "16px",
            border: "1px solid #7b7b7cbb",
          }}
        />
        {/* </Box> */}
      </Box>

      <List sx={{ marginTop: "20px" }}>
        <Grid container spacing={2}>
          <Grid item md={6} sm={12} xs={12}>
            <Paper
              sx={{
                padding: "10px",
                marginBottom: "10px",
                boxShadow: "0px 20px 09px rgba(12, 0, 0, 0.1)",
              }}
            >
              <ListItem disablePadding>
                <ListItemButton>
                  <ListItemIcon>
                    <PersonOutlineIcon />
                  </ListItemIcon>
                  <ListItemText
                    primary={"Name"}
                    secondary={AdminData.fullname}
                  />
                </ListItemButton>
              </ListItem>
            </Paper>
          </Grid>
          <Grid item md={6} sm={12} xs={12}>
            <Paper
              sx={{
                padding: "10px",
                marginBottom: "10px",
                boxShadow: "0px 20px 09px rgba(12, 0, 0, 0.1)",
              }}
            >
              <ListItem disablePadding>
                <ListItemButton>
                  <ListItemIcon>
                    <MailOutlineIcon />
                  </ListItemIcon>
                  <ListItemText primary={"Email"} secondary={AdminData.email} />
                </ListItemButton>
              </ListItem>
            </Paper>
          </Grid>
        </Grid>
        <Grid container spacing={2}>
          <Grid item md={6} sm={12} xs={12}>
            <Paper
              sx={{
                padding: "10px",
                marginBottom: "10px",
                boxShadow: "0px 20px 09px rgba(12, 0, 0, 0.1)",
              }}
            >
              <ListItem disablePadding>
                <ListItemButton>
                  <ListItemIcon>
                    <LocalPhoneIcon />
                  </ListItemIcon>
                  <ListItemText
                    primary={"Mobile No"}
                    secondary={AdminData.phone_number}
                  />
                </ListItemButton>
              </ListItem>
            </Paper>
          </Grid>
          <Grid item md={6} sm={12} xs={12}>
            <Paper
              sx={{
                padding: "10px",
                marginBottom: "10px",
                boxShadow: "0px 20px 09px rgba(12, 0, 0, 0.1)",
              }}
            >
              <ListItem disablePadding>
                <ListItemButton>
                  <ListItemIcon>
                    <AddCardIcon />
                  </ListItemIcon>
                  <ListItemText
                    primary={"Address"}
                    secondary={AdminData.address}
                  />
                </ListItemButton>
              </ListItem>
            </Paper>
          </Grid>
        </Grid>
      </List>
    </Box>
  );
};

export default ProfileDetail;
