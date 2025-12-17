import BookingForm from '../components/BookingForm';

function Bookingpage({ availableTimes, dispatch, submitForm }) {
  return (
    <section className="booking-page">
      <h1>Reserve a Table</h1>
      <BookingForm
        availableTimes={availableTimes}
        dispatch={dispatch}
        submitForm={submitForm}/>
    </section>
  );
}
export default Bookingpage;