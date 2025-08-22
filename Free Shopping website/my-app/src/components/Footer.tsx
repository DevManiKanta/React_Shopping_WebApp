import React from 'react'
import { FooterStyling } from './Footerstyle';
import { Box, TextField, Typography } from '@mui/material';
import { withStyles,WithStyles } from '@mui/styles';
import FacebookIcon from '@mui/icons-material/Facebook';
import PinterestIcon from '@mui/icons-material/Pinterest';
import InstagramIcon from '@mui/icons-material/Instagram';
import YouTubeIcon from '@mui/icons-material/YouTube';
import {InputAdornment}from '@mui/material';
import EastIcon from '@mui/icons-material/East';
import { GoogleImage } from '../assets/assests';
const Footer = (props:WithStyles<typeof FooterStyling>)=> {
    const {classes} = props
  return (
    <Box className={classes.footerParentBox}>
      <Box className={classes.MainBox}>
        <Typography className={classes.SubscribeText}>
          Subscribe to our newsletter for the hottest trends and tips in town!
        </Typography>
        <Box className={classes.TextFieldBoxMain}>
          <TextField
            placeholder="Email"
            className={classes.textInput}
            InputLabelProps={{
              style: { color: "#fff" },
            }}
            InputProps={{
              style: { color: "white", fontSize: "20px" },
              endAdornment: (
                <InputAdornment position="end">
                  <EastIcon className={classes.Icon} />
                </InputAdornment>
              ),
            }}
          />
          <Box className={classes.IconBox}>
            <FacebookIcon className={classes.IconFont} />
            <PinterestIcon className={classes.IconFont} />
            <InstagramIcon className={classes.IconFont} />
            <YouTubeIcon className={classes.IconFont} />
          </Box>
        </Box>
        <Box className={classes.FooterTextBox}>
          <Box>
            <Typography className={classes.footerHeaderText}>SHOP</Typography>
            <Typography className={classes.contentText}>Kurtis</Typography>
            <Typography className={classes.contentText}>salwars</Typography>
            <Typography className={classes.contentText}>Palazzos</Typography>
            <Typography className={classes.contentText}>Tops</Typography>
            <Typography className={classes.contentText}>Dresses</Typography>
            <Typography className={classes.contentText}>Kaftans</Typography>
            <Typography className={classes.contentText}>Sets</Typography>
            <Typography className={classes.contentText}>Bestsellers</Typography>
            <Typography className={classes.contentText}>
              New Arrivals
            </Typography>
          </Box>
          <Box>
            <Typography className={classes.footerHeaderText}>
              ABOUT US
            </Typography>
            <Typography className={classes.contentText}>
              Mission and People
            </Typography>
            <Typography className={classes.contentText}>
              Press Mentions
            </Typography>
            <Typography className={classes.contentText}>Rewards</Typography>
            <Typography className={classes.contentText}>Blog</Typography>
          </Box>
          <Box>
            <Typography className={classes.footerHeaderText}>HELP</Typography>
            <Typography className={classes.contentText}>Contact US</Typography>
            <Typography className={classes.contentText}>
              Terms and Conditions
            </Typography>
            <Typography className={classes.contentText}>
              Shipping Policy
            </Typography>
            <Typography className={classes.contentText}>Return</Typography>
            <Typography className={classes.contentText}>Exchange</Typography>
            <Typography className={classes.contentText}>
              Privacy Policy
            </Typography>
            <Typography className={classes.contentText}>
              Customer Reviews
            </Typography>
            <Typography className={classes.contentText}>FAQs</Typography>
            <Typography className={classes.contentText}>
              Track Your Order
            </Typography>
          </Box>
          <Box>
            <Typography className={classes.footerHeaderText}>
              CONTACT US
            </Typography>
            <Typography className={classes.contentTextforWhatsUp}>
              Email:care@letsdressup.in
            </Typography>
            <Typography className={classes.contentTextforWhatsUp}>
              Mobile/Whatsapp: +91-9310689354
            </Typography>
            <Typography className={classes.contentTextforWhatsUp}>
              Address: Ocus Quantum,
            </Typography>
            <Typography className={classes.contentTextforWhatsUp}>
              Sector 51, Gurgaon
            </Typography>
            <Typography>MON - FRI : 11am to 5pm</Typography>
            <Box component={"img"} src={GoogleImage} />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default withStyles(FooterStyling)(Footer)