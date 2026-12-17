import React, { useState } from "react";
import { IoClose } from "react-icons/io5";
import * as Yup from "yup";

const Navbar = ({ listKaryawan, setListKaryawan }) => {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    job: "lead",
  });

  const [errors, setErrors] = useState({});

  const validationSchema = Yup.object({
    name: Yup.string().required("name is required"),
    phone: Yup.string()
      .matches(/^\d{10}$/, "Phone Number must be 10 digits")
      .required(),
    email: Yup.string().required("email is required").email("email is invalid"),
    job: Yup.string()
      .min(1, "select job/role")
      .required("job role is required"),
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await validationSchema.validate(formData, { abortEarly: false });
      console.log("Form Submitted", newData);
      console.log({ listKaryawan });
    } catch (error) {
      const newErrors = {};

      error.inner.forEach((err) => {
        newErrors[err.path] = err.message;
      });

      setErrors(newErrors);
    }

    const newData = {
      id: listKaryawan.length + 1,
      ...formData,
    };

    console.log(listKaryawan, newData);

    setListKaryawan([...listKaryawan, newData]);

    setFormData({
      name: "",
      phone: "",
      email: "",
      job: "lead",
    });
  };

  // const handleSubmit = async (e) => {
  //   e.preventDefault();

  //   karyawans.push(formData);
  //   console.log(karyawans);

  //   console.log("Form Submitted", formData);
  // };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  return (
    <div>
      <nav className="bg-blue-400 text-white p-4 sticky top-0 z-59">
        <div className="container mx-auto flex justify-between items-center px-64">
          <div className="text-2xl font-semibold">Data of Employes</div>

          <button
            onClick={() => setShowForm(true)}
            className="bg-white hover:bg-white/85 text-black p-2 rounded-lg"
          >
            {" "}
            Add Employe
          </button>
          {showForm && (
            <div className="fixed bg-black/50 min-h-screen z-10 w-screen flex justify-center items-center top-0 left-0">
              <div className="flex shadow-2xl ">
                <div className="flex flex-col items-center justify-center text-center p-15 bg-white rounded-lg">
                  <div className="relative left-40 bottom-12.5 cursor-pointer bg-black rounded-lg">
                    <IoClose onClick={() => setShowForm(false)} size={30} />
                  </div>
                  <h1 className="text-3xl text-black font-semibold">
                    Add Employe Data
                  </h1>
                  <br />

                  <form onSubmit={handleSubmit}>
                    <div className="flex flex-col text-xl text-left gap-1 text-black">
                      <label htmlFor="">Name: </label>
                      <input
                        type="text"
                        name="name"
                        className="rounded-md p-1 border-1 outline-none focus:border-blue-500 focus:bg-slate-50"
                        required
                        value={formData.name}
                        onChange={handleChange}
                      />
                      {errors.name && (
                        <div className="error">{errors.name}</div>
                      )}
                      <label htmlFor="">Phone: </label>
                      <input
                        type="text"
                        name="phone"
                        className="rounded-md p-1 border-1 outline-none focus:border-blue-500 focus:bg-slate-50"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                      />
                      {errors.phone && (
                        <div className="error">{errors.phone}</div>
                      )}
                      <label htmlFor="">Email: </label>
                      <input
                        type="email"
                        name="email"
                        className="rounded-md p-1 border-1 outline-none focus:border-blue-500 focus:bg-slate-50"
                        required
                        value={formData.email}
                        onChange={handleChange}
                      />
                      {errors.email && (
                        <div className="error">{errors.email}</div>
                      )}
                      <label htmlFor="">Job: </label>
                      <select
                        name="job"
                        id="job"
                        value={formData.job}
                        className="rounded-md p-2 border-1 outline-none focus:border-blue-500 focus:bg-slate-50"
                        onChange={handleChange}
                      >
                        <option value="lead">lead</option>
                        <option value="dev">dev</option>
                        <option value="designer">designer</option>
                        <option value="supir">supir</option>
                      </select>
                    </div>
                    <br />
                    <button
                      type="submit"
                      className="px-20 py-1 text-xl text-white font-semibold rounded-md bg-blue-500 hover:bg-blue-400"
                    >
                      Submit
                    </button>
                  </form>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
