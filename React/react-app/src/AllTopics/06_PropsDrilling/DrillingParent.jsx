import React from "react";
import DrillingChild1 from "./DrillingChild1";

const DrillingParent = () => {

    return (
        <div>
            
            <h1>Learn prop drilling</h1>
            <DrillingChild1 />
        </div>
    );
    };
    export default DrillingParent;