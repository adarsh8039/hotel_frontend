import React, { useEffect, useRef, useState } from "react";
import Button from "@mui/material/Button";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import DialogTitle from "@mui/material/DialogTitle";
import Dialog from "@mui/material/Dialog";
import { styled } from "@mui/material/styles";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import Webcam from "react-webcam";
import { Box, Typography } from "@mui/material";
import CameraAltOutlinedIcon from "@mui/icons-material/CameraAltOutlined";

export default function SimpleDialog({
  open,
  handleClose,
  setselectedvalue,
  index,
  mode,
}) {
  const VisuallyHiddenInput = styled("input")({
    clip: "rect(0 0 0 0)",
    clipPath: "inset(50%)",
    height: 1,
    overflow: "hidden",
    position: "absolute",
    bottom: 0,
    left: 0,
    whiteSpace: "nowrap",
    width: 1,
  });

  const webcamRef = useRef(null);
  const [isWebcamAvailable, setIsWebcamAvailable] = useState(false);
  const [checking, isChecking] = useState(true);
  useEffect(() => {
    // Check for media devices
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      navigator.mediaDevices
        .getUserMedia({ video: true })
        .then((stream) => {
          setIsWebcamAvailable(true);
          stream.getTracks().forEach((track) => track.stop());
        })
        .catch((err) => {
          setIsWebcamAvailable(false);
        });
    } else {
      setIsWebcamAvailable(false);
    }
    isChecking(false);
  }, []);

  const [OpenCamera, setOpenCamera] = useState(false);
  const handleWebCamOpen = () => {
    setOpenCamera(!OpenCamera);
    if (OpenCamera) {
      const imageSrc = webcamRef.current.getScreenshot();
      let file;
      if (mode === "SINGLE") {
        file = dataURLtoFile(imageSrc, "document_images.jpg");
        setselectedvalue((prev) => [...prev, file]);
        // setselectedvalue(file);
      } else {
        file = dataURLtoFile(imageSrc, "document_images.jpg");
        setselectedvalue((prev) => {
          let newArray = [...prev[index], file];
          prev[index] = newArray;
          return [...prev];
        });
      }
      handleClose();
    }
  };

  function dataURLtoFile(dataurl, filename) {
    var arr = dataurl.split(","),
      mime = arr[0].match(/:(.*?);/)[1],
      bstr = atob(arr[arr.length - 1]),
      n = bstr.length,
      u8arr = new Uint8Array(n);
    while (n--) {
      u8arr[n] = bstr.charCodeAt(n);
    }
    return new File([u8arr], filename, { type: mime });
  }

  return (
    <Dialog onClose={handleClose} open={open}>
      <DialogTitle>Choose From</DialogTitle>
      <List sx={{ pt: 0 }}>
        <ListItem disableGutters>
          <ListItemButton>
            <ListItemText>
              <Button
                component="label"
                role={undefined}
                variant="contained"
                color="secondary"
                tabIndex={-1}
                sx={{ width: "100%" }}
                startIcon={<CloudUploadIcon />}
                disabled={checking}
              >
                Upload from device
                <VisuallyHiddenInput
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={(event) => {
                    if (mode === "SINGLE") {
                      const SelectedImage = event.target.files;
                      if (SelectedImage && SelectedImage.length > 0) {
                        setselectedvalue((prev) => [...prev, ...SelectedImage]);
                        // setselectedvalue(SelectedImage);
                      }
                    } else {
                      const SelectedImage = event.target.files;
                      setselectedvalue((prev) => {
                        let newArray = [...prev[index], ...SelectedImage];
                        prev[index] = newArray;
                        return [...prev];
                      });
                    }
                    handleClose();
                  }}
                />
              </Button>
            </ListItemText>
          </ListItemButton>
        </ListItem>

        <ListItem disableGutters>
          <ListItemButton
            autoFocus
            // onClick={handleListItemClick}
          >
            <ListItemText>
              <Box sx={{ width: "100%" }}>
                {OpenCamera && (
                  <Webcam ref={webcamRef} style={{ height: "200px" }} />
                )}
              </Box>
              <Button
                variant="contained"
                color="info"
                onClick={handleWebCamOpen}
                disabled={!isWebcamAvailable}
                sx={{ width: "100%" }}
                startIcon={<CameraAltOutlinedIcon />}
              >
                Capture Image
              </Button>
              {!isWebcamAvailable && (
                <Typography variant="caption" color={"error"}>
                  Web cam not found.
                </Typography>
              )}
            </ListItemText>
          </ListItemButton>
        </ListItem>
      </List>

      <Box sx={{ display: "flex", justifyContent: "center" }}>
        <Button
          variant="contained"
          color="error"
          onClick={handleClose}
          size="small"
          sx={{ mb: 1 }}
        >
          Close
        </Button>
      </Box>
    </Dialog>
  );
}
