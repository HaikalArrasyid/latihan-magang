import karyawans from "./karyawan.json";


function App() {
  return (
    <div className="">
   
      <div className="card flex items-center justify-center gap-10 pt-10 px-4 ">
        {karyawans &&
          karyawans.map((karyawan) => {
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

export default App;
