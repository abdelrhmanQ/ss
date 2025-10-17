window.addEventListener("DOMContentLoaded", () => {
  const logo = document.querySelector(".link");

  logo.addEventListener("mousedown", () => {
    logo.classList.add("active");
  });

  logo.addEventListener("mouseup", () => {
    logo.classList.remove("active");
  });

  logo.addEventListener("mouseleave", () => {
    logo.classList.remove("active");
  });
});

window.addEventListener("DOMContentLoaded", () => {
  const title = document.querySelector(".faculty");
  const text = document.querySelector(".facultyz");

  // تأخير بسيط عشان يظهروا بتتابع
  setTimeout(() => {
    title.classList.add("show");
  }, 300);

  setTimeout(() => {
    text.classList.add("show");
  }, 700);
});


document.addEventListener("DOMContentLoaded", () => {
  // Animation on scroll for sections
  const sections = document.querySelectorAll("section");
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  }, { threshold: 0.2 });

  sections.forEach(section => {
    observer.observe(section);
  });
});


// تأثير بسيط عند تحميل الصفحة
console.log("SHC website loaded successfully 🚀");


// script.js

document.addEventListener("DOMContentLoaded", () => {
  // جلب زر الـAssignment
  const assignmentBtn = document.querySelector(".badge");

  assignmentBtn.addEventListener("click", () => {
    // إنشاء الخلفية المظللة
    const overlay = document.createElement("div");
    overlay.style.position = "fixed";
    overlay.style.top = 0;
    overlay.style.left = 0;
    overlay.style.width = "100%";
    overlay.style.height = "100%";
    overlay.style.backgroundColor = "rgba(0, 0, 0, 0.7)";
    overlay.style.display = "flex";
    overlay.style.justifyContent = "center";
    overlay.style.alignItems = "center";
    overlay.style.zIndex = 10000;

    // إنشاء مربع الحوار
    const modal = document.createElement("div");
    modal.style.backgroundColor = "rgba(0, 0, 0, 0.85)";
    modal.style.padding = "30px";
    modal.style.borderRadius = "15px";
    modal.style.textAlign = "center";
    modal.style.minWidth = "300px";
    modal.style.maxWidth = "90%";
    modal.style.color = "white";
    modal.style.boxShadow = "0 0 20px rgba(0,0,0,0.5)";
    modal.style.position = "relative"; // مهم لزر الإغلاق
    modal.style.animation = "fadeInModal 0.4s ease forwards";

// زر الإغلاق
const closeBtn = document.createElement("span");
closeBtn.innerText = "×";
closeBtn.style.position = "absolute";
closeBtn.style.top = "10px";
closeBtn.style.right = "15px";
closeBtn.style.fontSize = "24px";
closeBtn.style.cursor = "pointer";
closeBtn.style.color = "white"; // اللون الافتراضي
closeBtn.style.transition = "color 0.3s ease"; // انتقال سلس عند التغيير

// إغلاق المودال عند الضغط
closeBtn.addEventListener("click", () => {
  document.body.removeChild(overlay);
});

// تغيير اللون عند المرور عليه
closeBtn.addEventListener("mouseenter", () => {
  closeBtn.style.color = "red"; // يصبح أحمر عند المرور بالماوس
});
closeBtn.addEventListener("mouseleave", () => {
  closeBtn.style.color = "white"; // يعود للون الأبيض عند الخروج
});

modal.appendChild(closeBtn);


    // إضافة نص الترحيب
    const text = document.createElement("p");
    text.innerText = "Please choose what you want :";
    text.style.marginBottom = "20px";
    text.style.fontSize = "18px";
    modal.appendChild(text);

    // إضافة أزرار الخيارات كرابط
    const assignments = [
      { name: "Dr A - Assignment - About A", link: "https://example.com/assignment1" },
      { name: "Dr B - Assignment - About B", link: "https://example.com/assignment1" },
      { name: "Dr C - Assignment - About C", link: "https://example.com/assignment1" },
      { name: "Dr D - Assignment - About D", link: "https://example.com/assignment1" },
      { name: "Dr E - Assignment - About E", link: "https://example.com/assignment1" },
      { name: "Dr F - Assignment - About F", link: "https://example.com/assignment1" },
      { name: "Dr G - Assignment - About G", link: "https://example.com/assignment1" },
      { name: "Dr H - Assignment - About H", link: "https://example.com/assignment1" },
    ];

    assignments.forEach(item => {
      const btn = document.createElement("a");
      btn.innerText = item.name;
      btn.href = item.link; // هنا الرابط
      btn.target = "_blank"; // يفتح في تبويب جديد
      btn.style.display = "inline-block";
      btn.style.margin = "5px";
      btn.style.padding = "10px 20px";
      btn.style.border = "2px solid #00ff88";
      btn.style.borderRadius = "10px";
      btn.style.background = "transparent";
      btn.style.color = "white";
      btn.style.textDecoration = "none";
      btn.style.fontWeight = "600";
      btn.style.cursor = "pointer";
      btn.style.transition = "all 0.3s ease";
      btn.addEventListener("mouseenter", () => {
        btn.style.background = "#00ff88";
        btn.style.color = "white";
      });
      btn.addEventListener("mouseleave", () => {
        btn.style.background = "transparent";
        btn.style.color = "white";
      });
      modal.appendChild(btn);
    });

    // إغلاق المودال عند الضغط على الخلفية
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) {
        document.body.removeChild(overlay);
      }
    });

    overlay.appendChild(modal);
    document.body.appendChild(overlay);
  });
});

// أنيميشن fadeIn للمودال
const style = document.createElement('style');
style.innerHTML = `
@keyframes fadeInModal {
  from { opacity: 0; transform: scale(0.8); }
  to { opacity: 1; transform: scale(1); }
}`;
document.head.appendChild(style);



function adjustPopups() {
  const screenWidth = window.innerWidth;
  document.querySelectorAll('.popup-content').forEach(popup => {
    if (screenWidth <= 480) {
      popup.style.width = "90%";
      popup.style.padding = "15px";
    } else if (screenWidth <= 768) {
      popup.style.width = "85%";
      popup.style.padding = "20px";
    } else {
      popup.style.width = "600px";
      popup.style.padding = "30px";
    }
  });
}

// Run on load and resize
window.addEventListener("load", adjustPopups);
window.addEventListener("resize", adjustPopups);

document.addEventListener("DOMContentLoaded", () => {
  const credits = document.querySelector(".credits-bar");

  window.addEventListener("scroll", () => {
    // إذا وصلت تقريبًا لأسفل الصفحة
    if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 10) {
      credits.classList.add("show-on-scroll");
    } else {
      credits.classList.remove("show-on-scroll");
    }
  });
});
