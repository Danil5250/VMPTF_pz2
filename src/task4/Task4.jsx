import { useEffect, useState } from "react";
import "./style_task4.css"

export default function Task4 () {
    const [users, setUsers] = useState([])

    useEffect( () => {
        fetch('https://jsonplaceholder.typicode.com/users')
        .then(response => response.json())
        .then(json => {
            console.log(json)
            setUsers(json)
        })
        .catch(e => console.error(e))
    }, [] )


     return (
        <div className="container">

            {users.map((v) => (

                <div className="userCard" key={v.id}>

                    <div className="userName">{v.name}</div>

                    <div className="section small">
                        <span className="label">Username:</span> 
                        <span className="value"> {v.username}</span>
                    </div>

                    <div className="section small">
                        <span className="label">Email:</span> 
                        <span className="value"> {v.email}</span>
                    </div>

                    <div className="section small">
                        <span className="label">Phone:</span> 
                        <span className="value"> {v.phone}</span>
                    </div>

                    <div className="section small">
                        <span className="label">Website:</span> 
                        <span className="value"> {v.website}</span>
                    </div>

                    <div className="section small">
                        <span className="label">Company:</span> 
                        <span className="value"> {v.company.name}</span>
                    </div>

                    <div className="section small">
                        <span className="label">Catch phrase:</span> 
                        <span className="value"> {v.company.catchPhrase}</span>
                    </div>

                    <div className="section small">
                        <span className="label">City:</span> 
                        <span className="value"> {v.address.city}</span>
                    </div>

                   <div className="section small">
                        <span className="label">Email</span>
                        <span className="value">{v.email}</span>
                    </div>

                    <div className="section small">
                        <span className="label">Geo:</span> 
                        <span className="value"> {v.address.geo.lat}, {v.address.geo.lng}</span>
                    </div>

                </div>

            ))}

        </div>
    )

}