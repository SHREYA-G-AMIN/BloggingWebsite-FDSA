// postslist.js - JavaScript for posts list page

document.addEventListener('DOMContentLoaded', () => {
  let postToDelete = null;

  // Add event listeners for delete icons
  document.querySelectorAll('.delete-icon').forEach(icon => {
    icon.addEventListener('click', (e) => {
      console.log('Delete icon clicked');
      postToDelete = e.target.closest('.post-card');
      document.getElementById('deleteModal').style.display = 'block';
    });
  });

  // Add event listeners for more icons
  document.querySelectorAll('.more-icon').forEach(icon => {
    icon.addEventListener('click', (e) => {
      // Redirect to the post page
      window.location.href = 'post.html';
    });
  });

  // Auth buttons
  document.getElementById('signUpBtn').addEventListener('click', () => {
    document.getElementById('signUpModal').style.display = 'block';
  });

  document.getElementById('signInBtn').addEventListener('click', () => {
    // For now, alert. You can add sign in modal or redirect.
    alert('Sign In functionality - redirect to sign in page or show modal');
  });

  // Modal buttons
  document.getElementById('confirmDelete').addEventListener('click', () => {
    if (postToDelete) {
      postToDelete.remove();
      postToDelete = null;
    }
    document.getElementById('deleteModal').style.display = 'none';
  });

  document.getElementById('cancelDelete').addEventListener('click', () => {
    postToDelete = null;
    document.getElementById('deleteModal').style.display = 'none';
  });

  // Sign up modal close
  document.getElementById('closeSignUp').addEventListener('click', () => {
    document.getElementById('signUpModal').style.display = 'none';
  });

  // Close modal when clicking outside
  window.addEventListener('click', (e) => {
    const deleteModal = document.getElementById('deleteModal');
    const signUpModal = document.getElementById('signUpModal');
    if (e.target === deleteModal) {
      deleteModal.style.display = 'none';
      postToDelete = null;
    }
    if (e.target === signUpModal) {
      signUpModal.style.display = 'none';
    }
  });
});
