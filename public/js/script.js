let isPlaying = false;

const titles = [
    "Trending songs",
    "Popular artists",
    "Popular albums and singles",
    "Top radio",
    "Featured Charts",
    "India's Best"
];

// 2D array: each sub-array contains artists for that section
const artistsBySection = [
    [
        { name: "Maand", description: "Artist", imgSrc: "https://i.scdn.co/image/ab67616d00001e02931b61b7382db17ed15e75fc" },
        { name: "Shreya Ghoshal", description: "Artist", imgSrc: "path/to/shreya.jpg" },
        { name: "Arijit Singh", description: "Artist", imgSrc: "path/to/arijit.jpg" },
        { name: "Shreya Ghoshal", description: "Artist", imgSrc: "path/to/shreya.jpg" },
        { name: "Arijit Singh", description: "Artist", imgSrc: "path/to/arijit.jpg" },
        { name: "Shreya Ghoshal", description: "Artist", imgSrc: "path/to/shreya.jpg" }
    ],
    [
        { name: "Pritam", description: "Artist", imgSrc: "path/to/pritam.jpg" },
        { name: "A.R Rahman", description: "Artist", imgSrc: "path/to/arrahman.jpg" },
        { name: "Pritam", description: "Artist", imgSrc: "path/to/pritam.jpg" },
        { name: "A.R Rahman", description: "Artist", imgSrc: "path/to/arrahman.jpg" },
        { name: "Pritam", description: "Artist", imgSrc: "path/to/pritam.jpg" },
        { name: "A.R Rahman", description: "Artist", imgSrc: "path/to/arrahman.jpg" },
    ],
    [
        { name: "Neha Kakkar", description: "Artist", imgSrc: "path/to/neha.jpg" },
        { name: "Tony Kakkar", description: "Artist", imgSrc: "path/to/tony.jpg" },
        { name: "Neha Kakkar", description: "Artist", imgSrc: "path/to/neha.jpg" },
        { name: "Tony Kakkar", description: "Artist", imgSrc: "path/to/tony.jpg" },
        { name: "Neha Kakkar", description: "Artist", imgSrc: "path/to/neha.jpg" },
        { name: "Tony Kakkar", description: "Artist", imgSrc: "path/to/tony.jpg" },
    ],
    [
        { name: "Atif Aslam", description: "Artist", imgSrc: "path/to/atif.jpg" },
        { name: "KK", description: "Artist", imgSrc: "path/to/kk.jpg" },
        { name: "Atif Aslam", description: "Artist", imgSrc: "path/to/atif.jpg" },
        { name: "KK", description: "Artist", imgSrc: "path/to/kk.jpg" },
        { name: "Atif Aslam", description: "Artist", imgSrc: "path/to/atif.jpg" },
        { name: "KK", description: "Artist", imgSrc: "path/to/kk.jpg" },
    ],
    [
        { name: "Badshah", description: "Artist", imgSrc: "path/to/badshah.jpg" },
        { name: "Raftaar", description: "Artist", imgSrc: "path/to/raftaar.jpg" },
        { name: "Badshah", description: "Artist", imgSrc: "path/to/badshah.jpg" },
        { name: "Raftaar", description: "Artist", imgSrc: "path/to/raftaar.jpg" },
        { name: "Badshah", description: "Artist", imgSrc: "path/to/badshah.jpg" },
        { name: "Raftaar", description: "Artist", imgSrc: "path/to/raftaar.jpg" },
    ],
    [
        { name: "Udit Narayan", description: "Artist", imgSrc: "path/to/udit.jpg" },
        { name: "Alka Yagnik", description: "Artist", imgSrc: "path/to/alka.jpg" },
        { name: "Udit Narayan", description: "Artist", imgSrc: "path/to/udit.jpg" },
        { name: "Alka Yagnik", description: "Artist", imgSrc: "path/to/alka.jpg" },
        { name: "Udit Narayan", description: "Artist", imgSrc: "path/to/udit.jpg" },
        { name: "Alka Yagnik", description: "Artist", imgSrc: "path/to/alka.jpg" },
    ]
];

function createMainArtistSection(artistsList, titles) {
    const albumSections = document.querySelectorAll(".album");

    albumSections.forEach((album, index) => {
        const title = titles[index] || "Music Section";
        const layoutType = album.dataset.layout || "circle";
        const artists = artistsList[index] || [];

        const txtDiv = document.createElement('div');
        txtDiv.classList.add('first-main-txt');

        const titleSpan = document.createElement('span');
        titleSpan.textContent = title;

        const showAllSpan = document.createElement('span');
        showAllSpan.textContent = 'Show all';

        txtDiv.appendChild(titleSpan);
        txtDiv.appendChild(showAllSpan);

        const mainContainer = document.createElement('div');
        mainContainer.classList.add('first-main-img');

        artists.forEach((artist, i) => {
            const artistDiv = document.createElement('div');
            artistDiv.classList.add('main-imgs');

            const playButton = document.createElement('div');
            playButton.classList.add("play");
            playButton.innerHTML = "<span>▶</span>";

            playButton.addEventListener("click", () => {
                isPlaying = !isPlaying;
                playButton.innerHTML = isPlaying
                    ? "<i class='fa-solid fa-pause'></i>"
                    : "<span>▶</span>";
            });

            const shapeDiv = document.createElement('div');
            shapeDiv.classList.add(layoutType, `${layoutType}-${i + 1}`);

            const artistImg = document.createElement('img');
            artistImg.src = artist.imgSrc;
            artistImg.alt = artist.name;
            artistImg.classList.add('artist-image');

            shapeDiv.appendChild(artistImg);
            artistDiv.appendChild(playButton);
            artistDiv.appendChild(shapeDiv);

            const artistText = document.createElement('div');
            artistText.classList.add('circle-txt');
            artistText.innerHTML = `
                <span>${artist.name}</span>
                <span>${artist.description}</span>
            `;
            artistDiv.appendChild(artistText);

            mainContainer.appendChild(artistDiv);
        });

        album.appendChild(txtDiv);
        album.appendChild(mainContainer);
    });
}

createMainArtistSection(artistsBySection, titles);
