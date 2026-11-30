document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("search-form");
  const input = document.getElementById("search");
  const result = document.getElementById("result");

  form.addEventListener("submit", (event) => {
    event.preventDefault(); // stay on the page; the lookup happens via AJAX

    // Trim the input and URL-encode it so it is safe in the query string
    const term = input.value.trim();
    const url = "superheroes.php?query=" + encodeURIComponent(term);

    fetch(url)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Request failed with status " + response.status);
        }
        return response.text();
      })
      .then((html) => {
        // superheroes.php escapes all output, so it is safe to inject
        result.innerHTML = html;
      })
      .catch((error) => {
        result.innerHTML = '<p class="not-found">Could not load results. Try again.</p>';
        console.error(error);
      });
  });
});
