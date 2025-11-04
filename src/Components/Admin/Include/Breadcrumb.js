import React from "react";
import Breadcrumbs from "@mui/material/Breadcrumbs";
import { Link } from "react-router-dom";

export default function CollapsedBreadcrumbs({ data }) {
  return (
    <div role="presentation">
      <Breadcrumbs maxItems={2} aria-label="breadcrumb">
        {data.map((item, index) => (
          <Link to={item.link} key={index}>
            {item.name}
          </Link>
        ))}
      </Breadcrumbs>
    </div>
  );
}
