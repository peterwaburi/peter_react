import { useState } from "react";

const ThirdComponent=()=>{
    let number=10;
    // local variable
    let updateNumber=()=>{
        number+=20;
        console.log(number);
    }

    // Use state variable
    let [num2,updateNum2]= useState(15);

    let [marks,updateMarks]=useState(50);
    let [weight,updateWeight]=useState(70);
    let [height,loadHeight]=useState(40);
    let [admission,anotherAdmission]=useState(100);

    return(
        <div className="lo">
            <h2>The current value for number is: {number}</h2>
            <button onClick={updateNumber}>Update Number</button>

            <h2>The currrent value for num2: {num2}</h2>
            <button onClick={()=>{updateNum2(num2+=20)}} className="po">Update Num2</button>

            <h2>The current value for marks is: {marks}</h2>
            <button onClick={()=>{updateMarks(marks+=30)}} className="po">Update marks</button>

            <h2>The current weight is; {weight}</h2>
            <button onClick={()=>{updateWeight(weight+=20)}} className="po">update weight</button>

            <h2>The current height for you is; {height}</h2>
            <button onClick={()=>{loadHeight(height+=10)}} className="po">Update your height</button>

            <h2>The current admission Number is: {admission}</h2>
            <button onClick={()=>{anotherAdmission(admission+=100)}} className="po">Click to add another admission</button>
        </div>
    );
}
export default ThirdComponent;