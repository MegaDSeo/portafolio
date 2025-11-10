import React from 'react';
import Aromao from '../../assets/aromao.png'
import Calculator from '../../assets/calculator.png'
import TicTacTo from '../../assets/tic-tac-to.png'
import Landing from '../../assets/LANDING.png'
import GitHub from '../../assets/github.png'
import './Proyectos.css'
const Proyectos = () => {
    return (
        <>
            <section id='proyectos'>
                <div className="projets-contain">
                    <h1>Mis <span>Proyectos</span></h1>
                </div>
                <div className="projects-contain-cards projets-contain">
                    <div className="card">
                        <div className="overlay">
                            <img src={Aromao} alt="" />
                        </div>
                        <div className="card-information">
                            <h2>Aromao Web HTML y Css </h2>
                            <p>Desarrollo de web de pagina dedicada a promocion del cafe</p>
                            <div className="card-social">
                                <a href=""><button> <img src={GitHub} alt="" /> Ver proyecto </button></a>
                            </div>
                        </div>
                    </div>
                    <div className="card">
                        <div className="overlay">
                            <img src={Calculator} alt="" />
                        </div>
                        <div className="card-information">
                            <h2>Calculator HTML - CSS y JS</h2>
                            <p>Desarrollo de una aplicacion de calculadora usando hipertexto y lenguaje en cascada</p>
                            <div className="card-social">
                                <a href=""><button> <img src={GitHub} alt="" /> Ver proyecto </button></a>
                            </div>
                        </div>
                    </div>
                    <div className="card">
                        <div className="overlay">
                            <img src={TicTacTo} alt="" />
                        </div>
                        <div className="card-information">
                            <h2>Tic-Tac-To HTML-CSS-JS</h2>
                            <p>Aplicacion de juego desarrollada con html, css y JS</p>
                            <div className="card-social">
                                <a href=""><button> <img src={GitHub} alt="" /> Ver proyecto </button></a>
                            </div>
                        </div>
                    </div>
                    <div className="card">
                        <div className="overlay">
                            <img src={Landing} alt="" />
                        </div>
                        <div className="card-information">
                            <h2>Landing Page - HTML CSS y JS</h2>
                            <p>Desarrollo de una Landing Page de FrontendMentor</p>
                            <div className="card-social">
                                <a href=""><button> <img src={GitHub} alt="" /> Ver proyecto </button></a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Proyectos;