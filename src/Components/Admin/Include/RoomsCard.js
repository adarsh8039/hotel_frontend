import React, { useCallback, useEffect, useState } from "react";
import {
  Box,
  Paper,
  Typography,
  Grid,
  Stack,
  Button,
  IconButton,
  Tooltip,
  Chip,
} from "@mui/material";
import { LazyLoadImage } from "react-lazy-load-image-component";
import KingBedTwoToneIcon from "@mui/icons-material/KingBedTwoTone";
import placeholderImage from "../../../Assets/img/room-placeholder.webp";
import { FACILITIES } from "../Other/Rooms/Data/Data";
import "./RoomCards.css";
import Pagination from "@mui/material/Pagination";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import { AddBookingModel } from "../../../Model/Model";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import { NavLink, useNavigate } from "react-router-dom";
import { MySwal } from "../../../Model/Alert/SuccessAlert";
import {
  DisableRoomApi,
  GetRoomApi,
} from "../../../store/Slice/RoomsSlice/RoomSlice";
import { useDispatch } from "react-redux";
import Cookies from "js-cookie";

const RoomCard = ({
  data,
  sethandlegridrow,
  handlegridrow,
  filterDate,
  setfilterDate,
  setRoomdata,
  setotherdispalynone,
  otherdispalynone,
}) => {
  const TruncateDesccription = (description, maxlength) => {
    if (description) {
      if (description.length <= maxlength) {
        return description;
      }
      return description.substring(0, maxlength) + "...";
    } else {
      return null;
    }
  };

  let h6Style = {
    fontFamily: "'roboto',sans-serif",
    color: "#41525a",
    "&:hover": {
      color: "grey",
      textDecoration: "underline",
      cursor: "pointer",
    },
  };
  const rowDirection = {
    display: "flex",
    gap: "10px",
    flexDirection: "column",
  };

  const [translationValuesHouse, setTranslationValuesHouse] = useState([]);

  const setActiveImageSliderHome = (cardIndex, imageIndex) => {
    const newTranslationValues = [...translationValuesHouse];
    newTranslationValues[cardIndex] = `-${imageIndex * 100}%`;
    setTranslationValuesHouse(newTranslationValues);
  };

  const Token = Cookies.get("Token");
  const dispatch = useDispatch();

  const displayData = data;
  // const [page, setpage] = useState(1);
  // const perPageItem = 8;
  // const count = Math.ceil(data.length / perPageItem);
  // const displayData = data.slice((page - 1) * perPageItem, page * perPageItem);
  // const handleChange = (e, value) => setpage(value);

  const [BookingModelOpen, setBookingModelOpen] = useState(false);
  const [RoomData, setRoomData] = useState({});

  const handleBookingModel = (data) => {
    setBookingModelOpen(true);
    setRoomData(data);
  };

  const handleBookingModelclose = () => {
    setBookingModelOpen(false);
  };

  const [menuOpen, setmenuOpen] = useState(null);
  const [roomid, setroomid] = useState(null);
  const [roomDisabled, setRoomDisabled] = useState(null);
  const [roomBookingStatus, setRoomBookingStatus] = useState(null);

  const handleClick = (event, id, disabled, status) => {
    setmenuOpen(event.currentTarget);
    setroomid(id);
    setRoomDisabled(disabled);
    setRoomBookingStatus(status);
  };

  const handleClose = () => {
    setmenuOpen(null);
  };

  // const [EditBooking, setEditBooking] = useState(false);
  // const [EditBookingData, setEditBookingData] = useState([]);
  // const handleEditModelOpen = (data) => {
  //   setEditBooking(data);
  //   setEditBookingData(data);
  // };

  // const handleEditModelClose = () => setEditBooking(false);

  // const [otherdispalynone,setotherdispalynone]=useState(false)
  const [singledata, setsingledata] = useState({});

  //CAN NOT BE USECALLBACK HOOK
  const HandleImageClick = (data) => {
    const {
      title,
      room_size,
      bed_type,
      bookingStatus,
      description,
      facilities,
      floor_no,
      images,
      perdayprice,
    } = data;

    setRoomdata({
      Title: title,
      "Room Size": room_size,
      "Bed Type": bed_type,
      status: bookingStatus,
      Description: description,
      Facilities: facilities,
      "Floor No": floor_no,
      images: images,
      "Per Day Rent": perdayprice,
    });
    sethandlegridrow((previos) => !previos);
    setotherdispalynone((previous) => !previous);
    let singleroomdata = displayData.filter((val) => val.id === data.id);
    singleroomdata = { ...singleroomdata[0] };
    const arrayFacilities = FACILITIES.filter((facility, i) => {
      if (
        singleroomdata?.facilities &&
        Array.isArray(singleroomdata?.facilities) &&
        singleroomdata?.facilities.includes(facility.id.toString())
      ) {
        return facility;
      }
    });
    singleroomdata.facilities = arrayFacilities;
    setsingledata(singleroomdata);
  };

  // const HandleBookingCancel = async (values) => {
  //   try {
  //     const { id } = values.reservation;
  //     let data = filterDate;
  //     await dispatch(CancelBookApi({ Token, id }));
  //     await dispatch(GetRoomApi({ Token, data }));
  //   } catch (error) {
  //     return error;
  //   }
  // };

  const handleRoomDisable = async (id, disabled) => {
    try {
      MySwal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: `Yes, ${disabled ? "disable" : "enable"} it!`,
        confirmButtonColor: "#28a745",
        cancelButtonColor: "#dc3545",
        cancelButtonText: "No, cancel!",
      }).then(async (result) => {
        if (result.isConfirmed) {
          await dispatch(DisableRoomApi({ Token, id, values: { disabled } }));
          await dispatch(GetRoomApi({ Token, data: filterDate }));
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
      handleClose();
    } catch (error) {
      console.error("error", error);
      return error;
    }
  };

  // const handleRoomDelete = async (id) => {
  //   try {
  //     MySwal.fire({
  //       title: "Are you sure?",
  //       text: "You won't be able to revert this!",
  //       icon: "warning",
  //       showCancelButton: true,
  //       confirmButtonText: "Yes, delete it!",
  //       confirmButtonColor: "#28a745",
  //       cancelButtonColor: "#dc3545",
  //       cancelButtonText: "No, cancel!",
  //     }).then(async (result) => {
  //       if (result.isConfirmed) {
  //         await dispatch(DeleteRoomApi({ Token, id }));
  //         await dispatch(GetRoomApi({ Token, data: filterDate }));
  //       } else if (result.dismiss === MySwal.DismissReason.cancel) {
  //         MySwal.fire({
  //           title: "Cancelled",
  //           text: "Your data is safe.",
  //           icon: "error",
  //           confirmButtonText: "OK",
  //           confirmButtonColor: "#dc3545",
  //         });
  //       }
  //     });
  //   } catch (error) {
  //     return error;
  //   }
  //   handleClose();
  // },[]);

  return (
    <Box sx={{ height: "auto", overflow: "hidden" }}>
      {/* {!handlegridrow && (
        <Stack direction={"row"} justifyContent={"end"} mb={3}>
          <Pagination
            count={count}
            page={page}
            onChange={handleChange}
            variant="outlined"
            shape="rounded"
            color="info"
          />
        </Stack>
      )} */}

      <Grid container spacing={2}>
        {!otherdispalynone && displayData && displayData.length > 0 ? (
          displayData.map((item, index) => (
            <Grid
              item
              lg={handlegridrow ? 12 : 2}
              md={handlegridrow ? 12 : 3}
              sm={handlegridrow ? 12 : 4}
              xs={12}
              key={index}
            >
              <Paper
                sx={{
                  height: "100%",
                }}
              >
                <Box sx={{ position: "relative" }}>
                  <Box
                    sx={{
                      position: "absolute",
                      width: "100%",
                      zIndex: 1,
                      m: 1,
                      mt: 2,
                      display: "flex",
                      justifyContent: "space-between",
                    }}
                  >
                    {item.disabled ? (
                      <button className="status-btn-un">
                        <div className="status-btn-un-overlay"></div>
                        <span>MAINTAINANCE</span>
                      </button>
                    ) : item.bookingStatus === "UNAVAILABLE" ? (
                      <button className="status-btn-un">
                        <div className="status-btn-un-overlay"></div>
                        <span>{item.bookingStatus}</span>
                      </button>
                    ) : (
                      <button className="status-btn-av">
                        <div className="status-btn-av-overlay"></div>
                        <span>{item.bookingStatus}</span>
                      </button>
                    )}

                    <Tooltip title="More">
                      <IconButton
                        onClick={(event) => {
                          handleClick(
                            event,
                            item.id,
                            item.disabled,
                            item.bookingStatus
                          );
                        }}
                      >
                        <MoreVertIcon sx={{ color: "#4E586A" }} />
                      </IconButton>
                    </Tooltip>
                  </Box>

                  {item?.images && item?.images.length > 0 ? (
                    <div className="stacked-image">
                      {item?.images.map((image, imageIndex) => (
                        <div
                          key={imageIndex}
                          className="item-image"
                          onClick={() => {
                            HandleImageClick(item);
                          }}
                          style={{
                            transform: `translateX(${translationValuesHouse[index]})`,
                          }}
                        >
                          <LazyLoadImage
                            key={imageIndex}
                            loading="lazy"
                            src={
                              image
                                ? `${process.env.REACT_APP_API_URL}/uploads/rooms/${image}`
                                : placeholderImage
                            }
                            className="item-image"
                            effect="blur"
                            height={"100%"}
                            width={"100%"}
                          />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="stacked-image">
                      <div
                        className="item-image"
                        onClick={() => {
                          HandleImageClick(item);
                        }}
                      >
                        <LazyLoadImage
                          src={placeholderImage}
                          className="item-image"
                          effect="blur"
                          loading="lazy"
                          height={"100%"}
                          width={"100%"}
                        />
                      </div>
                    </div>
                  )}
                </Box>
                <div className="sliderbtn">
                  <ul>
                    {item?.images &&
                      item?.images.length > 0 &&
                      item?.images.map((btn, btnIndex) => (
                        <li key={btnIndex}>
                          <div
                            className="slider-btn"
                            onClick={() =>
                              setActiveImageSliderHome(index, btnIndex)
                            }
                          ></div>
                        </li>
                      ))}
                  </ul>
                </div>

                <Stack direction={"column"} sx={{ p: 2, mt: -3 }} gap={1}>
                  <Typography
                    variant="h6"
                    sx={h6Style}
                    onClick={() => HandleImageClick(item)}
                  >
                    {item.title}
                  </Typography>
                  <Typography
                    variant="h6"
                    sx={{
                      fontFamily: "'roboto',sans-serif",
                      color: "#EB554A",
                      fontSize: "18px",
                    }}
                  >
                    ₹{item.perdayprice} / Night
                  </Typography>
                  <Stack
                    direction={"row"}
                    sx={{ display: "flex", justifyContent: "space-between" }}
                  >
                    <Typography
                      variant="body"
                      sx={{ display: "flex", flexDirection: "column" }}
                    >
                      <b>Room Size</b>
                      {item?.room_size}
                    </Typography>{" "}
                    <Typography
                      variant="body"
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "flex-end",
                      }}
                    >
                      <b>Bed Type</b>
                      {item?.bed_type}
                    </Typography>
                  </Stack>
                  <Button
                    sx={{
                      mt: "3px",
                      transition: "0.5s",
                      "&:hover": {
                        background: "#656CD9",
                        color: "#fff",
                      },
                      height: "2rem",
                    }}
                    disabled={
                      item?.bookingStatus === "UNAVAILABLE" || item?.disabled
                    }
                    variant="outlined"
                    color="secondary"
                    onClick={() => {
                      handleBookingModel(item);
                    }}
                  >
                    Book
                  </Button>
                  {item?.bookingStatus === "UNAVAILABLE" && (
                    <Box
                      mb={1}
                      justifyContent={"start"}
                      alignItems={"center"}
                      display={"flex"}
                      gap={2}
                      flexDirection={{ xs: "column", sm: "row" }}
                      sx={{ flexWrap: "wrap" }}
                    >
                      <Stack direction={"row"}>
                        <Typography
                          variant="body"
                          sx={{
                            display: "flex",
                            flexDirection: "column",
                          }}
                        >
                          <b>Occupied By :</b>
                          {item?.reservation?.guest?.fullname}
                        </Typography>{" "}
                      </Stack>
                    </Box>
                  )}
                  {item.bookingStatus === "UNAVAILABLE" && (
                    <>
                      <NavLink to={`/reservation/${item.id}`}>
                        <Button
                          variant="outlined"
                          color="secondary"
                          size="small"
                        >
                          Booking Edit
                        </Button>
                      </NavLink>
                    </>
                  )}
                </Stack>
              </Paper>
            </Grid>
          ))
        ) : (
          <>
            {otherdispalynone && singledata && (
              <Grid
                item
                lg={handlegridrow ? 12 : 2}
                md={handlegridrow ? 12 : 4}
                sm={handlegridrow ? 12 : 6}
                xs={12}
              >
                <Paper>
                  <Box sx={{ position: "relative" }}>
                    <Box
                      sx={{
                        position: "absolute",
                        width: "100%",
                        zIndex: 1,
                        m: 1,
                        display: "flex",
                        justifyContent: "space-between",
                      }}
                    >
                      {singledata?.disabled ? (
                        <button className="status-btn-un">
                          <div className="status-btn-un-overlay"></div>
                          <span>MAINTAINANCE</span>
                        </button>
                      ) : singledata?.bookingStatus === "UNAVAILABLE" ? (
                        <button className="status-btn-un">
                          <div className="status-btn-un-overlay"></div>
                          <span>{singledata?.bookingStatus}</span>
                        </button>
                      ) : (
                        <button className="status-btn-av">
                          <div className="status-btn-av-overlay"></div>
                          <span>{singledata?.bookingStatus}</span>
                        </button>
                      )}
                      <Tooltip title="More">
                        <IconButton
                          onClick={(event) => {
                            handleClick(
                              event,
                              singledata?.id,
                              singledata?.disabled,
                              singledata?.bookingStatus
                            );
                          }}
                        >
                          <MoreVertIcon sx={{ color: "#4E586A" }} />
                        </IconButton>
                      </Tooltip>
                    </Box>

                    {singledata?.images && singledata?.images.length > 0 ? (
                      <div className="stacked-image">
                        {singledata?.images.map((image, imageIndex) => (
                          <div
                            key={imageIndex}
                            className="item-image"
                            onClick={() => {
                              HandleImageClick(singledata);
                            }}
                            style={{
                              height: "250px",
                              transform: `translateX(${translationValuesHouse[0]})`,
                            }}
                          >
                            <LazyLoadImage
                              key={imageIndex}
                              loading="lazy"
                              src={
                                image
                                  ? `${process.env.REACT_APP_API_URL}/uploads/rooms/${image}`
                                  : placeholderImage
                              }
                              className="item-image"
                              effect="blur"
                              height={"100%"}
                              width={"100%"}
                            />
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="stacked-image">
                        <div
                          className="item-image"
                          onClick={() => {
                            HandleImageClick(singledata);
                          }}
                          style={{
                            height: "250px",
                          }}
                        >
                          <LazyLoadImage
                            src={placeholderImage}
                            loading="lazy"
                            className="item-image"
                            effect="blur"
                            height={"100%"}
                            width={"100%"}
                          />
                        </div>
                      </div>
                    )}
                  </Box>
                  <div className="sliderbtn">
                    <ul>
                      {singledata?.images &&
                        singledata?.images.length > 0 &&
                        singledata?.images.map((btn, btnIndex) => (
                          <li key={btnIndex}>
                            <div
                              className="slider-btn"
                              onClick={() =>
                                setActiveImageSliderHome(0, btnIndex)
                              }
                            ></div>
                          </li>
                        ))}
                    </ul>
                  </div>
                  <Box sx={{ p: 2, mt: -3 }}>
                    <Stack
                      direction={{ xs: "columns", sm: "row" }}
                      justifyContent={"space-between"}
                      mt={1}
                    >
                      <Typography variant="h6">{singledata?.title}</Typography>
                      <Button
                        sx={{
                          mt: "3px",
                          transition: "0.5s",
                          "&:hover": {
                            background: "#656CD9",
                            color: "#fff",
                          },
                        }}
                        disabled={
                          singledata?.bookingStatus === "UNAVAILABLE" ||
                          singledata?.disabled
                        }
                        variant="outlined"
                        color="secondary"
                        onClick={() => {
                          handleBookingModel(singledata);
                        }}
                      >
                        Book
                      </Button>
                    </Stack>
                    <Box sx={{ mb: 1, mt: "1px" }}>
                      <Typography
                        variant="subtitle"
                        sx={{
                          fontFamily: "'roboto',sans-serif",
                          color: "#EB554A",
                          mt: -2,
                          mb: 1,
                          fontSize: "18px",
                        }}
                      >
                        ₹{singledata.perdayprice} / Night
                      </Typography>
                    </Box>
                    {singledata?.bookingStatus === "UNAVAILABLE" && (
                      <Box
                        mb={1}
                        justifyContent={"start"}
                        alignItems={"center"}
                        display={"flex"}
                        gap={2}
                        flexDirection={{ xs: "column", sm: "row" }}
                        sx={{ flexWrap: "wrap" }}
                      >
                        <Stack direction={"row"}>
                          <Typography variant="body" sx={rowDirection}>
                            <b>Occupied By :</b>
                            {singledata?.reservation?.guest?.fullname}
                          </Typography>{" "}
                        </Stack>
                      </Box>
                    )}
                    <Box
                      mb={1}
                      justifyContent={"start"}
                      display={"flex"}
                      alignItems={"center"}
                      gap={2}
                      flexDirection={{ xs: "column", sm: "row" }}
                      sx={{ flexWrap: "wrap" }}
                    >
                      <Stack direction={"row"}>
                        <Typography variant="body" sx={rowDirection}>
                          <b>Room Size :</b>
                          {singledata?.room_size}
                        </Typography>{" "}
                        &nbsp;&nbsp;
                        <Typography variant="body" sx={rowDirection}>
                          <KingBedTwoToneIcon />
                          {singledata?.bed_type}
                        </Typography>
                      </Stack>
                      {handlegridrow &&
                        singledata &&
                        singledata?.facilities &&
                        singledata?.facilities.map(({ id, icon, label }) => (
                          <Stack key={id}>
                            <Typography variant="body" sx={rowDirection}>
                              {icon}
                              {label}
                            </Typography>
                          </Stack>
                        ))}
                    </Box>
                    <Typography
                      variant="subtitle"
                      sx={{
                        fontFamily: "'roboto',sans-serif",
                        color: "#738395",
                      }}
                    >
                      {TruncateDesccription(singledata?.description, 150)}
                    </Typography>

                    {singledata?.bookingStatus === "UNAVAILABLE" && (
                      <Box
                        mt={2}
                        display={"flex"}
                        justifyContent={"space-between"}
                      >
                        <NavLink to={`/reservation/${singledata?.id}`}>
                          <Button
                            variant="outlined"
                            color="secondary"
                            size="small"
                          >
                            Booking Edit
                          </Button>
                        </NavLink>
                      </Box>
                    )}
                  </Box>
                </Paper>
              </Grid>
            )}
          </>
        )}
      </Grid>
      {BookingModelOpen && (
        <AddBookingModel
          RoomNo={RoomData}
          open={BookingModelOpen}
          handleBookingModelclose={handleBookingModelclose}
          filterDate={filterDate}
          setfilterDate={setfilterDate}
        />
      )}
      {/* {!handlegridrow && (
        <Stack direction={"row"} justifyContent={"end"} mt={3}>
          <Pagination
            count={count}
            page={page}
            onChange={handleChange}
            variant="outlined"
            shape="rounded"
            color="info"
          />
        </Stack>
      )} */}
      <Menu
        id="basic-menu"
        anchorEl={menuOpen}
        open={Boolean(menuOpen)}
        onClose={handleClose}
        MenuListProps={{
          "aria-labelledby": "basic-button",
        }}
      >
        <NavLink
          to={`/edit-rooms/${roomid}`}
          style={{ textDecoration: "none" }}
        >
          <MenuItem onClick={handleClose}>
            <Typography variant="body" color={"secondary"}>
              Edit
            </Typography>
          </MenuItem>
        </NavLink>

        {roomDisabled && roomBookingStatus === "AVAILABLE" && (
          <MenuItem
            onClick={() => {
              handleRoomDisable(roomid, false);
            }}
          >
            <Typography variant="body" color={"error"}>
              Enable
            </Typography>
          </MenuItem>
        )}

        {!roomDisabled && roomBookingStatus === "AVAILABLE" && (
          <MenuItem
            onClick={() => {
              handleRoomDisable(roomid, true);
            }}
          >
            <Typography variant="body" color={"error"}>
              Disable
            </Typography>
          </MenuItem>
        )}
        {/* <MenuItem
          onClick={() => {
            handleRoomDelete(roomid);
          }}
        >
          <Typography variant="body" color={"error"}>
            Delete
          </Typography>
        </MenuItem> */}
      </Menu>
    </Box>
  );
};

export default RoomCard;
