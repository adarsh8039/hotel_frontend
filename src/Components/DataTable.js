import { DataGrid } from "@mui/x-data-grid";

const DataTable = ({ columns, rows, onRowClick, pageSize = 8 }) => {
  const visibleColumns = columns.filter((col) => col.visible);

  return (
    <DataGrid
      columns={visibleColumns}
      rows={rows}
      autoHeight
      onRowClick={onRowClick}
      disableColumnMenu
      onMenuClose={() => {}}
      getRowId={(row) => row.id}
      disableSelectionOnClick
      getRowClassName={(params) => `custom-row ${params.row}`}
      initialState={{
        pagination: {
          paginationModel: {
            pageSize: pageSize,
          },
        },
      }}
      pageSizeOptions={[3]}
      style={{
        fontSize: "16px",
        // border: "none",
      }}
      sx={{
        ".MuiDataGrid-columnHeader": {
          backgroundColor: "#0288d1",
          color: "white",
          border: "10px solid",
          borderRadius: "15px",
        },
        ".css-qvtrhg-MuiDataGrid-virtualScroller": {
          "&::-webkit-scrollbar": {
            width: "15px",
          },
        },
        ".MuiDataGrid-cell": {
          paddingleft: "0px ",
        },
        ".MuiDataGrid-row.Mui-selected": {
          backgroundColor: "transparent",
        },
        ".custom-row": {
          cursor: "pointer", // Set cursor to pointer for all rows
          "&:hover": {
            backgroundImage:
              "linear-gradient(to left, rgba(63, 135, 245, 0.5), rgba(255, 0, 0, 0)), linear-gradient(to right, rgba(63, 135, 245, 0.5), rgba(255, 0, 0, 0))",
            borderLeft: "3px solid #8a82fb",
            borderRight: "3px solid #8a82fb",
          },
        },
      }}
    />
  );
};

export default DataTable;
