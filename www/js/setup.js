// This script helps ensure the necessary directories exist
// Add this to your project's www/js folder and run it once on app initialization

function setupDirectories() {
    // List of directories that should exist
    const directories = [
        'img',
        'img/alphabet',
        'img/phrases',
        'video',
        'video/alphabet',
        'video/phrases'
    ];
    
    // Only runs in actual device, not in browser
    if (window.cordova) {
        console.log("Setting up directories...");
        
        // Get the application directory path (Android)
        window.resolveLocalFileSystemURL(cordova.file.applicationDirectory, function(dirEntry) {
            directories.forEach(function(dir) {
                createDirectory(dir);
            });
        }, handleError);
    }
}

function createDirectory(dirPath) {
    window.resolveLocalFileSystemURL(cordova.file.dataDirectory, function(dirEntry) {
        const folders = dirPath.split('/');
        createSubFolders(dirEntry, folders);
    }, handleError);
}

function createSubFolders(entry, folders) {
    if (folders.length === 0) return;
    
    entry.getDirectory(folders[0], { create: true }, function(dirEntry) {
        if (folders.length > 1) {
            createSubFolders(dirEntry, folders.slice(1));
        }
    }, handleError);
}

function handleError(error) {
    console.log("Error creating directories: " + error.code);
}

// Call this function when the app starts
document.addEventListener('deviceready', setupDirectories);