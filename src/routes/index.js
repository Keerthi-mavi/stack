import { Route, Routes } from "react-router-dom";
import { AppRoutesList } from "./appRoutes";
import Login from '../pages/Login/login';

const Approutes = () => {

  const routes = AppRoutesList();
  return (<Routes>
    <Route path="/" element={<Login />} />

    {routes.routes.map((route, index) => {

      return (<Route
        path={route.path}
        element={route.element}
        key={index}
      />)
    })}


  </Routes>)
};


export default Approutes