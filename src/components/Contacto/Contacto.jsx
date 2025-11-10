import React, { useRef, useState } from 'react';
import './Contacto.css';
import Enviar from '../../../src/assets/send-plane-fill.svg';
import emailjs from '@emailjs/browser';

const Contacto = () => {
  const form = useRef(null);
  const [btnText, setBtnText] = useState('Enviar mensaje');

  const handleSubmit = (event) => {
    event.preventDefault();
    setBtnText('Enviando...');

    const serviceID = 'default_service';            
    const templateID = 'template_3m4ti9i';          
    const publicKey = 'm5q98YKGJRCDErLpg'; 
    emailjs.sendForm(serviceID, templateID, form.current, publicKey || undefined)
      .then(() => {
        setBtnText('Enviar mensaje');
        alert('Sent!');
        form.current.reset();
      }, (err) => {
        setBtnText('Enviar mensaje');
        alert(JSON.stringify(err));
      });
  };

  return (
    <>
      <section id='contacto'>
        <div className="contact-contain">
          <h1><span>Mi</span> contacto</h1>
          <div className="form-animation">
            <form ref={form} onSubmit={handleSubmit}>
              <div className="form-contain">
                <div className="form-names">
                  <input type="text" placeholder='Nombre' name='nombre' />
                  <input type="text" placeholder='Apellido' name='apellido' />
                </div>
                <div className="form-email">
                  <input type="email" placeholder='Correo electrónico' name='email' />
                </div>
                <div className="form-message">
                  <textarea name="mensaje" id="" rows={12}></textarea>
                </div>
              </div>
              <button id="button" className='btn' type='submit'>
                <img src={Enviar} alt="" />
                {btnText}
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contacto;