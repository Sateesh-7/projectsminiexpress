document.getElementById("studentForm").addEventListener("submit", function (e) {
  const form = e.target;
  const password = form.password.value;
  const phone = form.phone.value;

  // Password check
  if (password.length < 6) {
    alert("Password must be at least 6 characters.");
    e.preventDefault();
    return;
  }

  // Phone check
  if (!/^\d{10}$/.test(phone)) {
    alert("Phone number must be 10 digits.");
    e.preventDefault();
    return;
  }

  // At least one hobby
  const hobbies = form.querySelectorAll("input[name='hobbies']:checked");
  if (hobbies.length === 0) {
    alert("Please select at least one hobby.");
    e.preventDefault();
  }
});
