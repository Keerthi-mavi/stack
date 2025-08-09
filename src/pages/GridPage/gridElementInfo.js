import React from 'react';
import Topbar from '../../components/topbar/topbar';
import { useNavigate } from "react-router-dom";
import { IoIosArrowBack } from "react-icons/io";

const GridElementInfo = (props) => {
    const navigate = useNavigate();
    const backclickHandler = () => {
        navigate(-1);
        props.setgridelement();
    }

    return (
        <>
            <Topbar />
            <button className={`pl-2 mt-16 items-center inline-flex`} onClick={backclickHandler}>
                <IoIosArrowBack /> Back
            </button>
            <div className='ml-2 bg-slate-500 w-1/2 h-screen'>ztext</div>

        </>
    );
};

export default GridElementInfo;