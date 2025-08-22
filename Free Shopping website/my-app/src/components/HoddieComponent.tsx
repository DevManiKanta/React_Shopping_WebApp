import React,{useState} from 'react';
import { Box,Typography,Button} from '@mui/material';
import { WithStyles, withStyles } from "@mui/styles";
import { HoodiesStyle } from './HoddiecomStyle';
import { useTheme } from '@mui/material/styles';
import SwipeableViews from 'react-swipeable-views';
import { autoPlay } from 'react-swipeable-views-utils';
import EveryOne from '../assets/Everyone.webp'
import FounderPic from '../assets/founder_pic_1_750x (1).webp'
import { PonchoHoodiesData,PonchoPantData } from '../Data/Data';
import { useNavigate } from 'react-router-dom';
const AutoPlaySwipeableViews = autoPlay(SwipeableViews);
const HoddieComponent = (props: WithStyles<typeof HoodiesStyle >) => {
  const {classes}=props;
  const theme = useTheme();
  const [activeStep, setActiveStep] = useState(0);
  const handleStepChange = (step: number) => {
    const findData = PonchoHoodiesData.find((item:any) => item.id === step);
    if (findData) {
      setActiveStep(step);
    }
  };
  const myNavigate=useNavigate()
  return (
    <Box>
      <Typography className={classes.PonchoText}>Poncho Hoodies!</Typography>
      <Box className={classes.mainContainer}>
        {PonchoHoodiesData.map((item) => {
          return (
            <Box className={classes.PonchoIndividualBOx}>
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
                        className={classes.eachImage}
                        onClick={()=>{myNavigate(`/MainOrderCompo/${item.id}`,{state:{item}})}}
                      />
                    </Box>
                  );
                })}
              </AutoPlaySwipeableViews>
              <Typography className={classes.PonchoHoodieName}>{item.Title}</Typography>
              <Box className={classes.contnetBox}>
                <Typography className={classes.Price1}>₹{item.price1}</Typography>
                <Typography className={classes.Price2}>₹{item.price2}</Typography>
              </Box>
              <Box >
                <Button className={classes.btn}>ADD TO CART</Button> 
              </Box>
            </Box>
          );
        })}
      </Box>
      <Box className={classes.ViewAllBtnBox}><Button className={classes.ViewAllBTn} onClick={()=>{myNavigate('/Ponchos')}}>View all</Button></Box>
      <Typography className={classes.PonchoText}>
        Salwars with Pocket
      </Typography>
      <Box className={classes.mainContainer}>
        {PonchoHoodiesData.map((item) => {
          return (
            <Box className={classes.PonchoIndividualBOx}>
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
              <Typography className={classes.PonchoHoodieName}>{item.Title}</Typography>
              <Box className={classes.contnetBox}>
                <Typography className={classes.Price1}>₹{item.price1}</Typography>
                <Typography className={classes.Price2}>₹{item.price2}</Typography>
              </Box>
              <Box component={"button"} className={classes.btn}>
                ADD TO CART
              </Box>
            </Box>
          );
        })}
      </Box>
      <Box className={classes.ViewAllBtnBox}><Button className={classes.ViewAllBTn} onClick={()=>{myNavigate('/Salwars')}}>View all</Button></Box>
      <Box className={classes.EveryOneBox}>
        <Box className={classes.ContentBox1}>
          <Typography className={classes.everyOneFont}> There's one for EVERYONE</Typography>
          <Typography className={classes.LduFont}>LDU isn't just about clothing!</Typography>
          <Typography className={classes.LduFont}>
            LDU isn't just about clothing! It's a reflection of EMPOWERMENT,
            INCLUSIVITY, and the idea that every woman deserves to dress up in
            her style and her size.
          </Typography>
          <Typography className={classes.LduFont}>
            Our extensive range of outfits, available in sizes XS to 8XL,
            embodies our commitment to ensuring that every woman.
          </Typography>
          <Button className={classes.shopBtn} onClick={()=>{myNavigate('/Kaftans')}}> Shop Your size</Button>
        </Box>
        <Box className={classes.EveryOneImageBox}>
          <Box
            component={"img"}
            src={EveryOne}
            className={classes.EveryOneImage}
          />
        </Box>
      </Box>
      <Typography className={classes.PonchoText}>
        BESTSELLERS : All are raving about!
      </Typography>
      <Box className={classes.mainContainer}>
        {PonchoHoodiesData.map((item) => {
          return (
            <Box className={classes.PonchoIndividualBOx}>
              <AutoPlaySwipeableViews
                 index={activeStep}
                 onChange={()=>handleStepChange(item.id)}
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
              <Typography className={classes.PonchoHoodieName}>{item.Title}</Typography>
              <Box className={classes.contnetBox}>
                <Typography className={classes.Price1}>₹{item.price1}</Typography>
                <Typography className={classes.Price2}>₹{item.price2}</Typography>
              </Box>
              <Box component={"button"} className={classes.btn}>
                ADD TO CART
              </Box>
            </Box>
          );
        })}
      </Box>
      <Box className={classes.ViewAllBtnBox} onClick={()=>{myNavigate('/BestSeller')}}><Button className={classes.ViewAllBTn}>View all</Button></Box>
      <Typography className={classes.PonchoText}>
        The Palazzo Pants with Pockets
      </Typography>
      <Box className={classes.mainContainer}>
        {PonchoHoodiesData.map((item) => {
          return (
            <Box className={classes.PonchoIndividualBOx}>
              <AutoPlaySwipeableViews
                index={activeStep}
                onChange={()=>handleStepChange(item.id)}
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
              <Typography className={classes.PonchoHoodieName}>{item.Title}</Typography>
              <Box className={classes.contnetBox}>
                <Typography className={classes.Price1}>₹{item.price1}</Typography>
                <Typography className={classes.Price2}>₹{item.price2}</Typography>
              </Box>
              <Box component={"button"} className={classes.btn}>
                ADD TO CART
              </Box>
            </Box>
          );
        })}
      </Box>
      <Box className={classes.ViewAllBtnBox} onClick={()=>{myNavigate('/Palazzos')}}><Button className={classes.ViewAllBTn}>View all</Button></Box>
      <Box className={classes.FounderMainBox}>
      <Box className={classes.FounderImageBox}>
        <Box
          component={"img"}
          src={FounderPic}
          className={classes.FounderImage}
        />
        </Box>
          <Box className={classes.FounderContentBox1}>
            <Typography className={classes.FoundersNOte}>Founders Note </Typography>
            <Typography className={classes.Founderscontent}>LDU isn't just about clothing!</Typography>
            <Typography className={classes.Founderscontent}>
              LDU isn't just about clothing! It's a reflection of EMPOWERMENT,
              INCLUSIVITY, and the idea that every woman deserves to dress up in
            </Typography>
            <Typography className={classes.Founderscontent}>
            To empowered womenhood!
            </Typography>
            <Typography className={classes.Founderscontent}>~Love</Typography>
            <Typography className={classes.Founderscontent}>Drishti</Typography>
            <Button className={classes.shopwithConfiBtn} onClick={()=>{myNavigate('/BestSeller')}}>SHOP with CONFIDENCE</Button>
          </Box>
      </Box>
    </Box>
  );
}

export default withStyles(HoodiesStyle)(HoddieComponent);

