"use client"

import React, { useState } from "react";
import styles from './ContactUsPage.module.css';
import Complain from "./ComplainUs/complain"; 

//contact us page given

const ContactUsPage = () => {    /*the contact us page details*/
  const [showPopup, setShowPopup] = useState(false);

  return (
    <div className={styles.container}>
      
        <h1 className={styles.title}>Contact us</h1>
      

      <div className={styles.details}>
        <p className={styles.welcome}>Happy to help you to reach us through </p>
        <p className={styles.detail}><b>Email</b>: ideajam_helpdesk@gmail.com</p>
        <p className={styles.detail}><b>Phone No. </b> +91-800000100</p>
      </div>

      <div className={styles.complaint}>
        <h2 className={styles.subheadding}>Complaints</h2>
        <p className={styles.detail}>To reach out to us for any problems or issues faced by you in our website, reach out to 
          us by filling the form and we will respond to your queries
        </p>
       
          <button className={styles.button} onClick={() => setShowPopup(true)}>
          Complain
          </button>
    
      </div>

      {showPopup && (
        <div className={styles.popupOverlay}>
          <div className={styles.popup}>
            <button className={styles.closeBtn} onClick={() => setShowPopup(false)}>&times;</button>
            <Complain onClose={() => setShowPopup(false)} />
          </div>          
        </div>
      )}
    </div>
  );
};

export default ContactUsPage;
