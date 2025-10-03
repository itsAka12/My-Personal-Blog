document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  const blogs = JSON.parse(localStorage.getItem("blogs")) || [];

  const blogContainer = document.getElementById("blogContainer");

  if (id !== null && blogs[id]) {
    const blog = blogs[id];
    blogContainer.innerHTML = `
      <div class="card shadow p-4">
        <h2 class="mb-3">${blog.title}</h2>
        <small class="text-muted">Posted on ${new Date(blog.date).toLocaleString()}</small>
        <hr>
        <p class="mt-3">${blog.content}</p>
        <a href="index.html#blogs" class="btn btn-secondary mt-3">← Back to Blogs</a>
      </div>
    `;
  } else {
    blogContainer.innerHTML = `<p class="text-danger">Blog not found.</p>`;
  }
});
