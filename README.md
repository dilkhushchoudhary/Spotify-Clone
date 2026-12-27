# Spotify Clone 🎵

A responsive, Spotify-inspired music player built using HTML, CSS,
and vanilla JavaScript. The application features dynamic album
generation, playlist switching, and interactive music playback.

## Features

- Dynamic album and playlist generation
- Automatic loading of songs from album folders
- Play and pause functionality
- Previous and next track controls
- Interactive seekbar
- Real-time playback duration and progress
- Volume control
- Dynamic album covers and descriptions
- Responsive layout with collapsible sidebar
- Custom dark theme and smooth hover animations

## Screenshots

### Home Page

![Home Page](screenshots/home.png)

### Music Playback and Playlist Switching

![Music Playback](screenshots/playback.png)

## Technologies Used

- **HTML5** – Website structure
- **CSS3** – Styling, Flexbox, animations and responsive design
- **JavaScript (ES6+)** – DOM manipulation and event handling
- **Fetch API** – Dynamic album and song retrieval
- **HTML Audio API** – Music playback and controls
- **JSON** – Album metadata management

## Project Structure

```text
Spotify-Clone/
├── index.html
├── style.css
├── utility.css
├── script.js
├── img/
├── screenshots/
└── songs/
    ├── chill/
    │   ├── info.json
    │   └── MP3 files
    └── workout/
        ├── info.json
        └── MP3 files
```

## Getting Started

1. Clone the repository:

   ```bash
   git clone https://github.com/dilkhushchoudhary/Spotify-Clone.git
   ```

2. Open the project folder in Visual Studio Code.
3. Install the Live Server extension.
4. Right-click `index.html` and select **Open with Live Server**.
5. Select an album and enjoy listening to music.

Note: The project currently requires a local server that supports
directory listings for dynamic album discovery.

## Key Learnings

Through this project, I gained practical experience in:

- DOM manipulation
- JavaScript event listeners
- Asynchronous programming using async/await
- Fetch API and JSON handling
- Dynamic HTML generation
- Audio playback and media events
- Responsive web design
- Git and GitHub version control

## Future Improvements

- Search functionality
- User authentication
- Custom playlist creation
- Backend and database integration
- Live deployment

## Disclaimer

This project is developed for educational purposes and web
development practice. It is not affiliated with Spotify.
All third-party trademarks and artwork belong to their respective
owners. Only assets permitted for public distribution should
be included in the repository.
