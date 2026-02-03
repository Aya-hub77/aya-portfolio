import React from 'react'
import './Me.css'
import { FaRegSquare } from "react-icons/fa";
import { IoClose } from "react-icons/io5";
import { FaGripLines } from "react-icons/fa6";
import { Link } from 'react-router-dom';

const Me = ({show, setShow}) => {
   return (
      <> {show && (
        <div className='me-container'>
            <div className='header'>
                <FaGripLines className='icon line' />
                <FaRegSquare className='icon square' />
                <IoClose className='icon' onClick={() => setShow(false)} />
            </div>
            <div className='content'>
                <p>Aya Zerguine is a web developer who loves turning ideas into clean, functional, and engaging digital experiences. What do you want to do?</p>
                <div>
                    <Link to="/projects"><button>View Projects</button></Link>
                    <Link to="/contact"><button>Contact Aya</button></Link>
                </div>
            </div>
        </div>
      )} </> 
   )
}
export default Me