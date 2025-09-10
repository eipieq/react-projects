import React from 'react';
import {useNavigate} from 'react-router-dom';
import '../styles/styles.css';

const Projects = () => {
    const navigate = useNavigate();

    return (
        <div>
            <h1>React Projects</h1>
            <a href='/rockpaperscissors' >Rock Paper Scissors</a>
        </div>
    );
};

export default Projects;