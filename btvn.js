let songs = JSON.parse(localStorage.getItem("songs")) || [];
let editId = null;

// ===== Render danh sách =====
function renderSongs(data = songs) {
    let table = document.getElementById("songTable");
    table.innerHTML = "";

    data.forEach(song => {
        table.innerHTML += `
            <tr>
                <td>${song.id}</td>
                <td>${song.title}</td>
                <td>${song.artist}</td>
                <td>
                    <button onclick="editSong(${song.id})">Sửa</button>
                    <button onclick="deleteSong(${song.id})">Xóa</button>
                </td>
            </tr>
        `;
    });
}

// ===== Lưu localStorage =====
function saveToLocal() {
    localStorage.setItem("songs", JSON.stringify(songs));
}

// ===== Reset form =====
function resetForm() {
    document.getElementById("title").value = "";
    document.getElementById("artist").value = "";
    document.getElementById("formTitle").innerText = "🎵 Thêm bài hát";
    document.getElementById("submitBtn").innerText = "Thêm";
    editId = null;
}

// ===== Thêm / Cập nhật =====
function handleSubmit() {
    let title = document.getElementById("title").value.trim();
    let artist = document.getElementById("artist").value.trim();

    // Validation
    if (!title || !artist) {
        alert("Không được để trống!");
        return;
    }

    // ===== THÊM =====
    if (editId === null) {
        let newSong = {
            id: songs.length > 0 ? songs[songs.length - 1].id + 1 : 1,
            title,
            artist
        };
        songs.push(newSong);
    } 
    // ===== CẬP NHẬT =====
    else {
        let index = songs.findIndex(song => song.id === editId);
        songs[index].title = title;
        songs[index].artist = artist;
    }

    saveToLocal();
    renderSongs();
    resetForm();
}

// ===== Xóa =====
function deleteSong(id) {
    let confirmDelete = confirm("Bạn có muốn xóa không?");
    if (!confirmDelete) return;

    songs = songs.filter(song => song.id !== id);
    saveToLocal();
    renderSongs();
}

// ===== Sửa =====
function editSong(id) {
    let song = songs.find(song => song.id === id);

    document.getElementById("title").value = song.title;
    document.getElementById("artist").value = song.artist;

    document.getElementById("formTitle").innerText = "✏️ Sửa bài hát";
    document.getElementById("submitBtn").innerText = "Cập nhật";

    editId = id;
}

// ===== Tìm kiếm =====
function searchSong() {
    let keyword = document.getElementById("search").value.toLowerCase();

    let filtered = songs.filter(song =>
        song.title.toLowerCase().includes(keyword)
    );

    renderSongs(filtered);
}

// ===== Load trang =====
window.onload = function () {
    renderSongs();
};