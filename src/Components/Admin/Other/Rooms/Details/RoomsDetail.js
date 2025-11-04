import React, { useEffect, useMemo, useState } from "react";
import { LazyLoadImage } from "react-lazy-load-image-component";
import { FACILITIES, ROOM_ICONS } from "../Data/Data";
import {
  Box,
  Paper,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Chip,
  Grid,
} from "@mui/material";
const RoomDetail = ({ MainImage, data, handleImgOpen }) => {
  const handleSubImageClick = (ImageUrl) => {
    setFullImage(`${process.env.REACT_APP_API_URL}/uploads/rooms/${ImageUrl}`);
  };
  // const handleclose = () => sethandlegridrow((previos) => !previos);
  const [FullImage, setFullImage] = useState(null);
  const [roomData, setRoomData] = useState({});

  useEffect(() => {
    if (data && data?.images && data?.images[0]) {
      const image = data?.images[0];
      setFullImage(`${process.env.REACT_APP_API_URL}/uploads/rooms/${image}`);
    } else {
      setFullImage(MainImage);
    }

    let { Description, ...other } = data;
    setRoomData({ ...other, Description });
  }, [data]);

  return (
    <Box
      sx={{
        padding: "10px",
        height: "100%",
        overflow: "auto",
        marginTop: "-14px",
        "::-webkit-scrollbar": {
          width: "0px",
        },
      }}
    >
      <Box
        sx={{ width: "100%" }}
        display={"flex"}
        justifyContent={"space-evenly"}
      >
        <Box
          sx={{
            height: "170px",
            width: " 320px",
            borderRadius: "16px",
            boxShadow: "0px 15px 45px rgba(9, 0, 0, 0.1)",
            display: "flex",
            flexDirection: "row",
            ml: { xs: 0, sm: 0 },
            position: "relative",
          }}
        >
          <LazyLoadImage
            src={FullImage}
            loading="lazy"
            onClick={() => handleImgOpen(FullImage)}
            effect="blur"
            height="100%"
            width="100%"
            style={{
              height: "100%",
              width: "100%",
              borderRadius: "16px",
              cursor: "pointer",
            }}
          />
        </Box>
      </Box>
      <Box
        sx={{
          marginTop: "20px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "15px",
          overflow: "auto",
          "::-webkit-scrollbar": {
            width: "0px",
          },
        }}
      >
        {roomData &&
          roomData?.images &&
          roomData?.images.map((item, index) => {
            const image = item
              ? `${process.env.REACT_APP_API_URL}/uploads/rooms/${item}`
              : FullImage;
            return (
              <LazyLoadImage
                key={index}
                effect="blur"
                loading="lazy"
                src={image}
                onClick={() => {
                  handleSubImageClick(item);
                }}
                style={{
                  height: "70px",
                  width: "70px",
                  borderRadius: "16px",
                  cursor: "pointer",
                  boxShadow: "0px 120px 49px rgba(12, 0, 0, 0.1)",
                }}
              />
            );
          })}
      </Box>
      <List sx={{ pt: 3 }}>
        <Grid container spacing={2} sx={{ width: "100%" }}>
          {roomData &&
            Object.entries(roomData).map(([key, value], index) =>
              key === "images" || key === "Facilities" ? null : (
                <Grid item xs={12} sm={key === "Description" ? 12 : 6}>
                  <Paper
                    key={index}
                    sx={{
                      // padding: "10px",
                      // marginBottom: "10px",
                      border: "1px solid grey",
                      boxShadow: "0px 20px 09px rgba(12, 0, 0, 0.1)",
                    }}
                  >
                    <ListItem disablePadding>
                      <Grid container xs={12}>
                        <Grid
                          item
                          xs={key === "Description" ? 2 : 4}
                          display={"flex"}
                          pl={2}
                          justifyContent={"center"}
                          alignContent={"center"}
                          alignItems={"center"}
                          textAlign={"center"}
                        >
                          <ListItemIcon sx={{ fontSize: "1.7rem" }}>
                            {ROOM_ICONS[index]}
                          </ListItemIcon>
                        </Grid>
                        <Grid item xs={8}>
                          <ListItemText
                            primary={key ? key : ""}
                            secondary={value ? value : ""}
                          />
                        </Grid>
                      </Grid>
                    </ListItem>
                  </Paper>
                </Grid>
              )
            )}
        </Grid>
      </List>
    </Box>
  );
};
export default RoomDetail;
