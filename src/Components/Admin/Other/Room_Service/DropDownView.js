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
  Tooltip,
  Button,
} from "@mui/material";
import { KeyboardArrowDown, KeyboardArrowUp } from "@mui/icons-material";
import { NavLink } from "react-router-dom";
import BorderColorOutlinedIcon from "@mui/icons-material/BorderColorOutlined";
import CreditScoreTwoToneIcon from "@mui/icons-material/CreditScoreTwoTone";
import dayjs from "dayjs";
// import Cookies from "js-cookie";
const DropDownView = ({ data, HandleRoomServiceStatusPaid }) => {
  const TableHeader = [
    { headerName: "#", width: "10px" },
    { headerName: "Sr.No", width: "5px" },
    { headerName: "Invoice No", width: "75px" },
    { headerName: "Date", width: "70px" },
    { headerName: "Name", width: "80px" },
    { headerName: "Mobile", width: "75px" },
    // { headerName: "Room No", width: "65px" },
    // { headerName: "CGST", width: "40px" },
    // { headerName: "SGST", width: "40px" },
    // { headerName: "IGST", width: "40px" },
    { headerName: "Concession", width: "40px" },
    { headerName: "Total", width: "10px" },
    { headerName: "Status", width: "40px" },
    { headerName: "Action", width: "60px" },
  ];

  // const Token = Cookies.get("Token");
  // const dispatch = useDispatch();

  const [submenuopen, setsubmenuopen] = useState(null);

  const handlesubmenuOPen = (id) => {
    setsubmenuopen((previouse) => (previouse === id ? null : id));
  };

  // const handleDelete = (id) => {
  //   MySwal.fire({
  //     title: "Are you sure?",
  //     text: "You won't be able to revert this!",
  //     icon: "warning",
  //     showCancelButton: true,
  //     confirmButtonText: "Yes, delete it!",
  //     confirmButtonColor: "#28a745",
  //     cancelButtonColor: "#dc3545",
  //     cancelButtonText: "No, cancel!",
  //   }).then(async (result) => {
  //     if (result.isConfirmed) {
  //       await dispatch(DeleteRoomServiceApi({ Token, id }));
  //       await dispatch(GetRoomServiceApi({ Token }));
  //     } else if (result.dismiss === MySwal.DismissReason.cancel) {
  //       MySwal.fire({
  //         title: "Cancelled",
  //         text: "Your data is safe.",
  //         icon: "error",
  //         confirmButtonText: "OK",
  //         confirmButtonColor: "#dc3545",
  //       });
  //     }
  //   });
  // };

  return (
    <>
      <TableContainer
        component={Paper}
        style={{ maxWidth: "100%", overflowX: "auto" }}
      >
        <Table sx={{ minWidth: 150 }} size="small">
          <TableHead>
            <TableRow>
              {TableHeader &&
                TableHeader.length > 0 &&
                TableHeader.map((item, index) => (
                  <TableCell
                    key={index}
                    sx={{
                      backgroundColor: "#0288d1",
                      color: "white",
                      border: "10px solid",
                      borderRadius: 6,
                      py: 1,
                      textAlign: "center",
                    }}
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
                          <KeyboardArrowUp />
                        ) : (
                          <KeyboardArrowDown />
                        )}
                      </IconButton>
                    </TableCell>
                    <TableCell
                      sx={{
                        textAlign: "center",
                      }}
                    >
                      <Typography variant="subtitle">
                        {item?.serialNumber}
                      </Typography>
                    </TableCell>
                    <TableCell
                      sx={{
                        textAlign: "center",
                      }}
                    >
                      <NavLink to={`/order-invoice/${item?.id}`}>
                        <Typography variant="subtitle">
                          {item?.invoice_num}
                        </Typography>
                      </NavLink>
                    </TableCell>

                    <TableCell
                      sx={{
                        textAlign: "center",
                      }}
                    >
                      <Typography variant="subtitle">
                        {dayjs(new Date(item?.order_date)).format(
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
                        {item?.fullname}
                      </Typography>
                    </TableCell>
                    <TableCell
                      sx={{
                        textAlign: "center",
                      }}
                    >
                      <Typography variant="subtitle">
                        {item?.phone_number}
                      </Typography>
                    </TableCell>

                    {/* <TableCell
                      sx={{
                        textAlign: "center",
                      }}
                    >
                      {" "}
                      <Typography variant="subtitle">
                        {item?.title}
                      </Typography>
                    </TableCell> */}

                    {/* <TableCell
                      sx={{
                        textAlign: "center",
                      }}
                    >
                      {" "}
                      <Typography variant="subtitle">{item?.cgst}</Typography>
                    </TableCell>
                    <TableCell
                      sx={{
                        textAlign: "center",
                      }}
                    >
                      {" "}
                      <Typography variant="subtitle">{item?.sgst}</Typography>
                    </TableCell>
                    <TableCell
                      sx={{
                        textAlign: "center",
                      }}
                    >
                      {" "}
                      <Typography variant="subtitle">{item?.igst}</Typography>
                    </TableCell> */}

                    <TableCell
                      sx={{
                        textAlign: "center",
                      }}
                    >
                      <Typography variant="subtitle">
                        {item?.concession}
                      </Typography>
                    </TableCell>

                    <TableCell
                      sx={{
                        textAlign: "center",
                      }}
                    >
                      {" "}
                      <Typography variant="subtitle">{item?.total}</Typography>
                    </TableCell>
                    <TableCell
                      sx={{
                        textAlign: "center",
                      }}
                    >
                      <Typography variant="subtitle">
                        {item?.payment_status === "PAID" && (
                          <Button
                            variant="outlined"
                            size="small"
                            color="success"
                          >
                            {item?.payment_status}
                          </Button>
                        )}
                        {item?.payment_status === "UNPAID" && (
                          <Button
                            variant="outlined"
                            size="small"
                            color="error"
                          >
                            {item?.payment_status}
                          </Button>
                        )}
                      </Typography>
                    </TableCell>
                    <TableCell
                      sx={{
                        textAlign: "center",
                      }}
                    >
                      <div>
                        
                      </div>
                    </TableCell>
                  </TableRow>

                  <TableRow>
                    <TableCell
                      style={{ paddingBottom: 0, paddingTop: 0 }}
                      colSpan={5}
                    >
                      <Collapse
                        in={submenuopen === item?.id}
                        timeout={"auto"}
                        unmountOnExit
                      >
                        <Table size="small">
                          <TableHead>
                            <TableRow>
                              <TableCell
                                sx={{
                                  py: 1,
                                  fontSize: "20px",
                                }}
                                colSpan={TableHeader.length + 1}
                              >
                                Food Items
                              </TableCell>
                            </TableRow>
                            <TableRow>
                              {/* <TableCell
                                sx={{
                                  backgroundColor: "#9C27B0",
                                  color: "white",
                                  border: "10px solid",
                                  borderRadius: 6,
                                  textAlign: "center",
                                }}
                              >
                                Images
                              </TableCell> */}
                              <TableCell
                                sx={{
                                  backgroundColor: "#9C27B0",
                                  color: "white",
                                  border: "10px solid",
                                  borderRadius: 6,
                                  textAlign: "center",
                                }}
                              >
                                Sr. No.
                              </TableCell>
                              {/* <TableCell
                                sx={{
                                  backgroundColor: "#9C27B0",
                                  color: "white",
                                  border: "10px solid",
                                  borderRadius: 6,
                                  textAlign: "center",
                                }}
                              >
                                Code
                              </TableCell> */}
                              <TableCell
                                sx={{
                                  backgroundColor: "#9C27B0",
                                  color: "white",
                                  border: "10px solid",
                                  borderRadius: 6,
                                  textAlign: "center",
                                }}
                              >
                                Name
                              </TableCell>
                              <TableCell
                                sx={{
                                  backgroundColor: "#9C27B0",
                                  color: "white",
                                  border: "10px solid",
                                  borderRadius: 6,
                                  textAlign: "center",
                                }}
                              >
                                Quantity
                              </TableCell>
                              <TableCell
                                sx={{
                                  backgroundColor: "#9C27B0",
                                  color: "white",
                                  border: "10px solid",
                                  borderRadius: 6,
                                  textAlign: "center",
                                }}
                              >
                                Total
                              </TableCell>
                            </TableRow>
                          </TableHead>

                          <TableBody>
                            {item?.room_service_items &&
                              item?.room_service_items.length > 0 &&
                              item?.room_service_items.map(
                                (foodItem, index) => (
                                  <TableRow key={index}>
                                    {/* <TableCell>
                                    <LazyLoadImage
                                    loading="lazy"
                                      src={
                                        foodItem?.images
                                          ? `${process.env.REACT_APP_API_URL}/uploads/foods/${foodItem?.images}`
                                          : placeholderImage
                                      }
                                      effect="blur"
                                      style={{
                                        height: "40px",
                                        width: "70px",
                                        borderRadius: "10px",
                                        cursor: "pointer",
                                        marginBottom: "10px",
                                        marginTop: "5px",
                                      }}
                                    />
                                  </TableCell> */}
                                    <TableCell sx={{ textAlign: "center" }}>
                                      {+index + 1}
                                    </TableCell>
                                    {/* <TableCell sx={{ textAlign: "center" }}>
                                      {foodItem?.item_code}
                                    </TableCell> */}
                                    <TableCell sx={{ textAlign: "center" }}>
                                      {foodItem?.item_name}
                                    </TableCell>
                                    <TableCell sx={{ textAlign: "center" }}>
                                      {foodItem?.quantity}
                                    </TableCell>
                                    <TableCell sx={{ textAlign: "center" }}>
                                      {foodItem?.total}
                                    </TableCell>
                                  </TableRow>
                                )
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
export default DropDownView;
