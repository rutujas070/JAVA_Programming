import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import { api } from "../../../api";

export default function SNotifications() {
    const [items, setItems] = useState([]);
    const [msg, setMsg] = useState("");

    const load = async () => {
        try {
            setMsg("");

            const data = await api.get("/candidate/notifications");
            setItems(data);
        } catch (error) {
            console.error("Failed to load notifications:", error);
            setItems([]);
            setMsg(error?.message || "Failed to load notifications.");
        }
    };

    useEffect(() => {
        load();
    }, []);

    const read = async (id) => {
        try {
            await api.patch(`/candidate/notifications/${id}/read`);
            await load();
        } catch (error) {
            console.error("Failed to mark notification as read:", error);
            setMsg(error?.message || "Failed to mark notification as read.");
        }
    };

    return (
        <div className="student-page">
            <Header
                title="Notifications"
                description="Stay updated with applications, interviews and platform activity."
            />

            {msg && <p>{msg}</p>}

            <div className="student-list">
                {items.map((n) => (
                    <div className="student-card" key={n.id}>
                        <h3>{n.title}</h3>

                        <p>{n.message}</p>

                        <small>
                            {n.createdAt
                                ? new Date(n.createdAt).toLocaleString()
                                : ""}
                        </small>

                        {!n.readFlag && (
                            <button
                                className="student-outline-btn"
                                onClick={() => read(n.id)}
                            >
                                Mark read
                            </button>
                        )}
                    </div>
                ))}

                {!items.length && !msg && (
                    <div className="student-card">
                        <p>No notifications available.</p>
                    </div>
                )}
            </div>
        </div>
    );
}