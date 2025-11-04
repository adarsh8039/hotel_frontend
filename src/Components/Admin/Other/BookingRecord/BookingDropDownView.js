import React, { useState } from "react";
import {
  TableContainer,
  TableHead,
  TableBody,
  TableCell,
  Table,
  Paper,
  TableRow,
  IconButton,
  Collapse,
  Typography,
  Button,
  Tooltip,
} from "@mui/material";
import { KeyboardArrowDown, KeyboardArrowUp } from "@mui/icons-material";
import { NavLink } from "react-router-dom";
import EventBusyTwoToneIcon from "@mui/icons-material/EventBusyTwoTone";
import BorderColorOutlinedIcon from "@mui/icons-material/BorderColorOutlined";
import CreditScoreTwoToneIcon from "@mui/icons-material/CreditScoreTwoTone";
import placeholderImage from "../../../../Assets/img/room-placeholder.webp";
import { GrStatusGood } from "react-icons/gr";
import { LazyLoadImage } from "react-lazy-load-image-component";
import dayjs from "dayjs";

const BookingDropDownView = ({
  data,
  handleEditModelOpen,
  HandleBookingCancel,
  column,
  HandleBookingStatusPaid,
  HandleRoomServiceStatusPaid,
  HandleBookingStatusComplete,
  handleRowClick,
}) => {
  // const TableHeader = [
  //   "#",
  //   "SR.No",
  //   "Action",
  //   "Invoice No.",
  //   "Booking Date",
  //   "Name",
  //   "Mobile",
  //   "City",
  //   "Status",
  //   "Remaining",
  //   "Payment Status",
  //   "Room No.",
  //   "Person",
  //   "Check In",
  //   "Arrival",
  //   "Check Out",
  //   "Days",
  //   "Price",
  //   "CGST",
  //   "SGST",
  //   "IGST",
  //   "Discount",
  //   "Total",
  //   "Advance",
  //   "Payment Type",
  //   "Cancel",
  // ];

  // const Token = Cookies.get("Token");

  const [submenuopen, setsubmenuopen] = useState(null);

  const handlesubmenuOPen = (id) => {
    setsubmenuopen((previous) => (previous === id ? null : id));
  };

  // const visibleColumn = column.filter((col) => col.visible);

  return (
    <>
      <TableContainer
        component={Paper}
        style={{ maxWidth: "100%", overflowX: "auto" }}
      >
        <Table sx={{ minWidth: 650 }}>
          <TableHead>
            <TableRow>
              {column &&
                column.length > 0 &&
                column.map((item, index) => (
                  <TableCell
                    component="th"
                    scope="row"
                    key={index}
                    sx={{
                      backgroundColor: "#0288d1",
                      color: "white",
                      border: "10px solid",
                      borderRadius: 6,
                      py: 1,
                      // px: 10,
                      textAlign: "center",
                    }}
                    // width={"200px"}
                  >
                    <Typography
                      variant="subtitle2"
                      fontSize={"15px"}
                      sx={{ textAlign: "center", width: `${item?.width}` }}
                    >
                      {item?.headerName}
                    </Typography>
                  </TableCell>
                ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {data &&
              data.length > 0 &&
              data.map((item, index) => (
                <React.Fragment key={item?.id}>
                  <TableRow>
                    <TableCell
                      sx={{
                        textAlign: "center",
                      }}
                    >
                      <IconButton
                        aria-label="expand row"
                        size="small"
                        onClick={() => handlesubmenuOPen(item?.id)}
                      >
                        {submenuopen === item?.id ? (
                          <KeyboardArrowUp sx={{ fontSize: "1.7rem" }} />
                        ) : (
                          <KeyboardArrowDown sx={{ fontSize: "1.7rem" }} />
                        )}
                      </IconButton>
                    </TableCell>
                    <TableCell
                      sx={{
                        textAlign: "center",
                      }}
                    >
                      <Typography variant="subtitle">{index + 1}</Typography>
                    </TableCell>
                    <TableCell
                      sx={{
                        textAlign: "center",
                      }}
                    >
                  
                    </TableCell>
                    <TableCell
                      sx={{
                        textAlign: "center",
                      }}
                    >
                     
                    </TableCell>
                    <TableCell
                      sx={{
                        textAlign: "center",
                      }}
                    >
                      <Typography variant="subtitle">
                        {item?.mainGuest?.fullname}
                      </Typography>
                    </TableCell>
                    <TableCell
                      sx={{
                        textAlign: "center",
                      }}
                    >
                      <Typography variant="subtitle">
                        {item?.mainGuest?.phone_number}
                      </Typography>
                    </TableCell>
                    <TableCell
                      sx={{
                        textAlign: "center",
                      }}
                    >
                      <Typography variant="subtitle">
                        {dayjs(new Date(item?.booking_date)).format(
                          "DD/MM/YYYY hh:mm A"
                        )}
                      </Typography>
                    </TableCell>
                    <TableCell
                      sx={{
                        textAlign: "center",
                      }}
                    >
                    
                    </TableCell>
                    <TableCell
                      sx={{
                        textAlign: "center",
                      }}
                    >
                      <Typography variant="subtitle">
                        {item?.remaining_amount}
                      </Typography>
                    </TableCell>
                    <TableCell
                      sx={{
                        textAlign: "center",
                      }}
                    >
                    
                    </TableCell>
                    <TableCell
                      sx={{
                        textAlign: "center",
                      }}
                    >
                      <Typography variant="subtitle">
                        {item && item?.roommaster && item?.roommaster?.title
                          ? item?.roommaster?.title
                          : ""}
                      </Typography>
                    </TableCell>
                    <TableCell
                      sx={{
                        textAlign: "center",
                      }}
                    >
                      <Typography variant="subtitle">
                        {dayjs(new Date(item?.check_in)).format(
                          "DD/MM/YYYY hh:mm A"
                        )}
                      </Typography>
                    </TableCell>
                    <TableCell
                      sx={{
                        textAlign: "center",
                      }}
                    >
                      <Typography variant="subtitle">
                        {item?.arrival_time
                          ? dayjs(new Date(item?.arrival_time)).format(
                              "DD/MM/YYYY hh:mm A"
                            )
                          : ""}
                      </Typography>
                    </TableCell>
                    <TableCell
                      sx={{
                        textAlign: "center",
                      }}
                    >
                      <Typography variant="subtitle">
                        {dayjs(new Date(item?.check_out)).format(
                          "DD/MM/YYYY hh:mm A"
                        )}
                      </Typography>
                    </TableCell>
                    <TableCell
                      sx={{
                        textAlign: "center",
                      }}
                    >
                      <Typography variant="subtitle">
                        {item?.total_days}
                      </Typography>
                    </TableCell>
                    <TableCell
                      sx={{
                        textAlign: "center",
                      }}
                    >
                      <Typography variant="subtitle">
                        {item?.taxable_price}
                      </Typography>
                    </TableCell>
                    <TableCell
                      sx={{
                        textAlign: "center",
                      }}
                    >
                      <Typography variant="subtitle">{item?.cgst}</Typography>
                    </TableCell>
                    <TableCell
                      sx={{
                        textAlign: "center",
                      }}
                    >
                      <Typography variant="subtitle">{item?.sgst}</Typography>
                    </TableCell>
                    <TableCell
                      sx={{
                        textAlign: "center",
                      }}
                    >
                      <Typography variant="subtitle">{item?.igst}</Typography>
                    </TableCell>
                    <TableCell
                      sx={{
                        textAlign: "center",
                      }}
                    >
                      <Typography variant="subtitle">
                        {item?.discount}
                      </Typography>
                    </TableCell>
                    <TableCell
                      sx={{
                        textAlign: "center",
                      }}
                    >
                      <Typography variant="subtitle">
                        {item?.total_price}
                      </Typography>
                    </TableCell>
                    <TableCell
                      sx={{
                        textAlign: "center",
                      }}
                    >
                      <Typography variant="subtitle">
                        {item?.adv_payment}
                      </Typography>
                    </TableCell>
                    <TableCell
                      sx={{
                        textAlign: "center",
                      }}
                    >
                      <Typography variant="subtitle">
                        {item?.payment_type}
                      </Typography>
                    </TableCell>
                    <TableCell
                      sx={{
                        textAlign: "center",
                      }}
                    >
                      <Typography variant="subtitle">
                        {item?.cancel_date
                          ? dayjs(new Date(item?.cancel_date)).format(
                              "DD/MM/YYYY hh:mm A"
                            )
                          : ""}
                      </Typography>
                    </TableCell>
                  </TableRow>

                  <TableRow>
                    <TableCell
                      style={{ paddingBottom: 0, paddingTop: 0 }}
                      colSpan={9}
                    >
                      <Collapse
                        in={submenuopen === item?.id}
                        timeout={"auto"}
                        unmountOnExit
                      >
                        <Table>
                          <TableHead>
                            <TableRow>
                              <TableCell
                                sx={{
                                  py: 1,
                                  fontSize: "20px",
                                }}
                                colSpan={column?.length + 1}
                              >
                                Persons :{" "}
                                {item?.guests && item?.guests.length
                                  ? item?.guests.length
                                  : ""}
                              </TableCell>
                            </TableRow>
                            <TableRow>
                              <TableCell
                                component="th"
                                scope="row"
                                sx={{
                                  backgroundColor: "#9C27B0",
                                  color: "white",
                                  border: "10px solid",
                                  borderRadius: 6,
                                  textAlign: "center",
                                  py: 1,
                                }}
                              >
                                <Typography
                                  variant="subtitle2"
                                  fontSize={"15px"}
                                  sx={{
                                    textAlign: "center",
                                  }}
                                >
                                  Sr. No.
                                </Typography>
                              </TableCell>
                              <TableCell
                                component="th"
                                scope="row"
                                sx={{
                                  backgroundColor: "#9C27B0",
                                  color: "white",
                                  border: "10px solid",
                                  borderRadius: 6,
                                  textAlign: "center",
                                  py: 1,
                                }}
                              >
                                <Typography
                                  variant="subtitle2"
                                  fontSize={"15px"}
                                  sx={{
                                    textAlign: "center",
                                    width: `${item?.width}`,
                                  }}
                                >
                                  Name
                                </Typography>
                              </TableCell>
                              <TableCell
                                component="th"
                                scope="row"
                                sx={{
                                  backgroundColor: "#9C27B0",
                                  color: "white",
                                  border: "10px solid",
                                  borderRadius: 6,
                                  textAlign: "center",
                                  py: 1,
                                }}
                              >
                                <Typography
                                  variant="subtitle2"
                                  fontSize={"15px"}
                                  sx={{
                                    textAlign: "center",
                                    width: `${item?.width}`,
                                  }}
                                >
                                  Mobile
                                </Typography>
                              </TableCell>
                              <TableCell
                                component="th"
                                scope="row"
                                sx={{
                                  backgroundColor: "#9C27B0",
                                  color: "white",
                                  border: "10px solid",
                                  borderRadius: 6,
                                  textAlign: "center",
                                  py: 1,
                                }}
                              >
                                <Typography
                                  variant="subtitle2"
                                  fontSize={"15px"}
                                  sx={{
                                    textAlign: "center",
                                    width: `${item?.width}`,
                                  }}
                                >
                                  Email
                                </Typography>
                              </TableCell>
                              <TableCell
                                component="th"
                                scope="row"
                                sx={{
                                  backgroundColor: "#9C27B0",
                                  color: "white",
                                  border: "10px solid",
                                  borderRadius: 6,
                                  textAlign: "center",
                                  py: 1,
                                }}
                              >
                                <Typography
                                  variant="subtitle2"
                                  fontSize={"15px"}
                                  sx={{
                                    textAlign: "center",
                                    width: `${item?.width}`,
                                  }}
                                >
                                  Address
                                </Typography>
                              </TableCell>
                              <TableCell
                                component="th"
                                scope="row"
                                sx={{
                                  backgroundColor: "#9C27B0",
                                  color: "white",
                                  border: "10px solid",
                                  borderRadius: 6,
                                  textAlign: "center",
                                  py: 1,
                                }}
                              >
                                <Typography
                                  variant="subtitle2"
                                  fontSize={"15px"}
                                  sx={{
                                    textAlign: "center",
                                    width: `${item?.width}`,
                                  }}
                                >
                                  Document
                                </Typography>
                              </TableCell>
                            </TableRow>
                          </TableHead>
                          <TableBody>
                            {item?.guests && item?.guests.length > 0 ? (
                              item?.guests.map((serviceItem, index) => (
                                <TableRow key={index}>
                                  <TableCell sx={{ textAlign: "center" }}>
                                    {+index + 1}
                                  </TableCell>
                                  <TableCell sx={{ textAlign: "center" }}>
                                    <Typography
                                      variant="subtitle"
                                      sx={{
                                        color: "#027cff",
                                        "&:hover": {
                                          color: "#0059b8",
                                          textDecoration: "underline",
                                          textDecorationColor: "#027cff",
                                          cursor: "pointer",
                                        },
                                      }}
                                      onClick={() => {
                                        handleRowClick({
                                          guests: item.guests,
                                          roomservicemaster:
                                            item.roomservicemaster,
                                        });
                                      }}
                                    >
                                      {serviceItem?.fullname}
                                    </Typography>
                                  </TableCell>
                                  <TableCell sx={{ textAlign: "center" }}>
                                    {serviceItem?.phone_number}
                                  </TableCell>
                                  <TableCell sx={{ textAlign: "center" }}>
                                    {serviceItem?.email}
                                  </TableCell>
                                  <TableCell sx={{ textAlign: "center" }}>
                                    {serviceItem?.address}
                                  </TableCell>
                                  <TableCell sx={{ textAlign: "center" }}>
                                    <LazyLoadImage
                                      effect="blur"
                                      loading="lazy"
                                      onClick={() =>
                                        handleRowClick(serviceItem)
                                      }
                                      src={
                                        serviceItem?.document_images
                                          ? `${process.env.REACT_APP_API_URL}/uploads/guests/${serviceItem?.document_images}`
                                          : placeholderImage
                                      }
                                      style={{
                                        height: "70px",
                                        width: "100px",
                                        borderRadius: "10px",
                                        cursor: "pointer",
                                        marginBottom: "10px",
                                        marginTop: "5px",
                                      }}
                                    />
                                  </TableCell>
                                </TableRow>
                              ))
                            ) : (
                              <>
                                <TableRow>
                                  <TableCell
                                    sx={{
                                      py: 1,
                                      fontSize: "15px",
                                      textAlign: "center",
                                    }}
                                    colSpan={column?.length + 1}
                                  >
                                    No Data Found
                                  </TableCell>
                                </TableRow>
                              </>
                            )}
                          </TableBody>
                        </Table>
                        <Table>
                          <TableHead>
                            <TableRow>
                              <TableCell
                                sx={{
                                  py: 1,
                                  fontSize: "20px",
                                }}
                                colSpan={column?.length + 1}
                              >
                                Room Services
                              </TableCell>
                            </TableRow>
                            <TableRow>
                              <TableCell
                                component="th"
                                scope="row"
                                sx={{
                                  backgroundColor: "#9C27B0",
                                  color: "white",
                                  border: "10px solid",
                                  borderRadius: 6,
                                  textAlign: "center",
                                  py: 1,
                                }}
                              >
                                <Typography
                                  variant="subtitle2"
                                  fontSize={"15px"}
                                  sx={{
                                    textAlign: "center",
                                  }}
                                >
                                  Sr. No.
                                </Typography>
                              </TableCell>
                              <TableCell
                                component="th"
                                scope="row"
                                sx={{
                                  backgroundColor: "#9C27B0",
                                  color: "white",
                                  border: "10px solid",
                                  borderRadius: 6,
                                  textAlign: "center",
                                  py: 1,
                                }}
                              >
                                <Typography
                                  variant="subtitle2"
                                  fontSize={"15px"}
                                  sx={{
                                    textAlign: "center",
                                    width: `${item?.width}`,
                                  }}
                                >
                                  Action
                                </Typography>
                              </TableCell>
                              <TableCell
                                component="th"
                                scope="row"
                                sx={{
                                  backgroundColor: "#9C27B0",
                                  color: "white",
                                  border: "10px solid",
                                  borderRadius: 6,
                                  textAlign: "center",
                                  py: 1,
                                }}
                              >
                                <Typography
                                  variant="subtitle2"
                                  fontSize={"15px"}
                                  sx={{
                                    textAlign: "center",
                                    width: `${item?.width}`,
                                  }}
                                >
                                  Invoice No.
                                </Typography>
                              </TableCell>
                              <TableCell
                                component="th"
                                scope="row"
                                sx={{
                                  backgroundColor: "#9C27B0",
                                  color: "white",
                                  border: "10px solid",
                                  borderRadius: 6,
                                  textAlign: "center",
                                  py: 1,
                                }}
                              >
                                <Typography
                                  variant="subtitle2"
                                  fontSize={"15px"}
                                  sx={{
                                    textAlign: "center",
                                    width: `${item?.width}`,
                                  }}
                                >
                                  Status
                                </Typography>
                              </TableCell>
                              <TableCell
                                component="th"
                                scope="row"
                                sx={{
                                  backgroundColor: "#9C27B0",
                                  color: "white",
                                  border: "10px solid",
                                  borderRadius: 6,
                                  textAlign: "center",
                                  py: 1,
                                }}
                              >
                                <Typography
                                  variant="subtitle2"
                                  fontSize={"15px"}
                                  sx={{
                                    textAlign: "center",
                                    width: `${item?.width}`,
                                  }}
                                >
                                  Total
                                </Typography>
                              </TableCell>
                              <TableCell
                                component="th"
                                scope="row"
                                sx={{
                                  backgroundColor: "#9C27B0",
                                  color: "white",
                                  border: "10px solid",
                                  borderRadius: 6,
                                  textAlign: "center",
                                  py: 1,
                                }}
                              >
                                <Typography
                                  variant="subtitle2"
                                  fontSize={"15px"}
                                  sx={{
                                    textAlign: "center",
                                    width: `${item?.width}`,
                                  }}
                                >
                                  Sub Total
                                </Typography>
                              </TableCell>
                              <TableCell
                                component="th"
                                scope="row"
                                sx={{
                                  backgroundColor: "#9C27B0",
                                  color: "white",
                                  border: "10px solid",
                                  borderRadius: 6,
                                  textAlign: "center",
                                  py: 1,
                                }}
                              >
                                <Typography
                                  variant="subtitle2"
                                  fontSize={"15px"}
                                  sx={{
                                    textAlign: "center",
                                    width: `${item?.width}`,
                                  }}
                                >
                                  CGST
                                </Typography>
                              </TableCell>
                              <TableCell
                                component="th"
                                scope="row"
                                sx={{
                                  backgroundColor: "#9C27B0",
                                  color: "white",
                                  border: "10px solid",
                                  borderRadius: 6,
                                  textAlign: "center",
                                  py: 1,
                                }}
                              >
                                <Typography
                                  variant="subtitle2"
                                  fontSize={"15px"}
                                  sx={{
                                    textAlign: "center",
                                    width: `${item?.width}`,
                                  }}
                                >
                                  SGST
                                </Typography>
                              </TableCell>
                              <TableCell
                                component="th"
                                scope="row"
                                sx={{
                                  backgroundColor: "#9C27B0",
                                  color: "white",
                                  border: "10px solid",
                                  borderRadius: 6,
                                  textAlign: "center",
                                  py: 1,
                                }}
                              >
                                <Typography
                                  variant="subtitle2"
                                  fontSize={"15px"}
                                  sx={{
                                    textAlign: "center",
                                    width: `${item?.width}`,
                                  }}
                                >
                                  IGST
                                </Typography>
                              </TableCell>
                              <TableCell
                                component="th"
                                scope="row"
                                sx={{
                                  backgroundColor: "#9C27B0",
                                  color: "white",
                                  border: "10px solid",
                                  borderRadius: 6,
                                  textAlign: "center",
                                  py: 1,
                                }}
                              >
                                <Typography
                                  variant="subtitle2"
                                  fontSize={"15px"}
                                  sx={{
                                    textAlign: "center",
                                    width: `${item?.width}`,
                                  }}
                                >
                                  Discount
                                </Typography>
                              </TableCell>
                            </TableRow>
                          </TableHead>
                          <TableBody>
                            {item?.roomservicemaster &&
                            item?.roomservicemaster.length > 0 ? (
                              item?.roomservicemaster.map(
                                (serviceItem, index) => (
                                  <TableRow key={index}>
                                    <TableCell sx={{ textAlign: "center" }}>
                                      {+index + 1}
                                    </TableCell>
                                    <TableCell sx={{ textAlign: "center" }}>
                                      
                                    </TableCell>
                                    <TableCell sx={{ textAlign: "center" }}>
                                      
                                    </TableCell>
                                    <TableCell sx={{ textAlign: "center" }}>
                                    
                                    </TableCell>
                                    <TableCell sx={{ textAlign: "center" }}>
                                      {serviceItem?.total}
                                    </TableCell>
                                    <TableCell sx={{ textAlign: "center" }}>
                                      {serviceItem?.sub_total}
                                    </TableCell>
                                    <TableCell sx={{ textAlign: "center" }}>
                                      {serviceItem?.cgst}
                                    </TableCell>
                                    <TableCell sx={{ textAlign: "center" }}>
                                      {serviceItem?.sgst}
                                    </TableCell>
                                    <TableCell sx={{ textAlign: "center" }}>
                                      {serviceItem?.igst}
                                    </TableCell>
                                    <TableCell sx={{ textAlign: "center" }}>
                                      {serviceItem?.discount}
                                    </TableCell>
                                  </TableRow>
                                )
                              )
                            ) : (
                              <>
                                <TableRow>
                                  <TableCell
                                    sx={{
                                      py: 1,
                                      fontSize: "15px",
                                      textAlign: "center",
                                    }}
                                    colSpan={column?.length + 1}
                                  >
                                    No Data Found
                                  </TableCell>
                                </TableRow>
                              </>
                            )}
                          </TableBody>
                        </Table>
                      </Collapse>
                    </TableCell>
                  </TableRow>
                </React.Fragment>
              ))}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  );
};
export default BookingDropDownView;
