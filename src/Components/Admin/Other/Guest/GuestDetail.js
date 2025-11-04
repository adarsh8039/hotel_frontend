import React, { useEffect, useState } from "react";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import { Box, Paper, Tooltip, Button, Grid } from "@mui/material";
import { GUEST_ICONS } from "../Rooms/Data/Data";
import { LazyLoadImage } from "react-lazy-load-image-component";

const GuestDetail = ({ data, sethandlegridrow, handleImgOpen }) => {
  const handleclose = () => {
    sethandlegridrow((previos) => !previos);
  };

  const handleSubImageClick = (ImageUrl) => {
    setFullImage(`${process.env.REACT_APP_API_URL}/uploads/guests/${ImageUrl}`);
  };
  // const handleclose = () => sethandlegridrow((previos) => !previos);
  const [FullImage, setFullImage] = useState(null);

  // useEffect(() => {
  //   if (data && data?.images && data?.images[0]) {
  //     const image = data?.images[0];
  //     setFullImage(`${process.env.REACT_APP_API_URL}/uploads/guests/${image}`);
  //   } else {
  //     setFullImage(MainImage);
  //   }
  // }, [data]);

  const placeHolderImage =
    "https://img.freepik.com/free-photo/young-bearded-man-with-striped-shirt_273609-5677.jpg?t=st=1715858901~exp=1715862501~hmac=6b7580e9bc96b16c776bef9f7222ee3588860ccd86d1360d4fa6ac3bb3d284d6&w=996";

  useEffect(() => {
    if (data && data?.document_images) {
      const image = data?.document_images[0];
      setFullImage(`${process.env.REACT_APP_API_URL}/uploads/guests/${image}`);
    } else {
      setFullImage(placeHolderImage);
    }
  }, [data]);

  return (
    <Box
      sx={{
        padding: "5px",
        height: "440px",
        overflow: "auto",
        "::-webkit-scrollbar": {
          width: "0px",
        },
      }}
    >
      <Box sx={{ width: "100%" }} display={"flex"} justifyContent={"end"}>
        <Tooltip title="Close">
          <Button variant="contained" color="error" onClick={handleclose}>
            Close
          </Button>
        </Tooltip>
      </Box>
      <Box
        sx={{
          padding: "10px",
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
          {data &&
            data?.document_images &&
            data?.document_images?.length > 0 &&
            data?.document_images.map((item, index) => {
              const image = item
                ? `${process.env.REACT_APP_API_URL}/uploads/guests/${item}`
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
        {/* <Box
          sx={{
            height: "170px",
            width: " 320px",
            borderRadius: "16px",
            boxShadow: "0px 15px 45px rgba(9, 0, 0, 0.1)",
          }}
        >
          {FullImage && (
            <LazyLoadImage
              src={FullImage}
              effect="blur"
              loading="lazy"
              height="100%"
              width="100%"
              onClick={() => handleImgOpen(FullImage)}
              style={{
                height: "100%",
                width: "100%",
                borderRadius: "16px",
                cursor: "pointer",
              }}
            />
          )}
        </Box> */}
      </Box>
      <List sx={{ pt: 3 }}>
        <Grid container spacing={2} sx={{ width: "100%" }}>
          {data &&
            Object.entries(data).map(([key, value], index) => {
              if (key !== "document_images") {
                return (
                  <>
                    <Grid item xs={12} sm={6}>
                      <Paper
                        sx={{
                          // padding: "10px",
                          // marginBottom: "10px",
                          border: "1px solid rgba(12, 0, 0, 0.1)",
                          boxShadow: "0px 20px 09px rgba(12, 0, 0, 0.1)",
                        }}
                      >
                        <ListItem disablePadding>
                          <Grid container xs={12}>
                            <Grid
                              item
                              xs={4}
                              display={"flex"}
                              pl={2}
                              justifyContent={"center"}
                              alignContent={"center"}
                              alignItems={"center"}
                              textAlign={"center"}
                            >
                              {/* <ListItemButton  */}
                              <ListItemIcon sx={{ fontSize: "1.7rem" }}>
                                {GUEST_ICONS[index]}
                              </ListItemIcon>
                            </Grid>
                            <Grid item xs={8}>
                              <ListItemText
                                primary={key ? key : ""}
                                secondary={value ? value : ""}
                              />
                              {/* </ListItemButton> */}
                            </Grid>
                          </Grid>
                        </ListItem>
                      </Paper>
                    </Grid>
                    {/* {(index % 2 !== 0 ||
                      index === Object.entries(data).length - 1) && (
                      <Grid item xs={6}>
                        {index + 1 < Object.entries(data).length && (
                          <Paper
                            sx={{
                              padding: "10px",
                              marginBottom: "10px",
                              border: "1px solid grey",
                              boxShadow: "0px 20px 09px rgba(12, 0, 0, 0.1)",
                            }}
                          >
                            <ListItem disablePadding>
                              <ListItemButton>
                                <ListItemIcon>
                                  {GUEST_ICONS[index + 1]}
                                </ListItemIcon>
                                <ListItemText
                                  primary={Object.entries(data)[index + 1][0]}
                                  secondary={Object.entries(data)[index + 1][1]}
                                />
                              </ListItemButton>
                            </ListItem>
                          </Paper>
                        )}
                      </Grid>
                    )} */}
                  </>
                );
              }
            })}
        </Grid>
      </List>
    </Box>
  );
};

export default GuestDetail;
