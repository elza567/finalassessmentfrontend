//Write your missing code here
import { AppBar, Toolbar, Typography, IconButton } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import HomeIcon from "@mui/icons-material/Home";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <AppBar position="static" sx={{ backgroundColor: "purple" }}>
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          EmployeeApp
        </Typography>
        <IconButton color="inherit" onClick={() => navigate("/")}>
          <HomeIcon />
        </IconButton>
        <IconButton color="inherit" onClick={() => navigate("/add")}>
          <AddIcon />
        </IconButton>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;



