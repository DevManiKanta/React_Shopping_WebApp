import React from 'react';
import { Box, Typography } from '@mui/material';
import MyHeader1 from '../MyHeader1';
import { useLocation } from 'react-router-dom';
import { withStyles,WithStyles } from '@mui/styles';
import { PonchoStyiling } from '../../NavigatedComponents/PonchoStyle';
const MainOrderComp = (props:WithStyles<typeof PonchoStyiling >) => {
    const {classes} = props
  const {state} = useLocation()
  return (
    <Box>
        <MyHeader1/>
       <Box className={classes.ImageContainer}>
        <Box className={classes.largeImageContainer}>
            {
                state.item.LargeSetImages.map((item:any, index:number) =>{
                    return (
                    <Box>
                        <Box component={"img"} src={item} sx={{width:'70%'}}/>
                    </Box>)


                })
            }
        </Box>
        <Box className={classes.ContentContainer}>
            <Typography className={classes.PonchoText}>{state.item.Title}</Typography>

        </Box>

       </Box>

    </Box>
  )
}

export default withStyles(PonchoStyiling)(MainOrderComp)