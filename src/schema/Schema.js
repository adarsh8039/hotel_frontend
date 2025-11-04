import * as Yup from "yup";
import dayjs from "dayjs";
import Cookies from "js-cookie";
const Token = Cookies.get("Token");

const RoomSchema = Yup.object({
  title: Yup.string().required("Field is required"),
  perdayprice: Yup.number()
    .min(0, "can not be negative")
    .required("Field is required"),
  floor_no: Yup.string(),
  room_size: Yup.string().oneOf(["SMALL", "BIG"], "Invalid room size"),
  bed_type: Yup.string().oneOf(
    ["SINGLE", "DOUBLE", "OTHER"],
    "Invalid bed type"
  ),
  images: Yup.array().max(5, "Maximum 5 Images Is allowed"),
  // tax_type: Yup.string()
  //   .required("Field is Requird")
  //   .oneOf(["INCLUDE", "EXCLUDE", "NONE"], "Invalid bed type"),
});

const GuestSchema = Yup.object({
  fullname: Yup.string().required("Field is required"),
  email: Yup.string().matches(
    /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    "Invalid email"
  ),
  document: Yup.string().required("Field is required"),
  address: Yup.string().required("Field is required"),
  nationality: Yup.string().required("Field is required"),
  gender: Yup.string()
    .oneOf(["MALE", "FEMALE", "CHILD"], "Invalid room size")
    .required("Field is Requird"),
  phone_number: Yup.string()
    .min(10, "Mobile number must be 10 digit long")
    .max(10, "Mobile number must be 10 digit long")
    .required("Invalid mobile number"),
});

const addBookingSchema = Yup.object({
  persons: Yup.array().of(
    Yup.object().shape({
      phone_number: Yup.string()
        .min(10, "Mobile number must be 10 digit long")
        .max(10, "Mobile number must be 10 digit long")
        .required("Invalid mobile number"),
      fullname: Yup.string().required("Field is required"),
      email: Yup.string().matches(
        /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
        "Invalid email"
      ),
      document: Yup.string().required("Field is required"),
      document_images: Yup.array()
        .required("Field is required")
        .min(1, "Field is required"),
      gender: Yup.string()
        .oneOf(["MALE", "FEMALE", "CHILD"], "Invalid room size")
        .required("Field is Requird"),
      nationality: Yup.string().required("Field is required"),
      company_name: Yup.string(), //.required("Field is required"),
      company_gst: Yup.string().matches(
        /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/,
        "Invalid GST number"
      ),
      mode_of_transport: Yup.string(), //.required("Field is required"),
      purpose_of_visit: Yup.string(), //.required("Field is required"),
      arrived_from: Yup.string(), //.required("Field is required"),
      destination: Yup.string(), //.required("Field is required"),
      address: Yup.string().required("Field is required"),
    })
  ),
  // extra_person_doc: Yup.array().test(
  //   "max-extra-person-docs",
  //   "Image count must match with extra persons (excluding guest.)",
  //   function (value) {
  //     const { person } = this.parent;
  //     return person
  //       ? value.length <= person - 1 && value.length >= person - 1
  //       : true;
  //   }
  // ),
  payment_type: Yup.string().required("Field is required"),
  check_in: Yup.date().required("Field is Required"),
  check_out: Yup.date()
    .required("Filed is Required")
    .min(Yup.ref("check_in"), "select date bigger than check_in"),
  perdayprice: Yup.number()
    .min(0, "can not be negative")
    .required("Field is required"),
  total_days: Yup.number().required("Field is required"),
  gst_status: Yup.boolean().required("Field is required"),
  taxable_price: Yup.number()
    .min(0, "can not be negative")
    .required("Field is required"),
  cgst: Yup.number()
    .min(0, "can not be negative")
    .required("Field is required"),
  sgst: Yup.number()
    .min(0, "can not be negative")
    .required("Field is required"),
  igst: Yup.number()
    .min(0, "can not be negative")
    .required("Field is required"),
  payment_status: Yup.string().required("Field is required"),
  adv_payment: Yup.number()
    .min(0, "can not be negative")
    .required("Field is required"),
  discount: Yup.number()
    .min(0, "can not be negative")
    .required("Field is required"),
  remaining_amount: Yup.number()
    .min(0, "can not be negative")
    .required("Field is required"),
  total_price: Yup.number()
    .min(0, "can not be negative")
    .required("Field is required"),
});

const editBookingSchema = Yup.object({
  payment_type: Yup.string().required("Field is required"),
  booking_date: Yup.date().required("Field is Required"),
  check_in: Yup.date().required("Field is Required"),
  check_out: Yup.date()
    .required("Filed Is Required")
    .min(Yup.ref("check_in"), "can not be bigger than check_in"),
  perdayprice: Yup.number().required("Field is required"),
  total_days: Yup.number().required("Field is required"),
  taxable_price: Yup.number()
    .min(0, "can not be negative")
    .required("Field is required"),
  cgst: Yup.number()
    .min(0, "can not be negative")
    .required("Field is required"),
  sgst: Yup.number()
    .min(0, "can not be negative")
    .required("Field is required"),
  igst: Yup.number()
    .min(0, "can not be negative")
    .required("Field is required"),
  payment_status: Yup.string().required("Field is required"),
  remaining_amount: Yup.number()
    .min(0, "can not be negative")
    .required("Field is required"),
  adv_payment: Yup.number()
    .min(0, "can not be negative")
    .required("Field is required"),
  total_price: Yup.number()
    .min(0, "can not be negative")
    .required("Field is required"),
});

const editBillingSchema = Yup.object({
  invoice_date: Yup.date().required("Field is Required"),
  phone_number: Yup.string()
    .min(10, "Mobile number must be 10 digit long")
    .max(10, "Mobile number must be 10 digit long")
    .required("Invalid mobile number"),
  fullname: Yup.string().required("Field is required"),
  email: Yup.string().matches(
    /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    "Invalid email"
  ),
  company_name: Yup.string(), //.required("Field is required"),
  company_gst: Yup.string().matches(
    /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/,
    "Invalid GST number"
  ),
  payment_type: Yup.string().required("Field is required"),
  booking_date: Yup.date().required("Field is Required"),
  check_in: Yup.date().required("Field is Required"),
  check_out: Yup.date()
    .min(Yup.ref("check_in"), "can not be bigger than check_in")
    .required("Filed Is Required"),
  perdayprice: Yup.number().required("Field is required"),
  total_days: Yup.number().required("Field is required"),
  taxable_price: Yup.number()
    .min(0, "can not be negative")
    .required("Field is required"),
  cgst: Yup.number()
    .min(0, "can not be negative")
    .required("Field is required"),
  sgst: Yup.number()
    .min(0, "can not be negative")
    .required("Field is required"),
  igst: Yup.number()
    .min(0, "can not be negative")
    .required("Field is required"),
  payment_status: Yup.string().required("Field is required"),
  remaining_amount: Yup.number()
    .min(0, "can not be negative")
    .required("Field is required"),
  adv_payment: Yup.number()
    .min(0, "can not be negative")
    .required("Field is required"),
  total_price: Yup.number()
    .min(0, "can not be negative")
    .required("Field is required"),
});

let min;
if (Token) {
  // let maxDate = new Date(dayjs(new Date()).add(12, "hour"));
  const fetchItemData = async () => {
    try {
      const response = await fetch(
        `${process.env.REACT_APP_API_URL}/last/invoiceno`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${Token}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const data = await response.json();
      return data?.nextInvoiceNum;
    } catch (error) {
      console.error(error);
      return error;
    }
  };
  min = await Promise.resolve(fetchItemData());
}

const addRoomServiceSchema = Yup.object({
  invoice_num: Yup.number()
    .min(min, `Write a number bigger than ${min}`)
    .required("Field is required"),
  phone_number: Yup.string()
    .min(10, "Mobile number must be 10 digit long")
    .max(10, "Mobile number must be 10 digit long")
    .required("Field is required"),
  fullname: Yup.string().required("Field is required"),
  // room_id: Yup.number().required("Field is required"),
  order_date: Yup.date("Invalid date value").required("Field is Required"),
  check_in: Yup.date("Invalid date value").required("Field is Required"),
  check_out: Yup.date("Invalid date value").required("Field is Required"),
  // .min(new Date(), "order Date field must be bigger than current datetime")
  // .max(maxDate, `order date should be less than ${maxDate}`),
  sub_total: Yup.number()
    .min(0, "can not be negative")
    .required("Field is required"),
  // sgst: Yup.number()
  //   .min(0, "can not be negative")
  //   .required("Field is required"),
  // igst: Yup.number()
  //   .min(0, "can not be negative")
  //   .required("Field is required"),
  // cgst: Yup.number()
  //   .min(0, "can not be negative")
  //   .required("Field is required"),
  concession: Yup.number()
    .min(0, "can not be negative")
    .required("Field is required"),
  total: Yup.number()
    .min(0, "can not be negative")
    .required("Field is required"),
  field: Yup.array().of(
    Yup.object().shape({
      // item_id: Yup.number().required("Field is required"),
      item_name: Yup.string().required("Field is required"),
      price: Yup.number()
        .min(0, "can not be negative")
        .required("Field is required"),
      quantity: Yup.number()
        .min(0, "can not be negative")
        .required("Field is required"),
      // cgst: Yup.number()
      //   .min(0, "can not be negative")
      //   .required("Field is required"),
      // sgst: Yup.number()
      //   .min(0, "can not be negative")
      //   .required("Field is required"),
      // igst: Yup.number()
      //   .min(0, "can not be negative")
      //   .required("Field is required"),
      total: Yup.number()
        .min(0, "can not be negative")
        .required("Field is required"),
    })
  ),
});

const editRoomServiceSchema = Yup.object({
  // room_id: Yup.number().required("Field is required"),
  phone_number: Yup.string()
    .min(10, "Mobile number must be 10 digit long")
    .max(10, "Mobile number must be 10 digit long")
    .required("Field is required"),
  fullname: Yup.string().required("Field is required"),
  order_date: Yup.date().required("Field is Required"),
  check_in: Yup.date().required("Field is Required"),
  check_out: Yup.date().required("Field is Required"),
  sub_total: Yup.number()
    .min(0, "can not be negative")
    .required("Field is required"),
  // sgst: Yup.number()
  //   .min(0, "can not be negative")
  //   .required("Field is required"),
  // igst: Yup.number()
  //   .min(0, "can not be negative")
  //   .required("Field is required"),
  // cgst: Yup.number()
  //   .min(0, "can not be negative")
  //   .required("Field is required"),
  concession: Yup.number()
    .min(0, "can not be negative")
    .required("Field is required"),
  total: Yup.number()
    .min(0, "can not be negative")
    .required("Field is required"),
  field: Yup.array().of(
    Yup.object().shape({
      // item_id: Yup.number(),
      item_name: Yup.string().required("Field is required"),
      price: Yup.number()
        .min(0, "can not be negative")
        .required("Field is required"),
      quantity: Yup.number()
        .min(0, "can not be negative")
        .required("Field is required"),
      // cgst: Yup.number()
      //   .min(0, "can not be negative")
      //   .required("Field is required"),
      // sgst: Yup.number()
      //   .min(0, "can not be negative")
      //   .required("Field is required"),
      // igst: Yup.number()
      //   .min(0, "can not be negative")
      //   .required("Field is required"),
      total: Yup.number()
        .min(0, "can not be negative")
        .required("Field is required"),
    })
  ),
});

const FoodItemSchema = Yup.object({
  item_name: Yup.string().required("Field is required"),
  price: Yup.number()
    .min(0, "can not be negative")
    .required("Field is required"),
  // tax_type: Yup.string().required("Field is required"),
  // item_code: Yup.number().required("Field is required"),
  // category_id: Yup.string().required("Field is required"),
  // images: Yup.mixed()
  //   .test("fileOrString", "Field is required", function (value) {
  //     if (!value) return this.createError({ message: "Field is required" });

  //     if (typeof value === "string") {
  //       if (value.trim() === "") {
  //         return this.createError({ message: "Invalid string value" });
  //       }
  //     } else if (typeof value === "object") {
  //     } else {
  //       return this.createError({ message: "Invalid image type" });
  //     }

  //     return true;
  //   })
  //   .required("Field is required"),
});

const FoodCategorySchema = Yup.object({
  name: Yup.string().required("Field is required"),
});
const CompanySchema = Yup.object({
  company_name: Yup.string().required("Field is required"),
  company_gst: Yup.string().matches(
    /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/,
    "Invalid GST number"
  ),
});

const ExpenseSchema = Yup.object({
  date: Yup.date().required("Field is Required"),
  description: Yup.string().required("Field is required"),
  amount: Yup.number()
    .min(0, "can not be negative")
    .required("Field is required"),
});

const AdmiProfileEditSchema = Yup.object({
  fullname: Yup.string().required("Field is required"),
  email: Yup.string().required("Field is required"),
  phone_number: Yup.string().min(10).max(10).required("Field is required "),
  address: Yup.string().min(3).required("Field is required"),
  gst_number: Yup.string()
    .matches(
      /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/,
      "Invalid GST number"
    )
    .nullable(),
  // default_checkin: Yup.date(),
  // default_checkout: Yup.date().min(
  //   Yup.ref("default_checkin"),
  //   "can not be bigger than check_in time"
  // ),
});

const LoginSchema = Yup.object({
  email: Yup.string()
    .matches(/^[a-zA-Z0-9._-]+@gmail.com$/, "Invalid Email")
    .required("This Field is Required"),
  password: Yup.string().required("This Field is required"),
});

const EmailSchema = Yup.object({
  email: Yup.string()
    .matches(/^[a-zA-Z0-9._-]+@gmail.com$/, "Invalid Email")
    .required("This Field is Required"),
});

const OtpSchema = Yup.object({
  otp: Yup.array()
    .of(
      Yup.string()
        .matches(/^[0-9]$/, "Must be a digit")
        .required("Required")
    )
    .required("OTP is required")
    .min(6, "Must be exactly 6 digits")
    .max(6, "Must be exactly 6 digits"),
});

const ConfirmPassword_Schema = Yup.object({
  new_password: Yup.string().required("Filed Is Required"),
  confirm_password: Yup.string()
    .oneOf([Yup.ref("new_password"), null], "Passwords must match")
    .required("Confirm password is required"),
});

const PrivacySetting_Schema = Yup.object({
  privacy: Yup.boolean(),
  oldPassword: Yup.string(),
  newPPassword: Yup.string(),
  cNewPPassword: Yup.string().oneOf(
    [Yup.ref("newPPassword"), null],
    "Passwords must match"
  ),
});

const bookingAvailability_Schema = Yup.object({
  check_in: Yup.date().required("Filed Is Required"),
  check_out: Yup.date()
    .min(Yup.ref("check_in"), "can not be bigger than check_in")
    .required("Filed Is Required"),
});

const allFilter_Schema = Yup.object({
  from: Yup.date().nullable(),
  to: Yup.date().nullable().min(Yup.ref("from"), "can not be bigger than from"),
  criteria: Yup.string(),
});

const fileUploadSchema = Yup.object({
  excelFile: Yup.mixed()
    .test("file", "Field is required", function (value) {
      if (!value) return this.createError({ message: "Field is required" });

      if (typeof value === "object") {
      } else {
        return this.createError({ message: "Invalid File type" });
      }

      return true;
    })
    .required("Field is required"),
});

export {
  RoomSchema,
  PrivacySetting_Schema,
  GuestSchema,
  fileUploadSchema,
  addBookingSchema,
  editBookingSchema,
  addRoomServiceSchema,
  editRoomServiceSchema,
  FoodItemSchema,
  AdmiProfileEditSchema,
  LoginSchema,
  FoodCategorySchema,
  EmailSchema,
  OtpSchema,
  ConfirmPassword_Schema,
  bookingAvailability_Schema,
  ExpenseSchema,
  editBillingSchema,
  CompanySchema,
  allFilter_Schema,
};
