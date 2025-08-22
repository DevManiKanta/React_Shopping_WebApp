import React from 'react';
import { Box } from '@mui/material';
import Banner from '../assets/Banner.webp';
import { MiddleComponentStyle } from './MiddleCompStyle';
import { WithStyles, withStyles } from "@mui/styles";
const MiddleComponent = (props:WithStyles<typeof MiddleComponentStyle>) => {
    const {classes} = props;
  return (
    <Box className={classes.BannerBox}>
       <Box component={"img"} src={Banner} className={classes.BannerImg}/>
    </Box>
  )
}

export default withStyles(MiddleComponentStyle)(MiddleComponent);