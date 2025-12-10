import React from 'react';
import Hero from '../components/Hero';
import AutomationPath from '../components/AutomationPath';
import Ecosystem from '../components/Ecosystem';
import Impact from '../components/Impact';
import Roadmap from '../components/Roadmap';

const Home = () => {
    return (
        <>
            <Hero />
            <AutomationPath />
            <Ecosystem />
            <Impact />
            <Roadmap />
        </>
    );
};

export default Home;
