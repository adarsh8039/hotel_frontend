import React, { useEffect, useState } from "react";
import { Box, Tooltip, Button, Grid, Typography } from "@mui/material";
import GuestCard from "../../Include/GuestCard";

const BookingGuestDetail = ({ data, sethandlegridrow, handleImgOpen }) => {
  const handleclose = () => {
    sethandlegridrow((previos) => !previos);
  };

  const [genderCount, setGenderCount] = useState({
    male: 0,
    female: 0,
    child: 0,
  });

  useEffect(() => {
    setGenderCount({
      male: 0,
      female: 0,
      child: 0,
    });
    data.forEach((item) => {
      if (item?.gender) {
        switch (item?.gender) {
          case "MALE":
            setGenderCount((prev) => {
              let { male, ...other } = prev;
              ++male;
              return { ...other, male };
            });
            break;
          case "FEMALE":
            setGenderCount((prev) => {
              let { female, ...other } = prev;
              ++female;
              return { ...other, female };
            });
            break;
          case "CHILD":
            setGenderCount((prev) => {
              let { child, ...other } = prev;
              ++child;
              return { ...other, child };
            });
            break;
        }
      }
    });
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
      <Box
        sx={{ width: "100%", mb: 2 }}
        display={"flex"}
        justifyContent={"space-between"}
        alignItems={"center"}
        alignContent={"center"}
      >
        <Typography variant="h5">
          {data && data.length > 0
            ? `Male : ${genderCount.male} Female : ${genderCount.female} Children : ${genderCount.child}`
            : ""}
        </Typography>
        <Tooltip title="Close">
          <Button variant="contained" color="error" onClick={handleclose}>
            Close
          </Button>
        </Tooltip>
      </Box>
      <Grid
        container
        display={"flex"}
        justifyContent={"center"}
        alignItems={"center"}
        alignContent={"center"}
      >
        {data &&
          data.map((item, index) => (
            <GuestCard data={item} handleImgOpen={handleImgOpen} key={index} />
          ))}
      </Grid>
    </Box>
  );
};

export default BookingGuestDetail;
