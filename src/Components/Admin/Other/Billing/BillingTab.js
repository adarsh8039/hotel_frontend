import React, { useEffect, useMemo, useState } from "react";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Box from "@mui/material/Box";
import GenerateBilling from "./GenerateBilling";
import { Typography, Stack, Paper, useMediaQuery } from "@mui/material";
import CollapsedBreadcrumbs from "../../Include/Breadcrumb";
import OrderBilling from "./OrderBilling";
import { useLocation } from "react-router-dom";

const BreadCrumbLink = [
  {
    id: 1,
    name: "Home",
    link: "/",
  },
  {
    id: 1,
    name: "Billing",
    link: "/billing",
  },
];

function CustomTabPanel({ children, value, index }) {
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
    >
      {value === index && <Box sx={{ p: 4 }}>{children}</Box>}
    </div>
  );
}

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}

export default function BillingTabPanel() {
  const [value, setValue] = useState(0);
  const location = useLocation();

  useEffect(() => {
    let queryParams = new URLSearchParams(location.search);
    let tab = queryParams.get("tab");

    if (tab) {
      tab = tab.toUpperCase();
    }

    if (tab && tab === "ORDER") {
      setValue(1);
    } else {
      setValue(0);
    }
  }, [location.search]);

  const handleChange = (e, newValue) => {
    setValue(newValue);
  };

  const IsMobile = useMediaQuery("(min-width:900px)");
  return (
    <Box sx={{ padding: "20px", width: "100%" }}>
      <Stack
        direction={IsMobile ? "row" : "column"}
        justifyContent={"space-between"}
      >
        <Typography variant="h6">Billing</Typography>
        <CollapsedBreadcrumbs data={BreadCrumbLink} />
      </Stack>

      <Paper sx={{ borderBottom: 1, borderColor: "divider", mt: 2 }}>
        <Tabs
          value={value}
          onChange={handleChange}
          variant="scrollable"
          scrollButtons={false}
          aria-label="basic tabs example"
          sx={{ gap: 50 }}
        >
          <Tab label="Generate Room Invoice" {...a11yProps(0)} />
          <Tab label="Generate Order Invoice" {...a11yProps(1)} />
          {/* <Tab label="Generate Bulk Invoice" {...a11yProps(0)} /> */}
        </Tabs>
      </Paper>
      <CustomTabPanel value={value} index={0}>
        <GenerateBilling />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        <OrderBilling />
      </CustomTabPanel>
    </Box>
  );
}
