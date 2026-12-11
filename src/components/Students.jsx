import React,{useState} from 'react'

const Students = () => {
    const [name,setName] = useState("");
    const [email,setEmail] = useState("");
    const [age,setAge] = useState("");
    const [department,setDepartment] = useState("");
    const [city,setCity] = useState("");

    const [savedData,setSavedData] = useState(
        JSON.parse(localStorage.getItem("student")) || null
    );

    const handleSubmit = (e) => {e.preventDefault();

        const student = {name:name,email:email,age:age,department:department,city:city};

        localStorage.setItem("student",JSON.stringify(student));

        setSavedData(student);

        setName("");
        setEmail("");
        setAge("");
        setDepartment("");
        setCity("");
    };

    const deleteStudent = () => {
        localStorage.removeItem("student");
        setSavedData(null);
    };

  return (
    <div>
         <h1>Student Registration</h1>
            <form onSubmit={handleSubmit}>
                <input type="text" placeholder="Enter Name" value={name} onChange={(e) => setName(e.target.value)}
                    required/>
                <input type="email" placeholder="Enter Email" value={email} onChange={(e) => setEmail(e.target.value)}
                    required/>
                <input type="number" placeholder="Enter Age" value={age} onChange={(e) => setAge(e.target.value)}
                    required/>
                <input type="text" placeholder="Enter Department" value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    required/>
                <input type="text" placeholder="Enter City" value={city} onChange={(e) => setCity(e.target.value)}
                    required/>
                <button type="submit">Register</button>
            </form>
            {savedData && (
                <div>
                    <h2>Saved Student Information</h2>
                    <p>Name:{savedData.name}</p>
                    <p>Email:{savedData.email}</p>
                    <p>Age:{savedData.age}</p>
                    <p>Department:{savedData.department}</p>
                    <p>City:{savedData.city}</p>
                    <button onClick={deleteStudent}>Delete</button>
                </div>
            )}
    </div>
  )
}

export default Students