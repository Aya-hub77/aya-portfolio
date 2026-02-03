import React from 'react'
import '../Components/Projects.css'
import { IoIosArrowBack, IoIosArrowForward, IoIosHeart } from "react-icons/io";
import { IoSearch } from "react-icons/io5";
import { TbWorld } from "react-icons/tb";
import { projects } from '../assets/projects';

const Projects = () => {
   return (
      <main className='projects'>
        {projects.map((project) =>(
        <section key={project.id} className='project'>
            <div className='header'>
                <IoIosArrowBack className='icon' />
                <IoIosArrowForward className='icon' />
                <IoSearch className='icon' />
                <div className='bar'>
                    <TbWorld className='world' />
                    <div>{project.title}</div>
                </div>
                <IoIosHeart className='icon heart' />
            </div>
            <div className='content'>
                <div className='demo'>
                    <img src={project.img} alt={project.title} loading='lazy'/>
                    <div>
                        <a href={project.live} target="_blank" rel="noopener noreferrer"><button>Live Link</button></a>
                        <a href={project.repo} target="_blank" rel="noopener noreferrer"><button>Github Repo</button></a>
                    </div>
                </div>
                <div className='text'>
                    <div className='stack'>
                        <h3>Stack</h3>
                        <ul>{project.stack.map((tech, index) => ( <li key={index}>{tech}</li> ))}</ul>
                    </div>
                    <div className='properties'>
                        <h3>Characteristics</h3>
                        <ul>{project.properties.map((feature, index) => ( <li key={index}>{feature}</li> ))}</ul>
                    </div>
                </div>
            </div>
            <div className='footer'></div>
        </section>
        ))}
      </main>
   )
}
export default Projects