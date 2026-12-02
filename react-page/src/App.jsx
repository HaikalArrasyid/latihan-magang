import { useEffect, useState } from "react";
import { karyawans } from "./components/Navbar";






function App() {


 const [karyawan, setKaryawan] = useState(karyawans)

  
 

  return (
    <div className="">
   
      <div className="card  flex items-center justify-center gap-10 pt-10 px-4 ">
        {karyawan &&
          karyawan.map(( karya) => {
            return (
              <div key={karya.id
              } className="cotainer px-auto ">
              
                  name: <strong>{karya.name}</strong> <br />
                  phone: {karya.phone} <br />
                  email: {karya.email} <br />
                  job: {karya.job}
                </div>
           
            );
          })}
      </div>
    </div>
  );
}

export default App;
