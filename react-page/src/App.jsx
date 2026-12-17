import { useState } from "react";
import karyawans from "./karyawan.json";
import Navbar from "./components/Navbar";

function App() {
  const [listKaryawan, setListKaryawan] = useState(karyawans);

  return (
    <div className="">
      <Navbar listKaryawan={listKaryawan} setListKaryawan={setListKaryawan} />

      <div className="card flex items-center justify-center gap-10 pt-10 px-4 ">
        {listKaryawan &&
          listKaryawan.map((karyawan) => {
            return (
              <div className="cotainer px-auto">
                <div
                  className=" p-4 justify-center col-auto rounded-lg bg-blue-200 shadow-lg"
                  key={karyawan.id}
                >
                  name: <strong>{karyawan.name}</strong> <br />
                  phone: {karyawan.phone} <br />
                  email: {karyawan.email} <br />
                  job: {karyawan.job}
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
}

//tes

export default App;
