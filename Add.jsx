import { Box, Button, TextField } from "@mui/material";
import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useLocation } from "react-router-dom";

const Add = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const employee = location.state || null; // Check if editing

  const [inputs, setInputs] = useState({
    EmpName: "",
    designation: "",
    empId: "",
    img_url: "",
  });

  // Prefill form if editing
  useEffect(() => {
    if (employee) {
      setInputs({
        EmpName: employee.EmpName || "",
        designation: employee.designation || "",
        empId: employee.empId || "",
        img_url: employee.img_url || "",
      });
    }
  }, [employee]);

  const inputHandler = (e) => {
    setInputs({ ...inputs, [e.target.name]: e.target.value });
  };

  const submitData = () => {
    if (!inputs.EmpName || !inputs.designation || !inputs.empId) {
      alert("Please fill all required fields");
      return;
    }

    if (employee) {
      // Update existing employee
      axios
        .put(`http://localhost:3001/update/${employee._id}`, inputs)
        .then(() => {
          alert("Employee updated successfully");
          navigate("/");
        })
        .catch((err) => console.log(err));
    } else {
      // Add new employee
      axios
        .post("http://localhost:3001/add", inputs)
        .then(() => {
          alert("Employee added successfully");
          navigate("/");
        })
        .catch((err) => console.log(err));
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "90vh",
      }}
    >
      <Box sx={{ width: "600px", display: "flex", flexDirection: "column", gap: 2 }}>
        <TextField
          placeholder="Employee Name"
          name="EmpName"
          value={inputs.EmpName}
          onChange={inputHandler}
        />
        <TextField
          placeholder="Designation"
          name="designation"
          value={inputs.designation}
          onChange={inputHandler}
        />
        <TextField
          placeholder="Employee Id"
          name="empId"
          value={inputs.empId}
          onChange={inputHandler}
        />
        <TextField
          placeholder="Photo URL"
          name="img_url"
          value={inputs.img_url}
          onChange={inputHandler}
        />
        <Button variant="contained" color="secondary" onClick={submitData}>
          {employee ? "Update Employee" : "Add Employee"}
        </Button>
      </Box>
    </Box>
  );
};

export default Add;
