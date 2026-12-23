/* Client-side checks stay on this page. A valid submit POSTs to Kit. */
function initReadiness() {
  const form = document.querySelector("#readiness-form");
  const status = document.querySelector("#form-status");
  if (!form) return;
  form.addEventListener("submit", (event) => {
    if (form.checkValidity()) {
      if (status) status.textContent = "";
      return;
    }
    event.preventDefault();
    form.reportValidity();
    if (status) {
      status.textContent = "Check the required fields, then submit again.";
    }
  });
}

initReadiness();
