// ===============================
// DOM ELEMENT SELECTION
// ===============================

// Main container that wraps all seat rows
const container = document.querySelector('.container');

// All seats that are NOT occupied (available seats only)
const seats = document.querySelectorAll(
  '.container .row .seat:not(.occupied)'
);

// Span that displays how many seats are selected
const count = document.getElementById('count');

// Span that displays the total price
const total = document.getElementById('total');

// Movie dropdown select element
let movieSelect = document.getElementById('movie');

// Current ticket price (converted from string to number using +)
let ticketPrice = +movieSelect.value;


// ===============================
// INITIALIZATION
// ===============================

// Load saved data from localStorage when page loads
populateUI();


// ===============================
// SAVE MOVIE DATA TO LOCAL STORAGE
// ===============================

function setMovieData(movieIndex, moviePrice) {
  // Store selected movie index
  localStorage.setItem('selectedMovieIndex', movieIndex);

  // Store selected movie price
  localStorage.setItem('selectedMoviePrice', moviePrice);
}


// ===============================
// UPDATE SELECTED SEATS + TOTAL
// ===============================

function updateSelectedCount() {
  // Get all seats that currently have the "selected" class
  let selectedSeats = document.querySelectorAll(
    '.container .row .seat.selected'
  );

  console.log('Selected seats', selectedSeats);

  // Convert NodeList to array and map each seat
  // to its index in the full seats list
  let seatsIndex = [...selectedSeats].map((seat) =>
    [...seats].indexOf(seat)
  );

  console.log('Selected seat index', seatsIndex);

  // Save selected seat indexes to localStorage
  localStorage.setItem('selectedSeats', JSON.stringify(seatsIndex));

  // Count how many seats are selected
  let selectedSeatsCount = selectedSeats.length;

  // Update the seat count display
  count.innerHTML = selectedSeatsCount;

  // Calculate and update the total price
  total.innerHTML = selectedSeatsCount * ticketPrice;
}


// ===============================
// RESTORE SAVED DATA FROM LOCAL STORAGE
// ===============================

function populateUI() {
  // Get saved selected seat indexes
  let selectedSeats = JSON.parse(
    localStorage.getItem('selectedSeats')
  );

  // If saved seats exist, reapply "selected" class
  if (selectedSeats !== null && selectedSeats.length > 0) {
    seats.forEach((seat, index) => {
      if (selectedSeats.indexOf(index) > -1) {
        seat.classList.add('selected');
      }
    });
  }

  // Get saved movie index
  let selectedMovieIndex = JSON.parse(
    localStorage.getItem('selectedMovieIndex')
  );

  console.log(typeof selectedMovieIndex);

  // If movie index exists, restore dropdown selection
  if (selectedMovieIndex != null) {
    movieSelect.selectedIndex = selectedMovieIndex;
  }
}


// ===============================
// EVENT LISTENERS
// ===============================

// When user changes the selected movie
movieSelect.addEventListener('change', (e) => {
  // Update ticket price based on selected movie
  ticketPrice = +e.target.value;

  console.log(
    'Movie Index and price is',
    e.target.selectedIndex,
    e.target.value
  );

  // Save selected movie data
  setMovieData(e.target.selectedIndex, e.target.value);

  // Recalculate seat count and total
  updateSelectedCount();
});


// When user clicks inside the seat container
container.addEventListener('click', (e) => {
  // Make sure clicked element is a seat and not occupied
  if (
    e.target.classList.contains('seat') &&
    !e.target.classList.contains('occupied')
  ) {
    // Toggle seat selection
    e.target.classList.toggle('selected');

    // Update seat count and total
    updateSelectedCount();
  }
});


// ===============================
// INITIAL TOTAL CALCULATION
// ===============================

// Run once at the end to make sure UI is synced
updateSelectedCount();