import React from "react";
import useForm from "./useForm";

const FormComponent = () => {
  const { values, errors, handleChange, validate } = useForm({
    name: "",
    email: "",
    password: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validate()) {
      alert("Form Submitted Successfully!");
      console.log("Form Data:", values);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Registration Form</h2>

      <div>
        <label>Name:</label><br />
        <input
          type="text"
          name="name"
          value={values.name}
          onChange={handleChange}
        />
        <p style={{ color: "red" }}>{errors.name}</p>
      </div>

      <div>
        <label>Email:</label><br />
        <input
          type="text"
          name="email"
          value={values.email}
          onChange={handleChange}
        />
        <p style={{ color: "red" }}>{errors.email}</p>
      </div>

      <div>
        <label>Password:</label><br />
        <input
          type="password"
          name="password"
          value={values.password}
          onChange={handleChange}
        />
        <p style={{ color: "red" }}>{errors.password}</p>
      </div>

      <button type="submit">Submit</button>
    </form>
  );
};

export default FormComponent;
