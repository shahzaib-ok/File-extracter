const fileInput = document.getElementById("fileInput");
const extractBtn = document.getElementById("extractBtn");
const filesList = document.getElementById("filesList");
const filterName = document.getElementById("filterName");
const filterType = document.getElementById("filterType");
const clearStorage = document.getElementById("clearStorage");

function getFileTypeCategory(type) {
    if (type.startsWith("image/")) return "image";
    if (type.startsWith("video/")) return "video";
    if (type.startsWith("audio/")) return "audio";
    if (type.startsWith("text/")) return "text";
    if (type.startsWith("application/")) return "application";
    return "other";
}

function saveFilesToStorage(files) {
    let saved = JSON.parse(localStorage.getItem("savedFiles") || "[]");
    saved = saved.concat(files);
    localStorage.setItem("savedFiles", JSON.stringify(saved));
}

function getSavedFiles() {
    return JSON.parse(localStorage.getItem("savedFiles") || "[]");
}

function renderFiles() {
    const nameFilter = filterName.value.toLowerCase();
    const typeFilter = filterType.value;
    let files = getSavedFiles();
    filesList.innerHTML = "";
    files = files.filter(f =>
        (!nameFilter || f.name.toLowerCase().includes(nameFilter)) &&
        (!typeFilter || getFileTypeCategory(f.type) === typeFilter)
    );
    if (files.length === 0) {
        filesList.innerHTML = '<li class="file-item">No files found.</li>';
        return;
    }
    files.forEach((file, idx) => {
        const li = document.createElement("li");
        li.className = "file-item";
        li.innerHTML = `
            <div class="file-info">
                <span><strong>Name:</strong> ${file.name}</span>
                <span><strong>Type:</strong> ${file.type}</span>
                <span><strong>Size:</strong> ${(file.size/1024).toFixed(2)} KB</span>
            </div>
            <button class="delete-btn" data-idx="${idx}">Delete</button>
        `;
        filesList.appendChild(li);
    });
}

function extractFileName() {
    if (!fileInput.files.length) return;
    const filesArr = Array.from(fileInput.files).map(f => ({
        name: f.name,
        type: f.type,
        size: f.size
    }));
    saveFilesToStorage(filesArr);
    renderFiles();
    fileInput.value = "";
}

extractBtn.addEventListener("click", extractFileName);

filesList.addEventListener("click", function(e) {
    if (e.target.classList.contains("delete-btn")) {
        const idx = +e.target.getAttribute("data-idx");
        let files = getSavedFiles();
        files.splice(idx, 1);
        localStorage.setItem("savedFiles", JSON.stringify(files));
        renderFiles();
    }
});

filterName.addEventListener("input", renderFiles);
filterType.addEventListener("change", renderFiles);

clearStorage.addEventListener("click", function() {
    localStorage.removeItem("savedFiles");
    renderFiles();
});

window.addEventListener("DOMContentLoaded", renderFiles);
