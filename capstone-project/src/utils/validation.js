export function validateBooking(data) {
const errors = {};

if (!data.name.trim()) {
errors.name = "Name is required";
}

if (!data.date) {
errors.date = "Date is required";
}

if (data.guests < 1 || data.guests > 10) {
errors.guests = "Guests must be between 1 and 10";
}

return errors;
}