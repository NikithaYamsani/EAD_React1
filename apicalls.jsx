import React, { useState, useEffect } from "react";

const Apicalls = () => {
    const URL = "https://jsonplaceholder.typicode.com/";
    const [print, setPrint] = useState([]);

    const fetchData = async (apicall) => {
        const response = await fetch(apicall);
        const data = await response.json();
        console.log(data);
        setPrint(data);
    };

    useEffect(() => {
        fetchData(URL + "users");
    }, []);

    return (
        <div>
            <h1>API CALLS</h1>
            {print.map((item) => (
                <div key={item.id}>
                    <h2>{item.name}</h2>
                    <p>{item.username}</p>
                    <p>{item.email}</p>
                    <p>{item.address?.street}</p>
                    <p>{item.address?.suite}</p>
                </div>
            ))}
        </div>
    );
};

export default Apicalls;
