"use strict";

const cards = document.querySelectorAll(".card");
const btnSubmit = document.querySelector(".btn-submit");
const btnViewMore = document.querySelectorAll(".btn-viewmore");

btnSubmit.addEventListener("click", function () {
  const email = document.getElementById("email").value.trim();
  const regex =
    /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

  //Kiểm tra email: hợp lệ -> true, không hợp lệ -> false
  if (regex.test(email)) {
    document.querySelector("#info .information").classList.remove("hide");
    document.querySelector("#info .description").textContent = "";
    document.querySelector("#info .form").classList.add("hide");
  } else {
    document.querySelector(".form .description").textContent =
      "Email không hợp lệ! Vui lòng nhập lại.";
  }
});

//Chức năng di chuột qua từng card thì mới hiện btn view more
for (let i = 0; i < cards.length; i++) {
  //Phải lấy đúng button nằm trong từng card
  const viewMore = cards[i].querySelector(".btn-viewmore");

  cards[i].addEventListener("mouseenter", function () {
    viewMore.classList.remove("hide");
  });

  cards[i].addEventListener("mouseleave", function () {
    viewMore.classList.add("hide");
  });
}

for (let i = 0; i < cards.length; i++) {
  const card = cards[i];
  //Lấy nút viewMore trong từng thẻ card
  const btn_ViewMore = card.querySelector(".btn-viewmore");

  btn_ViewMore.addEventListener("click", function () {
    //Lấy card-content của từng card
    const cardContent = card.querySelector(".card-content");

    //Khi click vào nếu card-content đã có lớp hide thì xóa đi
    //chưa có thì thêm vào khi thực hiện click vào nút viewLess
    cardContent.classList.toggle("hide");
    btn_ViewMore.classList.remove("hide");

    //Kiểm tra xem card-content có còn tồn tại lớp hide không
    //Nếu true thì trả về View more
    //Nếu false thì trả về View less
    btn_ViewMore.textContent = cardContent.classList.contains("hide")
      ? "▼ View more"
      : "▲ View less";
  });
}
