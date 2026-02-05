import { useState } from "react"
import PersonalDetails from "./PersonalDetails"

 export default function Summary()  {
   const[fullName, setfullName] = useState("")
   const[birthDate, setbirthDate] = useState("")
   const[age, setAge] = useState("")

   const reset =() => {
    setfullName('');
    setbirthDate('');
    setAge('');
   }

return (
     <div>
           <h2>Who Am I</h2>

               <label>Full Name:</label>
               <input type="text"
               placeholder="Enter a Task"
               value={fullName}
               onChange={(event) =>setfullName(event.target.value)}
               />

               <label>BirthDate:</label>
               <input type="date"  
               placeholder="Enter A Task"
               value={birthDate}
               onChange={(event) =>setbirthDate(event.target.value)}
               />

                <label>Age:</label>
               <input type="age"  
               placeholder="Enter A Task"
               value={age}
               onChange={(event) =>setAge(event.target.value)}
               />
               <br /><br /><button onClick={reset}>Reset</button>

<PersonalDetails fullName={fullName} birthDate={birthDate} age={age}/>
     </div>   
           
)
 }