import React, { useState } from "react";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import RoomDetail from "./RoomsDetail";
import GuestDetail from "../../Guest/GuestDetail";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import Person3OutlinedIcon from "@mui/icons-material/Person3Outlined";
import BookingGuestDetail from "../../Guest/BookingGuestDetail";
import BookingRoomServiceDetail from "../../Guest/BookingRoomServiceDetail";

function CustomTabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
      style={{ height: "100%" }}
    >
      {value === index && (
        <Box
          sx={{
            p: 2,
            height: "100%",
            overflow: "auto",
            "::-webkit-scrollbar": { width: "0px" },
          }}
        >
          <Typography>{children}</Typography>
        </Box>
      )}
    </div>
  );
}

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}

export default function BasicTabs({
  MainImage,
  data,
  tab,
  sethandlegridrow,
  handleImgOpen,
}) {
  const [value, setValue] = useState(0);
  const handleChange = (e, newValue) => {
    setValue(newValue);
  };
  // const handleClose = () => {
  //   sethandlegridrow((previos) => !previos);
  // };

  return (
    <Box
      sx={{
        width: "100%",
        marginTop: "-20px",
        height: "100%",
        overflow: "auto",
        "::-webkit-scrollbar": { width: "0px" },
      }}
    >
      <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
        <Tabs
          value={value}
          onChange={handleChange}
          aria-label="icon tabs example"
          textColor="inherit"
          variant="fullWidth"
          sx={{
            display: "flex",
            justifyContent: "center", // Centering the tabs horizontally
            alignItems: "center",
            mt: 1,
          }}
        >
          {tab === "room" && (
            <Tab
              label="Room Detail"
              iconPosition="start"
              icon={
                <HomeOutlinedIcon
                  sx={{ color: value === 0 ? "#E17D9F" : "#656CD9" }}
                />
              }
              color="info"
              sx={{
                flex: 1,
                color: "inherit",
              }}
              {...a11yProps(0)}
            />
          )}

          {tab === "guest" && (
            <Tab
              label="Guest Details"
              iconPosition="start"
              icon={
                <Person3OutlinedIcon
                  sx={{ color: value === 0 ? "#E17D9F" : "#656CD9" }}
                />
              }
              color="info"
              sx={{
                flex: 1,
                color: "inherit",
              }}
              {...a11yProps(0)}
            />
          )}

          {tab === "booking" && (
            <Tab
              label="Guest Details"
              iconPosition="start"
              icon={
                <Person3OutlinedIcon
                  sx={{ color: value === 0 ? "#E17D9F" : "#656CD9" }}
                />
              }
              color="info"
              sx={{
                flex: 1,
                color: "inherit",
              }}
              {...a11yProps(0)}
            />
          )}

          {tab === "food" && (
            <Tab
              label="food Details"
              iconPosition="start"
              icon={
                <Person3OutlinedIcon
                  sx={{ color: value === 1 ? "#E17D9F" : "#656CD9" }}
                />
              }
              sx={{
                flex: 1,
                color: value === 1 ? "inherit" : "inherit",
                fontWeight: "bold",
                marginLeft: "20px",
                display: "inherit",
              }}
              {...a11yProps(1)}
            />
          )}
        </Tabs>
      </Box>
      <CustomTabPanel value={value} index={0}>
        {tab === "room" && (
          <RoomDetail
            MainImage={MainImage}
            data={data}
            handleImgOpen={handleImgOpen}
            tab={tab}
          />
        )}

        {tab === "guest" && (
          <GuestDetail
            data={data}
            tab={tab}
            sethandlegridrow={sethandlegridrow}
            handleImgOpen={handleImgOpen}
          />
        )}

        {tab === "booking" && (
          <BookingGuestDetail
            data={data}
            sethandlegridrow={sethandlegridrow}
            handleImgOpen={handleImgOpen}
          />
        )}
        {tab === "food" && (
          <BookingRoomServiceDetail
            data={data}
            sethandlegridrow={sethandlegridrow}
          />
        )}
      </CustomTabPanel>
    </Box>
  );
}
