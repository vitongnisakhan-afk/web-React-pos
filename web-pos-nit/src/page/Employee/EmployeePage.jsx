import React from "react";
import { Outlet } from "react-router-dom";


function EmployeePage(){
    return(
<div>
    <div>
       <div>  EmployeePage</div>
       

    </div>
    <div>
        <Outlet/>
    </div>
</div>

    );
}
export default EmployeePage;