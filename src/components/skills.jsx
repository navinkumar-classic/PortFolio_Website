import JavaScript from '../assets/logo/js.png'
import TypeScript from '../assets/logo/ts.png'
import React from '../assets/logo/react.svg'
import Next from '../assets/logo/nextjs.svg'
import Tailwind from '../assets/logo/tailwind.png'
import Node from '../assets/logo/node.png'
import Git from '../assets/logo/git.png'
import Docker from '../assets/logo/docker.svg'
import AWS from '../assets/logo/aws.jpg'
import Mysql from '../assets/logo/mysql.svg'
import Postgres from '../assets/logo/postgreSQL.webp'
import Figma from '../assets/logo/figma.webp'
import Flask from '../assets/logo/Flask.png'
import SpringBoot from '../assets/logo/Spring_Boot.svg.png'
import Dotnet from '../assets/logo/Dotnet.png'
import Vue from '../assets/logo/Vue.js.png'
import HTML from '../assets/logo/HTML.png'
import CSS from '../assets/logo/CSS.png'
import Oracle from '../assets/logo/oracle.jpg'

import {motion} from "framer-motion";

function Skills() {

    const data = [
        {
            name: 'FRONTEND',
            tools: [
                {
                    name: 'Javascript',
                    image: JavaScript
                },
                {
                    name: 'Typescript',
                    image: TypeScript
                },
                {
                    name: 'HTML',
                    image: HTML
                },
                {
                    name: 'CSS',
                    image: CSS
                },
                {
                    name: 'React',
                    image: React,
                },
                {
                    name: 'Next.js',
                    image: Next
                },
                {
                    name: 'Vue.js',
                    image: Vue
                },
                {
                    name: 'Blazor',
                    image: Dotnet
                },
                {
                    name: 'Tailwindcss',
                    image: Tailwind
                }
            ],
        },
        {
            name: 'BACKEND',
            tools: [
                {
                    name: 'Node.js',
                    image: Node
                },
                {
                    name: 'Flask',
                    image: Flask
                },
                {
                    name: 'Spring Boot',
                    image: SpringBoot
                },
                {
                    name: 'ASP.NET',
                    image: Dotnet
                }
            ]
        },
        {
            name: 'DATABASE',
            tools: [
                {
                    name: 'PostgreSQL',
                    image: Postgres
                },
                {
                    name: 'MySQL',
                    image: Mysql
                },
                {
                    name: 'OracleSQL',
                    image: Oracle
                }
            ]
        },
        {
            name: 'DEV TOOLS',
            tools: [
                {
                    name: 'Git',
                    image: Git
                },
                {
                    name: 'Docker',
                    image: Docker
                },
                {
                    name: 'AWS',
                    image: AWS
                },
                {
                    name: 'Figma',
                    image: Figma
                }
            ]
        }
    ]
    return(
        <div className={`w-full flex flex-col md:py-20 py-14 md:pb-14 pb-9`}>

            <div className={`md:text-5xl text-4xl text-center md:pb-12 pb-8 oswald font-bold px-2`}>
                <span className={'text-orange-400'}>TECHNICAL</span> SKILLS
            </div>
                {
                    data.map((item,index) => (
                        <div key = {index} className={`text-xl poppins-regular flex md:flex-row flex-col justify-center  md:px-32 px-8 md:py-10 py-5`}>
                            <motion.div
                                className={`flex-2/5 oswald font-bold md:text-5xl text-4xl md:pb-0 pb-9`}
                                initial={{ x: -100, opacity: 0 }}
                                whileInView={{ x: 0, opacity: 1 }}
                                transition={{
                                    type: "spring",
                                    stiffness: 80,
                                    damping: 8,
                                    mass: 0.5
                                }}
                            >
                                {item.name}
                            </motion.div>

                            <div className={`flex-3/5 flex flex-wrap poppins-regular md:text-2xl text-xl md:ml-10 ml-0`}>
                                {
                                    item.tools.map((item,index) => (
                                        <motion.div
                                            key = {index}
                                            className={`flex justify-center items-center m-1 pb-5 pr-5`}
                                            initial={{ y: 100, opacity: 0 }}
                                            whileInView={{ y: 0, opacity: 1 }}
                                            transition={{
                                                type: "spring",
                                                stiffness: 80,
                                                damping: 8,
                                                mass: 0.5
                                            }}
                                        >
                                            <img src={item.image} alt={`i`} className={`w-8 h-8`}/> &nbsp;&nbsp;
                                            {item.name}
                                        </motion.div>
                                    ))
                                }
                            </div>
                        </div>
                    ))
                }
        </div>
    )
}

export default Skills