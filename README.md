# CineBook – Movie Ticket Booking Website

CineBook is a responsive, frontend-only movie ticket booking demonstration built with HTML5, CSS3, Bootstrap 5 and JavaScript.

## Features
- Dark cinema-inspired design with red and gold accents.
- Responsive navigation and movie grids.
- Search movies and filter by genre or language.
- Movie details, theatre, date and showtime selection.
- Interactive Silver, Gold and Platinum seat selection.
- Automatic ticket price and convenience fee calculation.
- Booking confirmation with a generated booking ID.
- Print-friendly ticket.
- Booking history stored in browser LocalStorage.
- Demo login form and user notifications.

## Technologies
- HTML5
- CSS3
- Bootstrap 5.3
- JavaScript (DOM manipulation and LocalStorage)

## Project structure
```text
CineBook/
├── index.html
├── style.css
├── app.js
├── images/
└── README.md
```

## Run in VS Code
1. Download or clone this project.
2. Open the `CineBook` folder in Visual Studio Code.
3. Install the **Live Server** extension if it is not already installed.
4. Right-click `index.html` and select **Open with Live Server**.
5. Your browser will open the CineBook website.

You can also open `index.html` directly in a browser. An internet connection is needed for Bootstrap, Google Fonts and the remote poster images.

## Publish on GitHub Pages
1. Sign in to GitHub and create a new public repository named `CineBook`.
2. Upload `index.html`, `style.css`, `app.js`, `README.md`, and the `images` folder.
3. Open the repository's **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)` folder, then click **Save**.
6. Wait for GitHub Pages to publish the site. Your website address will appear in the Pages section.

## Screenshots
Add your own screenshots after running the project:
- `screenshots/home.png`
- `screenshots/movies.png`
- `screenshots/seat-selection.png`
- `screenshots/my-bookings.png`

## Important demo note
This is a frontend learning project. It does not connect to a server, verify real seat availability, create real user accounts, or process real payments. Bookings are saved only in the current browser using LocalStorage. The sample seat availability is demonstration data and is not shared between users.

## Poster images
The demo loads movie poster artwork from TMDB image URLs. Replace any unavailable image URL with an image you are permitted to use. For a fully offline project, download permitted poster files into `images/` and update the `poster` paths in `app.js`.
