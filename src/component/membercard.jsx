import React from 'react';
function MemberCard({name, role,photo, shortBio}){
    return(
        <div>
            <img src={photo} alt={name} />
            <h2>{name}</h2>
            <h3>{role}</h3>
            <p>{shortBio}</p>
        </div>
    );
}
export default MemberCard;