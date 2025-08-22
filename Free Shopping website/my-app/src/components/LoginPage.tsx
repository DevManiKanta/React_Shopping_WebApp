import React,{useState} from 'react';
import { Box, Button, Grid, InputAdornment, Typography } from '@mui/material';
import MyHeader1 from './MyHeader1';
import Footer from './Footer';
import { FooterStyling } from './Footerstyle';
import { withStyles,WithStyles } from '@mui/styles';
import {TextField} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import {signInWithEmailAndPassword } from "firebase/auth";
import { Auth } from '../Firebase/Firebase';
import ErrorIcon from '@mui/icons-material/Error';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
const LoginPage = (props:WithStyles<typeof FooterStyling>) => {
    const [logindata,setLoginData]=useState({
        Email:"",
        Password:""

   })
   const [IconActive,setIconActive]=useState(false)
   const [error,setError]=useState(false)
    const {classes}=props;
    const myNavigation=useNavigate();
    const MoveToRegister=()=>{
        myNavigation("/RegisterPage")
    }
    const signInEmail=()=>{
        signInWithEmailAndPassword(Auth,logindata.Email, logindata.Password)
        .then(() => {
            myNavigation("/")
        })
        .catch((error) => {
            setError(true)
        });
        }
        const ChangeloginData = (e: React.ChangeEvent<HTMLInputElement>) => {
            const { name, value } = e.target as HTMLInputElement;
            setLoginData({ ...logindata, [name]: value });
          
        }
  return (
    <Box>
      <MyHeader1 />
      <Box className={classes.LoginPageMainBox}>
       <Typography className={classes.SearchText}>Login</Typography>
       {error&&<Box className={classes.ErrorBox}>
        <Box className={classes.ErrorIconBox}>
          <ErrorIcon sx={{color:"red"}}/>
          <Typography  className={classes.LoginErrorText}>Please adjust the following:</Typography>
          </Box>
         <Box className={classes.Incorrect}><Typography>Incorrect email or password</Typography></Box>
       </Box>}
        <TextField
          id="filled-basic"
          label="Email"
          variant="filled"
          value={logindata.Email}
          name={"Email"}
          onChange={ChangeloginData}
          className={classes.textInputforsearch}
          InputLabelProps={{
            style: { color: "black" ,fontSize:"20px" },
          }}
          InputProps={{
            disableUnderline: true,
          }}
        />
        <TextField
          id="filled-basic"
          label="Password"
          variant="filled"
          type={IconActive?"text":"password"}
          value={logindata.Password}
          onChange={ChangeloginData}
          name={"Password"}
          className={classes.textInputforsearch}
          InputLabelProps={{
            style: { color: "black" },
          }}
          InputProps={{
            disableUnderline: true,
            endAdornment: (
                <InputAdornment position="end">
              {!IconActive ? (
                <VisibilityOffIcon
                  onClick={() => setIconActive(!IconActive)}
                  className={classes.textFieldIcon1}
                />
              ) : (
                <RemoveRedEyeIcon
                  onClick={() => setIconActive(!IconActive)}
                  className={classes.textFieldIcon1}
                />
              )}
            </InputAdornment>
              ),
            }}
        />
        <Box className={classes.forgotBox}><Typography className={classes.forgotText}>Forgot your password?</Typography></Box>
        <Button className={classes.SigninBtn} onClick={signInEmail}>Sign in</Button>
        <Typography className={classes.forgotText} onClick={MoveToRegister}>Create account</Typography>
      </Box>
      <Footer />
    </Box>
  );
}

export default withStyles(FooterStyling)(LoginPage);