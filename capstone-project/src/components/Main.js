import { useState, useEffect } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import HomePage from "../pages/Homepage";
import BookingPage from "../pages/Bookingpage";
import ConfirmedBooking from "../pages/Confirmedbooking";
import { fetchAPI, submitAPI } from "./api.js";

//unit tests
export async function initializeTimes() {
  return await fetchAPI(new Date());
}

export async function updateTimes(state, action) {
  if (action.type === "update_times") {
    return await fetchAPI(new Date(action.payload));
  }
  return state;
}

function Main() {
  const [availableTimes, setAvailableTimes] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    async function loadTimes() {
      const times = await fetchAPI(new Date());
      setAvailableTimes(times);
    }
    loadTimes();
  }, []);

  const dispatch = async (action) => {
    const times = await updateTimes(availableTimes, action);
    setAvailableTimes(times);
  };

  const submitForm = async (formData) => {
    const success = await submitAPI(formData);
    if (success) {
      navigate("/booking/confirmed");
    } else {
      alert("Please choose another time, this time is no longer available.");
    }
  };

  return (
    <main aria-label="Main Content">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/booking"
          element={
            <BookingPage
              availableTimes={availableTimes}
              dispatch={dispatch}
              submitForm={submitForm}
            />
          }
        />
        <Route path="/booking/confirmed" element={<ConfirmedBooking />} />
      </Routes>
    </main>
  );
}
export default Main;