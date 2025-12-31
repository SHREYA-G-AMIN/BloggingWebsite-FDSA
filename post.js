const editBtn = document.getElementById('editBtn');
const postTitle = document.getElementById('postTitle');
const postText = document.getElementById('postText');

const backBtn = document.getElementById('backBtn');
backBtn.addEventListener('click', () => {
  window.location.href = 'postslist.html';
});

let isEditing = false;

editBtn.addEventListener('click', () => {
  if (!isEditing) {
    postTitle.contentEditable = true;
    postText.contentEditable = true;
    postTitle.style.border = '2px solid pink';
    postText.style.border = '2px solid pink';
    editBtn.innerHTML = 'Save <i class="fas fa-save"></i>';
    isEditing = true;
  } else {
    postTitle.contentEditable = false;
    postText.contentEditable = false;
    postTitle.style.border = 'none';
    postText.style.border = 'none';
    editBtn.innerHTML = 'Edit <i class="fas fa-edit"></i>';
    isEditing = false;
  }
});

// Like button logic
let likeCount = 0;
const likeBtn = document.getElementById('likeBtn');
const likeStatus = document.getElementById('likeStatus');

likeBtn.addEventListener('click', () => {
  likeCount++;
  likeBtn.innerHTML = '<i class="fas fa-thumbs-up"></i> Liked!';
  likeStatus.textContent = likeCount === 1
    ? '1 person likes this!'
    : `${likeCount} people like this!`;
});

// Comment logic
const commentInput = document.getElementById('commentInput');
const commentBtn = document.getElementById('commentBtn');
const allComments = document.getElementById('allComments');

commentBtn.addEventListener('click', () => {
  const commentText = commentInput.value.trim();
  if (commentText) {
    const commentDiv = document.createElement('div');
    commentDiv.className = 'comment';
    commentDiv.textContent = commentText;
    allComments.prepend(commentDiv);
    commentInput.value = '';
  }
});
