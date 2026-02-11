import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [notes, setNotes] = useState([]);

  function fetchNotes() {
    axios.get("http://localhost:3000/api/notes").then((res) => {
      console.log(res.data.note);
      setNotes(res.data.note);
    });
  }

  useEffect(() => {
    fetchNotes();
  }, []);

  function handlerSubmit(e) {
    e.preventDefault();
    const { title, description } = e.target.elements;
    console.log(title.value, description.value);

    axios
      .post("http://localhost:3000/api/notes", {
        title: title.value,
        description: description.value,
      })
      .then((res) => {
        fetchNotes();
      });
  }

  function handleDlt(id) {
    axios.delete("http://localhost:3000/api/notes/" + id).then((res) => {
      fetchNotes();
    });
    console.log(id);
  }

  function handleEdit(id, des) {
    axios
      .patch("http://localhost:3000/api/notes/" + id, {
        description: des,
      })
      .then((res) => {
        fetchNotes();
      });
  }

  return (
    <>
      <form className="note-creation-form" onSubmit={handlerSubmit}>
        <input type="text" name="title" placeholder="Enter Title" />
        <input type="text" name="description" placeholder="Enter Description" />
        <button>Create Note</button>
      </form>

      <div className="notes-wrapper">
        {notes.map((notes) => {
          return (
            <div className="note">
              <h1>{notes.title}</h1>
              <p>{notes.description}</p>
              <button
                onClick={() => {
                  handleDlt(notes._id);
                }}
              >
                Delete
              </button>
              <button
                onClick={() => {
                  const newDescription = prompt("Enter new description");
                  if (newDescription) {
                    handleEdit(notes._id, newDescription);
                  }
                }}
              >
                Edit
              </button>
            </div>
          );
        })}
      </div>
    </>
  );
}

export default App;
