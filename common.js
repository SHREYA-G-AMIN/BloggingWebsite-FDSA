// Show modal when Sign Up button is clicked
document.getElementById('signUpBtn').addEventListener('click', () => {
  document.getElementById('signUpModal').style.display = 'block';
});

// Hide modal when close icon is clicked
document.getElementById('closeSignUp').addEventListener('click', () => {
  document.getElementById('signUpModal').style.display = 'none';
});

// Hide modal when clicking outside the modal content
window.addEventListener('click', (e) => {
  const modal = document.getElementById('signUpModal');
  if (e.target === modal) {
    modal.style.display = 'none';
  }
});
const signInBtn = document.getElementById('signInBtn');
const signInModal = document.getElementById('signInModal');
const closeSignIn = document.getElementById('closeSignIn');
const switchToSignUp = document.getElementById('switchToSignUp');

signInBtn.addEventListener('click', () => {
  signInModal.style.display = 'block';
});

closeSignIn.addEventListener('click', () => {
  signInModal.style.display = 'none';
});

switchToSignUp.addEventListener('click', (e) => {
  e.preventDefault();
  signInModal.style.display = 'none';
  document.getElementById('signUpModal').style.display = 'block';
});
const createPostBtn = document.getElementById('createPostBtn');
const createPostModal = document.getElementById('createPostModal');
const closeCreatePost = document.getElementById('closeCreatePost');

createPostBtn.addEventListener('click', () => {
  createPostModal.style.display = 'block';
});

closeCreatePost.addEventListener('click', () => {
  createPostModal.style.display = 'none';
});

window.addEventListener('click', (e) => {
  if (e.target === createPostModal) {
    createPostModal.style.display = 'none';
  }
});


