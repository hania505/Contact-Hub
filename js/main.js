var fullNameInput = document.getElementById("fullName");
var emailInput = document.getElementById("email");
var phoneInput = document.getElementById("phone");
var addressInput = document.getElementById("address");
var groupSelect = document.getElementById("group");
var notesInput = document.getElementById("notes");
var favoriteCheckbox = document.getElementById("favoriteCheckbox");
var emergencyCheckbox = document.getElementById("emergencyCheckbox");
var imgSrcInput = document.getElementById("imgSrc");

var contactsContainer = document.getElementById("contactsContainer");
var favoritesContainer = document.getElementById("favoritesContainer");
var emergencyContainer = document.getElementById("emergencyContainer");
var favEmptyState = document.getElementById("favEmptyState");
var emerEmptyState = document.getElementById("emerEmptyState");
var searchInput = document.getElementById("searchInput");
var emptyState = document.getElementById("emptyState");
var contactsLength = document.getElementById("contactsLength");
var favoritesLength = document.getElementById("favoritesLength");
var emergencyLength = document.getElementById("emergencyLength");
var totalLength = document.getElementById("totalLength");
var saveBtn = document.getElementById("saveBtn");
var updateBtn = document.getElementById("updateBtn");
var contactList = JSON.parse(localStorage.getItem("contacts")) || [];
var updateIndex = null;

displayAllContacts();
displayAllFav();
displayAllEmer();
updateContactsLength();
updateFavLength();
updateEmerLength();

var regex = {
  name: /^[a-zA-Z\s]{2,50}$/,
  phone: /^01[0125][0-9]{8}$/,
  email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
};
function addContact() {
  if (fullNameInput.value.trim() === "" || phoneInput.value.trim() === "") {
    Swal.fire({
      icon: "warning",
      title: "Missing Info",
      text: "Full Name and Phone Number are required.",
      confirmButtonColor: "#7c3aed",
    });
    return;
  }

  var isValid =
    validate(regex.name, fullNameInput) &&
    validate(regex.phone, phoneInput) &&
    validate(regex.email, emailInput);

  if (!isValid) {
    Swal.fire({
      icon: "warning",
      title: "Invalid Input",
      text: "Please check your input and try again.",
      confirmButtonColor: "#7c3aed",
    });
    return;
  }

  var imageName = "";
  if (imgSrcInput.files.length > 0) {
    imageName = imgSrcInput.files[0].name;
  }

  var contact = {
    name: fullNameInput.value.trim(),
    email: emailInput.value.trim(),
    phone: phoneInput.value.trim(),
    address: addressInput.value.trim(),
    group: groupSelect.value,
    notes: notesInput.value.trim(),
    isFavorite: favoriteCheckbox.checked,
    isEmergency: emergencyCheckbox.checked,
    imgSrc: imageName,
  };
  contactList.push(contact);
  saveContacts();
  contactsContainer.innerHTML = "";
  displayAllContacts();
  displayAllFav();
  displayAllEmer();
  updateContactsLength();
  updateFavLength();
  updateEmerLength();

  fullNameInput.value = "";
  emailInput.value = "";
  phoneInput.value = "";
  addressInput.value = "";
  notesInput.value = "";
  favoriteCheckbox.checked = false;
  emergencyCheckbox.checked = false;
  imgSrcInput.value = "";

  bootstrap.Modal.getInstance(
    document.getElementById("addContactModal"),
  ).hide();

  Swal.fire({
    icon: "success",
    title: "Contact Added!",
    text: contact.name + " has been saved.",
    timer: 1500,
    showConfirmButton: false,
  });
}

function saveContacts() {
  localStorage.setItem("contacts", JSON.stringify(contactList));
}
function updateContactsLength() {
  contactsLength.textContent =
    "Manage and organize your " + contactList.length + " contacts";
  totalLength.textContent = contactList.length;

  if (contactList.length === 0) {
    emptyState.innerHTML = `
      <div class="d-flex flex-column align-items-center py-5 text-center">
        <div class="empty-icon-wrap d-flex align-items-center justify-content-center mb-3">
          <i class="fa-solid fa-address-card"></i>
        </div>
        <div class="empty-title mb-1">No contacts found</div>
        <div class="empty-sub">Click "Add Contact" to get started</div>
      </div>`;
  } else {
    emptyState.innerHTML = "";
  }
}

function updateFavLength() {
  var count = 0;
  for (var i = 0; i < contactList.length; i++) {
    if (contactList[i].isFavorite) count++;
  }
  favoritesLength.textContent = count;
}

function updateEmerLength() {
  var count = 0;
  for (var i = 0; i < contactList.length; i++) {
    if (contactList[i].isEmergency) count++;
  }
  emergencyLength.textContent = count;
}

function displayContacts(index) {
  var contact = contactList[index];
  var starDisplay = contact.isFavorite ? "d-flex" : "d-none";
  var emerDisplay = contact.isEmergency ? "d-flex" : "d-none";
  var favBtnClass = contact.isFavorite
    ? "action-btn fav fav-active"
    : "action-btn fav";
  var emerBtnClass = contact.isEmergency
    ? "action-btn emer emer-active"
    : "action-btn emer";
  var avatarHTML = contact.imgSrc
    ? `<img src="images/${contact.imgSrc}" alt="${contact.name}" class="contact-img">`
    : `<span class="initials">${getInitials(contact.name)}</span>`;

  var emailRow = contact.email
    ? `<div class="contact-info-row d-flex align-items-center gap-2 mb-2">
        <a href="mailto:${contact.email}" class="info-icon-wrap purple d-flex align-items-center justify-content-center info-icon-link">
          <i class="fa-solid fa-envelope"></i>
        </a>
        <a href="mailto:${contact.email}" class="info-text info-link">${contact.email}</a>
      </div>`
    : "";

  var addressRow = contact.address
    ? `<div class="contact-info-row d-flex align-items-center gap-2 mb-2">
        <span class="info-icon-wrap green d-flex align-items-center justify-content-center">
          <i class="fa-solid fa-location-dot"></i>
        </span>
        <span class="info-text">${contact.address}</span>
      </div>`
    : "";

  var notesRow = contact.notes
    ? `<div class="contact-info-row d-flex align-items-center gap-2 mb-2">
        <span class="info-icon-wrap gray d-flex align-items-center justify-content-center">
          <i class="fa-solid fa-note-sticky"></i>
        </span>
        <span class="info-text">${contact.notes}</span>
      </div>`
    : "";

  var groupTag =
    contact.group && contact.group !== "Select a group"
      ? `<span class="tag tag-green">${contact.group}</span>`
      : "";
  var emerTag = contact.isEmergency
    ? `<span class="tag tag-red d-flex align-items-center gap-1"><i class="fa-solid fa-heart-pulse"></i> Emergency</span>`
    : "";
  var tagsRow =
    groupTag || emerTag
      ? `<div class="d-flex align-items-center flex-wrap gap-2 mb-4">${groupTag}${emerTag}</div>`
      : `<div class="mb-4"></div>`;

  var mailBtn = contact.email
    ? `<a href="mailto:${contact.email}" class="action-btn mail d-flex align-items-center justify-content-center">
        <i class="fa-solid fa-envelope"></i>
      </a>`
    : "";

  var contactCard = `
  <div class="col-12 col-md-6">
<div class="contact-card" id="contact-card-${index}">

  <div class="d-flex align-items-start gap-3 mb-3">
    <div class="position-relative flex-shrink-0">
      <div class="contact-avatar bg-teal d-flex align-items-center justify-content-center">
        ${avatarHTML}
      </div>
      <span class="badge-star ${starDisplay} align-items-center justify-content-center" id="badge-star-${index}">
        <i class="fa-solid fa-star"></i>
      </span>
      <span class="badge-emergency ${emerDisplay} align-items-center justify-content-center" id="badge-emer-${index}">
        <i class="fa-solid fa-heart-pulse"></i>
      </span>
    </div>
    <div class="pt-1">
      <div class="contact-name">${contact.name}</div>
      <div class="contact-phone d-flex align-items-center gap-2 mt-1">
        <a href="tel:${contact.phone}" class="phone-icon-wrap d-flex align-items-center justify-content-center info-icon-link">
          <i class="fa-solid fa-phone"></i>
        </a>
        <a href="tel:${contact.phone}" class="info-text info-link">${contact.phone}</a>
      </div>
    </div>
  </div>

  ${emailRow}
  ${addressRow}
  ${notesRow}
  ${tagsRow}

  <div class="contact-actions d-flex align-items-center justify-content-between pt-3">
    <div class="d-flex align-items-center gap-2">
      <a href="tel:${contact.phone}" class="action-btn call d-flex align-items-center justify-content-center">
        <i class="fa-solid fa-phone"></i>
      </a>
      ${mailBtn}
    </div>
    <div class="d-flex align-items-center gap-2">
      <button class="${favBtnClass} d-flex align-items-center justify-content-center" id="fav-btn-${index}" onclick="toggleFav(${index})">
        <i class="fa-solid fa-star"></i>
      </button>
      <button class="${emerBtnClass} d-flex align-items-center justify-content-center" id="emer-btn-${index}" onclick="toggleEmer(${index})">
        <i class="fa-solid fa-heart-pulse"></i>
      </button>
      <button class="action-btn edit d-flex align-items-center justify-content-center" data-bs-toggle="modal" data-bs-target="#addContactModal" onclick="getContactInfo(${index})">
        <i class="fa-solid fa-pen"></i>
      </button>
      <button class="action-btn del d-flex align-items-center justify-content-center" onclick="deleteContact(${index})">
        <i class="fa-solid fa-trash"></i>
      </button>
    </div>
  </div>
</div>
</div>`;

  contactsContainer.innerHTML += contactCard;
}

function getInitials(name) {
  var names = name.trim().split(" ");
  if (names.length === 1) return names[0].charAt(0).toUpperCase();
  return (
    names[0].charAt(0).toUpperCase() +
    names[names.length - 1].charAt(0).toUpperCase()
  );
}

function displayAllContacts() {
  contactsContainer.innerHTML = "";
  for (var i = 0; i < contactList.length; i++) {
    displayContacts(i);
  }
}

function deleteContact(index) {
  Swal.fire({
    title: "Delete Contact?",
    text: '"' + contactList[index].name + '" will be permanently removed.',
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#ef4444",
    cancelButtonColor: "#6b7280",
    confirmButtonText: "Yes, delete",
  }).then(function (result) {
    if (result.isConfirmed) {
      contactList.splice(index, 1);
      saveContacts();

      contactsContainer.innerHTML = "";
      displayAllContacts();
      displayAllFav();
      displayAllEmer();
      updateContactsLength();
      updateFavLength();
      updateEmerLength();
    }
  });
}

function searchContacts() {
  contactsContainer.innerHTML = "";
  var keyword = searchInput.value.toLowerCase();
  for (var i = 0; i < contactList.length; i++) {
    if (
      contactList[i].name.toLowerCase().includes(keyword) ||
      contactList[i].phone.includes(keyword) ||
      contactList[i].email.toLowerCase().includes(keyword)
    ) {
      displayContacts(i);
    }
  }
}

function toggleFav(index) {
  contactList[index].isFavorite = !contactList[index].isFavorite;
  saveContacts();

  contactsContainer.innerHTML = "";
  displayAllContacts();
  displayAllFav();
  updateFavLength();
}

function toggleEmer(index) {
  contactList[index].isEmergency = !contactList[index].isEmergency;
  saveContacts();

  contactsContainer.innerHTML = "";
  displayAllContacts();
  displayAllEmer();
  updateEmerLength();
}
function displayAllFav() {
  favoritesContainer.innerHTML = "";

  var favList = [];
  for (var i = 0; i < contactList.length; i++) {
    if (contactList[i].isFavorite) favList.push(contactList[i]);
  }

  if (favList.length === 0) {
    favEmptyState.innerHTML = `<span class="panel-empty p-4">No favorites yet</span>`;
  } else {
    favEmptyState.innerHTML = "";
    for (var j = 0; j < favList.length; j++) {
      var contact = favList[j];
      var avatarHTML = contact.imgSrc
        ? `<img src="images/${contact.imgSrc}" alt="${contact.name}" class="contact-img" />`
        : `<span class="initials">${getInitials(contact.name)}</span>`;

      favoritesContainer.innerHTML += `
        <div class="mini-contact-row d-flex align-items-center justify-content-between gap-2">
          <div class="d-flex align-items-center gap-2">
            <div class="mini-avatar bg-teal d-flex align-items-center justify-content-center flex-shrink-0">
              ${avatarHTML}
            </div>
            <div>
              <div class="mini-name">${contact.name}</div>
              <div class="mini-phone">${contact.phone}</div>
            </div>
          </div>
          <button class="mini-call-btn d-flex align-items-center justify-content-center flex-shrink-0">
          <a href="tel:${contact.phone}" class="info-link text-success">
            <i class="fa-solid fa-phone"></i>
          </a>
          </button>
        </div>`;
    }
  }
}

function displayAllEmer() {
  emergencyContainer.innerHTML = "";

  var emerList = [];
  for (var i = 0; i < contactList.length; i++) {
    if (contactList[i].isEmergency) emerList.push(contactList[i]);
  }

  if (emerList.length === 0) {
    emerEmptyState.innerHTML = `<span class="panel-empty p-4">No emergency contacts yet</span>`;
  } else {
    emerEmptyState.innerHTML = "";
    for (var j = 0; j < emerList.length; j++) {
      var contact = emerList[j];
      var avatarHTML = contact.imgSrc
        ? `<img src="images/${contact.imgSrc}" alt="${contact.name}" class="contact-img" />`
        : `<span class="initials">${getInitials(contact.name)}</span>`;

      emergencyContainer.innerHTML += `
        <div class="mini-contact-row d-flex align-items-center justify-content-between gap-2">
          <div class="d-flex align-items-center gap-2">
            <div class="mini-avatar bg-teal d-flex align-items-center justify-content-center flex-shrink-0">
              ${avatarHTML}
            </div>
            <div>
              <div class="mini-name">${contact.name}</div>
              <div class="mini-phone">${contact.phone}</div>
            </div>
          </div>
          <button class="mini-call-btn mini-call-red d-flex align-items-center justify-content-center flex-shrink-0">
          <a href="tel:${contact.phone}" class="info-link text-danger">
            <i class="fa-solid fa-phone"></i>
          </a>
          </button>
        </div>`;
    }
  }
}

function validate(regex, input) {
  if (regex.test(input.value)) {
    input.classList.remove("is-invalid");
    input.classList.add("is-valid");
    return true;
  } else {
    input.classList.remove("is-valid");
    input.classList.add("is-invalid");
    return false;
  }
}

function getContactInfo(index) {
  updatedIndex = index;
  fullNameInput.value = contactList[index].name;
  emailInput.value = contactList[index].email;
  phoneInput.value = contactList[index].phone;
  addressInput.value = contactList[index].address;
  groupSelect.value = contactList[index].group;
  notesInput.value = contactList[index].notes;
  favoriteCheckbox.checked = contactList[index].isFavorite;
  emergencyCheckbox.checked = contactList[index].isEmergency;

  saveBtn.classList.add("d-none");
  updateBtn.classList.remove("d-none");
}

function updateContact() {
  if (validate(regex.name, fullNameInput) && validate(regex.phone, phoneInput) && validate(regex.email, emailInput)) {

  contactList[updatedIndex].name = fullNameInput.value;
  contactList[updatedIndex].email = emailInput.value;
  contactList[updatedIndex].phone = phoneInput.value;
  contactList[updatedIndex].address = addressInput.value;
  contactList[updatedIndex].group = groupSelect.value;
  contactList[updatedIndex].notes = notesInput.value;
  contactList[updatedIndex].isFavorite = favoriteCheckbox.checked;
  contactList[updatedIndex].isEmergency = emergencyCheckbox.checked;
  if (imgSrcInput.files.length > 0) {
    contactList[updatedIndex].imgSrc = imgSrcInput.files[0].name;
  }
  saveContacts();

  contactsContainer.innerHTML = "";
  displayAllContacts();
  displayAllFav();
  displayAllEmer();
  bootstrap.Modal.getInstance(
    document.getElementById("addContactModal"),
  ).hide();
  clearInputs();
  updateBtn.classList.add("d-none");
  saveBtn.classList.remove("d-none");
  Swal.fire({
    icon: "success",
    title: "Contact Updated!",
    text: contactList[updatedIndex].name + " has been updated.",
    timer: 1500,
    showConfirmButton: false,
  });
} else {
  Swal.fire({
    icon: "warning",
    title: "Invalid Input",
    text: "Please check your input and try again.",
    confirmButtonColor: "#7c3aed",
  });
}
}
function clearInputs(){
  fullNameInput.value = "";
  emailInput.value = "";
  phoneInput.value = "";
  addressInput.value = "";
  groupSelect.value = "Select a group";
  notesInput.value = "";
  favoriteCheckbox.checked = false;
  emergencyCheckbox.checked = false;
  imgSrcInput.value = "";
  fullNameInput.classList.remove("is-valid");
  fullNameInput.classList.remove("is-invalid");
  emailInput.classList.remove("is-valid");
  emailInput.classList.remove("is-invalid");
  phoneInput.classList.remove("is-valid");
  phoneInput.classList.remove("is-invalid");
}
