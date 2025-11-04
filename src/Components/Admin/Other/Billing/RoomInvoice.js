import React, { useRef, useState, useEffect } from "react";
import {
  Box,
  Typography,
  Paper,
  Stack,
  Grid,
  Divider,
  Button,
  Chip,
  useMediaQuery,
  Tooltip,
} from "@mui/material";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import { toWords } from "number-to-words";
import CollapsedBreadcrumbs from "../../Include/Breadcrumb";
import { LazyLoadImage } from "react-lazy-load-image-component";
import { useReactToPrint } from "react-to-print";
import Cookies from "js-cookie";
import { useDispatch, useSelector } from "react-redux";
import "./print.css";
import {
  RoomInvoiceAPI,
  RoomInvoiceComplete_Status,
} from "../../../../store/Slice/BillingSlice/BillingSlice";
import PrintTwoToneIcon from "@mui/icons-material/PrintTwoTone";
import { MySwal } from "../../../../Model/Alert/SuccessAlert";
import { NavLink, useParams } from "react-router-dom";
import dayjs from "dayjs";
import { GetApiAdmin } from "../../../../store/Slice/AdminProfileSlice/AdminSlice";
import stamp from "../../../../Assets/img/rajpalace_stamp2.png";
import sign from "../../../../Assets/img/rajpalace_sign.png";
const BreadCrumbLink = [
  {
    id: 1,
    name: "Home",
    link: "/",
  },
  {
    id: 2,
    name: "Billing",
    link: "/billing",
  },
  {
    id: 3,
    name: "Room-Invoice",
    link: "room-invoice",
  },
];
const RoomInvoice = () => {
  const { id } = useParams();
  const Token = Cookies.get("Token");
  const adminId = Cookies.get("userid");
  const IsMobile = useMediaQuery("(min-width:900px)");
  const dispatch = useDispatch();
  const { RoomInvoiceData } = useSelector((state) => state.BillingStore);
  const { AdminData } = useSelector((state) => state.AdminStore);

  const [record, setrecord] = useState([]);
  const [guest, setGuest] = useState(null);
  const [reservation, setReservation] = useState(null);
  const [room, setRoom] = useState(null);

  useEffect(() => {
    const FetchData = async () => {
      try {
        await dispatch(RoomInvoiceAPI({ Token, id }));
        await dispatch(GetApiAdmin({ Token, id: adminId }));
      } catch (error) {
        return error;
      }
    };
    FetchData();
  }, [Token, dispatch, id, adminId]);

  useEffect(() => {
    setrecord(RoomInvoiceData);
  }, [RoomInvoiceData]);

  useEffect(() => {
    if (record) {
      setGuest(record.guest);
      setReservation(record);
      setRoom(record.room);
    }
  }, [record]);

  const Billingref = useRef();
  const handlePrint = useReactToPrint({
    copyStyles: true,
    documentTitle: `Room_Invoice_${reservation?.invoice_num || ""}_${
      guest?.fullname || ""
    }`,
    content: () => Billingref.current,
  });

  const [amountInWord, setAmountInWord] = useState("");

  useEffect(() => {
    if (reservation?.total_price) {
      const words = toWords(reservation?.total_price);
      const formattedWords = words
        .replace(/-/g, " ") // Remove commas
        .replace(/,/g, "") // Remove commas
        .split(" ") // Split into words
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1)) // Capitalize each word
        .join(" ") // Join back into a string
        .concat(" Rupees Only"); // Add "Only" at the end
      setAmountInWord(formattedWords);
    }
  }, [reservation?.total_price]);

  return (
    <Box sx={{ padding: "20px", width: "100%", color: "grey" }}>
      <Stack
        direction={IsMobile ? "row" : "column"}
        justifyContent={"space-between"}
      >
        <Typography variant="h5">Room Invoice</Typography>
        <CollapsedBreadcrumbs data={BreadCrumbLink} />
      </Stack>

      <Paper
        sx={{ mt: 2, marginX: IsMobile ? "4rem" : "0px", p: 2 }}
        elevation={24}
        id="paper-section"
      >
        <Box sx={{ width: "100%" }} display={"flex"} justifyContent={"end"}>
          <Tooltip title="Back">
            <NavLink to={"/billing?tab=ROOM"}>
              <Button variant="contained" color="error">
                Back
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
        <Paper
          ref={Billingref}
          sx={{
            m: 5,
            border: "1px solid black",
            p: 2,
            backgroundColor: "#e4f5ffaa",
            color: "#474747",
          }}
        >
          <Grid container spacing={1}>
            <Grid
              item
              xs={4}
              display={"flex"}
              justifyContent={"center"}
              alignContent={"center"}
              alignItems={"center"}
            >
              <Typography
                sx={{
                  fontWeight: "400",
                  fontSize: "1.8rem",
                  fontFamily: "serif",
                }}
                textAlign={"center"}
                display={"flex"}
                justifyContent={"center"}
                alignContent={"center"}
                alignItems={"center"}
              >
                GSTIN : &nbsp;
                <span style={{ fontSize: "1.8rem", fontWeight: "800" }}>
                  {AdminData?.gst_number || ""}
                </span>
              </Typography>
            </Grid>
            <Grid item xs={4}>
              <Typography
                variant="h3"
                color={"secondary"}
                textAlign={"center"}
                display={"flex"}
                alignContent={"start"}
                justifyContent={"center"}
                fontFamily={"serif"}
                fontWeight={"700"}
                sx={{
                  textDecoration: "underline",
                  color: "#9c27b0",
                  textUnderlineOffset: "5px",
                }}
              >
                {/* <span style={{  }}> */}
                Tax Invoice
                {/* </span> */}
              </Typography>
            </Grid>
            <Grid
              item
              xs={4}
              display={"flex"}
              flexDirection={"column"}
              justifyContent={"center"}
              alignContent={"end"}
              alignItems={"end"}
            >
              <Typography
                sx={{
                  fontWeight: "400",
                  fontSize: "1.6rem",
                  fontFamily: "serif",
                }}
                textAlign={"center"}
                display={"flex"}
                flexDirection={"row"}
                justifyContent={"end"}
                alignContent={"start"}
              >
                Email :&nbsp;
                <span
                  style={{
                    fontSize: "1.6rem",
                    fontWeight: "800",
                    fontFamily: "serif",
                  }}
                >
                  {AdminData?.email || ""}{" "}
                </span>
              </Typography>
              <Typography
                sx={{
                  fontWeight: "400",
                  fontSize: "1.7rem",
                  fontFamily: "serif",
                }}
                textAlign={"center"}
                display={"flex"}
                flexDirection={"row"}
                justifyContent={"end"}
                alignContent={"start"}
              >
                Phone No :&nbsp;
                <span style={{ fontSize: "1.7rem", fontWeight: "800" }}>
                  {AdminData?.phone_number || ""}{" "}
                </span>
              </Typography>
            </Grid>
          </Grid>
          <Divider sx={{ marginTop: 2 }} />
          <Grid container>
            {/* <Grid item sm={12} justifyContent={"center"}>
              <Box textAlign={"center"}>
                <LazyLoadImage
                loading="lazy"
                  src={logo}
                  effect="blur"
                  height={"70px"}
                  width={"90px"}
                />
              </Box>
            </Grid> */}
            <Grid item xs={12}>
              <Typography
                variant="h2"
                textAlign={"center"}
                sx={{ fontWeight: "700", fontFamily: "serif" }}
              >
                {AdminData?.fullname || ""}
                {/* HOTEL RAJ PALACE */}
              </Typography>
            </Grid>
            <Grid item xs={12}>
              <Typography
                variant="h4"
                fontFamily={"serif"}
                textAlign={"center"}
                fontWeight={"400"}
              >
                {AdminData?.address || ""}
                {/* NEAR BUS STAND , <b>MERTA CITY</b> - 341510 (RAJ.) */}
              </Typography>
            </Grid>
          </Grid>
          <Divider xs={12} sx={{ marginTop: 2 }} />
          <Grid container xs={12} sx={{ mt: 1 }}>
            <Grid item xs={5}>
              {reservation ? (
                <>
                  <Typography variant="h5">
                    Invoice No.{" "}
                    <b
                      style={{
                        color: "#9c27b0",
                        fontFamily: "serif",
                        fontSize: "2rem",
                      }}
                    >
                      {reservation?.invoice_num || ""}
                    </b>
                  </Typography>
                </>
              ) : (
                <Typography variant="h5">
                  Reservation information loading...
                </Typography>
              )}
            </Grid>
            <Grid
              container
              item
              xs={7}
              display={"flex"}
              alignContent={"end"}
              pb={1}
            >
              <Grid item xs={6}>
                {room ? (
                  <>
                    <Typography variant="h4">{room?.title}</Typography>
                  </>
                ) : (
                  <Typography variant="h5">
                    Reservation information loading...
                  </Typography>
                )}
              </Grid>
              <Grid item xs={6}>
                {reservation ? (
                  <>
                    <Typography
                      variant="h5"
                      sx={{ fontFamily: "serif" }}
                      textAlign={"right"}
                    >
                      Date :{" "}
                      <span style={{ fontSize: "1.5rem", fontWeight: "800" }}>
                        {reservation?.invoice_date
                          ? dayjs(reservation?.invoice_date).format(
                              "DD/MM/YYYY, hh:mm A"
                            )
                          : ""}
                      </span>
                    </Typography>
                  </>
                ) : (
                  <Typography variant="h5">
                    Reservation information loading...
                  </Typography>
                )}
              </Grid>
            </Grid>
          </Grid>
          <Grid container sx={{ mt: 2 }}>
            <Grid item xs={6}>
              <Stack direction={"column"}>
                {guest ? ( // Check if guest is not null before accessing its properties
                  <Typography
                    variant="h4"
                    mb={2}
                    mr={4}
                    sx={{ fontFamily: "serif", fontWeight: "500" }}
                  >
                    Name : {guest?.fullname || ""}
                  </Typography>
                ) : (
                  <Typography variant="h6">
                    Guest information loading...
                  </Typography>
                )}
                <Typography variant="h6" mr={4}>
                  BILLED TO
                </Typography>
                {guest ? ( // Check if guest is not null before accessing its properties
                  <>
                    <Typography
                      variant="h5"
                      mr={4}
                      sx={{ fontFamily: "serif", fontWeight: "800" }}
                    >
                      {guest?.company_name || ""}
                    </Typography>
                    <Typography
                      variant="h5"
                      mr={4}
                      sx={{ fontFamily: "serif", fontWeight: "800" }}
                    >
                      GSTIN : {guest?.company_gst || ""}
                    </Typography>
                    <Typography variant="h6" mt={1}>
                      Mobile No
                    </Typography>
                    <Typography variant="h5" sx={{ fontFamily: "serif" }}>
                      <span style={{ fontSize: "1.5rem", fontWeight: "800" }}>
                        {guest?.phone_number || ""}
                      </span>
                    </Typography>
                    <Typography variant="h6" mt={1}>
                      Email
                    </Typography>
                    <Typography variant="h5" sx={{ fontFamily: "serif" }}>
                      <span style={{ fontSize: "1.5rem", fontWeight: "800" }}>
                        {guest?.email || ""}
                      </span>
                    </Typography>
                  </>
                ) : (
                  <Typography variant="h6">
                    Guest information loading...
                  </Typography>
                )}
              </Stack>
            </Grid>
            <Grid item xs={6} display={"flex"} justifyContent={"end"}>
              <Stack direction={"column"}>
                {reservation ? ( // Check if guest is not null before accessing its properties
                  <>
                    <Typography variant="h6" mt={1} textAlign={"right"}>
                      Check-In
                    </Typography>
                    <Typography
                      variant="h5"
                      sx={{ fontFamily: "serif" }}
                      textAlign={"right"}
                    >
                      <span style={{ fontSize: "1.5rem", fontWeight: "800" }}>
                        {reservation?.check_in
                          ? dayjs(reservation?.check_in).format(
                              "DD/MM/YYYY, hh:mm A"
                            )
                          : ""}
                      </span>
                    </Typography>

                    <Typography variant="h6" mt={1} textAlign={"right"}>
                      Check-out
                    </Typography>
                    <Typography
                      variant="h5"
                      sx={{ fontFamily: "serif" }}
                      textAlign={"right"}
                    >
                      <span style={{ fontSize: "1.5rem", fontWeight: "800" }}>
                        {reservation?.check_out
                          ? dayjs(reservation?.check_out).format(
                              "DD/MM/YYYY, hh:mm A"
                            )
                          : ""}
                      </span>
                    </Typography>
                    <Typography variant="h6" mt={1} textAlign={"right"}>
                      Booking Status
                    </Typography>
                    <Typography
                      variant="h5"
                      sx={{ fontFamily: "serif" }}
                      textAlign={"right"}
                    >
                      {reservation &&
                        reservation?.status &&
                        reservation?.status === "COMPLETED" && (
                          <Chip
                            variant="outlined"
                            label={reservation?.status}
                            color="success"
                            sx={{
                              fontSize: "1rem",
                              fontWeight: 700,
                            }}
                          />
                        )}

                      {reservation &&
                        reservation?.status &&
                        reservation?.status === "BOOKED" && (
                          <Chip
                            sx={{
                              fontSize: "1rem",
                              fontWeight: 700,
                            }}
                            variant="outlined"
                            label={reservation?.status}
                            color="info"
                          />
                        )}

                      {reservation &&
                        reservation?.status &&
                        reservation?.status === "CANCELLED" && (
                          <Chip
                            variant="outlined"
                            sx={{
                              fontSize: "1rem",
                              fontWeight: 700,
                            }}
                            label={reservation?.status}
                            color="error"
                          />
                        )}
                    </Typography>
                  </>
                ) : (
                  <Typography variant="h6">
                    Guest information loading...
                  </Typography>
                )}
              </Stack>
            </Grid>
            {/* <Grid item lg={2}>
              <Box sx={{ display: "flex", justifyContent: "end" }}>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "end",
                  }}
                >
                  {reservation ? (
                    <>
                      <Typography variant="h6" mr={3}>
                        Invoice No : {reservation?.invoice_num || ""}
                      </Typography>
                      <Typography variant="h6">
                        Date :{" "}
                        {reservation?.booking_date
                          ? new Date(
                              reservation?.booking_date
                            ).toLocaleDateString()
                          : ""}
                      </Typography>
                    </>
                  ) : (
                    <Typography variant="h6">
                      Reservation information loading...
                    </Typography>
                  )}
                </Box>
              </Box>
            </Grid> */}
            <Grid item sm={12}>
              <Stack mt={5}>
                <Grid container mb={2}>
                  <Grid item xs={12}>
                    <TableContainer
                      component={Box}
                      height={"100%"}
                      width={"100%"}
                    >
                      <Table>
                        <TableHead className="theader">
                          <TableRow>
                            <TableCell
                              scope="col"
                              style={{
                                border: "1px solid black",
                                fontWeight: 400,
                                textAlign: "center",
                                padding: "2px",
                              }}
                              colSpan={2}
                            >
                              <Typography
                                variant="h4"
                                sx={{ fontFamily: "serif", fontWeight: 700 }}
                              >
                                Reservation Details
                              </Typography>
                            </TableCell>
                            {/* <TableCell
                              scope="col"
                              style={{ border: "1px solid black" }}
                            >
                              <Typography
                                variant="h6"
                                sx={{ fontWeight: 400 }}
                              >
                                Amount
                              </Typography>
                            </TableCell> */}
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {room ? (
                            <>
                              {/* <TableRow>
                                <TableCell
                                  scope="row"
                                  className="trowHeader"
                                  style={{
                                    width: "90%",
                                    border: "1px solid black",
                                    fontWeight: 400,
                                  }}
                                >
                                  <Typography variant="h6">
                                    Room No
                                  </Typography>
                                </TableCell>
                                <TableCell
                                  style={{ border: "1px solid black" }}
                                >
                                  <Typography variant="h6">
                                    {room?.title || ""}
                                  </Typography>
                                </TableCell>
                              </TableRow> */}
                              {/* {room?.bed_type && (
                                <TableRow>
                                  <TableCell
                                    scope="row"
                                    className="trowHeader"
                                    style={{
                                      width: "95%",
                                      border: "1px solid black",
                                      fontWeight: 400,
                                    }}
                                  >
                                    <Typography variant="h6">
                                      Bed Type
                                    </Typography>
                                  </TableCell>
                                  <TableCell
                                    style={{ border: "1px solid black" }}
                                  >
                                    <Typography variant="h6">
                                      {room?.bed_type || ""}
                                    </Typography>
                                  </TableCell>
                                </TableRow>
                              )} */}
                              <TableRow>
                                <TableCell scope="row" className="trowHeader">
                                  <Typography variant="h6">
                                    Per day Rent
                                  </Typography>
                                </TableCell>
                                <TableCell
                                  style={{ border: "1px solid black" }}
                                >
                                  <Typography variant="h6">
                                    {reservation?.perdayprice || "0"}
                                  </Typography>
                                </TableCell>
                              </TableRow>

                              <TableRow>
                                <TableCell scope="row" className="trowHeader">
                                  <Typography variant="h6">
                                    Payment Status
                                  </Typography>
                                </TableCell>
                                <TableCell
                                  style={{ border: "1px solid black" }}
                                >
                                  {reservation &&
                                    reservation?.payment_status &&
                                    reservation?.payment_status === "PAID" && (
                                      <Chip
                                        variant="outlined"
                                        label={reservation?.payment_status}
                                        color="success"
                                        sx={{
                                          fontSize: "1rem",
                                          fontWeight: 700,
                                        }}
                                      />
                                    )}

                                  {reservation &&
                                    reservation?.payment_status &&
                                    reservation?.payment_status ===
                                      "PARTIAL" && (
                                      <Chip
                                        sx={{
                                          fontSize: "1rem",
                                          fontWeight: 700,
                                        }}
                                        variant="outlined"
                                        label={reservation?.payment_status}
                                        color="info"
                                      />
                                    )}

                                  {reservation &&
                                    reservation?.payment_status &&
                                    reservation?.payment_status ===
                                      "UNPAID" && (
                                      <Chip
                                        variant="outlined"
                                        sx={{
                                          fontSize: "1rem",
                                          fontWeight: 700,
                                        }}
                                        label={reservation?.payment_status}
                                        color="error"
                                      />
                                    )}
                                </TableCell>
                              </TableRow>

                              <TableRow>
                                <TableCell scope="row" className="trowHeader">
                                  <Typography variant="h6">
                                    Total Days
                                  </Typography>
                                </TableCell>
                                <TableCell
                                  style={{ border: "1px solid black" }}
                                >
                                  <Typography variant="h6">
                                    {reservation
                                      ? reservation?.total_days
                                      : "-"}
                                  </Typography>
                                </TableCell>
                              </TableRow>

                              <TableRow>
                                <TableCell scope="row" className="trowHeader">
                                  <Typography variant="h6">
                                    Advance Amount
                                  </Typography>
                                </TableCell>
                                <TableCell
                                  style={{ border: "1px solid black" }}
                                >
                                  <Typography variant="h6">
                                    {reservation
                                      ? reservation?.adv_payment
                                      : ""}
                                  </Typography>
                                </TableCell>
                              </TableRow>
                            </>
                          ) : (
                            <Typography variant="h6">
                              Room information loading...
                            </Typography>
                          )}
                        </TableBody>
                      </Table>
                    </TableContainer>
                  </Grid>
                </Grid>
                <Grid container>
                  <Grid item xs={6}>
                    <Box
                      border={"1px solid black"}
                      borderRight={"none"}
                      height={"100%"}
                      p={2}
                    >
                      <Box sx={{ display: "flex", flexDirection: "column" }}>
                        <Typography variant="h6">
                          Invoice Amount In Words
                        </Typography>
                        <Typography
                          variant="h5"
                          fontWeight={800}
                          fontFamily={"serif"}
                        >
                          {amountInWord}
                        </Typography>
                      </Box>

                      <Box sx={{ mt: 2 }}>
                        <Typography variant="h6" sx={{ fontSize: "17px" }}>
                          Terms and Conditions
                        </Typography>
                        <Typography
                          variant="h5"
                          fontWeight={800}
                          fontFamily={"serif"}
                        >
                          Thanks for doing business with us! Any complaint must
                          be made within 7 days of receiving the invoice.
                          Payment must be made within 30 days from the date of
                          invoice.
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                  <Grid item xs={6}>
                    <Box height={"100%"}>
                      <Table height={"100%"}>
                        <TableBody>
                          <TableRow>
                            <TableCell scope="row" className="trowHeader">
                              <Typography variant="h6">Sub Total</Typography>
                            </TableCell>
                            <TableCell
                              style={{
                                border: "1px solid black",
                                width: "5%",
                              }}
                            >
                              <Typography
                                variant="h6"
                                display={"flex"}
                                justifyContent={"end"}
                                align={"right"}
                                sx={{ fontSize: "15px" }}
                              >
                                {reservation ? reservation?.taxable_price : "0"}
                              </Typography>
                            </TableCell>
                          </TableRow>

                          <TableRow>
                            <TableCell scope="row" className="trowHeader">
                              <Typography variant="h6">Discount</Typography>
                            </TableCell>
                            <TableCell
                              style={{
                                border: "1px solid black",
                                width: "5%",
                              }}
                            >
                              <Typography
                                variant="h6"
                                display={"flex"}
                                justifyContent={"end"}
                                align={"right"}
                                sx={{ fontSize: "15px" }}
                              >
                                {reservation ? reservation?.discount : "0"}
                              </Typography>
                            </TableCell>
                          </TableRow>

                          <TableRow>
                            <TableCell className="trowHeader">
                              <Typography variant="h6">CGST 6%</Typography>
                            </TableCell>
                            <TableCell
                              style={{
                                border: "1px solid black",
                              }}
                            >
                              <Typography
                                variant="h6"
                                display={"flex"}
                                justifyContent={"end"}
                                align={"right"}
                                sx={{ fontSize: "15px" }}
                              >
                                {reservation ? reservation?.cgst : "0"}
                              </Typography>
                            </TableCell>
                          </TableRow>

                          <TableRow>
                            <TableCell className="trowHeader">
                              <Typography variant="h6">SGST 6%</Typography>
                            </TableCell>
                            <TableCell
                              style={{
                                border: "1px solid black",
                              }}
                            >
                              <Typography
                                variant="h6"
                                display={"flex"}
                                justifyContent={"end"}
                                align={"right"}
                                sx={{ fontSize: "15px" }}
                              >
                                {reservation ? reservation?.sgst : "0"}
                              </Typography>
                            </TableCell>
                          </TableRow>

                          <TableRow>
                            <TableCell className="trowHeader">
                              <Typography variant="h6">IGST 12%</Typography>
                            </TableCell>
                            <TableCell
                              style={{
                                border: "1px solid black",
                              }}
                            >
                              <Typography
                                variant="h6"
                                display={"flex"}
                                justifyContent={"end"}
                                align={"right"}
                                sx={{ fontSize: "15px" }}
                              >
                                {reservation ? reservation?.igst : "0"}
                              </Typography>
                            </TableCell>
                          </TableRow>

                          <TableRow>
                            <TableCell className="theader">
                              <Typography variant="h6">Total</Typography>
                            </TableCell>
                            <TableCell className="trowHeader">
                              <Typography
                                variant="h6"
                                display={"flex"}
                                justifyContent={"end"}
                                align={"right"}
                                sx={{ fontSize: "15px" }}
                              >
                                {reservation ? reservation?.total_price : "0"}
                              </Typography>
                            </TableCell>
                          </TableRow>
                        </TableBody>
                      </Table>
                    </Box>
                  </Grid>
                </Grid>
              </Stack>
            </Grid>
          </Grid>

          <Divider sx={{ marginTop: 2 }} />
          <Grid container sx={{ mt: 2 }} spacing={2}>
            <Grid item xs={4}>
              <Stack direction={"column"} justifyContent={"flex-start"} gap={1}>
                <Box textAlign={"left"}>
                  <Typography
                    variant="h4"
                    sx={{ fontFamily: "serif", fontWeight: 700 }}
                  >
                    THANK YOU !
                  </Typography>
                </Box>
                <Box
                  textAlign={"center"}
                  sx={{
                    height: "100px",
                    width: "224px",
                  }}
                ></Box>
                <Box textAlign={"left"}>
                  <Typography variant="h4" sx={{ fontFamily: "serif" }}>
                    Customer's Signature
                  </Typography>
                </Box>
              </Stack>
            </Grid>
            <Grid
              item
              xs={3}
              display={"flex"}
              justifyContent={"center"}
              alignContent={"center"}
              alignItems={"center"}
            >
             {!!AdminData?.stamp_image && 
             (<LazyLoadImage
                effect="blur"
                loading="lazy"
                src={`${process.env.REACT_APP_API_URL}/uploads/guests/${AdminData?.stamp_image}`}
                style={{
                  height: "17rem",
                  width: "17rem",
                  transform: "rotate(-10deg)",
                  backgroundPosition: "center",
                  backgroundRepeat: "no-repeat",
                  backgroundSize: "contain",
                }}
              />)
              }
            </Grid>
            <Grid item xs={5}>
              <Stack direction={"column"} justifyContent={"flex-end"} gap={1}>
                <Box textAlign={"right"}>
                  <Typography
                    variant="h4"
                    sx={{ fontFamily: "serif", fontWeight: 700 }}
                  >
                    For : {AdminData?.fullname || ""}
                  </Typography>
                </Box>
                <Box
                  textAlign={"center"}
                  sx={{
                    height: "100px",
                    width: "224px",
                  }}
                >
                {!!AdminData?.sign_image && 
                  (<LazyLoadImage
                    effect="blur"
                    loading="lazy"
                    src={`${process.env.REACT_APP_API_URL}/uploads/guests/${AdminData?.sign_image}`}
                    style={{
                      height: "100px",
                      width: "220px",
                      marginRight: "40px",
                    }}
                  />)
                  }
                </Box>

                <Box textAlign={"right"}>
                  <Typography variant="h4" sx={{ fontFamily: "serif" }}>
                    Manager / Reciptionist
                  </Typography>
                </Box>
              </Stack>
            </Grid>
          </Grid>
        </Paper>
      </Paper>

      <Stack
        display={"flex"}
        justifyContent={"center"}
        alignItems={"center"}
        direction={"row"}
        mt={5}
        gap={2}
      >
        <Button
          variant="contained"
          onClick={handlePrint}
          color="info"
          disabled={
            reservation &&
            reservation?.status &&
            reservation?.status === "CANCELLED"
              ? true
              : false
          }
        >
          Print
        </Button>
        {/* {reservation?.status && reservation?.status !== "COMPLETED" && (
          <Button
            variant="contained"
            onClick={handleCheckoutPrint}
            disabled
            color="warning"
          >
            <PrintTwoToneIcon /> Check out & Print
          </Button>
        )} */}
      </Stack>
    </Box>
  );
};
export default RoomInvoice;
