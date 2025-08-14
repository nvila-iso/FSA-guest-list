import React from "react";
// import { GuestListTable } from "./GuestListTable";

export const GuestDetails = ({ guest, setSelectedGuest }) => {
  if (!guest) {
    return (
      <div className="details-container">
        <p>
          <strong>Select a guest to see more details.</strong>
        </p>
      </div>
    );
  }

  const closeButton = () => {
    setSelectedGuest(null);
  };

  return (
    <div className="details-container">
      <p>
        <strong>Guest Details:</strong>
      </p>
      <p>
        <strong>Name:</strong> <em>{guest.name}</em> | <strong>Phone:</strong>
        <em>{guest.phone}</em> | <strong>Email: </strong> <em>{guest.email}</em>
      </p>
      <p>
        <strong>Bio:</strong> <em>{guest.bio}</em> | <strong>Job: </strong>{" "}
        <em>{guest.job}</em>
      </p>
      <button onClick={closeButton}>Close Details</button>
    </div>
  );
};
