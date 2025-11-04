import moment from "moment/moment";
import * as XLSX from "xlsx";
import GST_STATE_CODE from "../../../../Constant/Gst_State_Code";

const flattenObject = (obj, parent = "", res = {}) => {
  for (const key in obj) {
    const propName = parent ? `${parent}.${key}` : key;
    if (typeof obj[key] === "object" && obj[key] !== null) {
      flattenObject(obj[key], propName, res);
    } else {
      res[propName] = obj[key];
    }
  }
  return res;
};

const handleExcelConversion = (records) => {
  const flattenedRecords = records.map((record) => flattenObject(record));
  const wb = XLSX.utils.book_new();
  const ws = XLSX.utils.json_to_sheet(flattenedRecords);
  XLSX.utils.book_append_sheet(wb, ws, "Sheet1");
  XLSX.writeFile(wb, "Data.xlsx", { bookType: "xlsx" });
};

export const handleGstExcelConversion = (records, range, AdminData) => {
  let from, to;

  if (range?.from && range?.to) {
    from = moment(range?.from).format("MMMM YYYY");
    to = moment(range?.to).format("MMMM YYYY");
  } else {
    records.sort((a, b) => {
      const invoiceNumA = a?.check_out; // Assuming invoice_num is the 4th element in the row
      const invoiceNumB = b?.check_out; // Assuming invoice_num is the 4th element in the row
      return invoiceNumB - invoiceNumA;
    });

    from = moment(records?.[records?.length - 1]?.check_out).format(
      "MMMM YYYY"
    );
    to = moment(records?.[0]?.check_out).format("MMMM YYYY");
  }

  const legalName = AdminData?.fullname;
  const gstNumber = AdminData?.gst_number;

  let noOfInvoice = 0;
  let invoiceValue = 0,
    taxableValue = 0,
    IGST = 0,
    CGST = 0,
    SGST = 0,
    cancelledInvoices = 0;

  let formattedRecord = records.filter((item) => {
    // Update totals only for non-cancelled items
    if (item?.status !== "CANCELLED") {
      invoiceValue += item?.total_price || 0;
      taxableValue += item?.taxable_price || 0;
      IGST += item?.igst || 0;
      CGST += item?.cgst || 0;
      SGST += item?.sgst || 0;
      noOfInvoice++;
      return true;
    }
    cancelledInvoices++;
    return false;
  });

  let uniqueRecipients = [
    ...new Set(formattedRecord.map((item) => item?.mainGuest?.fullname)),
  ].length;

  formattedRecord = formattedRecord.map((item) => [
    item?.mainGuest?.company_gst,
    item?.mainGuest?.company_name ?? item?.mainGuest?.fullname,
    "Sale",
    item?.invoice_num,
    moment(item?.check_out).format("DD/MM/YYYY"),
    item?.total_price,
    12,
    0,
    item?.taxable_price,
    "N",
    item?.igst,
    item?.cgst,
    item?.sgst,
    0,
    GST_STATE_CODE[item?.mainGuest?.company_gst?.slice(0, 2)] ??
      item?.mainGuest?.address,
  ]);

  formattedRecord.sort((a, b) => {
    const invoiceNumA = a[3];
    const invoiceNumB = b[3];
    return invoiceNumA - invoiceNumB;
  });

  const workbook = XLSX.utils.book_new();

  const b2csSheet = XLSX.utils.aoa_to_sheet([
    ["Period", `${from} - ${to}`],
    [],
    ["1.GSTIN", gstNumber],
    ["2.a Legal name of the registered person.", legalName],
    ["2.b Trade name, if any", ""],
    [],
    [null, "No. of Recipients", null, "No. of Invoices"],
    [null, uniqueRecipients, null, noOfInvoice],
    [],
    [
      "GSTIN/UIN",
      "Party Name",
      "Transaction Type",
      "Invoice No.",
      "Invoice Date",
      "Invoice Value",
      "Rate",
      "Cess Rate",
      "Taxable value",
      "Reverse Charge",
      "Integrated Tax Amount",
      "Central Tax Amount",
      "State/UT Tax Amount",
      "Cess Amount",
      "Place of Supply(Name of state)",
    ],
    [],
    ...formattedRecord,
    [],
    [
      "Total",
      null,
      null,
      null,
      null,
      invoiceValue,
      null,
      null,
      taxableValue,
      null,
      IGST,
      CGST,
      SGST,
      null,
      null,
    ],
  ]);

  XLSX.utils.book_append_sheet(workbook, b2csSheet, "b2cs");

  const docsSheet = XLSX.utils.aoa_to_sheet([
    ["Summary of documents issued during the tax period (13)"],
    [null, null, null, "Total Number", "Total Cancelled"],
    [null, null, null, formattedRecord?.length, cancelledInvoices],
    [
      "Nature of Document",
      "Sr. No. From",
      "Sr. No. To",
      "Total Number",
      "Cancelled",
    ],
    [
      "Invoices for outward supply",
      formattedRecord?.[0]?.[3],
      formattedRecord?.at(-1)?.[3],
      formattedRecord?.length,
      cancelledInvoices,
    ],
  ]);

  // Create empty docs and hsn sheets
  XLSX.utils.book_append_sheet(workbook, docsSheet, "docs");

  const hsnSheet = XLSX.utils.aoa_to_sheet([
    ["Summary For HSN(12)"],
    [
      "No. of HSN",
      null,
      null,
      null,
      "Total Value",
      null,
      "Total Taxable Value",
      "Total Integrated Tax",
      "Total Central Tax",
      "Total State/UT Tax",
      "Total Cess",
    ],
    [
      1,
      null,
      null,
      null,
      invoiceValue,
      null,
      taxableValue,
      IGST,
      CGST,
      SGST,
      0,
    ],
    [
      "HSN",
      "Description",
      "UQC",
      "Total Quantity",
      "Total Value",
      "Rate",
      "Taxable Value",
      "Integrated Tax Amount",
      "Central Tax Amount",
      "State/UT Tax Amount",
      "Cess Amount",
    ],
    [
      996311,
      null,
      "OTH-OTHERS",
      formattedRecord?.length,
      invoiceValue,
      12,
      taxableValue,
      IGST,
      CGST,
      SGST,
      0,
    ],
  ]);

  XLSX.utils.book_append_sheet(workbook, hsnSheet, "hsn");

  // Write the workbook to a file
  XLSX.writeFile(workbook, "GSTR1_Report.xlsx");
};

export const handleExcelDropdownConversion = (records) => {
  const wb = XLSX.utils.book_new();
  const ws = XLSX.utils.json_to_sheet([]);
  // let currentRowIndex = 1; // Start at row 1

  records.forEach((record, index) => {
    let { room_service_items, id, room_id, serialNumber, ...rest } = record;

    if (index === 0) {
      XLSX.utils.sheet_add_json(ws, [rest], {
        // skipHeader: true,
        origin: -1, // Append new rows after the last used row
      });
    } else {
      XLSX.utils.sheet_add_json(ws, [{}], {
        skipHeader: true,
        origin: -1, // Append new rows after the last used row
      });
      XLSX.utils.sheet_add_json(ws, [rest], {
        skipHeader: true,
        origin: -1, // Append new rows after the last used row
      });
    }

    room_service_items.forEach((item, i) => {
      let { id, item_id, service_id, created_at, updated_at, images, ...rest } =
        item;

      if (i === 0) {
        XLSX.utils.sheet_add_json(ws, [rest], {
          origin: { r: -1, c: 2 },
        });
      } else {
        XLSX.utils.sheet_add_json(ws, [rest], {
          skipHeader: true,
          origin: { r: -1, c: 2 },
        });
      }
    });
  });

  XLSX.utils.book_append_sheet(wb, ws, "Sheet1");
  XLSX.writeFile(wb, "Data.xlsx", { bookType: "xlsx" });
};

export default handleExcelConversion;
