import React,{useState} from 'react'

const Preference = () => {
    const [name, setName] = useState("");
    const [city, setCity] = useState("");
    const [language, setLanguage] = useState("");

    const [savedData, setSavedData] = useState(
        JSON.parse(localStorage.getItem("preferences")) || null
    );

    const handleSubmit = (e) => {e.preventDefault();

        const preferences = {name:name,city:city,language:language};

        localStorage.setItem("preferences", JSON.stringify(preferences));
        setSavedData(preferences);
    };

  return (
    <div>
        <h1>Save User Preferences</h1>
            <form onSubmit={handleSubmit}>
                <input type="text" placeholder="Enter Name" value={name}
                    onChange={(e) => setName(e.target.value)}/>

                <input type="text" placeholder="Enter City" value={city}
                    onChange={(e) => setCity(e.target.value)}/>

                <input type="text" placeholder="Enter Language" value={language}
                    onChange={(e) => setLanguage(e.target.value)}/>
                <button type="submit">Save</button>
            </form>
            {savedData && (
                <div>
                    <h2>Saved Preferences</h2>
                    <p>Name:{savedData.name}</p>
                    <p>City:{savedData.city}</p>
                    <p>Language:{savedData.language}</p>
                </div>
            )}
    </div>
  )
}

export default Preference