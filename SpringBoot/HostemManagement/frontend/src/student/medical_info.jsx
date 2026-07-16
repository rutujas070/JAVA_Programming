// import { useState } from "react";

// function StudRegisterFormPage2({ email, onNext, onBack }) {
//   const [formData, setFormData] = useState({
//     healthIssues: "",
//     currentTreatment: "",
//     birthmark: "",
//   });

//   const [medicalCertificate, setMedicalCertificate] = useState(null);

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleFileUpload = (e) => {
//     setMedicalCertificate(e.target.files[0]);
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (
//       !formData.healthIssues ||
//       !formData.currentTreatment ||
//       !formData.birthmark ||
//       !medicalCertificate
//     ) {
//       alert("Please fill all fields");
//       return;
//     }

//     const medicalData = {
//       email,
//       ...formData,
//       medicalCertificate,
//     };

//     console.log("Medical Information:", medicalData);

//     // Later Spring Boot API
//     // const form = new FormData();
//     // form.append("email", email);
//     // form.append("healthIssues", formData.healthIssues);
//     // form.append("currentTreatment", formData.currentTreatment);
//     // form.append("birthmark", formData.birthmark);
//     // form.append("certificate", medicalCertificate);

//     // axios.post("http://localhost:8080/api/student/page2", form)

//     if (onNext) {
//       onNext(medicalData);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-slate-100">
//       {/* Header */}
//       <div className="bg-slate-800 text-white py-5 px-8 shadow-md">
//         <h1 className="text-2xl font-bold">
//           HostelEase - Medical Information
//         </h1>
//       </div>

//       <div className="flex justify-center py-10 px-4">
//         <div className="w-full max-w-xl">
//           <h2 className="text-3xl font-bold text-center text-slate-800 mb-8">
//             Medical Information
//           </h2>

//           <form
//             onSubmit={handleSubmit}
//             className="bg-white p-8 rounded-xl shadow-lg space-y-5"
//           >
//             {/* Health Issues */}
//             <div>
//               <label className="block mb-2 font-medium text-slate-700">
//                 Any Health Issues
//               </label>
//               <input
//                 type="text"
//                 name="healthIssues"
//                 value={formData.healthIssues}
//                 onChange={handleChange}
//                 placeholder="Enter health issues"
//                 className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-slate-500"
//               />
//             </div>

//             {/* Current Treatment */}
//             <div>
//               <label className="block mb-2 font-medium text-slate-700">
//                 Current Medical Treatment
//               </label>
//               <input
//                 type="text"
//                 name="currentTreatment"
//                 value={formData.currentTreatment}
//                 onChange={handleChange}
//                 placeholder="Enter current treatment"
//                 className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-slate-500"
//               />
//             </div>

//             {/* Birthmark */}
//             <div>
//               <label className="block mb-2 font-medium text-slate-700">
//                 Any Birthmark
//               </label>
//               <input
//                 type="text"
//                 name="birthmark"
//                 value={formData.birthmark}
//                 onChange={handleChange}
//                 placeholder="Enter birthmark details"
//                 className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-slate-500"
//               />
//             </div>

//             {/* PDF Upload */}
//             <div>
//               <label className="block mb-2 font-medium text-slate-700">
//                 Medical Certificate (PDF Only)
//               </label>

//               <input
//                 type="file"
//                 accept=".pdf"
//                 onChange={handleFileUpload}
//                 className="w-full border rounded-lg p-2"
//               />

//               {medicalCertificate && (
//                 <p className="text-green-600 text-sm mt-2">
//                   ✓ {medicalCertificate.name}
//                 </p>
//               )}
//             </div>

//             {/* Buttons */}
//             <div className="flex justify-center gap-4 pt-5">
//               <button
//                 type="button"
//                 onClick={onBack}
//                 className="px-6 py-2 bg-slate-700 hover:bg-slate-800 text-white rounded-lg"
//               >
//                 Back
//               </button>

//               <button
//                 type="submit"
//                 className="px-6 py-2 bg-slate-700 hover:bg-slate-800 text-white rounded-lg"
//               >
//                 Next →
//               </button>
//             </div>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default StudRegisterFormPage2;





import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function StudRegisterFormPage2({ email, onNext, onBack }) {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    healthIssues: "",
    currentTreatment: "",
    birthmark: "",
  });

  const [medicalCertificate, setMedicalCertificate] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleFileUpload = (e) => {
    setMedicalCertificate(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  if (
    !formData.healthIssues ||
    !formData.currentTreatment ||
    !formData.birthmark ||
    !medicalCertificate
  ) {
    alert("Please fill all fields");
    return;
  }

  try {

    const response = await API.post(
      "/student/medical/1",
      {
        healthIssues: formData.healthIssues,
        currentTreatment: formData.currentTreatment,
        birthmark: formData.birthmark,
        medicalCertificate: medicalCertificate.name
      }
    );

    alert(response.data);

    navigate("/e_info");

  } catch (error) {

    console.error(error);

    alert(
      error.response?.data ||
      "Failed to save medical information"
    );
  }
};

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Header */}
      <div className="bg-slate-800 text-white py-5 px-8 shadow-md">
        <h1 className="text-2xl font-bold">
          HostelEase - Medical Information
        </h1>
      </div>

      <div className="flex justify-center py-10 px-4">
        <div className="w-full max-w-xl">
          <h2 className="text-3xl font-bold text-center text-slate-800 mb-8">
            Medical Information
          </h2>

          <form
            onSubmit={handleSubmit}
            className="bg-white p-8 rounded-xl shadow-lg space-y-5"
          >
            {/* Health Issues */}
            <div>
              <label className="block mb-2 font-medium text-slate-700">
                Any Health Issues
              </label>
              <input
                type="text"
                name="healthIssues"
                value={formData.healthIssues}
                onChange={handleChange}
                placeholder="Enter health issues"
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-slate-500"
              />
            </div>

            {/* Current Treatment */}
            <div>
              <label className="block mb-2 font-medium text-slate-700">
                Current Medical Treatment
              </label>
              <input
                type="text"
                name="currentTreatment"
                value={formData.currentTreatment}
                onChange={handleChange}
                placeholder="Enter current treatment"
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-slate-500"
              />
            </div>

            {/* Birthmark */}
            <div>
              <label className="block mb-2 font-medium text-slate-700">
                Any Birthmark
              </label>
              <input
                type="text"
                name="birthmark"
                value={formData.birthmark}
                onChange={handleChange}
                placeholder="Enter birthmark details"
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-slate-500"
              />
            </div>

            {/* PDF Upload */}
            <div>
              <label className="block mb-2 font-medium text-slate-700">
                Medical Certificate (PDF Only)
              </label>

              <input
                type="file"
                accept=".pdf"
                onChange={handleFileUpload}
                className="w-full border rounded-lg p-2"
              />

              {medicalCertificate && (
                <p className="text-green-600 text-sm mt-2">
                  ✓ {medicalCertificate.name}
                </p>
              )}
            </div>

            {/* Buttons */}
            <div className="flex justify-center gap-4 pt-5">
              <button
                type="button"
                onClick={onBack}
                className="px-6 py-2 bg-slate-700 hover:bg-slate-800 text-white rounded-lg"
              >
                Back
              </button>

              <button
                type="submit"
                className="px-6 py-2 bg-slate-700 hover:bg-slate-800 text-white rounded-lg"
              >
                Next →
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default StudRegisterFormPage2;