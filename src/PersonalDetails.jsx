export default function PersonalDetails({fullName,birthDate,age}) {

     return(
 <div>
      <p>You are <br />{fullName}</p>
      <p>You were born on <br />{birthDate}</p>
      <p>Which makes you <br />{age} Years old. Long live and prosper human being.</p>
      </div>

)
}