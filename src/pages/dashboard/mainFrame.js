import React, { useEffect,useState } from 'react';
import Sidebar from '../../components/sidebar/sidebar';
import Topbar from '../../components/topbar/topbar'

const Frame = (props) => {

    const [open, setOpen] = useState(true)

    const setsideBarstatus = (value) => {
        setOpen(value)
    }
    useEffect(() => {
        console.log("+++++++++++")
    }, []);

    return (
        
        <div className="container flex max-w-fit">
            <div className='bg-[#4a5466] h-screen'> <Sidebar className='' selectedTab={props.path} setsideBarstatus={setsideBarstatus}></Sidebar> </div>

            <div className='w-screen'>
                <Topbar/>
                <div className={`p-7 ${open ? "ml-80 duration-300" : "ml-24 duration-300"}`}>
                    {props.element}
                </div>
            </div>
        </div>

    );
};

export default Frame;