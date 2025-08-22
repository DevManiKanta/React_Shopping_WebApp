
import React, { useState } from "react";
import { Box, Typography } from "@mui/material";
import { WithStyles, withStyles } from "@mui/styles";
import { PonchoStyiling } from "./PonchoStyle";
import MyHeader1 from "../components/MyHeader1";
import FirstMappedComponent from "../components/FirstMappedComponent";
import { PonchoHoodiesData } from "../Data/Data";
import Button from "@mui/material/Button";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import SwipeableViews from "react-swipeable-views";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import Footer from "../components/Footer";
import { autoPlay } from "react-swipeable-views-utils";
import { SalwarBanner } from "../assets/assests";
const AutoPlaySwipeableViews = autoPlay(SwipeableViews);
const SalwarsComponent = (props: WithStyles<typeof PonchoStyiling>) => {
    const { classes } = props;
  const [activeStep, setActiveStep] = useState(0);
  const handleStepChange = (step: number) => {
    const findData = PonchoHoodiesData.find((item) => item.id === step);
    if (findData) {
      setActiveStep(step);
    }
  };
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  return (
    <Box className={classes.PonchosParentBox}>
      <Box>
        <MyHeader1 />
      </Box>
      <Box className={classes.MainBOx}>
        <Typography className={classes.PonchoText}>Salwars with Pockets</Typography>
        <Typography className={classes.ponchoContent}>
          A poncho hoodie is a unique and versatile outerwear that combines the
          warmth of a hoodie with the convenience of a poncho. This cozy and
          stylish garment features a roomy hood and a kangaroo pocket. The
          poncho hoodie is a great way to add an extra layer of cozy comfort to
          any outfit.
        </Typography>
      </Box>
      <Box className={classes.BannerBox}>
        <Box component={"img"} src={SalwarBanner} className={classes.myBanner} />
      </Box>
      <Box>
        <FirstMappedComponent />
      </Box>
      <Box className={classes.filterMainBox}>
        <Box className={classes.Child1}>
          <Typography>Filter:</Typography>
          <Box className={classes.filterItems}>
            <Button
              id="basic-button"
              aria-controls={open ? "basic-menu" : undefined}
              aria-haspopup="true"
              aria-expanded={open ? "true" : undefined}
              onClick={handleClick}
            >
              <Typography className={classes.filterItemsText}>
                Availability
              </Typography>
            </Button>
            <Menu
              id="basic-menu"
              anchorEl={anchorEl}
              open={open}
              onClose={handleClose}
              MenuListProps={{
                "aria-labelledby": "basic-button",
              }}
            >
              <MenuItem onClick={handleClose}>Profile</MenuItem>
              <MenuItem onClick={handleClose}>My account</MenuItem>
              <MenuItem onClick={handleClose}>Logout</MenuItem>
            </Menu>
            <KeyboardArrowDownIcon className={classes.filterItemsText} />
          </Box>
          <Box className={classes.filterItems}>
            <Button
              id="basic-button"
              aria-controls={open ? "basic-menu" : undefined}
              aria-haspopup="true"
              aria-expanded={open ? "true" : undefined}
              onClick={handleClick}
            >
              <Typography className={classes.filterItemsText}>Price</Typography>
            </Button>
            <Menu
              id="basic-menu"
              anchorEl={anchorEl}
              open={open}
              onClose={handleClose}
              MenuListProps={{
                "aria-labelledby": "basic-button",
              }}
            >
              <MenuItem onClick={handleClose}>Profile</MenuItem>
              <MenuItem onClick={handleClose}>My account</MenuItem>
              <MenuItem onClick={handleClose}>Logout</MenuItem>
            </Menu>
            <KeyboardArrowDownIcon className={classes.filterItemsText} />
          </Box>
          <Box className={classes.filterItems}>
            <Button
              id="basic-button"
              aria-controls={open ? "basic-menu" : undefined}
              aria-haspopup="true"
              aria-expanded={open ? "true" : undefined}
              onClick={handleClick}
            >
              <Typography className={classes.filterItemsText}>Color</Typography>
            </Button>
            <Menu
              id="basic-menu"
              anchorEl={anchorEl}
              open={open}
              onClose={handleClose}
              MenuListProps={{
                "aria-labelledby": "basic-button",
              }}
            >
              <MenuItem onClick={handleClose}>Profile</MenuItem>
              <MenuItem onClick={handleClose}>My account</MenuItem>
              <MenuItem onClick={handleClose}>Logout</MenuItem>
            </Menu>
            <KeyboardArrowDownIcon className={classes.filterItemsText} />
          </Box>
          <Box className={classes.filterItems}>
            <Button
              id="basic-button"
              aria-controls={open ? "basic-menu" : undefined}
              aria-haspopup="true"
              aria-expanded={open ? "true" : undefined}
              onClick={handleClick}
            >
              <Typography className={classes.filterItemsText}>
                Producttype
              </Typography>
            </Button>
            <Menu
              id="basic-menu"
              anchorEl={anchorEl}
              open={open}
              onClose={handleClose}
              MenuListProps={{
                "aria-labelledby": "basic-button",
              }}
            >
              <MenuItem onClick={handleClose}>Profile</MenuItem>
              <MenuItem onClick={handleClose}>My account</MenuItem>
              <MenuItem onClick={handleClose}>Logout</MenuItem>
            </Menu>
            <KeyboardArrowDownIcon className={classes.filterItemsText} />
          </Box>
        </Box>
        <Box className={classes.Child2}>
          <Typography>sort by:</Typography>
        </Box>
      </Box>
      <Box className={classes.mainContainer}>
        {PonchoHoodiesData.map((item) => {
          return (
            <Box>
              <AutoPlaySwipeableViews
                index={activeStep}
                onChange={() => handleStepChange(item.id)}
                enableMouseEvents
              >
                {item.images.map((image) => {
                  return (
                    <Box>
                      <Box
                        component={"img"}
                        src={image}
                        className={classes.eachImagePant}
                      />
                    </Box>
                  );
                })}
              </AutoPlaySwipeableViews>
              <Typography className={classes.PonchoHoodieName}>
                {item.Title}
              </Typography>
              <Box className={classes.contnetBox}>
                <Typography className={classes.Price1}>
                  ₹{item.price1}
                </Typography>
                <Typography className={classes.Price2}>
                  ₹{item.price2}
                </Typography>
              </Box>
              <Box component={"button"} className={classes.btn}>
                ADD TO CART
              </Box>
            </Box>
          );
        })}
      </Box>
      <Box className={classes.mainContainer}>
        {PonchoHoodiesData.map((item) => {
          return (
            <Box>
              <AutoPlaySwipeableViews
                index={activeStep}
                onChange={() => handleStepChange(item.id)}
                enableMouseEvents
              >
                {item.images.map((image) => {
                  return (
                    <Box>
                      <Box
                        component={"img"}
                        src={image}
                        className={classes.eachImagePant}
                      />
                    </Box>
                  );
                })}
              </AutoPlaySwipeableViews>
              <Typography className={classes.PonchoHoodieName}>
                {item.Title}
              </Typography>
              <Box className={classes.contnetBox}>
                <Typography className={classes.Price1}>
                  ₹{item.price1}
                </Typography>
                <Typography className={classes.Price2}>
                  ₹{item.price2}
                </Typography>
              </Box>
              <Box component={"button"} className={classes.btn}>
                ADD TO CART
              </Box>
            </Box>
          );
        })}
      </Box>
      <Box className={classes.mainContainer}>
        {PonchoHoodiesData.map((item) => {
          return (
            <Box>
              <AutoPlaySwipeableViews
                index={activeStep}
                onChange={() => handleStepChange(item.id)}
                enableMouseEvents
              >
                {item.images.map((image) => {
                  return (
                    <Box>
                      <Box
                        component={"img"}
                        src={image}
                        className={classes.eachImagePant}
                      />
                    </Box>
                  );
                })}
              </AutoPlaySwipeableViews>
              <Typography className={classes.PonchoHoodieName}>
                {item.Title}
              </Typography>
              <Box className={classes.contnetBox}>
                <Typography className={classes.Price1}>
                  ₹{item.price1}
                </Typography>
                <Typography className={classes.Price2}>
                  ₹{item.price2}
                </Typography>
              </Box>
              <Box component={"button"} className={classes.btn}>
                ADD TO CART
              </Box>
            </Box>
          );
        })}
      </Box>
      <Footer />
    </Box>
  )
}

export default withStyles(PonchoStyiling)(SalwarsComponent);