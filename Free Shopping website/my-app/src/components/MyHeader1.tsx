import { Box, Button, Typography, Paper } from "@mui/material";
import React, { useState } from "react";
import { MyStyle } from "./myHeaderStyle";
import { WithStyles, withStyles } from "@mui/styles";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { navData } from "../Data/Data";
import { Logo,Icon1,Icon2,Icon3 } from "../assets/assests";
import MenuIcon from '@mui/icons-material/Menu';
import { useNavigate } from "react-router-dom";
const MyHeader1 = (props: WithStyles<typeof MyStyle>) => {
  const [itemId, setItemId] = useState(0);  
  const[navbarstate,setNavbarState]=useState(navData)
  const handleClick = (itemId: number) => {
    setItemId(itemId);
    const updated = navbarstate.map((item) => {
      if (item.id === itemId) {
        return { ...item, active: !item.active };
      } else {
        return { ...item, active: false };
      }
    });
    setNavbarState(updated)

  }
  const myNavigation=useNavigate();
  const NavigateToSearch=()=>{
    myNavigation("/Search")
  }

  const NavigateToLogin=()=>{
    myNavigation("/LoginPage")
  }
  const { classes } = props;
  return (
    <Box className={classes.headerMainContainer} >
      <Box className={classes.headerTopContainerOne}>
      FREE SHIPPING | 100 DAY FREE RETURNS | COD AVAILABLE
      </Box>
      <Box className={classes.Buy2Container}>
      <Box className={classes.headerTopContainerTwo}>
        BUY 2 & GET 1 FREE GIFT WORTH ₹499 | BUY 3 & GET 2 FREE GIFTS WORTH ₹999
      </Box>
      </Box>
      <Box className={classes.navBar}>
        <Box className={classes.navItemContainer}>
          <Box className={classes.MeniIcon}><MenuIcon/></Box>
          <Box component={"img"} src={Logo} className={classes.logo} onClick={()=>{myNavigation("/")}}/>
          <Box className={classes.navItems}>
            <Box><Typography className={classes.navBtn}>Bestsellers</Typography></Box>
            <Box><Typography className={classes.navBtn}>New Arrivals</Typography>
            </Box>
            <Box><Typography className={classes.navBtn}>Kurtis</Typography></Box>
            {navbarstate.map((item) => (
              <Box key={item.id} className={classes.navItemsHeader}>
                <Button
                  onClick={() => handleClick(item.id)}
                  className={classes.navBtn}
                  endIcon={<KeyboardArrowDownIcon />}
                >
                  <Typography className={classes.navBtn}>{item.title}</Typography>
                </Button>
                {item.active && (
                  <Paper className={classes.navItemsActive} elevation={4}>
                    {item.navList.map((items) => (
                      <Box key={items}>
                        <Typography className={classes.navText}>
                          {item.active && items}
                        </Typography>
                      </Box>
                    ))}
                  </Paper>
                )}
              </Box>
            ))}
            <Typography className={classes.navBtn}>Reviews</Typography>
          </Box>
        </Box>
        <Box className={classes.iconsContainer}>
          <Box component={"img"} src={Icon3} className={classes.navIcon} onClick={NavigateToSearch}/>
          <Box component={"img"} src={Icon2} className={classes.navIcon} onClick={NavigateToLogin} />
          <Box component={"img"} src={Icon1} className={classes.navIconEmpty} />
        </Box>
      </Box>
    </Box>
  );
};

export default withStyles(MyStyle)(MyHeader1);