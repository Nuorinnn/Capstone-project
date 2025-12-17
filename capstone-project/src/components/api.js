function seededRandom(seed) {
  const m = 2**35 - 31;
  const a = 185852;
  let s = seed % m;
  return function () {
    return (s = s * a % m) / m;
  };
}

// Fetch available times for a given date
export function fetchAPI(date) {
  return new Promise((resolve) => {
    const booked = JSON.parse(localStorage.getItem('bookings') || '{}');
    let result = [];
    let random = seededRandom(date.getDate());

    for (let i = 17; i <= 23; i++) {
      if (random() < 0.5) {
        result.push(i + ':00');
      }
      if (random() < 0.5) {
        result.push(i + ':30');
      }
    }

// Remove already booked times for this date

    const dateKey = date.toISOString().split('T')[0];
    if (booked[dateKey]) {
      result = result.filter(time => !booked[dateKey].includes(time));
    }

    resolve(result);
  });
}

// Submit booking and save it to localStorage

export function submitAPI(formData) {
  return new Promise((resolve) => {
    const bookings = JSON.parse(localStorage.getItem('bookings') || '{}');
    const dateKey = formData.date;

    if (!bookings[dateKey]) {
      bookings[dateKey] = [];
    }

    // Prevent double booking
    if (bookings[dateKey].includes(formData.time)) {
      resolve(false); // already booked
    } else {
      bookings[dateKey].push(formData.time);
      localStorage.setItem('bookings', JSON.stringify(bookings));
      resolve(true);
    }
  });
}
