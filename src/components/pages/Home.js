import React from "react";
import '../../App.css'
import './Home.css'

function Home() {

    const arr = ["Python", "Java", "JavaScript", "SQL", "VBA", "React", "TypeScript", "HTML/CSS", "R", "C"]
    
    return (
        <div className="hero-container" id = 'home'>
            
            <div class="area">
            
                <div className="hero-text">
                    <h1>Hello! My name is <span>Ayush Gogne</span></h1>
                    <p>Welcome to my website! Enjoy exploring my evolving portfolio of software projects and creative experiments.
                    </p>

                    <div className="programming-section">
                        <p>I am proficient in several programming languages including:</p>

                        <div className="hero-code">
                            {arr.map((item, index) => (
                            index < arr.length - 1 && <code key={index}>{item},</code>
                            ))}
                            <code>{arr[arr.length - 1]}</code>
                        </div>
                    </div>


                    
                </div>

                
            

            
                <ul class="circles">
                    <li></li>
                    <li></li>
                    <li></li>
                    <li></li>
                    <li></li>
                    <li></li>
                    <li></li>
                    <li></li>
                    <li></li>
                    <li></li>
                </ul>
            </div>

            

        </div>
    );
}

export default Home;
