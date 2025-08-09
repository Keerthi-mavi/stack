import GridPage from '../pages/GridPage/gridPage'
import GridElementInfo from '../pages/GridPage/gridElementInfo'
import Form from '../pages/Form/form'
import List from '../pages/List/list'
import Graph from '../pages/Graph/graph'
import {  BsListUl, BsFileBarGraph, BsFillGrid1X2Fill } from "react-icons/bs"
import { AiOutlineForm } from "react-icons/ai"
import { GlobalContext } from "../context/index";

import { useContext } from "react";

import React from 'react';
export const AppRoutesList = () => {
    const { gridElementSelected,setgridElementSelected } = useContext(GlobalContext);
    console.log("-----selected",gridElementSelected);
   
    const appRoutes = [
        {
            path: "/gridPage",
            element:  !gridElementSelected ? <GridPage /> : <GridElementInfo gridElementSelected={gridElementSelected} setgridelement={() => { setgridElementSelected('')}}/>,
            state: "gridPage",
            sidebarProps: {
                label: "Grid",
                icon: BsFillGrid1X2Fill
            }
        },
        {
            path: "/form",
            element: <Form />,
            state: "form",
            sidebarProps: {
                label: "Forms",
                icon: AiOutlineForm
            }
        },
        {
            path: "/list",
            element: <List />,
            state: "List",
            sidebarProps: {
                label: "List",
                icon: BsListUl
            }
        },
        {
            path: "/graphs",
            element: <Graph />,
            state: "graph",
            sidebarProps: {
                label: "Graphs",
                icon: BsFileBarGraph
            }
        }
    ]

    return  {routes: appRoutes} ;
};

export default AppRoutesList;