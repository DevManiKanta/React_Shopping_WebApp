import { mytheme } from "../Theme/Theme"
export const MiddleComponentStyle={
    BannerBox:{
        width:"100%",
        height:"100vh",
        marginTop:"5%",
        [mytheme.breakpoints.down('lg')]: {
          width:"100% !important",
          paddingTop:"5rem !important",              
        },
        [mytheme.breakpoints.down('md')]: {
            width:"100% !important",
            paddingTop:"5rem !important",              
          },
        [mytheme.breakpoints.down('sm')]: {
            width:"100% !important",
            height:"60vh !important",     
          },
    },
    BannerImg:{
        width:"100% !important",
        height:"100vh !important",
        [mytheme.breakpoints.down('md')]: {
             
          },
        [mytheme.breakpoints.down('sm')]: {
            width:"100% !important",
            height:"50vh !important",
            paddingTop:"100px !important",
            objectFit:"fit !important",   
          },
    },
 

}