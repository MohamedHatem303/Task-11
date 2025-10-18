var bookMark_Name_Input = document.getElementById("bookmarkName");
var bookMark_URL_Input = document.getElementById("bookmarkURL");
var submitBtn = document.getElementById("submitBtn");
var errorMessage = document.getElementById("errorMessage");
var bookmarkNameRegex = /^[A-Za-z]{3,}$/;
var bookmarkURLRegex =
  /^(https?:\/\/)?(www\.)?[A-Za-z0-9_-]+\.[A-Za-z]{2,}(:\d{2,5})?(\/\S*)?$/;
var allBookMark;
if (localStorage.getItem("bookMarkContanier") === null) {
  allBookMark = [];
} else {
  allBookMark = JSON.parse(localStorage.getItem("bookMarkContanier"));
  displaybookmark();
}


function submit() {
  var finalName = bookMark_Name_Input.value.trim();
  var finalUrl = bookMark_URL_Input.value.trim();
  var nameOk = bookmarkNameRegex.test(finalName);
  var urlOk = bookmarkURLRegex.test(finalUrl);

  if (!nameOk || !urlOk) {
    errorMessage.classList.remove("d-none");
    return;
  }

  
  var bookMark = {
    name: finalName,
    url: finalUrl,
  };
  allBookMark.push(bookMark);
  localStorage.setItem("bookMarkContanier", JSON.stringify(allBookMark));
  displaybookmark();
  clearInput();
}


function displaybookmark() {
  var cartona = "";
  for (var i = 0; i < allBookMark.length; i++) {
    cartona += `<tr>
                <td>${i + 1}</td>
                <td>${allBookMark[i].name}</td>              
                <td>
                  <a href="${
                    allBookMark[i].url
                  }" target="_blank" class="btn btn-visit" >
                    <i class="fa-solid fa-eye pe-2"></i>Visit
                  </a>
                </td>
                <td>
                  <button class="btn btn-delete pe-2" onclick="deleteBookMark(${i})">
                    <i class="fa-solid fa-trash-can"></i>
                    Delete
                  </button>
                </td>
            </tr>`;
  }
  document.getElementById("tableContent").innerHTML = cartona;
}
function clearInput() {
  bookMark_Name_Input.value = "";
  bookMark_URL_Input.value = "";
  bookMark_Name_Input.classList.remove("is-valid", "is-invalid");
  bookMark_URL_Input.classList.remove("is-valid", "is-invalid");
  errorMessage.classList.add("d-none");
}
function deleteBookMark(index) {
  allBookMark.splice(index, 1);
  localStorage.setItem("bookMarkContanier", JSON.stringify(allBookMark));
  displaybookmark();
}
function validateallinput(element) {
  var nameval = bookMark_Name_Input.value.trim();
  var urlval = bookMark_URL_Input.value.trim();
  var nameOk = bookmarkNameRegex.test(nameval);
  var urlOk = bookmarkURLRegex.test(urlval);

  if (nameOk == true) {
    bookMark_Name_Input.classList.add("is-valid");
    bookMark_Name_Input.classList.remove("is-invalid");
  } else {
    bookMark_Name_Input.classList.add("is-invalid");
    bookMark_Name_Input.classList.remove("is-valid");
  }

  if (urlOk == true) {
    bookMark_URL_Input.classList.add("is-valid");
    bookMark_URL_Input.classList.remove("is-invalid");
  } else {
    bookMark_URL_Input.classList.add("is-invalid");
    bookMark_URL_Input.classList.remove("is-valid");
  }
}
function closeErrorMessage() {
  errorMessage.classList.add("d-none");
}
