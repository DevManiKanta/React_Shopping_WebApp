import React,{useState} from 'react';
import { Box,Button,Typography, } from '@mui/material';
import { WithStyles,withStyles } from '@mui/styles';
import { HoodiesStyle } from './HoddiecomStyle';
import { PonchoHoodiesData,PonchoPantData } from '../Data/Data';
import { useTheme } from '@mui/material/styles';
import SwipeableViews from 'react-swipeable-views';
import { autoPlay } from 'react-swipeable-views-utils';
import "react-responsive-carousel/lib/styles/carousel.min.css"; 
import { Carousel } from 'react-responsive-carousel';
import { Hoodie,Star,Customer1,Customer2,BlogImg } from '../assets/assests';
import { PressMentionsData } from '../Data/Data';
import { useNavigate } from 'react-router-dom';
const ElegenceMaped = (props:WithStyles<typeof HoodiesStyle>) => {
    const {classes}=props;
    const AutoPlaySwipeableViews = autoPlay(SwipeableViews);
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
          <Typography className={classes.PonchoText}>Kurtis : Elegance in comfort</Typography>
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
                        className={classes.eachImage}
                      />
                    </Box>
                  );
                })}
              </AutoPlaySwipeableViews>
              <Typography  className={classes.PonchoHoodieName}>{item.Title}</Typography>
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
      <Box className={classes.ViewAllBtnBox} onClick={()=>{myNavigate('/Kurtis')}}><Button className={classes.ViewAllBTn}>View all</Button></Box>
      <Typography className={classes.PonchoText}>
      Tie N Dye Collection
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
      The Unbelievable Kaftan Tops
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
                <Typography className={classes.Price1}>{item.price1}</Typography>
                <Typography className={classes.Price2}>{item.price2}</Typography>
              </Box>
              <Box component={"button"} className={classes.btn}>
                ADD TO CART
              </Box>
            </Box>
          );
        })}
      </Box>
      <Box className={classes.ViewAllBtnBox} onClick={()=>{myNavigate('/Kaftans')}}><Button className={classes.ViewAllBTn}>View all</Button></Box>
      <Typography className={classes.PonchoText}>
      Royalty in special Kaftan Kurtas!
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
              <Typography  className={classes.PonchoHoodieName}>{item.Title}</Typography>
              <Box className={classes.contnetBox}>
                <Typography className={classes.Price1}>{item.price1}</Typography>
                <Typography className={classes.Price2}>{item.price2}</Typography>
              </Box>
              <Box component={"button"} className={classes.btn}>
                ADD TO CART
              </Box>
            </Box>
          );
        })}
      </Box>
       <Box className={classes.ViewAllBtnBox} onClick={()=>{myNavigate('/Palazzos')}}><Button className={classes.ViewAllBTn}>View all</Button></Box>
       <Box className={classes.CustomerLoveBox}>
          <Typography className={classes.CustomerLoveFont}>Customer Love❤️</Typography>
       </Box>
       <Box className={classes.CaroselBox}>
       <Carousel autoPlay infiniteLoop interval={1000}>
                <Box className={classes.CaroselChildBox}>
                   <Box className={classes.CaroselChildImageBx}><Box component={"img"} src={Hoodie} className={classes.caroselImg1}/></Box>
                    <Box className={classes.CaroselContentBox}>
                      <Box>
                      <Box component={"img"} src={Star} className={classes.starImg}/>
                      </Box>
                      <Typography>"I love Kaftan dresses and this one has to be my favourite one</Typography>
                      <Box component={"hr"} className={classes.DividerLine}/>
                      <Typography>Varsha Gurugram</Typography>
                    </Box>
                </Box>
                <Box className={classes.CaroselChildBox}>
                   <Box className={classes.CaroselChildImageBx}><Box component={"img"} src={Customer2} className={classes.caroselImg1}/></Box>
                    <Box className={classes.CaroselContentBox}>
                      <Box>
                      <Box component={"img"} src={Star} className={classes.starImg}/>
                      </Box>
                      <Typography>"I love Kaftan dresses and this one has to be my favourite one</Typography>
                      <Box component={"hr"} className={classes.DividerLine}/>
                      <Typography>Varsha Gurugram</Typography>
                    </Box>
                </Box>
                <Box className={classes.CaroselChildBox}>
                   <Box className={classes.CaroselChildImageBx}><Box component={"img"} src={Customer1} className={classes.caroselImg1}/></Box>
                    <Box className={classes.CaroselContentBox}>
                      <Box>
                      <Box component={"img"} src={Star} className={classes.starImg}/>
                      </Box>
                      <Typography>"I love Kaftan dresses and this one has to be my favourite one</Typography>
                      <Box component={"hr"} className={classes.DividerLine}/>
                      <Typography>Varsha Gurugram</Typography>
                    </Box>
                </Box>
                <Box className={classes.CaroselChildBox}>
                   <Box className={classes.CaroselChildImageBx}><Box component={"img"} src={Customer2} className={classes.caroselImg1}/></Box>
                    <Box className={classes.CaroselContentBox}>
                      <Box>
                      <Box component={"img"} src={Star} className={classes.starImg}/>
                      </Box>
                      <Typography>"I love Kaftan dresses and this one has to be my favourite one</Typography>
                      <Box component={"hr"} className={classes.DividerLine}/>
                      <Typography>Varsha Gurugram</Typography>
                    </Box>
                </Box>
            </Carousel>
       </Box>
       <Box className={classes.ViewAllBtnBox}><Button className={classes.ViewAllBTnMoreReviews}>View More Reviews</Button></Box>
       <Box className={classes.BlogpostMainBox}>
       <Typography className={classes.PonchoTextBlog}>
          Blog post
      </Typography>
         <Box className={classes.CardMainBox}>
           <Box className={classes.Card1}>
            <Box className={classes.Card1ImageBOx}>
              <Box component={"img"} src={Customer1} className={classes.BlogImg}/>
            </Box>
            <Box className={classes.CardContentBox}>
              <Typography className={classes.CardHeading}>
          A Complete Guide to Dressing Up for Office Diwali Party in 2023
          </Typography>
          <Typography className={classes.Date}>June 3, 2023</Typography>
          <Typography className={classes.CardContntText}>Before you dive headfirst into your Indian wear shopping spree, it's crucial to understand the nature of the office Diwali party. Is it a formal affair with your boss and...</Typography>
            </Box>
           </Box>
           <Box className={classes.Card1}>
            <Box className={classes.Card1ImageBOx}>
              <Box component={"img"} src={BlogImg} className={classes.BlogImg}/>
            </Box>
            <Box className={classes.CardContentBox}>
              <Typography className={classes.CardHeading}>
              Dressing up makes "MEN" happy too! Party in 2023
          </Typography>
          <Typography className={classes.Date}> JUly3, 2023</Typography>
          <Typography className={classes.CardContntText}>Before you dive headfirst into your Indian wear shopping spree, it's crucial to understand the nature of the office Diwali party. Is it a formal affair with your boss and...</Typography>
            </Box>
           </Box>
           <Box className={classes.Card1}>
            <Box className={classes.Card1ImageBOx}>
              <Box component={"img"} src={Customer1} className={classes.BlogImg}/>
            </Box>
            <Box className={classes.CardContentBox}>
              <Typography className={classes.CardHeading}>
          A Complete Guide to Dressing Up for Office Diwali Party in 2023
          </Typography>
          <Typography className={classes.Date}>November 3, 2023</Typography>
          <Typography className={classes.CardContntText}>Before you dive headfirst into your Indian wear shopping spree, it's crucial to understand the nature of the office Diwali party. Is it a formal affair with your boss and...</Typography>
            </Box>
           </Box>

         </Box>
       </Box>
       <Box className={classes.ViewAllBtnBox}><Button className={classes.ViewAllBTn}>View all</Button></Box>
       <Box>
       <Typography className={classes.PonchoTextBlog}>
          Press Mentions
      </Typography>
       </Box>
         <Box className={classes.PressMentionsMainBox}>
          {
               PressMentionsData.map((item)=>{
                return <Box key={item.id} className={classes.eachpressmentionChild}>
                  <Box className={classes.logoImgBox}><Box component={"img"} src={item.src} className={classes.pressImage}/></Box>
                  <Typography className={classes.PressHeading}>{item.heading}</Typography>
                </Box>
               })
          }

         </Box>
         <Box className={classes.ViewAllBtnBox}><Button className={classes.ViewAllBTn}>Know More</Button></Box>
    </Box>
  )
}
export default withStyles(HoodiesStyle)(ElegenceMaped);