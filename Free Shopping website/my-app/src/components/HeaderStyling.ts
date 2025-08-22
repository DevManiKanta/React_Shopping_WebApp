import { mytheme } from "../Theme/Theme"
export const Headstyling:any={
    parent:{
        position:"fixed",
        width:"100%",
        zIndex:"2"
        
    },
    navBar1:{
        display:"flex",
        alignItems:"center",
        justifyContent:"center",
        textAlign:"center",
        color:"white",
        height:"5vh",
        backgroundColor:"black",
        border:"1px solid black",
    },
    FreeshipText:{
      fontSize:".9rem !important",
      fontFamily:"Oswald !important",
      fontWeight:"bold !important",
    },
    navBar2:{
        display:"flex",
        alignItems:"center",
        justifyContent:"space-evenly",
        height:"5vh",
        backgroundColor:"rgb(241,225,210)",

    },
    navBar3:{
        display:"flex",
        alignItems:"center",
        justifyContent:"space-evenly",
        gap:"20px",
        backgroundColor:"white",
        height:"8vh"
    
    },
     NavItemBox:{
        display:"flex",
        alignItems:"center",
        justifyContent:"center",
        gap:"30px",

     },
    LogoMainBox:{
        display:"flex",
        alignItems:"center",
        justifyContent:"center",
        gap:"10px",

    },
    iconSize:{
        width:"30px",
        height:"30px",
        cursor:"pointer",
        "&:hover":{
            transform:"scale(1.1)"
        }
    },
    myImgSize:{
        width:"50px",
        height:"60px",
    },
  IconText:{
    display:"flex",
    alignItems:"center",
    justifyContent:"center",
    cursor:"pointer",
    "&:hover":{
        textDecoration:"underline 1px"
    }

        },
        MapparentBox:{
            display:"flex",
            alignItems:"center",
            justifyContent:"space-evenly"
    
        },
        EachBox:{
            width:"200px",
            height:"200px",
            display:"flex",
            alignItems:"center",
            justifyContent:"space-evenly",
            flexDirection:"column"
    
        },
    miniImg:{
        width:"100px",
        height:"100px",

    },
    Price1:{
        textDecoration: "line-through",
    }
    
}