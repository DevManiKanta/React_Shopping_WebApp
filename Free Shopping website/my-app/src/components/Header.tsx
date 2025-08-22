import React,{useState}from "react";
import { WithStyles, withStyles } from "@mui/styles";
import { Box, Typography } from "@mui/material";
import { Headstyling } from "./HeaderStyling";
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Fade from '@mui/material/Fade';
import SearchIcon from '@mui/icons-material/Search';
import PermIdentityIcon from '@mui/icons-material/PermIdentity';
import EmptyCart from '../assets/Emtycart.png';
import LOgo from '../assets/logo.webp'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
const Header = (props: WithStyles<typeof Headstyling>) => {
  const { classes } = props;
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  const Topsopen = Boolean(anchorEl);
  const TopsopenhandleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const TopsopenhandleClose = () => {
    setAnchorEl(null);
  };
  return (
    <Box className={classes.parent}>
      <Box className={classes.navBar1}>
        <Typography className={classes.FreeshipText}>
          FREE SHIPPING | 100 DAY FREE RETURNS | COD AVAILABLE
        </Typography>
      </Box>
      <Box className={classes.navBar2}>
        <Typography  className={classes.FreeshipText}>
          BUY 2 & GET 1 FREE GIFT WORTH ₹499 | BUY 3 & GET 2 FREE GIFTS WORTH
          ₹999
        </Typography>
        <Typography  className={classes.FreeshipText}>
          BUY 2 & GET 1 FREE GIFT WORTH ₹499 | BUY 3 & GET 2 FREE GIFTS WORTH
          ₹999
        </Typography>
      </Box>
      <Box className={classes.navBar3}>
      <Box className={classes.NavItemBox}>
        <Box component={"img"} src={LOgo}/>
        <Typography className={classes.IconText}>Bestsellers</Typography>
        <Typography className={classes.IconText}>New Arrivals</Typography>
        <Typography className={classes.IconText}>Kurtis</Typography>
        <Typography
        id="fade-button"
        aria-controls={open ? 'fade-menu' : undefined}
        aria-haspopup="true"
        aria-expanded={open ? 'true' : undefined}
        onClick={handleClick}
      >
        <Box className={classes.IconText}>Bottomwear
        <KeyboardArrowDownIcon/>
        </Box>
      </Typography>
        <Menu
        id="fade-menu"
        MenuListProps={{
          'aria-labelledby': 'fade-button',
        }}
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        TransitionComponent={Fade}
      >
        <MenuItem onClick={handleClose}>All</MenuItem>
        <MenuItem onClick={handleClose}>solid palazzos</MenuItem>
        <MenuItem onClick={handleClose}>Printed Palazzos</MenuItem>
        <MenuItem onClick={handleClose}>Afghani Salwars</MenuItem>
        <MenuItem onClick={handleClose}>Pants</MenuItem>
      </Menu>
      <Typography
        id="fade-button"
        aria-controls={open ? 'fade-menu' : undefined}
        aria-haspopup="true"
        aria-expanded={open ? 'true' : undefined}
        onClick={TopsopenhandleClick}
        className={classes.IconText}
      >
          <Box className={classes.IconText}>Tops
        <KeyboardArrowDownIcon/>
        </Box>
      </Typography>
        <Menu
        id="fade-menu"
        MenuListProps={{
          'aria-labelledby': 'fade-button',
        }}
        anchorEl={anchorEl}
        open={Topsopen}
        onClose={handleClose}
        TransitionComponent={Fade}
        className={classes.IconText}
      >
        <MenuItem onClick={TopsopenhandleClose}>Rayon Tops</MenuItem>
        <MenuItem onClick={TopsopenhandleClose}>Kaftan Tops</MenuItem>
      </Menu>
      <Typography><Box className={classes.IconText}>Kaftans
        <KeyboardArrowDownIcon/>
        </Box></Typography>
      <Typography><Box className={classes.IconText}>Dresses
        <KeyboardArrowDownIcon/>
        </Box></Typography>
      <Typography><Box className={classes.IconText}>
        Palazzo Sets
        <KeyboardArrowDownIcon/>
        </Box> </Typography>
      <Typography> <Box className={classes.IconText}>
        Winter Wear
        <KeyboardArrowDownIcon/>
        </Box></Typography>
      <Typography className={classes.IconText}>Reviews</Typography>
    </Box>
      <Box className={classes.LogoMainBox}>
         <SearchIcon className={classes.iconSize}/>
         <PermIdentityIcon className={classes.iconSize}/>
         <ShoppingCartIcon className={classes.iconSize}/>
      </Box>
      </Box>
    </Box>
  );
};

export default withStyles(Headstyling)(Header);
