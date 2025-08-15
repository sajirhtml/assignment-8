import React from 'react';
import Hero from '../../Components/Hero/Hero';
import BestLaw from '../../Components/BestLaw/BestLaw';
import AllLawyer from '../../Components/AllLawyer/AllLawyer';
import { useLoaderData } from 'react-router';

const Home = () => {
    const lawyers = useLoaderData();
    return (
        <div>
            <Hero/>
            <AllLawyer lawyers={lawyers}/>
            <BestLaw/>
        </div>
    );
};

export default Home;