import React,{useState} from 'react';
import { Box, Button, Grid, InputAdornment, Typography } from '@mui/material';
import MyHeader1 from './MyHeader1';
import Footer from './Footer';
import { FooterStyling } from './Footerstyle';
import { withStyles,WithStyles } from '@mui/styles';
import {TextField} from '@mui/material';
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import {  createUserWithEmailAndPassword, getAuth} from "firebase/auth"; 
import { Auth } from '../Firebase/Firebase';
import { useNavigate } from 'react-router-dom';
import ErrorIcon from '@mui/icons-material/Error';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
const RegisterPage = (props:WithStyles<typeof FooterStyling>) => {
    const {classes}=props;
    const [error,setError]=useState(false);
    const [IconActive,setIconActive]=useState(false)
    const[errormessage,setErrorMessage]=useState('');
    const[EmailError,setEmailError]=useState(false)
    const[passwordError,setPasswordError]=useState(false)
    const [data,setData]=useState({
         FirstName:"",
         LastName:"",
         Email:"",
         Password:""
    })
    const myNavigation=useNavigate();
    const SignIn = () => {
        let regEmail = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        let regPassword = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/
        if(!regEmail.test(data.Email)&&!regPassword.test(data.Password)){
             setEmailError(true);
            setPasswordError(true);
             setError(true)
          }else{
            createUserWithEmailAndPassword(Auth, data.Email, data.Password)
            .then((userCredential) => {
              const user = userCredential.user;
              if (user) {
                  myNavigation("/LoginPage")
              }  
            })
            .catch((error) => {
              setErrorMessage(error.message)
            });
          }    
      };
      const ChangeData = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target as HTMLInputElement;
        setData({ ...data, [name]: value });     
    }
  return (
    <Box>
    <MyHeader1 />
    <Box className={classes.RegisterPageMainBox}>
      <Typography className={classes.SearchText}>Create account</Typography>
      {error&&<Box className={classes.ErrorBox}>
        <Box className={classes.ErrorIconBox}>
          <ErrorIcon sx={{color:"red"}}/>
          <Typography  className={classes.LoginErrorText}>Please adjust the following:</Typography>
          </Box>
         <Box className={classes.Incorrect}><Typography>Please check Email & password</Typography></Box>
       </Box>}
      <TextField
        id="filled-basic"
        label="First Name"
        variant="filled"
        value={data.FirstName}
        name="FirstName"
        onChange={ChangeData}
        className={classes.textInputforsearch}
        InputLabelProps={{
          style: { color: "black" },
        }}
        InputProps={{
          disableUnderline: true,
        }}
      />
      <TextField
        id="filled-basic"
        label="Last Name"
        variant="filled"
        value={data.LastName}
        name="LastName"
        onChange={ChangeData}
        className={classes.textInputforsearch}
        InputLabelProps={{
          style: { color: "black" },
        }}
        InputProps={{
          disableUnderline: true,
        }}
      />
      <TextField
        id="filled-basic"
        label="Email"
        variant="filled"
        value={data.Email}
        name="Email"
        onChange={ChangeData}
        className={classes.textInputforsearch}
        InputLabelProps={{
          style: { color: "black" },
        }}
        InputProps={{
          disableUnderline: true,
        }}
      />
      {EmailError&&<Typography className={classes.emailErr}>Enter correct Email</Typography>}
      <TextField
        id="filled-basic"
        label="Password"
        variant="filled"
        value={data.Password}
        name="Password"
        onChange={ChangeData}
        type={IconActive?"text":"password"}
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
      {passwordError&&<Typography className={classes.emailErr}>Enter correct password</Typography>}
      <Button className={classes.SigninBtn} onClick={SignIn}>Create</Button>
    </Box>
    <Footer />
  </Box>
  )
}

export default withStyles(FooterStyling)(RegisterPage);