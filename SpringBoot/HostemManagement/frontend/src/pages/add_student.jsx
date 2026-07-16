import { useEffect, useState } from "react";
import RectorLayout1 from "../components/RectorLayout1";

export default function AddStudent() {
const [requests, setRequests] = useState([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
fetchPendingRequests();
}, []);

const fetchPendingRequests = async () => {
  try {
    const token = localStorage.getItem("token");

    const response = await fetch(
      "http://localhost:8080/api/rector/pending-students",
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );

    if (!response.ok) {
      const error = await response.text();
      throw new Error(error);
    }

    const data = await response.json();
    setRequests(data);

  } catch (error) {
    console.error("Error loading requests:", error);
  } finally {
    setLoading(false);
  }
};

const updateStatus = async (studentId, status) => {
try {
const url =
status === "approved"
? `http://localhost:8080/api/rector/approve/${studentId}`
: `http://localhost:8080/api/rector/reject/${studentId}`;


  const token = localStorage.getItem("token");

const response = await fetch(url, {
  method: status === "approved" ? "PUT" : "DELETE",
  headers: {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  },
});

  if (!response.ok) {
  const error = await response.text();
  console.error("Backend Error:", error);
  throw new Error(error);
  }

  setRequests((prev) =>
    prev.filter(
      (request) => request.id !== studentId
    )
  );


  alert(
    status === "approved"
      ? "Student Approved Successfully"
      : "Student Rejected Successfully"
  );
} catch (error) {
  console.error(error);
  alert(error.message);
}

};

return ( <RectorLayout1> 

<div className="max-w-5xl mx-auto"> <h1 className="text-3xl font-bold text-[#2c3e50] mb-8">
👤 Accept Student Login Requests </h1>

    <div
      className="
        bg-white
        rounded-xl
        shadow-md
        border
        border-gray-100
        p-6
      "
    >
      {loading ? (
        <p className="text-center text-gray-500">
          Loading Requests...
        </p>
      ) : requests.length === 0 ? (
        <p className="text-center text-gray-500">
          No pending student requests.
        </p>
      ) : (
        <div className="space-y-4">
          {requests.map((request) => (
            <div
              key={request.id}
              className="
                bg-gray-50
                rounded-xl
                p-5
                border
                border-gray-200
                shadow-sm
              "
            >
              <h2 className="font-bold text-lg text-[#2c3e50]">
                Name: {request.name}
              </h2>

              <p className="text-gray-700 mt-2">
                Email: {request.email}
              </p>

              <p className="text-gray-700">
                Contact: {request.contactNumber}
              </p>

              <div className="flex gap-3 mt-4">
                <button
                  onClick={() =>
                    updateStatus(
                      request.id,
                      "approved"
                    )
                  }
                  className="
                    bg-[#2c3e50]
                    hover:bg-[#34495e]
                    text-white
                    px-5
                    py-2
                    rounded-lg
                    font-semibold
                    transition
                  "
                >
                  Accept
                </button>

                <button
                  onClick={() =>
                    updateStatus(
                      request.id,
                      "rejected"
                    )
                  }
                  className="
                    bg-[#4f6f8f]
                    hover:bg-[#5d7fa2]
                    text-white
                    px-5
                    py-2
                    rounded-lg
                    font-semibold
                    transition
                  "
                >
                  Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  </div>
</RectorLayout1>

);
}
