import React, { useEffect, useRef, useState } from "react";
import {
  Box,
  Paper,
  Typography,
  TextField,
  Stack,
  Button,
} from "@mui/material";
import { useFormik } from "formik";
import { OtpSchema } from "../../../schema/Schema";
import Cookies from "js-cookie";
import { useDispatch } from "react-redux";
import { OTPAPI, ResetApi } from "../../../store/Slice/AuthSlice/AuthSlice";

const OtpPage = () => {
  const dispatch = useDispatch();
  const inputRefs = useRef(new Array(6).fill(null));
  const sec_code = Cookies.get("sec_code");
  const time_stamp = Cookies.get("time_stamp");
  const Token = Cookies.get("temp_token");
  const email = Cookies.get("email");

  const formik = useFormik({
    initialValues: {
      otp: new Array(6).fill(""),
    },
    validationSchema: OtpSchema,
    onSubmit: async (values) => {
      try {
        const otpValue = values.otp.join("");

        await dispatch(OTPAPI({ otp: otpValue, Token, sec_code, time_stamp }));
        // navigate("/confirm")
      } catch (error) {
        console.error("error", error);
        return error;
      }
    },
  });

  const handleChange = (e, index) => {
    const value = e.target.value;
    if (/^[0-9]$/.test(value) || value === "") {
      const newOtp = [...formik.values.otp];
      newOtp[index] = value;
      formik.setFieldValue("otp", newOtp);

      // Focus the next input if the current one is filled and it's not the last input
      if (value !== "" && index < 5) {
        inputRefs.current[index + 1].focus();
      }
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !formik.values.otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const initialSeconds = 60;
  const [seconds, setSeconds] = useState(() => {
    const savedSeconds = localStorage.getItem("otpResendTimer");
    return savedSeconds ? parseInt(savedSeconds, 10) : initialSeconds;
  });
  const [canResend, setCanResend] = useState(false);

  useEffect(() => {
    if (seconds === 0) {
      setCanResend(true);
      localStorage.removeItem("otpResendTimer");
      return;
    }

    localStorage.setItem("otpResendTimer", seconds);

    const timer = setInterval(() => {
      setSeconds((prev) => prev - 1);
    }, 1000);

    return () => {
      localStorage.removeItem("otpResendTimer");
      clearInterval(timer);
    };
  }, [seconds]);

  const handleResendOtp = async () => {
    if (canResend) {
      await dispatch(ResetApi({ email: email }));
      setSeconds(initialSeconds);
      setCanResend(false);
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100%",
      }}
    >
      <Paper
        sx={{
          height: "330px",
          width: "450px",
          padding: "30px",
          borderRadius: "20px",
        }}
      >
        <form onSubmit={formik.handleSubmit}>
          <Box>
            <Typography variant="h5">2-Step Verification</Typography>
            <Typography variant="subtitle1" mt={2}>
              Enter the code for verification
            </Typography>
          </Box>
          <Stack mt={4} direction={"row"} gap={1}>
            {formik.values.otp.map((data, index) => (
              <TextField
                key={index}
                value={data}
                onChange={(e) => handleChange(e, index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                inputRef={(el) => (inputRefs.current[index] = el)}
                inputProps={{
                  maxLength: 1,
                  style: { textAlign: "center" },
                }}
                autoFocus={index === 0}
                sx={{ mx: 1, width: "100px" }}
                error={Boolean(
                  formik.errors.otp &&
                    formik.touched.otp &&
                    formik.errors.otp[index]
                )}
                helperText={
                  formik.errors.otp &&
                  formik.touched.otp &&
                  formik.errors.otp[index]
                    ? formik.errors.otp[index]
                    : ""
                }
              />
            ))}
          </Stack>
          <Stack
            display={"flex"}
            justifyContent={"center"}
            alignItems={"center"}
            mt={6}
          >
            <Button
              type="submit"
              variant="contained"
              color="secondary"
              sx={{ background: "#805dca", width: "100%" }}
            >
              <Typography variant="body">Verify</Typography>
            </Button>
          </Stack>
          <Typography
            variant="subtitle1"
            mt={2}
            sx={{
              textAlign: "center",
              display: "flex",
              alignContent: "center",
              alignItems: "center",
              justifyContent: "center",
              gap: 1,
            }}
          >
            <Typography variant="body">Didn't receive the code?</Typography>
            <a
              onClick={handleResendOtp}
              style={{
                color: canResend ? "#EFC175" : "gray",
                pointerEvents: canResend ? "auto" : "none",
                textDecoration: canResend ? "underline" : "none",
                cursor: "pointer",
              }}
            >
              {canResend ? "Resend OTP" : `Resend in ${seconds}s`}
            </a>
          </Typography>
        </form>
      </Paper>
    </Box>
  );
};

export default OtpPage;
