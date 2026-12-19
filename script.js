
/* 1. MENU DI DONG */

var nutMenu = document.getElementById("menu-button");
var menu = document.getElementById("menu");

nutMenu.addEventListener("click", function() {
    menu.classList.toggle("mo-menu");
});


/* Dong menu khi chon lien ket */

var lienKetMenu = document.querySelectorAll("#menu a");

lienKetMenu.forEach(function(lienKet) {
    lienKet.addEventListener("click", function() {
        menu.classList.remove("mo-menu");
    });
});


/* 2. LOC DU AN */

var nutLoc = document.querySelectorAll(".loc-du-an");
var danhSachDuAn = document.querySelectorAll(".du-an");

nutLoc.forEach(function(nut) {
    nut.addEventListener("click", function() {
        var loai = nut.getAttribute("data-loai");

        danhSachDuAn.forEach(function(duAn) {
            if (loai == "all" || duAn.getAttribute("data-loai") == loai) {
                duAn.style.display = "block";
            } else {
                duAn.style.display = "none";
            }
        });
    });
});


/* 3. XEM CHI TIET DU AN */

var hopThoai = document.getElementById("hop-thoai");
var tenChiTiet = document.getElementById("ten-chi-tiet");
var noiDungChiTiet = document.getElementById("noi-dung-chi-tiet");

var duLieuDuAn = [
    {
        ten: "Website Portfolio",
        noiDung: "Bài toán: Giới thiệu bản thân và các sản phẩm đã thực hiện. Chức năng: hiển thị thông tin, kỹ năng, dự án và liên hệ. Công nghệ: HTML, CSS, JavaScript. Đóng góp: xây dựng giao diện và các chức năng. Bài học: biết cách tổ chức một website hoàn chỉnh."
    },
    {
        ten: "Quản lý sinh viên",
        noiDung: "Bài toán: quản lý thông tin sinh viên. Chức năng: nhập, hiển thị và xử lý dữ liệu sinh viên. Công nghệ: C++. Đóng góp: xây dựng chương trình và xử lý dữ liệu. Bài học: hiểu thêm về cấu trúc dữ liệu và lập trình."
    },
    {
        ten: "Website bán hàng",
        noiDung: "Bài toán: giới thiệu sản phẩm trên website. Chức năng: hiển thị sản phẩm và thông tin. Công nghệ: HTML, CSS, JavaScript. Đóng góp: thiết kế giao diện. Bài học: cải thiện khả năng xây dựng bố cục website."
    }
];

var nutChiTiet = document.querySelectorAll(".xem-chi-tiet");

nutChiTiet.forEach(function(nut) {
    nut.addEventListener("click", function() {
        var viTri = nut.getAttribute("data-du-an");

        tenChiTiet.innerHTML = duLieuDuAn[viTri].ten;
        noiDungChiTiet.innerHTML = duLieuDuAn[viTri].noiDung;

        hopThoai.showModal();
    });
});


/* Dong hop thoai */

document.getElementById("dong-hop-thoai").addEventListener("click", function() {
    hopThoai.close();
});


/* 4. KIEM TRA FORM LIEN HE */

var form = document.getElementById("form-lien-he");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    var hoten = document.getElementById("hoten").value.trim();
    var email = document.getElementById("email").value.trim();
    var chude = document.getElementById("chude").value.trim();
    var noidung = document.getElementById("noidung").value.trim();

    var hopLe = true;

    /* Xoa thong bao loi cu */

    document.getElementById("loi-hoten").innerHTML = "";
    document.getElementById("loi-email").innerHTML = "";
    document.getElementById("loi-chude").innerHTML = "";
    document.getElementById("loi-noidung").innerHTML = "";
    document.getElementById("thong-bao").innerHTML = "";

    /* Kiem tra ho ten */

    if (hoten == "") {
        document.getElementById("loi-hoten").innerHTML =
            "Vui lòng nhập họ và tên.";

        hopLe = false;
    }

    /* Kiem tra email */

    var mauEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email == "") {
        document.getElementById("loi-email").innerHTML =
            "Vui lòng nhập email.";

        hopLe = false;
    } else if (!mauEmail.test(email)) {
        document.getElementById("loi-email").innerHTML =
            "Email chưa đúng định dạng.";

        hopLe = false;
    }

    /* Kiem tra chu de */

    if (chude.length < 5) {
        document.getElementById("loi-chude").innerHTML =
            "Chủ đề phải có ít nhất 5 ký tự.";

        hopLe = false;
    }

    /* Kiem tra noi dung */

    if (noidung.length < 20) {
        document.getElementById("loi-noidung").innerHTML =
            "Nội dung phải có ít nhất 20 ký tự.";

        hopLe = false;
    }

    /* Neu du lieu hop le */

    if (hopLe == true) {
        document.getElementById("thong-bao").innerHTML =
            "Dữ liệu đã nhập hợp lệ. Đây là biểu mẫu mô phỏng, thông tin chưa được gửi.";

        form.reset();
    }
});


/* 5. DOI GIAO DIEN SANG TOI */

var nutGiaoDien = document.getElementById("doi-giao-dien");

/* Doc giao dien da luu */

if (localStorage.getItem("giaoDien") == "toi") {
    document.body.classList.add("dark");
}

nutGiaoDien.addEventListener("click", function() {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        localStorage.setItem("giaoDien", "toi");
    } else {
        localStorage.setItem("giaoDien", "sang");
    }
});


/* 6. NUT VE DAU TRANG */

document.getElementById("ve-dau-trang").addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


/* CAP NHAT NAM HIEN TAI */

document.getElementById("nam").innerHTML = new Date().getFullYear();
