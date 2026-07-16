import { useEffect, useState } from "react";
import RectorLayout1 from "../components/RectorLayout1";


export default function LeaveRequests() {
const [leaveRequests, setLeaveRequests] = useState([]);
const [expandedCard, setExpandedCard] = useState(null);
const [loading, setLoading] = useState(true);

useEffect(() => {
loadLeaveRequests();
}, []);

const loadLeaveRequests = async () => {
try {
const token = localStorage.getItem("token");

const response = await fetch(
  "http://localhost:8080/api/leave/pending",
  {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  }
);

  if (!response.ok) {
    throw new Error("Failed to load leave requests");
  }

  const data = await response.json();

  setLeaveRequests(data);
} catch (error) {
  console.error(error);
  alert("Unable to load leave requests");
} finally {
  setLoading(false);
}

};

const approveLeave = async (id) => {
try {
const token = localStorage.getItem("token");

const response = await fetch(
  `http://localhost:8080/api/leave/approve/${id}`,
  {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  }
);

  if (!response.ok) {
    throw new Error("Failed to approve leave");
  }

  setLeaveRequests((prev) =>
    prev.filter((leave) => leave.id !== id)
  );

  alert("Leave Approved");
} catch (error) {
  console.error(error);
  alert(error.message);
}

};

const rejectLeave = async (id) => {
try {
const token = localStorage.getItem("token");

const response = await fetch(
  `http://localhost:8080/api/leave/reject/${id}`,
  {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  }
);

  if (!response.ok) {
    throw new Error("Failed to reject leave");
  }

  setLeaveRequests((prev) =>
    prev.filter((leave) => leave.id !== id)
  );

  alert("Leave Rejected");
} catch (error) {
  console.error(error);
  alert(error.message);
}

};

const showParentInfo = (
parentName,
parentPhone
) => {
alert(
`Parent Name: ${parentName}\nPhone: ${parentPhone}`
);
};

return (
  <RectorLayout1>

    <div className="max-w-6xl mx-auto py-6">

      <h1 className="text-3xl font-bold text-[#2c3e50] mb-8">
        📅 Leave Applications
      </h1>

      {loading ? (

        <div className="bg-white rounded-xl shadow-md p-8 text-center">
          Loading Leave Requests...
        </div>

      ) : leaveRequests.length === 0 ? (

        <div className="bg-white rounded-xl shadow-md p-8 text-center">
          No Leave Requests Found
        </div>

      ) : (

        <div className="space-y-6">

          {leaveRequests.map((request) => (

            <div
              key={request.id}
              className="bg-white rounded-xl shadow-md border border-gray-200 p-6"
            >

              {/* Card Header */}

              <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-3">

                <div>

                 <h2 className="text-lg font-semibold text-slate-800">
  {request.studentName}
</h2>

<p className="mt-1 text-sm text-slate-600">
  Room {request.roomNumber} • {request.leaveDate} → {request.returnDate}
</p>

<p className="mt-2 text-sm text-slate-700 line-clamp-1">
  {request.reason}
</p>

                </div>

                <span
                  className={`px-4 py-2 rounded-full text-sm font-semibold
                    ${
                      request.status === "APPROVED"
                        ? "bg-green-100 text-green-700"
                        : request.status === "REJECTED"
                        ? "bg-red-100 text-red-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                >
                  {request.status}
                </span>

              </div>

              <div className="mt-4 text-gray-700">

                <p>
                  <strong>Leave:</strong>{" "}
                  {request.leaveDate} → {request.returnDate}
                </p>

                <p className="mt-2">
                  <strong>Reason:</strong> {request.reason}
                </p>

              </div>

              <button
                onClick={() =>
                  setExpandedCard(
                    expandedCard === request.id
                      ? null
                      : request.id
                  )
                }
                className="mt-3 bg-slate-700 hover:bg-slate-800 text-white px-4 py-2 rounded-md text-sm font-medium transition"
              >
                {expandedCard === request.id
                  ? "Hide Details"
                  : "View Details"}
              </button>

             {expandedCard === request.id && (
  <div className="mt-4 border-t border-gray-200 pt-4">

    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3 text-sm">

      <div className="flex">
        <span className="w-36 font-medium text-gray-500">Student Name</span>
        <span className="text-gray-800">{request.studentName}</span>
      </div>

      <div className="flex">
        <span className="w-36 font-medium text-gray-500">Student Contact</span>
        <span className="text-gray-800">{request.alternateContact}</span>
      </div>

      <div className="flex">
        <span className="w-36 font-medium text-gray-500">Room Number</span>
        <span className="text-gray-800">{request.roomNumber}</span>
      </div>

      <div className="flex">
        <span className="w-36 font-medium text-gray-500">Floor Number</span>
        <span className="text-gray-800">{request.floorNumber}</span>
      </div>

      <div className="flex">
        <span className="w-36 font-medium text-gray-500">Parent Name</span>
        <span className="text-gray-800">{request.relativeName}</span>
      </div>

      <div className="flex">
        <span className="w-36 font-medium text-gray-500">Parent Contact</span>
        <span className="text-gray-800">{request.parentContact}</span>
      </div>

      <div className="flex md:col-span-2">
        <span className="w-36 font-medium text-gray-500">Destination</span>
        <span className="text-gray-800">{request.address}</span>
      </div>

      <div className="flex md:col-span-2">
        <span className="w-36 font-medium text-gray-500">Reason</span>
        <span className="text-gray-800">{request.reason}</span>
      </div>

      <div className="flex">
        <span className="w-36 font-medium text-gray-500">Return Date</span>
        <span className="text-gray-800">{request.returnDate}</span>
      </div>

      <div className="flex">
        <span className="w-36 font-medium text-gray-500">Status</span>

        <span
          className={`rounded-full px-3 py-0.5 text-xs font-semibold
          ${
            request.status === "APPROVED"
              ? "bg-green-100 text-green-700"
              : request.status === "REJECTED"
              ? "bg-red-100 text-red-700"
              : "bg-amber-100 text-amber-700"
          }`}
        >
          {request.status}
        </span>

      </div>

    </div>

    <div className="mt-5 flex flex-wrap gap-3">

      <button
        onClick={() =>
          showParentInfo(
            request.relativeName,
            request.parentContact
          )
        }
        className="rounded-md bg-slate-600 hover:bg-slate-700 text-white px-4 py-2 text-sm font-medium transition"
      >
        📞 Call Parent
      </button>

      <button
        onClick={() => approveLeave(request.id)}
        className="rounded-md bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 text-sm font-medium transition"
      >
        ✓ Accept
      </button>

      <button
        onClick={() => rejectLeave(request.id)}
        className="rounded-md bg-rose-600 hover:bg-rose-700 text-white px-4 py-2 text-sm font-medium transition"
      >
        ✕ Reject
      </button>

    </div>

  </div>
)}

            </div>

          ))}

        </div>

      )}

    </div>

  </RectorLayout1>
);
}
