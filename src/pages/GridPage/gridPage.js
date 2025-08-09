import React, { useState } from 'react';
import Sidebar from '../../components/sidebar/sidebar';
import Topbar from '../../components/topbar/topbar';
import Grid from '../../components/grid/grid';
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { GlobalContext } from "../../context/index";

const heading1 = [
    { style: 'bg-pink-100', element: 'gadget', content: 'headPhones', imgCont: require('../../images/headphones.jpg') },
    { style: 'bg-orange-100', element: 'gadget', content: 'laptop', imgCont: require('../../images/laptop.jpg') },
    { style: 'bg-amber-100', element: 'gadget', content: 'mouse', imgCont: require('../../images/mouse.jpg') },
    { style: 'bg-violet-100', element: 'gadget', content: 'mobile', imgCont: require('../../images/phones.jpg') },
    { style: 'bg-fuchsia-100', element: 'gadget', content: 'usb', imgCont: require('../../images/usb.jpg') },
    { style: 'bg-blue-100', element: 'gadget', content: 'watch', imgCont: require('../../images/watch.jpg') }
]
const heading2 = [
    { style: 'bg-pink-100', element: 'accessories', content: 'bag', imgCont: require('../../images/bag.jpg') },
    { style: 'bg-orange-100', element: 'accessories', content: 'glasses', imgCont: require('../../images/glasses.jpg') },
    { style: 'bg-amber-100', element: 'accessories', content: 'watch', imgCont: require('../../images/watch1.jpg') },
    { style: 'bg-violet-100', element: 'accessories', content: 'vallet', imgCont: require('../../images/wallet.jpg') },
]
const GridPage = props => {

    const [open, setOpen] = useState(true);
    const navigate = useNavigate();
    const searchParams = new URLSearchParams();
    const { setgridElementSelected } = useContext(GlobalContext);

    const setsideBarstatus = (value) => {
        setOpen(value)
    }
    const clickHandler = (e) => {
        searchParams.append(e.element, e.content);
        navigate({
            pathname: "../gridPage",
            search: searchParams.toString(),
        });
        setgridElementSelected(e.content);
    }

    {/* <div className="container flex max-w-fit">
            <div className='bg-[#4a5466] h-screen'> <Sidebar className='' selectedTab={props.path} setsideBarstatus={setsideBarstatus}></Sidebar> </div>

            <div className='w-screen'>
                <Topbar />

                <div className={`p-7 ${open ? "ml-80 duration-300" : "ml-24 duration-300"}`}>
                    <h1 className='font-medium text-xl mb-2'>Gadgets</h1>
                    <Grid data={heading1} clickHandler={clickHandler} />

                    <h1 className='font-medium text-xl mb-2 mt-4'>Accessories</h1>
                    <Grid data={heading2} clickHandler={clickHandler} />
                </div>
            </div>
        </div> */}

    return (
        <div>
            <Topbar />

            <div className='flex container max-w-fit h-screen'>
                <Sidebar selectedTab={props.path} setsideBarstatus={setsideBarstatus}></Sidebar>
                <div className={`p-7 mt-12 ${open ? "ml-80 duration-300" : "ml-24 duration-300"}`}>
                    <h1 className='font-medium text-xl mb-2'>Gadgets</h1>
                    <Grid data={heading1} clickHandler={clickHandler} />

                    <h1 className='font-medium text-xl mb-2 mt-4'>Accessories</h1>
                    <Grid data={heading2} clickHandler={clickHandler} />
                </div>
            </div>
        </div>
    );
};


export default GridPage;

