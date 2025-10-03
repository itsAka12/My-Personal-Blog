document.addEventListener("DOMContentLoaded", () => {
  const blogForm = document.getElementById("blogForm");
  const blogList = document.getElementById("blogList");

  // Load blogs from localStorage
  let blogs = JSON.parse(localStorage.getItem("blogs")) || [];

  function renderBlogs() {
    blogList.innerHTML = "";
    if (blogs.length === 0) {
      blogList.innerHTML = `<p class="text-muted">No blogs yet. Add your first blog above!</p>`;
    } else {
      blogs.forEach((blog, index) => {
        const blogCard = document.createElement("div");
        blogCard.className = "col-md-4 mb-4";
        blogCard.innerHTML = `
          <div class="card p-3 h-100">
            <h5 class="card-title">${blog.title}</h5>
            <p class="card-text">${blog.content.substring(0, 100)}...</p>
            <small class="text-muted">${new Date(blog.date).toLocaleString()}</small>
            <div class="d-flex justify-content-between align-items-center mt-2">
              <a href="blog.html?id=${index}" class="btn btn-sm btn-outline-danger">Read More</a>
              <button class="btn btn-sm btn-outline-danger" onclick="deleteBlog(${index})">Delete</button>
            </div>
          </div>
        `;
        blogList.appendChild(blogCard);
      });
    }
  }

  blogForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.getElementById("title").value.trim();
    const content = document.getElementById("content").value.trim();
    if (!title || !content) return;

    blogs.push({ title, content, date: new Date() });
    localStorage.setItem("blogs", JSON.stringify(blogs));
    renderBlogs();
    blogForm.reset();
  });

  window.deleteBlog = (index) => {
    blogs.splice(index, 1);
    localStorage.setItem("blogs", JSON.stringify(blogs));
    renderBlogs();
  };

  // Render blogs on page load
  renderBlogs();
});
