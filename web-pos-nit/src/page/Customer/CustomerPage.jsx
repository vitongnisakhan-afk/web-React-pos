import React from "react";
import { Outlet } from "react-router-dom";


function customerPage(){
    return(
<div>
    <div >
       <div>customerPage
        <div>
            khei khann
        </div>
       </div>
            

    </div>
    <div>
        <Outlet/>
    </div>
   
</div>


    );
}
export default  customerPage;