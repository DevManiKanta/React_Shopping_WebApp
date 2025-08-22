import { mytheme } from "../Theme/Theme";
export const FooterStyling:any={
    footerParentBox:{
        backgroundColor:"black !important",
        width:"100%",
        height:"70vh",
        marginTop:"5%",
        [mytheme.breakpoints.down("lg")]: {
            height:"82vh !important",
            
          },
        [mytheme.breakpoints.down('md')]: {
              height:"110vh !important",
              width:"100% !important",
              marginTop:"25% !important",  
         },
         [mytheme.breakpoints.down('sm')]: {
            height:"200vh !important",
            width:"100% !important",
           
          },
         
    },
    MainBox:{
        width:"78%",
        marginLeft:"11%",
        height:"70vh !important",
        [mytheme.breakpoints.down('md')]: {
            width:"50%",
          },
    },
    SubscribeText:{
        color:"white !important",
        fontFamily: 'Oswald !important',
        fontSize:"1.2rem !important",
        fontWeight:"bold !important",
       paddingTop:"15px !important",
       [mytheme.breakpoints.down('md')]: {   
   },
   [mytheme.breakpoints.down('sm')]: {
       textAlign:"center !important",
       width:"150% !important",
          
 },
 
    },
    TextFieldBoxMain:{
        display:"flex",
        alignItems:"center",
        marginTop:"10px !important",
        justifyContent:"space-between",
        [mytheme.breakpoints.down('md')]: {
            height:"20vh",
            justifyContent:"space-between !important",
            width:"150% !important",
      },
      [mytheme.breakpoints.down('sm')]: {
        justifyContent:"center !important",
        gap:"10% !important",
        flexDirection:"column !important",
        width:"150% !important",
  },

    },
    textInput:{
        border:"1px solid grey !important",
        width:"27%",
        mt:"2%",
        "&:placeholder":{color:"red !important"},
        "& .MuiOutlinedInput-root": { "&.Mui-focused fieldset": { border: "1px solid #282828" },"&::placeholder":{color:"white !important"} },
        "&:hover":{
            border:"1px solid white!important",
        },
        [mytheme.breakpoints.down('md')]: {
            width:"50% !important"
      },
      [mytheme.breakpoints.down('sm')]: {
        width:"100% !important"
  },
    },
    IconBox:{
        color:"white !important",
        width:"15%",
        display:"flex",
        alignItems:"center",
        justifyContent:"center",
        gap:"40px"

    },
    IconFont:{
        fontSize:"25px !important",
        "&:hover":{
            transform:"scale(1.1) !important"
        }
    },
    FooterTextBox:{
        display:"flex",
        alignItems:"flex-start",
        justifyContent:"center",
        height:"20vh !important",
        gap:"20%",
        color:"white ! important ",
        marginTop:"10%",
        [mytheme.breakpoints.down('md')]: {
             justifyContent:"flex-start !important",
             width:"100% !important",
             gap:"19% !important"
               
          },
          [mytheme.breakpoints.down('sm')]: {
            flexDirection:"column !important",
            justifyContent:"flex-start !important",
            width:"100% !important",
            gap:"19% !important"
              
         },
       
    },
    footerHeaderText:{
        color:"white !important",
        fontFamily: 'Oswald !important',
        fontSize:"1.4rem !important",
        fontWeight:"bold !important",
        paddingBottom:"15px"

    },
    contentText:{
        fontfamily:"Assistant,sans-serif !important",
        fontSize:"14px !important",
        fontWeight:"400 !important",
        color:"#ffffff",
        cursor:"pointer !important",
        marginTop:"10px !important",
        "&:hover":{
            textDecoration:"underline 1px solid"
        }
    },
    contentTextforWhatsUp:{
        fontfamily:"Assistant,sans-serif !important",
        fontSize:"16px !important",
        fontWeight:"400 !important",
        marginTop:"10px !important",
        color:"#ffffff",
    },
    Icon:{
        color:"white !important",
    },
    placeHOlder:{
        input:{
            "& .MuiInputBase-root.Mui-focused .MuiOutlinedInput-notchedOutline": {
              border: "3px solid #000",
            },
            "& .MuiOutlinedInput-root":{
              "& fieldset":{
                border: '1px solid #000',
              },
              "&:hover fieldset":{
                border: "3px solid #000",
              }
            }
          },
    },
    textInputforsearch:{
        border:"1px solid black!important",
        width:"27%",
        "& .MuiOutlinedInput-root": { "&.Mui-focused fieldset": { border: "1px solid black" }},
        "&:hover":{
            border:"1px solid black !important",

        }
    },
    SearchText:{
        fontFamily:"Oswald !important",
        fontSize:"40px !important",
        fontWeight:"400 !important",
    },
    SearchMainBox:{ 
        width: "100% !important", 
    height: "40vh !important", 
    marginTop: "10%",
    display:"flex",
    alignItems:"center",
    justifyContent:"center",
    gap:"15px",
    flexDirection:"column"
},
LoginPageMainBox:{
        width: "99%",
        height: "60vh",
        marginTop: "10%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        gap:"20px",
        cursor:"pointer"

},
     
    SigninBtn:{
        width:"7% !important",
        height:"5vh !important",
        color:"white !important",
        backgroundColor:"red !important",
        "&:hover":{
            border:"1px solid black !important",
        }

    },
    forgotBox:{
        textAlign:"left !important",
        width:"27% !important"
    },
    forgotText:{
        fontSize:"1rem !important",
        fontFamily:"Oswald !important",
        textDecoration:"underline ! important",
        "&:hover":{
            textDecoration:"underline 2px !important"
        }
        
    },
    RegisterPageMainBox:{
        width: "99%",
        height: "70vh",
        marginTop: "10%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        gap:"20px",
        cursor:"pointer"

},
ErrorBox:{
    display:"flex",
    alignItems:"center",
    justifyContent:"center",
    width:"55% !important",
    flexDirection:"column",
    gap:"15px"
},
ErrorIconBox:{
    display:"flex",
    alignItems:"center",
    justifyContent:"flex-start",
    width:"50% !important",
    gap:"10px",
    textAign:"left !important",
    border:"1px solid black !important"

},
LoginErrorText:{
    fontFamily:"Oswald !important",
    fontSize:"30px !important",
    fontWeight:"400 !important",
},
Incorrect:{
    display:"flex",
    alignItems:"center",
    justifyContent:"flex-start",
    width:"50% !important",
    gap:"10px",
    textAign:"left !important",
},
emailErr:{
    color:"red",
    fontSize:"15px !important",
    fontFamily:"Oswald !important",
    fontWeight:"800 !important",
}
}