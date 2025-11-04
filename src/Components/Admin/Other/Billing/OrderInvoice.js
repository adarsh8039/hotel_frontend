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
import { NavLink, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Cookies from "js-cookie";
import "./print.css";
import { OrderInvoiceAPI } from "../../../../store/Slice/BillingSlice/BillingSlice";
import { GetApiAdmin } from "../../../../store/Slice/AdminProfileSlice/AdminSlice";
import dayjs from "dayjs";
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
    name: "order-Invoice",
    link: "order-invoice",
  },
];
const OrderInvoice = () => {
  const Billingref = useRef();
  const IsMobile = useMediaQuery("(min-width:900px)");

  const { id } = useParams();
  const dispatch = useDispatch();
  const Token = Cookies.get("Token");
  const adminId = Cookies.get("userid");
  const [record, setrecord] = useState([]);
  const { OrderInvoiceData } = useSelector((state) => state.BillingStore);
  const { AdminData } = useSelector((state) => state.AdminStore);

  useEffect(() => {
    const FetchData = async () => {
      try {
        await dispatch(OrderInvoiceAPI({ Token, id }));
        await dispatch(GetApiAdmin({ Token, id: adminId }));
      } catch (error) {
        console.error("error", error);
        return error;
      }
    };
    FetchData();
  }, [Token, dispatch, id, adminId]);

  useEffect(() => {
    setrecord(OrderInvoiceData);
  }, [OrderInvoiceData]);

  const handlePrint = useReactToPrint({
    copyStyles: true,
    documentTitle: `Order_Invoice_${record?.invoice_num}_${record?.fullname}`,
    content: () => Billingref.current,
  });

  const [amountInWord, setAmountInWord] = useState("");

  useEffect(() => {
    if (record?.total) {
      const words = toWords(record?.total);
      const formattedWords = words
        .replace(/-/g, " ") // Remove commas
        .replace(/,/g, "") // Remove commas
        .split(" ") // Split into words
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1)) // Capitalize each word
        .join(" ") // Join back into a string
        .concat(" Rupees Only"); // Add "Only" at the end
      setAmountInWord(formattedWords);
    }
  }, [record?.total]);

  return (
    <Box sx={{ padding: "20px", width: "100%", color: "grey" }}>
      <Stack
        direction={IsMobile ? "row" : "column"}
        justifyContent={"space-between"}
      >
        <Typography variant="h6">Order Invoice</Typography>
        <CollapsedBreadcrumbs data={BreadCrumbLink} />
      </Stack>

      <Paper
        sx={{ mt: 2, marginX: IsMobile ? "4rem" : "0px", p: 3 }}
        elevation={24}
        id="paper-section"
      >
        <Box sx={{ width: "100%" }} display={"flex"} justifyContent={"end"}>
          <Tooltip title="Back">
            <NavLink to={"/billing?tab=ORDER"}>
              <Button variant="contained" color="error">
                Back
              </Button>
            </NavLink>
          </Tooltip>
        </Box>
        <Paper
          sx={{
            m: 5,
            border: "1px solid black",
            p: 2,
            backgroundColor: "#e4f5ffaa",
            color: "#474747",
          }}
          ref={Billingref}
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
              {record ? (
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
                      {record?.invoice_num || ""}
                    </b>
                  </Typography>
                </>
              ) : (
                <Typography variant="h6">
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
                {record ? (
                  <>
                    <Typography variant="h6">{record?.title}</Typography>
                  </>
                ) : (
                  <Typography variant="h6">
                    Reservation information loading...
                  </Typography>
                )}
              </Grid>
              <Grid item xs={6}>
                {record ? (
                  <>
                    <Typography
                      variant="h5"
                      sx={{ fontFamily: "serif" }}
                      textAlign={"right"}
                    >
                      Date :{" "}
                      <span style={{ fontSize: "1.5rem", fontWeight: "800" }}>
                        {record?.order_date
                          ? dayjs(record?.order_date).format("DD/MM/YYYY")
                          : ""}
                      </span>
                    </Typography>
                  </>
                ) : (
                  <Typography variant="h6">
                    Reservation information loading...
                  </Typography>
                )}
              </Grid>
            </Grid>
          </Grid>

          <Grid container sx={{ mt: 2 }}>
            <Grid item xs={6}>
              <Stack direction={"column"}>
                <Typography variant="h6" mr={4}>
                  BILLED TO
                </Typography>
                {record ? ( // Check if guest is not null before accessing its properties
                  <>
                    <Typography
                      variant="h5"
                      mr={4}
                      sx={{ fontFamily: "serif" }}
                    >
                      <span style={{ fontSize: "1.5rem", fontWeight: "800" }}>
                        {record?.fullname || ""}
                      </span>
                    </Typography>
                    <Typography variant="h6" mt={1}>
                      Mobile No
                    </Typography>
                    <Typography variant="h6" sx={{ fontFamily: "serif" }}>
                      <span style={{ fontSize: "1.5rem", fontWeight: "800" }}>
                        {record?.phone_number || ""}
                      </span>
                    </Typography>
                    {record?.email && (
                      <>
                        <Typography variant="h6" mt={1}>
                          E-mail
                        </Typography>
                        <Typography variant="h6" sx={{ fontFamily: "serif" }}>
                          <span
                            style={{ fontSize: "1.5rem", fontWeight: "800" }}
                          >
                            {record?.email || ""}
                          </span>
                        </Typography>
                      </>
                    )}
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
                {record ? ( // Check if record is not null before accessing its properties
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
                        {record?.check_in
                          ? dayjs(record?.check_in).format("DD/MM/YYYY")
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
                        {record?.check_out
                          ? dayjs(record?.check_out).format("DD/MM/YYYY")
                          : ""}
                      </span>
                    </Typography>
                    <Typography variant="h6" mt={1} textAlign={"right"}>
                      Payment Status
                    </Typography>
                    <Typography
                      variant="h6"
                      sx={{ fontFamily: "serif" }}
                      textAlign={"right"}
                    >
                      {record &&
                        record?.payment_status &&
                        record?.payment_status === "PAID" && (
                          <Chip
                            variant="outlined"
                            label={record?.payment_status}
                            color="success"
                            sx={{
                              fontSize: "1rem",
                              fontWeight: 700,
                            }}
                          />
                        )}

                      {record &&
                        record?.payment_status &&
                        record?.payment_status === "PARTIAL" && (
                          <Chip
                            sx={{
                              fontSize: "1rem",
                              fontWeight: 700,
                            }}
                            variant="outlined"
                            label={record?.payment_status}
                            color="info"
                          />
                        )}

                      {record &&
                        record?.payment_status &&
                        record?.payment_status === "UNPAID" && (
                          <Chip
                            variant="outlined"
                            sx={{
                              fontSize: "1rem",
                              fontWeight: 700,
                            }}
                            label={record?.payment_status}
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
            <Grid item sm={12}>
              <Stack mt={5}>
                <Grid container mb={2}>
                  <Grid item xs={12}>
                    <TableContainer
                      className="tableContainer"
                      component={Box}
                      height={"100%"}
                    >
                      <Table className="tableContainer">
                        <TableHead className="theader">
                          <TableRow>
                            <TableCell
                              scope="col"
                              className="theader"
                              sx={{ width: "5%" }}
                            >
                              <Typography variant="h6" sx={{ fontWeight: 400 }}>
                                Sr. No.
                              </Typography>
                            </TableCell>
                            <TableCell
                              scope="col"
                              className="theader"
                              sx={{ width: "60%" }}
                            >
                              <Typography
                                variant="h6"
                                sx={{ fontWeight: 400, textAlign: "center" }}
                              >
                                Food
                              </Typography>
                            </TableCell>
                            <TableCell
                              scope="col"
                              className="theader"
                              sx={{ width: "10%" }}
                            >
                              <Typography
                                variant="h6"
                                sx={{ fontWeight: 400, textAlign: "center" }}
                              >
                                Quantity
                              </Typography>
                            </TableCell>
                            <TableCell
                              scope="col"
                              className="theader"
                              sx={{ width: "10%" }}
                            >
                              <Typography
                                variant="h6"
                                sx={{ fontWeight: 400, textAlign: "center" }}
                              >
                                Price
                              </Typography>
                            </TableCell>
                            <TableCell
                              scope="col"
                              className="theader"
                              sx={{ width: "15%" }}
                            >
                              <Typography
                                variant="h6"
                                sx={{ fontWeight: 400, textAlign: "center" }}
                              >
                                Total
                              </Typography>
                            </TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {record &&
                          record?.field &&
                          record?.field.length > 0 ? (
                            record?.field.map((item, index) => (
                              <TableRow key={index}>
                                <TableCell
                                  sx={{
                                    border: "1px solid black",
                                    width: "5%",
                                  }}
                                >
                                  <Typography variant="h6">
                                    {index + 1}
                                  </Typography>
                                </TableCell>
                                <TableCell
                                  sx={{
                                    border: "1px solid black",
                                    width: "60%",
                                  }}
                                >
                                  <Typography variant="h6">
                                    {item?.item_name || ""}
                                  </Typography>
                                </TableCell>
                                <TableCell
                                  sx={{
                                    border: "1px solid black",
                                    width: "10%",
                                  }}
                                >
                                  <Typography
                                    variant="h6"
                                    sx={{
                                      fontWeight: 400,
                                      textAlign: "center",
                                    }}
                                  >
                                    {item?.quantity || ""}
                                  </Typography>
                                </TableCell>
                                <TableCell
                                  sx={{
                                    border: "1px solid black",
                                    width: "10%",
                                  }}
                                >
                                  <Typography
                                    variant="h6"
                                    sx={{
                                      fontWeight: 400,
                                      textAlign: "center",
                                    }}
                                  >
                                    {item?.price || ""}
                                  </Typography>
                                </TableCell>
                                <TableCell
                                  sx={{
                                    border: "1px solid black",
                                    width: "15%",
                                  }}
                                >
                                  <Typography
                                    variant="h6"
                                    sx={{
                                      fontWeight: 400,
                                      textAlign: "center",
                                    }}
                                  >
                                    {item?.total || "0"}
                                  </Typography>
                                </TableCell>
                              </TableRow>
                            ))
                          ) : (
                            <Typography variant="h6">
                              Order information loading...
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
                          Invoice Amount In Words :-{" "}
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
                    <TableContainer component={Box} height={"100%"}>
                      <Table height={"100%"}>
                        <TableBody>
                          <TableRow>
                            <TableCell scope="row" className="trowHeader">
                              {" "}
                              <Typography variant="h6">Sub Total</Typography>
                            </TableCell>
                            <TableCell
                              style={{
                                border: "1px solid black",
                                width: "5%",
                              }}
                            >
                              {" "}
                              <Typography
                                variant="h6"
                                display={"flex"}
                                justifyContent={"end"}
                                align={"right"}
                                sx={{ fontSize: "15px" }}
                              >
                                {record?.sub_total || "0"}
                              </Typography>
                            </TableCell>
                          </TableRow>

                          <TableRow>
                            <TableCell scope="row" className="trowHeader">
                              {" "}
                              <Typography variant="h6">Concession</Typography>
                            </TableCell>
                            <TableCell
                              style={{
                                border: "1px solid black",
                                width: "5%",
                              }}
                            >
                              {" "}
                              <Typography
                                variant="h6"
                                display={"flex"}
                                justifyContent={"end"}
                                align={"right"}
                                sx={{ fontSize: "15px" }}
                              >
                                {record?.concession || "0"}
                              </Typography>
                            </TableCell>
                          </TableRow>

                          <TableRow>
                            <TableCell scope="row" className="theader">
                              {" "}
                              <Typography variant="h62">Total</Typography>
                            </TableCell>
                            <TableCell className="trowHeader">
                              {" "}
                              <Typography
                                variant="h6"
                                display={"flex"}
                                justifyContent={"end"}
                                align={"right"}
                                sx={{ fontSize: "15px" }}
                              >
                                {record?.total || "0"}
                              </Typography>
                            </TableCell>
                          </TableRow>
                        </TableBody>
                      </Table>
                    </TableContainer>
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
        mt={5}
      >
        <Button variant="contained" onClick={handlePrint} color="info">
          Print
        </Button>
      </Stack>
    </Box>
  );
};
export default OrderInvoice;
