/* eslint-disable */
import { useState, useEffect } from "react";

import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import Icon from "@mui/material/Icon";
import Modal from "@mui/material/Modal";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";

import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";
import MDInput from "components/MDInput";

import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import Footer from "examples/Footer";
import DataTable from "examples/Tables/DataTable";

import usersTableData from "layouts/users/data/usersTableData";

import { getRequest, postRequest } from "../../api";

const modalStyle = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 500,
  bgcolor: "background.paper",
  borderRadius: "12px",
  boxShadow: 24,
  p: 4,
};

function Users() {
  const [table, setTable] = useState({
    columns: [
      { Header: "Name", accessor: "name", align: "left" },
      { Header: "Date of Birth", accessor: "dob", align: "center" },
      { Header: "Phone Number", accessor: "phone", align: "center" },
      { Header: "Vehicle Plate Number", accessor: "plate", align: "center" },
      { Header: "Vehicle Type", accessor: "type", align: "center" },
      { Header: "Parking Lot", accessor: "lot", align: "center" },
      { Header: "Parking Space", accessor: "space", align: "center" },
      { Header: "Check-In Time", accessor: "time", align: "center" },
    ],
    rows: [],
  });

  const [open, setOpen] = useState(false);
  const [searched, setSearched] = useState(false);

  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    mid_init: "",
    date_of_birth: "",
    license_number: "",
    phone_1: "",
    phone_2: "",
  });

  useEffect(() => {
    getRequest(`/user/listOwner/?ID=`).then((response) => {
      if (response) {
        setTable(usersTableData(response));
      }
    });
  }, []);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleEnter(input) {
    getRequest(`/user/listOwner/?ID=${input}`).then((response) => {
      if (response) {
        setTable(usersTableData(response));
        setSearched(true);
      }
    });
  }

  function handleReset() {
    getRequest(`/user/listOwner/?ID=`).then((response) => {
      if (response) {
        setTable(usersTableData(response));
        setSearched(false);
      }
    });
  }

  function handleSubmit() {
    if (
      !form.first_name ||
      !form.last_name ||
      !form.date_of_birth ||
      !form.license_number ||
      !form.phone_1
    ) {
      alert("Please fill in all required fields!");
      return;
    }
    postRequest("/user/", form).then((response) => {
      if (response === true) {
        alert("User added successfully!");
        setOpen(false);
        setForm({
          first_name: "",
          last_name: "",
          mid_init: "",
          date_of_birth: "",
          license_number: "",
          phone_1: "",
          phone_2: "",
        });
        handleReset();
      } else {
        alert("Failed to add user. License number may already exist.");
      }
    });
  }

  return (
    <DashboardLayout>
      <MDBox pt={6} pb={3}>
        <Grid container spacing={6}>
          <Grid item xs={12}>
            <Card>
              <MDBox
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                mx={2}
                mt={-3}
                py={3}
                px={2}
                variant="gradient"
                bgColor="light"
                borderRadius="lg"
                coloredShadow="light"
              >
                <MDBox display="flex" alignItems="center">
                  <MDTypography variant="h6" color="dark">
                    User Search
                  </MDTypography>
                  <Button
                    variant="contained"
                    onClick={() => setOpen(true)}
                    style={{
                      backgroundColor: "#1976d2",
                      color: "white",
                      borderRadius: "8px",
                      padding: "6px 16px",
                      fontSize: "13px",
                      textTransform: "none",
                      marginLeft: "16px",
                    }}
                  >
                    + Add User
                  </Button>
                </MDBox>

                <MDBox display="flex" alignItems="center" px={1} py={2}>
                  <Icon style={{ margin: `13px 5px 0 0` }}>search</Icon>
                  <MDInput
                    label="Search here"
                    onKeyPress={(e) => {
                      if (e.code === "Enter") {
                        handleEnter(e.target.value);
                        e.target.value = "";
                      }
                    }}
                  />
                  {searched && (
                    <Button
                      onClick={handleReset}
                      style={{
                        marginLeft: "10px",
                        backgroundColor: "#e53935",
                        color: "white",
                        borderRadius: "8px",
                        padding: "6px 14px",
                        textTransform: "none",
                        fontSize: "13px",
                      }}
                    >
                      X Reset
                    </Button>
                  )}
                </MDBox>
              </MDBox>

              <MDBox pt={3}>
                <DataTable
                  table={table}
                  isSorted={false}
                  entriesPerPage={false}
                  showTotalEntries={false}
                  noEndBorder
                />
              </MDBox>
            </Card>
          </Grid>
        </Grid>
      </MDBox>

      <Modal open={open} onClose={() => setOpen(false)}>
        <Box sx={modalStyle}>
          <MDTypography variant="h5" mb={3} style={{ color: "#1976d2", fontWeight: "bold" }}>
            Add New User
          </MDTypography>

          <Grid container spacing={2}>
            <Grid item xs={6}>
              <MDInput
                label="First Name *"
                name="first_name"
                value={form.first_name}
                onChange={handleChange}
                fullWidth
              />
            </Grid>
            <Grid item xs={6}>
              <MDInput
                label="Last Name *"
                name="last_name"
                value={form.last_name}
                onChange={handleChange}
                fullWidth
              />
            </Grid>
            <Grid item xs={6}>
              <MDInput
                label="Middle Initial"
                name="mid_init"
                value={form.mid_init}
                onChange={handleChange}
                fullWidth
              />
            </Grid>
            <Grid item xs={6}>
              <MDInput
                label="Date of Birth * (YYYY-MM-DD)"
                name="date_of_birth"
                value={form.date_of_birth}
                onChange={handleChange}
                fullWidth
                placeholder="1999-03-14"
              />
            </Grid>
            <Grid item xs={12}>
              <MDInput
                label="License Number *"
                name="license_number"
                value={form.license_number}
                onChange={handleChange}
                fullWidth
              />
            </Grid>
            <Grid item xs={6}>
              <MDInput
                label="Phone 1 *"
                name="phone_1"
                value={form.phone_1}
                onChange={handleChange}
                fullWidth
              />
            </Grid>
            <Grid item xs={6}>
              <MDInput
                label="Phone 2 (optional)"
                name="phone_2"
                value={form.phone_2}
                onChange={handleChange}
                fullWidth
              />
            </Grid>
          </Grid>

          <MDBox display="flex" justifyContent="flex-end" mt={3} gap={2}>
            <Button
              onClick={() => setOpen(false)}
              style={{
                backgroundColor: "#e0e0e0",
                color: "#333",
                borderRadius: "8px",
                padding: "8px 20px",
                textTransform: "none",
              }}
            >
              Cancel
            </Button>
            <Button
              onClick={handleSubmit}
              style={{
                backgroundColor: "#1976d2",
                color: "white",
                borderRadius: "8px",
                padding: "8px 20px",
                textTransform: "none",
              }}
            >
              Add User
            </Button>
          </MDBox>
        </Box>
      </Modal>

      <Footer />
    </DashboardLayout>
  );
}

export default Users;