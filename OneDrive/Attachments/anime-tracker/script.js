// Function to get the currently selected anime ID
function getCurrentAnimeId() {
  // Replace this with your app's logic to get selected anime ID
  return window.selectedAnimeId || null;
}

// Function to load comments for a given anime
async function loadComments(animeId) {
  try {
    const res = await fetch(`/api/animes/${animeId}/comments`);
    if (!res.ok) throw new Error('Failed to fetch comments');

    const data = await res.json();
    const commentsDiv = document.getElementById('commentsSection');
    commentsDiv.innerHTML = ''; // Clear old comments

    if (data.length === 0) {
      commentsDiv.innerHTML = '<p>No comments yet.</p>';
      return;
    }

    data.forEach(comment => {
      const div = document.createElement('div');
      div.classList.add('comment');
      div.innerHTML = `<strong>${comment.user}</strong>: ${comment.comment}`;
      commentsDiv.appendChild(div);
    });
  } catch (error) {
    alert('Error loading comments: ' + error.message);
  }
}

// Event listener for comment form submission
document.getElementById('commentForm').addEventListener('submit', async e => {
  e.preventDefault();

  const user = document.getElementById('username').value.trim();
  const comment = document.getElementById('commentText').value.trim();
  const animeId = getCurrentAnimeId();

  if (!animeId) {
    alert('Please select an anime first.');
    return;
  }

  if (!user || !comment) {
    alert('Please enter your name and comment.');
    return;
  }

  try {
    const res = await fetch(`/api/animes/${animeId}/comments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ user, comment })
    });

    if (res.ok) {
      // Clear input fields
      document.getElementById('username').value = '';
      document.getElementById('commentText').value = '';
      // Reload comments to show new comment
      loadComments(animeId);
    } else {
      alert('Failed to add comment');
    }
  } catch (error) {
    alert('Error submitting comment: ' + error.message);
  }
});

// Example: When page loads or anime is selected, set selectedAnimeId and load comments
window.selectedAnimeId = 1; // Set default anime ID here or dynamically from your UI
loadComments(window.selectedAnimeId);



