import React from 'react';
import { Box, InputAdornment, Typography } from '@mui/material';
import MyHeader1 from './MyHeader1';
import Footer from './Footer';
import { FooterStyling } from './Footerstyle';
import { WithStyles,withStyles } from '@mui/styles';
import {TextField} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import {Grid} from '@mui/material';

const SearchMainPage = (props:WithStyles<typeof FooterStyling>) => {
    const {classes}=props;
  return (
    <Box>
      <MyHeader1 />
      <Grid container>
        <Grid item xs={12} lg={12} sm={12}>
      <Box className={classes.SearchMainBox}>
        <Typography className={classes.SearchText}>Search results</Typography>
        <TextField
          id="filled-basic"
          label="Search"
          variant="filled"
          className={classes.textInputforsearch}
          InputLabelProps={{
            style: { color: "black" },
          }}
          InputProps={{
            disableUnderline: true,
            endAdornment: (
              <InputAdornment position="end">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
        />
      </Box>
      </Grid>
      </Grid>
      <Footer />
    </Box>
  );
}

export default withStyles(FooterStyling)(SearchMainPage);