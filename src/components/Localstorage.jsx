import React,{useState} from 'react'

const Localstorage = () => {
    const [name, setName] = useState("");
  const [savedName,setSavedName] = useState(localStorage.getItem("username") || "");

  const saveName = () => {
    if (name.trim() !== "") {localStorage.setItem("username", name);
      setSavedName(name);
      setName("");
    }
  };

  const removeName = () => {
    localStorage.removeItem("username");
    setSavedName("");
  };
  return (
    <div>
      <h1>Save User Name</h1>
      <input type="text" placeholder="Enter your name" value={name} onChange={(e) => setName(e.target.value)}/>
      <button onClick={saveName}>Save</button>

      {savedName && (
        <div>
          <h2>Saved Name:{savedName}</h2>
          <button onClick={removeName}>Remove</button>
        </div>
      )}
    </div>
  )
}

export default Localstorage