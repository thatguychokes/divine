const books = [
  { title: "The Enchanted Forest", author: "L. Willow", category: "fiction", img: "undefined (11).jpeg" },
  { title: "Moonlight Adventures", author: "A. Starling", category: "fiction", img: "undefined (12).jpeg" },
  { title: "Whispering Shadows", author: "C. Night", category: "fiction", img: "undefined (13).jpeg" },
  { title: "The Secret Garden Tales", author: "H. Bloom", category: "fiction", img: "https://images.unsplash.com/photo-1523413651479-597eb2da0ad6?auto=format&fit=crop&w=500&q=80" },
  { title: "Legends of the Forgotten", author: "M. Frost", category: "fiction", img: "https://images.unsplash.com/photo-1527515637461-ecb1a2c6cd4e?auto=format&fit=crop&w=500&q=80" },
  { title: "The Clockmaker’s Apprentice", author: "J. Time", category: "fiction", img: "https://images.unsplash.com/photo-1537432376769-00a44c1a1f0b?auto=format&fit=crop&w=500&q=80" },
  { title: "Voyage to Stardust", author: "S. Vega", category: "fiction", img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=500&q=80" },
  { title: "Mysteries of the Deep", author: "O. Mariner", category: "fiction", img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=500&q=80" },
  { title: "The Lantern Keeper", author: "E. Bright", category: "fiction", img: "https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?auto=format&fit=crop&w=500&q=80" },
  { title: "Dreamcatcher Chronicles", author: "N. Skye", category: "fiction", img: "https://images.unsplash.com/photo-1529366210982-0efbaf8b26e7?auto=format&fit=crop&w=500&q=80" },
  { title: "Whimsical Paths", author: "P. Meadow", category: "fiction", img: "https://images.unsplash.com/photo-1493244040629-496f6d136cc3?auto=format&fit=crop&w=500&q=80" },
  { title: "The Wandering Poet", author: "L. Lyric", category: "fiction", img: "https://images.unsplash.com/photo-1506765515384-028b60a970df?auto=format&fit=crop&w=500&q=80" },
  { title: "Chronicles of Ember", author: "R. Ash", category: "fiction", img: "https://images.unsplash.com/photo-1508898578281-774ac4893b5f?auto=format&fit=crop&w=500&q=80" },
  { title: "The Hidden Realm", author: "V. Vale", category: "fiction", img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=500&q=80" },
  { title: "Tales of the Silver Moon", author: "D. Luna", category: "fiction", img: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=500&q=80" },
  { title: "A Horror Show", author: "D. Chokes", category: "Horror", img: "horrorshow.jpg" }
];

const bookGrid = document.getElementById("bookGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

// Function to generate HTML filename from book title
function generateFileName(title) {
  return title.toLowerCase()
              .replace(/[^a-z0-9]+/g, '-') // replace spaces & special chars with "-"
              .replace(/^-|-$/g, '') + ".html"; // trim leading/trailing - and add .html
}

function displayBooks(filteredBooks) {
  bookGrid.innerHTML = "";

  filteredBooks.forEach(book => {
    const fileName = "books/" + generateFileName(book.title); // folder path included

    const card = document.createElement("div");
    card.className = "bg-white p-4 rounded-xl shadow-md hover:shadow-xl transition";
    card.innerHTML = `
      <img src="${book.img}" alt="${book.title}" class="rounded-lg w-full h-56 object-cover mb-4">
      <h3 class="text-xl font-bold mb-1">${book.title}</h3>
      <p class="text-gray-600 mb-1">by ${book.author}</p>
      <a href="${fileName}" class="inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-800">Read Now</a>
    `;
    bookGrid.appendChild(card);
  });
}

function filterBooks() {
  const searchText = searchInput.value.toLowerCase();
  const category = categoryFilter.value;

  const filtered = books.filter(book =>
    (category === "all" || book.category === category) &&
    (book.title.toLowerCase().includes(searchText) || book.author.toLowerCase().includes(searchText))
  );

  displayBooks(filtered);
}

searchInput.addEventListener("input", filterBooks);
categoryFilter.addEventListener("change", filterBooks);

// Display all books initially
displayBooks(books);
