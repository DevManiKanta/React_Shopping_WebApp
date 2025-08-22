import React from 'react';
import { Box } from '@mui/material';
import SearchMainPage from './components/SearchMainPage';
import { BrowserRouter,Route,Routes} from 'react-router-dom';
import ParentComponent from './components/ParentComponent';
import LoginPage from './components/LoginPage';
import RegisterPage from './components/RegisterPage';
import PonchosComponent from './NavigatedComponents/PonchosComponents';
import KurthisComponent from './NavigatedComponents/KurthisComponent';
import SalwarsComponent from './NavigatedComponents/SalwarsComponent';
import PalazosComp from './NavigatedComponents/PalazosComp';
import TopsComp from './NavigatedComponents/TopsComp';
import DressComp from './NavigatedComponents/DressComp';
import KaftanCom from './NavigatedComponents/KaftanCom';
import SetsCom from './NavigatedComponents/SetsCom';
import BestSeller from './NavigatedComponents/BestSeller';
import MainOrderComp from './components/OrderdComponents/MainOrderComp';
function App() {
  return (
    <BrowserRouter>
      <Routes>
      <Route path="/" element={<ParentComponent />} />
        <Route path="/Search" element={<SearchMainPage />} />
        <Route path="LoginPage" element={<LoginPage/>}/>
        <Route path="/RegisterPage" element={<RegisterPage/>}/>
        <Route path="/Ponchos" element={<PonchosComponent/>}/>
        <Route path="/Kurtis" element={<KurthisComponent/>}/>
        <Route path="/Salwars" element={<SalwarsComponent/>}/>
        <Route path="/Palazzos" element={<PalazosComp/>}/>
        <Route path="/Tops" element={<TopsComp/>}/>
        <Route path="/Dresses" element={<DressComp/>}/>
        <Route path="/Kaftans" element={<KaftanCom/>}/>
        <Route path="/Sets" element={<SetsCom/>}/>
        <Route path="/BestSeller" element={<BestSeller/>}/>
        <Route path="/MainOrderCompo/:id" element={<MainOrderComp/>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
