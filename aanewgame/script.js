function openApp(id) {
    const win = document.getElementById(id + '-window');
    if (win) {
        win.classList.add('show');
        win.classList.remove('hidden');
    }
}

function closeApp(id) {
    const win = document.getElementById(id + '-window');
    if (win) {
        win.classList.remove('show');
        win.classList.add('hidden');
    }
}