import { useState } from "react";
import { GuestDetails } from "./GuestDetails";
import { GetDataHooks } from "../hooks/GetDataHooks";

export const GuestListTable = () => {
  const [selectedGuest, setSelectedGuest] = useState(null);
  const { isLoading, guests } = GetDataHooks(
    "https://fsa-crud-2aa9294fe819.herokuapp.com/api/2507-nvila/guests"
  );

  console.log(isLoading);
  console.log(guests);
  return (
    <div className="guest-table">
      <table>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Phone</th>
        </tr>
        {guests.map((guest, index) => (
          <tr
            key={index}
            className="guest"
            onClick={() => setSelectedGuest(guest)}
          >
            <td>{guest.name}</td>
            <td>{guest.email}</td>
            <td>{guest.phone}</td>
          </tr>
        ))}
      </table>
      <GuestDetails guest={selectedGuest} setSelectedGuest={setSelectedGuest}/>
    </div>
  );
};
