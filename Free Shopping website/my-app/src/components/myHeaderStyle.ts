import { mytheme } from "../Theme/Theme";
export const MyStyle: any = {
  headerMainContainer: {
    position: "fixed",
    width: "100%",
    top: "0px",
    zIndex: 2,
  },
  headerTopContainerOne: {
    height: "40px !important",
    background: "#000 !important",
    color: "#fff !important",
    display: "flex !important",
    alignItems: "center !important",
    justifyContent: "center !important",
    fontSize: "14px !important",
    width: "100% !important",
    fontFamily: "Oswald, sans-serif !important",
    fontWeight: "600 !important",
    letterSpacing: ".1rem !important",
    [mytheme.breakpoints.down("md")]: {
      width: "100% !important",
      textAlign: "center !important",
      alignItems: "center !important",
      justifyContent: "center !important",
    },
    [mytheme.breakpoints.down("lg")]: {
      textAlign: "center !important",
      width: "100% !important",
      height: "80px !important",
      alignItems: "center !important",
      justifyContent: "center !important",
    },
    [mytheme.breakpoints.down("sm")]: {
      textAlign: "center !important",
      width: "100% !important",
      height: "80px !important",
      alignItems: "center !important",
      justifyContent: "center !important",
    },
  },
  headerTopContainerTwo: {
    height: "60px",
    background: "#F1E1D2",
    color: "#000",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "14px",
    fontFamily: "Oswald, sans-serif !important",
    fontWeight: "600 !important",
    letterSpacing: ".1rem",
    [mytheme.breakpoints.down("md")]: {
      width: "100% !important",
      textAlign: "center !important",
      alignItems: "center !important",
      justifyContent: "center !important",
    },
    [mytheme.breakpoints.down("md")]: {
      width: "100% !important",
      textAlign: "center !important",
      alignItems: "center !important",
      justifyContent: "center !important",
    },
    [mytheme.breakpoints.down("sm")]: {
      textAlign: "center !important",
      width: "100% !important",
      height: "80px !important",
      alignItems: "center !important",
      justifyContent: "center !important",
    },
  },
  logo: {
    marginLeft: "75px",
    [mytheme.breakpoints.down("xl")]: {
      marginLeft:"50% !important",
     
    },
    [mytheme.breakpoints.down("md")]: {
      marginLeft: "90px !important",
    },
    [mytheme.breakpoints.down("sm")]: {
      marginLeft: "15px !important",
    },
  },
  navBar: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "14px",
    width: "100%",
    height: "10vh",
    gap: "150px",
    fontFamily: "Oswald, sans-serif",
    backgroundColor: "rgb(255,255,255)",
    [mytheme.breakpoints.down("xl")]: {
      width: "100% !important",
      justifyContent: "center !important",
      alignItems: "center !important",
    },
    [mytheme.breakpoints.down("md")]: {
      justifyContent: "center !important",
      gap: "40% !important",
      paddingLeft: "10% !important",
    },
    [mytheme.breakpoints.down("sm")]: {
      justifyContent: "space-evenly !important",
      alignItems: "center !important",
    },
  },
  navItems: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-evenly",
    gap: "20px",
    width: "100%",
    marginRight: "150px",
    [mytheme.breakpoints.down("xl")]: {
     marginright:"0px !important",
     flexWarp:"wrap !important",
     height:"30vh !important",
     width:"67% !important"
    },
    [mytheme.breakpoints.down("md")]: {
      display: "none !important",
    },
    [mytheme.breakpoints.down("sm")]: {
      display: "none !important",
    },
  },
  navItemContainer: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "60px",
    [mytheme.breakpoints.down("xl")]: {
      display: "flex !important",
      alignItems: "center !important",
      justifyContent: "center !important",
     
      
    },
  },
  navBtn: {
    textTransform: "capitalize !important",
    color: "black !important",
    fontSize: "16px !important",
    fontFamily: "Assistant, sans-serif !important",
    cursor: "pointer",
    opacity: 1,
    "&:hover": {
      color: "black ! important",
      textDecoration: "underline 1px",
    },
  },
  navText: {
    color: "#000 !important",
    fontSize: "14px !important",
    fontFamily: "Assistant, sans-serif !important",
    cursor: "pointer",
    opacity: 0.7,
    marginTop: "20px",
    "&:hover": {
      color: "black ! important",
      textDecoration: "underline 1px",
    },
  },
  iconsContainer: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "15px",
    marginRight: "100px",
    [mytheme.breakpoints.down("xl")]: {
      marginRight:"30% !important",
    },
  },
  navIcon: {
    transition: "transform .2s",
    "&:hover": {
      transform: "scale(1.1)",
      cursor: "pointer",
    },
  },
  navItemsHeader: {
    position: "relative",
  },
  navItemsActive: {
    position: "absolute",
    padding: "20px 30px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    width: "130px",
  },
  Buy2Container: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-evenly",
    backgroundColor: "#F1E1D2",
  },
  navIconEmpty: {
    paddingTop: "3px !important",
    transition: "transform .2s !important",
    "&:hover": {
      transform: "scale(1.1) !important",
      cursor: "pointer !important",
    },
  },
  MapparentBox: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-evenly",
    marginTop: "5% !important",
    cursor: "pointer !important",
    [mytheme.breakpoints.down("md")]: {},
    [mytheme.breakpoints.down("sm")]: {
      display: "flex !important",
      overflow: "scroll !important",
      height: "18vh !important",
      width: "100% !important",
    },
  },
  EachBox: {
    width: "100px !important",
    height: "100px !important",
    display: "flex !important",
    alignItems: "center !important",
    justifyContent: "space-around !important",
    flexDirection: "column !important",
    [mytheme.breakpoints.down("md")]: {},
    [mytheme.breakpoints.down("sm")]: {},
  },
  miniImg: {
    width: "120px !important",
    height: "120px !important",
    [mytheme.breakpoints.down("md")]: {
      width: "50px !important",
      height: "50px !important",
    },
    [mytheme.breakpoints.down("sm")]: {
      width: "80px !important",
      height: "80px !important",
    },
  },
  miniImghText: {
    fontFamily: "Assistant,sans-serif !important",
    fontSize: "16px solid !important",
    fontWeight: "400 !important",
    color: "rgba(0,0,0,0.75) !important",
  },
  MeniIcon: {
    width: "50% !important",
    display: "none !important",
    [mytheme.breakpoints.down("md")]: {
      display: "block !important",
    },
    [mytheme.breakpoints.down("sm")]: {
      display: "block !important",
      paddingLeft: "90% !important",
    },
  },
};
