import React from 'react';
import { Box, Typography } from '@mui/material';
import { WithStyles,withStyles } from '@mui/styles';
import { MyStyle } from './myHeaderStyle';
import { imgData } from '../Data/Data'; 
import { Link } from 'react-router-dom';
const FirstMappedComponent = (props:WithStyles<typeof MyStyle>) => {
    const {classes} = props;
  return (
    <Box className={classes.MapparentBox}>
        {imgData.map((item)=>{
            return<Box className={classes.EachBox} >
                <Link to={`/${item.name}`}><Box component={"img"} src={item.src} className={classes.miniImg}/></Link>
               <Typography className={classes.miniImghText}>{item.name}</Typography>
            </Box>
        })}

    </Box>
  )
}

export default withStyles(MyStyle)(FirstMappedComponent);