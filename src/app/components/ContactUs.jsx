import React from 'react';
import { AiOutlineEnvironment } from "react-icons/ai";
import { FaPhoneAlt } from "react-icons/fa";
import { TfiEmail } from "react-icons/tfi";
import { BsPersonFillCheck } from "react-icons/bs";

const ContactUs = () => {
  return (
    <div className='IframeHeader'>
      <h1>CONTACT US</h1>
      <hr />
      <div className="whoAreWe">
        <div className="wAwContainerTwo">
          <p className='wAwIcons'><AiOutlineEnvironment/>Address:</p>
          <p>6745+4C3 – Al Wasl – Dubai</p>
          <p className='wAwIcons'><FaPhoneAlt/>Phone:</p>
          <p>+1 914 775 55 37</p>
          <p className='wAwIcons'><TfiEmail/>Email:</p>
          <p>email@gmail.com</p>
          <p className='wAwIcons'><TfiEmail/>For partners:</p>
          <button className='brokerPortalBtn'>Broker portal</button>
          <div className="registeredContainer">
            <p>© 2025</p>
            <img className='registeredContainerImg' src="images/builderaLogo.png" alt="" />
          </div>
        </div>
          <iframe
          title="Google Map"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2689.5116826822975!2d-122.34927778436952!3d47.62051357918588!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x54901545d84cc4cf%3A0x3a36c9cc0db7f6e!2sSpace%20Needle!5e0!3m2!1sen!2sus!4v1625068473206!5m2!1sen!2sus"
        width="600"
        height="450"
        style={{ border: 0 }}
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  );
};

export default ContactUs;
