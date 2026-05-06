import React, { useState, useRef } from "react";

function StudentForm({ addStudent }) {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [email, setEmail] = useState("");

  const deptRef = useRef();
  const genderRef = useRef();
  const courseRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();

    const department = deptRef.current.value;
    const gender = genderRef.current.value;
    const course = courseRef.current.value;

    if (
      name === "" ||
      age === "" ||
      email === "" ||
      department === "" ||
      gender === "" ||
      course === ""
    ) {
      alert("Fill all fields");
      return;
    }

    for (let i = 0; i < name.length; i++) {
      if (!isNaN(name[i]) && name[i] !== " ") {
        alert("Enter valid name");
        return;
      }
    }

    if (age < 17 || age > 25) {
      alert("Age must be between 17 and 25");
      return;
    }

    if (!email.includes("@")) {
      alert("Enter valid email");
      return;
    }

    const student = {
      name,
      age,
      email,
      department,
      gender,
      course,
    };

    addStudent(student);

    setName("");
    setAge("");
    setEmail("");
    deptRef.current.value = "";
    genderRef.current.value = "";
    courseRef.current.value = "";
  };

  return (
    <form className="form-box" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="number"
        placeholder="Enter Age"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />

      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input type="text" placeholder="Department" ref={deptRef} />

      <select ref={genderRef} defaultValue="">
        <option value="">Select Gender</option>
        <option value="Male">Male</option>
        <option value="Female">Female</option>
      </select>

      <select ref={courseRef} defaultValue="">
        <option value="">Select Course</option>
        <option value="Full Stack Development">Full Stack Development</option>
        <option value="Data Structures">Data Structures</option>
        <option value="Operating System">Operating System</option>
        <option value="DBMS">DBMS</option>
      </select>

      <button type="submit">Register</button>
    </form>
  );
}

export default StudentForm;