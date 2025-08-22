import React from 'react';
import { Box } from '@mui/material';
import MyHeader1 from './MyHeader1';
import MiddleComponent from './MiddleComponent';
import FirstMappedComponent from './FirstMappedComponent';
import HoddieComponent from './HoddieComponent';
import ElegenceMaped from './ElegenceMaped';
import Footer from './Footer';

const ParentComponent = () => {
  return (
    <Box>
         <MyHeader1/>
        <MiddleComponent />
        <FirstMappedComponent />
        <HoddieComponent />
        <ElegenceMaped />
        <Footer />
    </Box>
  )
}

export default ParentComponent