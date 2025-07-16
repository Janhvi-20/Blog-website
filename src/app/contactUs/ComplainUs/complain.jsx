"use client"

import axios, { Axios } from 'axios';
import React from 'react';
import { useState } from 'react';
import styles from "./complain.module.css"

// complaint form that runs when complain button is clicked

const Complain = ({ onClose }) => {

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phoneno , setPhoneno] = useState('')
  const [complain, setComplain] = useState('')

  const handleSubmit = async(e) => {   /* connecting the data to route */
    e.preventDefault()
    try {
      const response = await axios.post('/api/users',
        {
          name,
          email,
          phoneno,
          complain
        }
      )
      console.log("form submitted",response)

      if (onClose)
      {
        onClose();
      }
    
    }
    catch(err)
    {
      console.log(err)
    }
  }

  return (
    <div className={styles.popup}>
      <div className={styles.popupContent}>
        <h3 className={styles.title}>Complaint Form</h3>
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGroup}>
            <label>
              Name:
              <input
                className={styles.input}
                onChange={(e) => setName(e.target.value)}
                type="text"
                name="name"
                required
              />
            </label>
          </div>
          <div className={styles.formGroup}>
            <label>
              Email:
              <input
                className={styles.input}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                name="email"
                required
              />
            </label>
          </div>
          <div className={styles.formGroup}>
            <label>
              Phone No.:
              <input
                className={styles.input}
                onChange={(e) => setPhoneno(e.target.value)}
                type="text"
                name="phoneno"
                required
              />
            </label>
          </div>
          <div className={styles.formGroup}>
            <label>
              Complaint:
              <textarea
                className={styles.textarea}
                onChange={(e) => setComplain(e.target.value)}
                name="message"
                required
              ></textarea>
            </label>
          </div>
          <div className={styles.buttonGroup}>
            <button type="submit" className={styles.submitButton}>
              Submit
            </button>
            {onClose && (
              <button
                type="button"
                className={styles.closeButton}
                onClick={onClose}
              >
                Close
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default Complain;
