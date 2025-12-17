import { useState } from "react";
import './BookingForm.css';

function BookingForm({ availableTimes, dispatch, submitForm }) {
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split("T")[0],
    time: "",
    guests: 1,
    occasion: "Birthday",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
      ...(name === "date" ? { time: "" } : {}),
    }));

    if (name === "date") {
      dispatch({ type: "update_times", payload: value });
    }
  };

  const handleGuestsChange = (delta) => {
    setFormData(prev => ({
      ...prev,
      guests: Math.min(10, Math.max(1, prev.guests + delta))
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await submitForm(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="booking-form-wrapper" aria-label="Table Reservation Form">
      <fieldset className="booking-form">
        <legend>Reservation Details</legend>

        {/* Date Picker */}
        <label htmlFor="res-date">Choose date</label>
        <div className="custom-select">
          <input
            type="date"
            id="res-date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            min={new Date().toISOString().split("T")[0]}
            aria-label="Reservation Date"
            required
          />
        </div>

        {/* Time Picker */}
        <label htmlFor="res-time">Choose time</label>
        <div className="custom-select">
          <select
            id="res-time"
            name="time"
            value={formData.time}
            onChange={handleChange}
            aria-label="Reservation Time"
            required
          >
            <option value="">Select time</option>
            {availableTimes.map(time => (
              <option key={time} value={time}>{time}</option>
            ))}
          </select>
        </div>

        {/* Number of Guests */}
        <label htmlFor="guests">Number of guests</label>
        <div className="custom-number">
          <button type="button" onClick={() => handleGuestsChange(-1)} aria-label="Decrease Guests">-</button>
          <input
            type="number"
            id="guests"
            name="guests"
            value={formData.guests}
            readOnly
            aria-label="Number of Guests"
          />
          <button type="button" onClick={() => handleGuestsChange(1)} aria-label="Increase Guests">+</button>
        </div>

        {/* Occasion Picker */}
        <label htmlFor="occasion">Occasion</label>
        <div className="custom-select">
          <select
            id="occasion"
            name="occasion"
            value={formData.occasion}
            onChange={handleChange}
            aria-label="Occasion"
          >
            <option value="">Select Occasion</option>
            <option>Birthday</option>
            <option>Anniversary</option>
            <option>Casual Dinner</option>
            <option>Business Meeting</option>
          </select>
        </div>

        {/* Submit Button */}
        <button type="submit" aria-label="Submit Reservation">Submit Reservation</button>
      </fieldset>
    </form>
  );
}

export default BookingForm;

