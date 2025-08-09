import React, { useState } from 'react';
import { BsArrowLeftShort, BsListUl, BsFileBarGraph, BsFillGridFill } from "react-icons/bs"
import { BiMenu } from "react-icons/bi"
import { AiOutlineForm } from "react-icons/ai"
const { Link } = require("react-router-dom");

const Sidebar = (props) => {
    const [open, setOpen] = useState(true)

    const Tag = BiMenu
    const menuList = [
        {
            label: 'Grid',
            path: '/gridPage',
            icon: BsFillGridFill
        },
        {
            label: 'Forms',
            path: '/form',
            icon: AiOutlineForm
        },
        {
            label: 'List',
            path: '/list',
            icon: BsListUl
        },
        {
            label: 'Graphs',
            path: '/graphs',
            icon: BsFileBarGraph
        }
    ]

    return (
        <div>
            <div className={`bg-[#4a5466] h-screen fixed p-5 pt-8 duration-300 ${open ? "w-72" : "w-20"} mt-12`}>

                <div className='inline-flex'> <Tag className='bg-[#a1adb5] text-4xl rounded curser-pointer block float-left' />
                    <h1 className={`origin-left text-2xl font-medium pl-1 ${!open && "scale-0"}`}> Sidebar</h1>
                </div>

                <ul className='pt-4'>
                    {menuList.map((element, index) => (

                        <Link to={element.path} key={index}>
                            <li key={index}
                                className={`text-sm flex items-center gap-x-4 cursor-pointer p-2 mb-2 hover:bg-[#a1adb5] rounded-md ${props.selectedTab === element.path ? 'bg-[#7e8c96]' : null}`}>
                                <span className='text-2xl block float-left'>
                                    <element.icon />
                                </span>
                                <span className={`text-base font-medium duration-200 ${!open && "hidden"}`}> {element.label}
                                </span>
                            </li>
                        </Link>

                    ))}
                </ul>

                <BsArrowLeftShort className={`bg-white text-[#4a5466] text-3xl rounded-full absolute -right-3 top-9 border border-[#4a5466]  cursor-pointer ${!open && "rotate-180"}`} onClick={() => { setOpen(!open); props.setsideBarstatus(!open) }} />
            </div>


        </div>
    );
};

export default Sidebar;