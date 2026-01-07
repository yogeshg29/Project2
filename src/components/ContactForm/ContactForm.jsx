import style from './ContactForm.module.css'
import Button from '../Button/Button';
import { MdMessage } from "react-icons/md";
import { MdAddCall } from "react-icons/md";
import { MdEmail } from "react-icons/md";
import {useState} from 'react';


const ContactForm = () => {
  const [name,setName] = useState("");
  const [Email,setEmail] = useState("");
  const [Text,setText] = useState("");


  const onViaCallSubmit = () => {
    console.log("I Am From Call");
    
  }
  const onViaChatSubmit = () => {
    console.log("I am From Chat Support");
    
  }
  const onViaMailSubmit = () => {
    console.log("I am From Email");
    
  }

  const onSubmit = (event) => {

    event.preventDefault();
    setName (event.target[0].value);
    setEmail ( event.target[1].value);
    setText (event.target[2].value);


     
     

  };

    return(
        <section className= {style.container}>
            <div className={style.contact_form}>
                <div className={style.top_button}>
                    <Button  onClick={onViaChatSubmit} text = "VIA SUPPORT CHAT" icons= { <MdMessage fontSize= "24px"/>} />
                 <Button  onClick ={onViaCallSubmit} 
                 text = "VIA CALL" icons= { <MdAddCall fontSize= "24px"/>} />
                </div>

                <Button isOutline={true}
                onClick = {onViaMailSubmit}
                 text = "VIA EMAIL FORM" icons= { <MdEmail fontSize= "24px"/>} />

                 <form onSubmit={onSubmit}>
                  <div className={style.form_controllar}>
                      <label htmlFor='name'>Name</label>
                    <input type='text' name='Name'/>
                  </div>

                  <div className={style.form_controllar}>
                      <label htmlFor='email'>E-mail</label>
                    <input type='email' name='email'/>
                  </div>

                  <div className={style.form_controllar}>
                      <label htmlFor='text'>Text</label>
                    <textarea name='text' rows="8"/>
                  </div>
                  <div style={{
                    display:'flex',
                    justifyContent:"end",
                  }}>
                    <Button  text = "SUBMIT"/></div>
                    <div> {name + "" + Email + "" + Text}</div>
                 </form>
                 
            </div>
            <div className={style.Contact_image}>
                <img src='/images/contact.svg' alt='contact image'/>
            </div>
        </section>
    )
}
export default ContactForm;