import { Typography, Box } from "@mui/material";
import { LazyLoadImage } from "react-lazy-load-image-component";
import NotFoundImg from "../../../Assets/img/404-not-found.webp";

const NotFound = () => {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",  // Ensures the Box takes the full height of the viewport
        width: "100vw",   // Ensures the Box takes the full width of the viewport
        marginX: "auto",
        marginY: "auto",
        overflow: "hidden", // Prevents any overflow issues
      }}
    >
      <LazyLoadImage
        effect="blur"
        loading="lazy"
        alt="404 NOT FOUND"
        src={NotFoundImg}
        style={{
          maxWidth: "100%",
          maxHeight: "100vh",
          objectFit: "contain",
        }}
      />
    </Box>
  );
};

export default NotFound;
