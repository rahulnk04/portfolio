import { Box, styled } from '@mui/material';
import React from 'react';
import BrowserTitle from 'src/components/browserTitle/BrowserTitle';
import PortfolioWrapper from 'src/components/portfolio/PortfolioWrapper';
import Data from 'src/data/Data';

const HomeContainer = styled(Box)({
  backgroundColor: 'transparent',
  minHeight: '100vh',
  fontFamily: "'Poppins', sans-serif",
});

const Home = () => {
  const { name } = Data;
  return (
    <HomeContainer>
      <BrowserTitle title={name + ' Portfolio'} />
      <PortfolioWrapper />
    </HomeContainer>
  );
};

export default Home;
