import React, { useState, useEffect, useCallback } from "react";
import * as Yup from "yup";
import {
  Paper,
  Box,
  Stack,
  Typography,
  Button,
  FormLabel,
} from "@mui/material";
import { useFormik } from "formik";
import SingleImageDropZone from "./SingleImageDropzone";
import { useDropzone } from "react-dropzone";
import Cookies from "js-cookie";
import { useDispatch, useSelector } from "react-redux";
import { EditInvoiceStampAndSignApi, GetApiAdmin } from "../../../store/Slice/AdminProfileSlice/AdminSlice";
import { MySwal } from "../../../Model/Alert/SuccessAlert";
import { NavLink } from "react-router-dom";

const EditInvoiceStampAndSignForm = () => {
  const { AdminData } = useSelector((state) => state.AdminStore);

  const id = Cookies.get("userid");
  const Token = Cookies.get("Token");
  const dispatch = useDispatch();

  const initialValues = {
    stamp_image: null,
    sign_image: null,
  };

  const {
    errors,
    values,
    handleBlur,
    handleChange,
    handleSubmit,
    touched,
    setValues,
    setFieldValue,
    setFieldError,
  } = useFormik({
    initialValues,
    validationSchema: Yup.object({
      stamp_image: Yup.string().required("Field is required"),
      sign_image: Yup.string().required("Field is required"),
    }),
    onSubmit: async (values) => {
      try {
        
        values.stamp_image = stampImage?.file ? stampImage?.file : values.stamp_image;
        values.sign_image = signImage?.file ? signImage?.file : values.sign_image;

        const formdata = new FormData();
        Object.entries(values).forEach(([key, val]) => {
          formdata.append(key, val);
        });
        
        MySwal.fire({
          title: "Do you want to save the changes?",
          showDenyButton: true,
          showCancelButton: true,
          confirmButtonText: "Save",
          denyButtonText: `Don't save`,
        }).then(async (result) => {
          if (result.isConfirmed) {
            await dispatch(EditInvoiceStampAndSignApi({ Token, formdata }));
            await dispatch(GetApiAdmin({ Token, id }));
          } else if (result.isDenied) {
            MySwal.fire("Changes are not saved", "", "info");
          }
        });
      } catch (error) {
        console.error("error", error);
        return error;
      }
    },
  });

  const [stampImage, setStampImage] = useState(() => AdminData.stamp_image || null);
  const [signImage, setSignImage] = useState(() => AdminData.sign_image || null);
  
  //CHECKED
  useEffect(() => {
    // Ensure AdminData is defined and handle empty fields gracefully
    if (AdminData) {
      setValues((prevValues) => ({
        ...prevValues,
        stamp_image: AdminData?.stamp_image || null,
        sign_image: AdminData?.sign_image || null,
      }));

      if (AdminData?.stamp_image) {
        let image = AdminData?.stamp_image ? AdminData?.stamp_image : null;
        setStampImage(image);
      }

      if (AdminData?.sign_image) {
        let image = AdminData?.sign_image ? AdminData?.sign_image : null;
        setSignImage(image);
      }
    }
  }, [AdminData]);

  const onStampImageDrop = useCallback((acceptedFiles, rejectedFiles) => {
    if (acceptedFiles.length) {
      const file = acceptedFiles[0];
      const preview = URL.createObjectURL(file);
      setStampImage({ file, preview });
      setFieldValue("stamp_image",file)
    }
  }, []);

  const onSignImageDrop = useCallback((acceptedFiles, rejectedFiles) => {
    if (acceptedFiles.length) {
      const file = acceptedFiles[0];
      const preview = URL.createObjectURL(file);
      setSignImage({ file, preview });
      setFieldValue("sign_image",file)
    }
  }, []);

  const { 
    getRootProps:getStampImageRootProps,
    getInputProps:getStampImageInputProps,
    isDragActive:isStampImageDragActive } = useDropzone({
    onDrop:onStampImageDrop,
    accept: { "image/*": [] },
    maxFiles: 1,
  });

  const { 
    getRootProps:getSignImageRootProps,
    getInputProps:getSignImageInputProps,
    isDragActive:isSignImageDragActive } = useDropzone({
    onDrop:onSignImageDrop,
    accept: { "image/*": [] },
    maxFiles: 1,
  });

  return (
    <>
      <Box sx={{ padding: "20px", width: "100%" }}>
        <Paper sx={{ mt: -2, paddingX: "20px", paddingY: "10px" }}>
          <Typography variant="h5" mb={2}>
            Edit Invoice Stamp and Sign Image
          </Typography>
          <form onSubmit={handleSubmit}>
            <Box display={"flex"} flexDirection={"column"} gap={3.5}>
              <Stack direction={"column"} spacing={4}>
                <FormLabel id="demo-controlled-radio-buttons-group">
                Stamp Image{" "}
                <Typography
                variant="h6"
                color="error"
                fontSize={"2rem"}
                display={"inline"}
                >
                *
                </Typography>
                </FormLabel>
                <SingleImageDropZone
                  getRootProps={getStampImageRootProps}
                  getInputProps={getStampImageInputProps}
                  isDragActive={isStampImageDragActive}
                  images={stampImage}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  setImages={setStampImage}
                  uploadType={"GUEST"}
                />
                {touched.stamp_image && errors.stamp_image && (
                  <Typography variant="body" color={"error"}>
                    {errors.stamp_image}
                  </Typography>
                )}
              </Stack>
              <Stack direction={"column"} spacing={4}>
                <FormLabel id="demo-controlled-radio-buttons-group">
                Sign Image{" "}
                <Typography
                variant="h6"
                color="error"
                fontSize={"2rem"}
                display={"inline"}
                >
                *
                </Typography>
                </FormLabel>
                <SingleImageDropZone
                  getRootProps={getSignImageRootProps}
                  getInputProps={getSignImageInputProps}
                  isDragActive={isSignImageDragActive}
                  images={signImage}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  setImages={setSignImage}
                  uploadType={"GUEST"}
                />
                {touched.sign_image && errors.sign_image && (
                  <Typography variant="body" color={"error"}>
                    {errors.sign_image}
                  </Typography>
                )}
              </Stack>
              <Stack
                direction={"row"}
                spacing={4}
                display={"flex"}
                justifyContent={"center"}
              >
                <Button variant="contained" color="success" type="submit">
                  Submit
                </Button>
                <NavLink to={"/"}>
                  <Button variant="contained" color="error" type="button">
                    Cancel
                  </Button>
                </NavLink>
              </Stack>
            </Box>
          </form>
        </Paper>
      </Box>
    </>
  );
};

export default EditInvoiceStampAndSignForm;
