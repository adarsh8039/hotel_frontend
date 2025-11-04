import {
  Backdrop,
  Button,
  IconButton,
  Stack,
  Tooltip,
  useMediaQuery,
} from "@mui/material";
import React from "react";
import CloseTwoToneIcon from "@mui/icons-material/CloseTwoTone";
import FileDownloadTwoToneIcon from "@mui/icons-material/FileDownloadTwoTone";
import { LazyLoadImage } from "react-lazy-load-image-component";

const ImageViewer = ({ imgUrl, imgOpen, setImgOpen, tab }) => {
  const handleImageClose = () => {
    setImgOpen(false);
  };
  const isMobile = useMediaQuery("(min-width:900px)");
  const downloadImage = () => {
    fetch(imgUrl, {
      method: "GET",
    })
      .then((response) => {
        response.arrayBuffer().then(function (buffer) {
          const Url = window.URL.createObjectURL(new Blob([buffer]));
          const link = document.createElement("a");
          link.href = Url;
          link.setAttribute("download", "Document.jpg"); //or any other extension
          document.body.appendChild(link);
          link.click();
        });
      })
      .catch((err) => {
        console.error(err);
      });
  };
  return (
    <>
      <Backdrop
        sx={{
          color: "#fff",
          zIndex: (theme) => theme.zIndex.drawer + 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          p: 2,
        }}
        open={imgOpen}
      >
        <Stack direction="column" width="100%" height="100%">
          <Stack
            direction="row"
            width="100%"
            display="flex"
            justifyContent="flex-end"
            alignItems="center"
          >
            {tab === "guest" && (
              <Tooltip title="Download" arrow>
                <IconButton onClick={downloadImage}>
                  <FileDownloadTwoToneIcon
                    sx={{
                      color: "#fff",
                      fontSize: "2rem",
                    }}
                  />
                </IconButton>
              </Tooltip>
            )}
            <Tooltip title="Close" arrow>
              <IconButton onClick={handleImageClose}>
                <CloseTwoToneIcon
                  sx={{
                    color: "#fff",
                    fontSize: "2rem",
                  }}
                />
              </IconButton>
            </Tooltip>
          </Stack>
          <Stack
            direction="row"
            width="100%"
            height="100%"
            display="flex"
            justifyContent="center"
            alignItems="center"
            padding={isMobile ? "5rem" : "2rem"}
          >
            <LazyLoadImage
              effect="blur"
              loading="lazy"
              alt="demo profile pic"
              src={`${imgUrl}`}
              style={{
                width: "70vw",
                height: "70vh",
                objectFit: "contain",
              }}
            />
          </Stack>
        </Stack>
      </Backdrop>
    </>
  );
};

export default ImageViewer;
