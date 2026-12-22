// CineBook - simple JavaScript movie booking demo

const movies = [
  {id:1,title:"Pushpa 2: The Rule",genre:"Action",language:"Telugu",duration:"3h 20m",rating:"8.2",poster:"https://image.tmdb.org/t/p/w500/1G9v3k4c6K7J8b9D0e1F2a3B4c5.jpg"},
  {id:2,title:"Kalki 2898 AD",genre:"Sci-Fi",language:"Telugu",duration:"3h 1m",rating:"8.0",poster:"https://image.tmdb.org/t/p/w500/8b8R8l88Qje9dn9OE8PY05Nxl1X.jpg"},
  {id:3,title:"Devara: Part 1",genre:"Action",language:"Telugu",duration:"2h 58m",rating:"7.1",poster:"https://image.tmdb.org/t/p/w500/3k9f3w7e8j4m2b1a0c6d5e4f3g2h.jpg"},
  {id:4,title:"Salaar: Part 1",genre:"Action",language:"Telugu",duration:"2h 55m",rating:"6.6",poster:"https://image.tmdb.org/t/p/w500/2f9x3w7e8j4m2b1a0c6d5e4f3g2h.jpg"},
  {id:5,title:"RRR",genre:"Action",language:"Telugu",duration:"3h 7m",rating:"7.8",poster:"https://image.tmdb.org/t/p/w500/6U9CPeD8ob.jpg"},
  {id:6,title:"Baahubali 2",genre:"Drama",language:"Telugu",duration:"2h 47m",rating:"8.2",poster:"https://image.tmdb.org/t/p/w500/21sC2assImQIYC.jpg"},
  {id:7,title:"Avatar: The Way of Water",genre:"Sci-Fi",language:"English",duration:"3h 12m",rating:"7.6",poster:"https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg"},
  {id:8,title:"Avengers: Endgame",genre:"Adventure",language:"English",duration:"3h 1m",rating:"8.4",poster:"https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg"}
];

const upcomingMovies = [
  {title:"Fantastic Four: First Steps",date:"Coming Soon",genre:"Adventure",poster:"https://image.tmdb.org/t/p/w500/8eif2B7Qy3x7b6k7h4s7Y5f7x1.jpg"},
  {title:"Avatar: Fire and Ash",date:"Coming Soon",genre:"Sci-Fi",poster:"https://image.tmdb.org/t/p/w500/b8K8Q8f8k8Q8f8k8Q8f8k8Q8f8.jpg"},
  {title:"The Batman Part II",date:"Coming Soon",genre:"Action",poster:"https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg"},
  {title:"Project Hail Mary",date:"Coming Soon",genre:"Sci-Fi",poster:"https://image.tmdb.org/t/p/w500/placeholder-project-hail-mary.jpg"}
];

const times = ["10:00 AM","1:00 PM","4:00 PM","7:00 PM","10:00 PM"];
const seatPrices = {silver:150,gold:200,platinum:250};
let selectedMovie = null;
let selectedTime = "";
let selectedSeats = [];
let lastConfirmedBooking = null;
let bookingModal, confirmationModal, loginModal;

const movieGrid = document.getElementById("movieGrid");
const genreFilter = document.getElementById("genreFilter");
const languageFilter = document.getElementById("languageFilter");
const searchInput = document.getElementById("movieSearch");
const seatMap = document.getElementById("seatMap");

document.addEventListener("DOMContentLoaded", function () {
  bookingModal = new bootstrap.Modal(document.getElementById("bookingModal"));
  confirmationModal = new bootstrap.Modal(document.getElementById("confirmationModal"));
  loginModal = new bootstrap.Modal(document.getElementById("loginModal"));
  document.getElementById("year").textContent = new Date().getFullYear();
  setMinimumDate();
  fillFilters();
  displayMovies(movies);
  displayUpcoming();
  displayBookings();
  createSeatMap();
  createShowTimes();
  addEventListeners();
});

function setMinimumDate() {
  const today = new Date();
  const localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().split("T")[0];
  const dateInput = document.getElementById("dateSelect");
  dateInput.min = localDate;
  dateInput.value = localDate;
}

function fillFilters() {
  const genres = [...new Set(movies.map(movie => movie.genre))];
  const languages = [...new Set(movies.map(movie => movie.language))];
  genres.forEach(genre => genreFilter.add(new Option(genre, genre)));
  languages.forEach(language => languageFilter.add(new Option(language, language)));
}

function displayMovies(list) {
  movieGrid.innerHTML = "";
  document.getElementById("noMovies").classList.toggle("d-none", list.length !== 0);
  list.forEach(movie => {
    const card = document.createElement("article");
    card.className = "movie-card";
    card.innerHTML = `
      <div class="poster-wrap">
        <img src="${movie.poster}" alt="${movie.title} movie poster" loading="lazy"
             onerror="this.onerror=null;this.src='https://placehold.co/500x750/171412/d9ad61?text=Movie+Poster';">
        <span class="rating-pill">★ ${movie.rating}</span>
      </div>
      <div class="movie-info">
        <h3>${movie.title}</h3>
        <div class="movie-meta"><span>${movie.genre}</span><span>${movie.language}</span><span>${movie.duration}</span></div>
        <button class="btn btn-gold book-button" data-movie-id="${movie.id}">Book Tickets</button>
      </div>`;
    movieGrid.appendChild(card);
  });
}

function filterMovies() {
  const searchText = searchInput.value.toLowerCase().trim();
  const genre = genreFilter.value;
  const language = languageFilter.value;
  const filtered = movies.filter(movie => {
    const matchesText = movie.title.toLowerCase().includes(searchText);
    const matchesGenre = genre === "all" || movie.genre === genre;
    const matchesLanguage = language === "all" || movie.language === language;
    return matchesText && matchesGenre && matchesLanguage;
  });
  displayMovies(filtered);
}

function displayUpcoming() {
  const grid = document.getElementById("upcomingGrid");
  grid.innerHTML = "";
  upcomingMovies.forEach(movie => {
    const card = document.createElement("article");
    card.className = "upcoming-card";
    card.innerHTML = `
      <img src="${movie.poster}" alt="${movie.title} poster" loading="lazy"
           onerror="this.onerror=null;this.src='https://placehold.co/500x750/171412/d9ad61?text=Coming+Soon';">
      <div class="upcoming-info"><span class="coming-label">COMING SOON</span><h3>${movie.title}</h3><p>${movie.genre} · ${movie.date}</p></div>`;
    grid.appendChild(card);
  });
}

function createShowTimes() {
  const container = document.getElementById("showTimes");
  container.innerHTML = "";
  times.forEach(time => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "time-btn";
    button.textContent = time;
    button.addEventListener("click", function () {
      selectedTime = time;
      document.querySelectorAll(".time-btn").forEach(item => item.classList.remove("active"));
      button.classList.add("active");
      updateSummary();
    });
    container.appendChild(button);
  });
}

function openBooking(movieId) {
  selectedMovie = movies.find(movie => movie.id === Number(movieId));
  selectedTime = "";
  selectedSeats = [];
  document.getElementById("modalMovieTitle").textContent = selectedMovie.title;
  document.getElementById("modalPoster").src = selectedMovie.poster;
  document.getElementById("modalPoster").alt = selectedMovie.title + " poster";
  document.getElementById("modalMovieInfo").textContent = `${selectedMovie.genre} · ${selectedMovie.language} · ${selectedMovie.duration} · ★ ${selectedMovie.rating}`;
  document.getElementById("theatreSelect").value = "";
  setMinimumDate();
  document.querySelectorAll(".time-btn").forEach(item => item.classList.remove("active"));
  createSeatMap();
  updateSummary();
  bookingModal.show();
}

function createSeatMap() {
  seatMap.innerHTML = "";
  const rows = ["A","B","C","D","E","F"];
  const bookedSeats = ["A4","A5","B2","B8","C6","D3","D9","E5","F1"];
  rows.forEach((row, rowIndex) => {
    const rowElement = document.createElement("div");
    rowElement.className = "seat-row";
    const label = document.createElement("span");
    label.className = "row-label";
    label.textContent = row;
    rowElement.appendChild(label);
    for (let number = 1; number <= 10; number++) {
      const seatId = row + number;
      const seat = document.createElement("button");
      seat.type = "button";
      seat.className = "seat";
      seat.textContent = number;
      seat.dataset.seat = seatId;
      seat.dataset.priceType = rowIndex < 2 ? "platinum" : rowIndex < 4 ? "gold" : "silver";
      seat.title = `${seatId} - ${seat.dataset.priceType} ₹${seatPrices[seat.dataset.priceType]}`;
      if (number === 5) {
        const gap = document.createElement("span");
        gap.className = "seat-gap";
        rowElement.appendChild(gap);
      }
      if (bookedSeats.includes(seatId)) {
        seat.classList.add("booked");
        seat.disabled = true;
        seat.setAttribute("aria-label", seatId + " booked");
      } else {
        seat.classList.add(seat.dataset.priceType);
        seat.setAttribute("aria-label", seatId + " available");
        seat.addEventListener("click", function () {
          toggleSeat(seatId, seat);
        });
      }
      rowElement.appendChild(seat);
    }
    seatMap.appendChild(rowElement);
  });
}

function toggleSeat(seatId, seatElement) {
  if (selectedSeats.includes(seatId)) {
    selectedSeats = selectedSeats.filter(seat => seat !== seatId);
    seatElement.classList.remove("selected");
  } else {
    selectedSeats.push(seatId);
    seatElement.classList.add("selected");
  }
  updateSummary();
}

function getSeatPrice(seatId) {
  const row = seatId.charAt(0);
  if (row === "A" || row === "B") return seatPrices.platinum;
  if (row === "C" || row === "D") return seatPrices.gold;
  return seatPrices.silver;
}

function calculateTicketPrice() {
  return selectedSeats.reduce((total, seat) => total + getSeatPrice(seat), 0);
}

function updateSummary() {
  if (!selectedMovie) return;
  const theatre = document.getElementById("theatreSelect").value || "—";
  const dateValue = document.getElementById("dateSelect").value;
  const formattedDate = dateValue ? new Date(dateValue + "T00:00:00").toLocaleDateString("en-IN",{day:"2-digit",month:"short",year:"numeric"}) : "—";
  const ticketTotal = calculateTicketPrice();
  const fee = selectedSeats.length > 0 ? 30 : 0;
  document.getElementById("summaryMovie").textContent = selectedMovie.title;
  document.getElementById("summaryTheatre").textContent = theatre;
  document.getElementById("summaryDateTime").textContent = selectedTime ? `${formattedDate} · ${selectedTime}` : formattedDate;
  document.getElementById("summarySeats").textContent = selectedSeats.length ? selectedSeats.slice().sort().join(", ") : "None selected";
  document.getElementById("summaryCount").textContent = selectedSeats.length;
  document.getElementById("ticketPrice").textContent = formatMoney(ticketTotal);
  document.getElementById("convenienceFee").textContent = formatMoney(fee);
  document.getElementById("totalPrice").textContent = formatMoney(ticketTotal + fee);
}

function formatMoney(amount) {
  return "₹" + amount.toLocaleString("en-IN");
}

function confirmBooking() {
  const theatre = document.getElementById("theatreSelect").value;
  const date = document.getElementById("dateSelect").value;
  if (!selectedMovie || !theatre || !date || !selectedTime || selectedSeats.length === 0) {
    showToast("Please choose a theatre, date, showtime and at least one seat.");
    return;
  }
  const ticketPrice = calculateTicketPrice();
  const fee = 30;
  const booking = {
    id: "CB" + Date.now().toString().slice(-8),
    movie: selectedMovie.title,
    poster: selectedMovie.poster,
    theatre: theatre,
    date: date,
    time: selectedTime,
    seats: selectedSeats.slice().sort(),
    count: selectedSeats.length,
    ticketPrice: ticketPrice,
    fee: fee,
    total: ticketPrice + fee,
    createdAt: new Date().toISOString()
  };
  const bookings = getBookings();
  bookings.unshift(booking);
  localStorage.setItem("cinebookBookings", JSON.stringify(bookings));
  lastConfirmedBooking = booking;
  showConfirmation(booking);
  displayBookings();
  bookingModal.hide();
}

function showConfirmation(booking) {
  const dateText = new Date(booking.date + "T00:00:00").toLocaleDateString("en-IN",{day:"2-digit",month:"short",year:"numeric"});
  document.getElementById("confirmedTicket").innerHTML = `
    <div class="ticket-line"><span>Booking ID</span><strong>${booking.id}</strong></div>
    <div class="ticket-line"><span>Movie</span><strong>${booking.movie}</strong></div>
    <div class="ticket-line"><span>Theatre</span><strong>${booking.theatre}</strong></div>
    <div class="ticket-line"><span>Show</span><strong>${dateText} · ${booking.time}</strong></div>
    <div class="ticket-line"><span>Seats</span><strong>${booking.seats.join(", ")}</strong></div>
    <div class="ticket-line"><span>Total paid</span><strong>${formatMoney(booking.total)}</strong></div>`;
  confirmationModal.show();
}

function getBookings() {
  try {
    return JSON.parse(localStorage.getItem("cinebookBookings")) || [];
  } catch (error) {
    return [];
  }
}

function displayBookings() {
  const container = document.getElementById("bookingHistory");
  const bookings = getBookings();
  container.innerHTML = "";
  if (bookings.length === 0) {
    container.innerHTML = `<div class="empty-bookings"><strong>No bookings yet</strong>Your confirmed demo tickets will appear here.</div>`;
    return;
  }
  bookings.forEach(booking => {
    const dateText = new Date(booking.date + "T00:00:00").toLocaleDateString("en-IN",{day:"2-digit",month:"short",year:"numeric"});
    const card = document.createElement("article");
    card.className = "history-card";
    card.innerHTML = `
      <div><p class="history-id">${booking.id}</p><h3>${booking.movie}</h3>
      <p>${booking.theatre} · ${dateText} · ${booking.time}</p><p class="mt-1">Seats: ${booking.seats.join(", ")} · ${booking.count} ticket(s)</p></div>
      <div class="history-price">${formatMoney(booking.total)}</div>`;
    container.appendChild(card);
  });
}

function showToast(message) {
  const toast = document.getElementById("toastMessage");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 3200);
}

function addEventListeners() {
  searchInput.addEventListener("input", filterMovies);
  genreFilter.addEventListener("change", filterMovies);
  languageFilter.addEventListener("change", filterMovies);
  document.getElementById("clearFilters").addEventListener("click", function () {
    searchInput.value = "";
    genreFilter.value = "all";
    languageFilter.value = "all";
    filterMovies();
  });
  movieGrid.addEventListener("click", function (event) {
    const button = event.target.closest(".book-button");
    if (button) openBooking(button.dataset.movieId);
  });
  document.getElementById("theatreSelect").addEventListener("change", updateSummary);
  document.getElementById("dateSelect").addEventListener("change", updateSummary);
  document.getElementById("confirmBooking").addEventListener("click", confirmBooking);
  document.getElementById("printTicket").addEventListener("click", function () {
    if (lastConfirmedBooking) window.print();
  });
  document.getElementById("loginButton").addEventListener("click", () => loginModal.show());
  document.getElementById("loginForm").addEventListener("submit", function (event) {
    event.preventDefault();
    showToast("Demo sign-in only. No account was created.");
    loginModal.hide();
    this.reset();
  });
}
