import { useState, useEffect } from "react";
import { GuestList } from "./components/GuestList";

// console.log("I am here");

// const getData = async () => {
//   try {
//     const result = await fetch(
//       "https://fsa-crud-2aa9294fe819.herokuapp.com/api/2507-nvila/guests"
//     );
//     const data = await result.json();
//     console.log(data.data);
//   } catch (error) {
//     console.log(error);
//   }
// };
export default function App() {
  return (
    <>
      <main>
        <GuestList />
      </main>
    </>
  );
}
