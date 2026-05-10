// Load comments from localStorage
let comments = JSON.parse(localStorage.getItem('driveComments')) || [];

// Display comments on page load
displayComments();

// Submit button event listener
document.getElementById('submitBtn').addEventListener('click', function() {
    const commentBox = document.getElementById('commentBox');
    const commentText = commentBox.value.trim();
    
    if (commentText === '') {
        alert('Please enter a comment or paste a link!');
        return;
    }
    
    // Create comment object
    const comment = {
        text: commentText,
        timestamp: new Date().toLocaleString()
    };
    
    // Add to comments array
    comments.unshift(comment);
    
    // Save to localStorage
    localStorage.setItem('driveComments', JSON.stringify(comments));
    
    // Clear the textarea
    commentBox.value = '';
    
    // Display updated comments
    displayComments();
});

// Function to display comments
function displayComments() {
    const commentsList = document.getElementById('commentsList');
    
    if (comments.length === 0) {
        commentsList.innerHTML = '<p class="no-comments">No comments yet. Be the first to comment!</p>';
        return;
    }
    
    commentsList.innerHTML = '';
    
    comments.forEach((comment, index) => {
        const commentDiv = document.createElement('div');
        commentDiv.className = 'comment-item';
        
        // Check if the comment contains a URL
        const urlRegex = /(https?:\/\/[^\s]+)/g;
        let commentHTML = comment.text;
        
        if (urlRegex.test(comment.text)) {
            commentHTML = comment.text.replace(urlRegex, function(url) {
                return `<a href="${url}" class="comment-link" target="_blank" rel="noopener noreferrer">${url}</a>`;
            });
        }
        
        commentDiv.innerHTML = `
            <div class="comment-text">${commentHTML}</div>
            <span class="comment-time">${comment.timestamp}</span>
        `;
        
        commentsList.appendChild(commentDiv);
    });
}

// Allow Enter key to submit (Ctrl+Enter for new line)
document.getElementById('commentBox').addEventListener('keydown', function(e) {
    if (e.key === 'Enter' && !e.ctrlKey && !e.shiftKey) {
        e.preventDefault();
        document.getElementById('submitBtn').click();
    }
});
