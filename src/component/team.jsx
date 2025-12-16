import React from "react";
import MemberCard from "./membercard.jsx";
function Team(){    
   const peoples = [
    {
        name: "Hana",
        role: "developer",
        photo: "/img/hana.jpeg",
        shortBio: "Hana is a front-end developer with 5 years of experience."
    },
    {
        name: "Helen",
        role: "App developer",
        photo: "/img/helen.jpeg",
        shortBio: "Helen is App-developer with 4 years of experience."
    },
    {
        name: "Abebe",
        role: "back-end developer",
        photo: "/img/abebe.jpeg",
        shortBio: "Abebe is a back-end developer with 2 years of experience."
    },
    {
        name: "Alex",
        role: "Designer",
        photo: "/img/alex.jpeg",
        shortBio: "Alex is a UI/UX designer with 5 years of experience."
    },
    {
        name: "Selam",
        role: "Project Manager",
        photo: "/img/selam.jpeg",
        shortBio: "Selam is a project manager with 6 years of experience."
    },
    {
        name: "Micky",
        role: "developer",
        photo: "/img/micky.jpeg",
        shortBio: "Micky is a front-end developer with 5 years of experience."
    }
];


    return(
        <div className="team-container">
            {peoples.map((p, index) => (
                <MemberCard key={index}
                name={p.name}
                role={p.role}
                photo={p.photo}
                shortBio={p.shortBio}

       />
      ))}
    </div>
  );
}

export default Team;