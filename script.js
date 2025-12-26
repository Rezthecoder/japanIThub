// Mobile Menu Toggle
const mobileToggle = document.getElementById("mobileToggle");
const navLinks = document.querySelector(".nav-links");

mobileToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
  mobileToggle.innerHTML = navLinks.classList.contains("active")
    ? '<i class="fas fa-times"></i>'
    : '<i class="fas fa-bars"></i>';
});

// Close mobile menu when clicking on a link
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    mobileToggle.innerHTML = '<i class="fas fa-bars"></i>';
  });
});

// Modals
const studentPortalBtn = document.getElementById("studentPortalBtn");
const loginModal = document.getElementById("loginModal");
const forgotModal = document.getElementById("forgotModal");
const otpModal = document.getElementById("otpModal");

const closeLoginModal = document.getElementById("closeLoginModal");
const closeForgotModal = document.getElementById("closeForgotModal");
const closeOtpModal = document.getElementById("closeOtpModal");

const openForgotModal = document.getElementById("openForgotModal");
const backToLogin = document.getElementById("backToLogin");
const backToLoginFromOtp = document.getElementById("backToLoginFromOtp");

// Open login modal
studentPortalBtn.addEventListener("click", () => {
  loginModal.style.display = "flex";
  document.body.style.overflow = "hidden";
});

// Close modals
const closeModal = (modal) => {
  modal.style.display = "none";
  document.body.style.overflow = "auto";
};

closeLoginModal.addEventListener("click", () => closeModal(loginModal));
closeForgotModal.addEventListener("click", () => closeModal(forgotModal));
closeOtpModal.addEventListener("click", () => closeModal(otpModal));

// Open forgot password modal
openForgotModal.addEventListener("click", () => {
  loginModal.style.display = "none";
  forgotModal.style.display = "flex";
});

// Back to login from forgot password
backToLogin.addEventListener("click", () => {
  forgotModal.style.display = "none";
  loginModal.style.display = "flex";
});

// Back to login from OTP
backToLoginFromOtp.addEventListener("click", () => {
  otpModal.style.display = "none";
  loginModal.style.display = "flex";
});

// Close modals when clicking outside
window.addEventListener("click", (e) => {
  if (e.target === loginModal) closeModal(loginModal);
  if (e.target === forgotModal) closeModal(forgotModal);
  if (e.target === otpModal) closeModal(otpModal);
});

// Login method tabs
const loginTabs = document.querySelectorAll(".login-tab");
const loginTabContents = document.querySelectorAll(".login-tab-content");

loginTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    // Remove active class from all tabs and contents
    loginTabs.forEach((t) => t.classList.remove("active"));
    loginTabContents.forEach((c) => c.classList.remove("active"));

    // Add active class to clicked tab
    tab.classList.add("active");

    // Show corresponding content
    const tabId = tab.getAttribute("data-tab");
    document.getElementById(`${tabId}-tab`).classList.add("active");
  });
});

// Login form submission
const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();

  // Get active tab
  const activeTab = document
    .querySelector(".login-tab.active")
    .getAttribute("data-tab");
  let username;

  if (activeTab === "email") {
    username = document.getElementById("email").value;
  } else {
    username = document.getElementById("phone").value;
  }

  const password = document.getElementById("password").value;

  // Simple validation
  if (username && password) {
    // Simulate API call
    const loginBtn = loginForm.querySelector('button[type="submit"]');
    const originalText = loginBtn.innerHTML;

    loginBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Logging in...';
    loginBtn.disabled = true;

    setTimeout(() => {
      alert(
        `Login successful! Welcome back to PRO NOOB. Redirecting to your dashboard...`
      );
      closeModal(loginModal);
      loginForm.reset();

      loginBtn.innerHTML = originalText;
      loginBtn.disabled = false;
    }, 1500);
  } else {
    alert("Please fill in all required fields.");
  }
});

// Forgot password form submission
const forgotForm = document.getElementById("forgotForm");
const forgotSuccessMessage = document.getElementById("forgotSuccessMessage");
const sendOtpBtn = document.getElementById("sendOtpBtn");

forgotForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const email = document.getElementById("forgotEmail").value;

  if (email) {
    // Simulate sending OTP
    const originalText = sendOtpBtn.innerHTML;
    sendOtpBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    sendOtpBtn.disabled = true;

    // Show success message
    setTimeout(() => {
      forgotSuccessMessage.style.display = "block";
      sendOtpBtn.innerHTML = '<i class="fas fa-check"></i> OTP Sent!';

      // Open OTP modal after a delay
      setTimeout(() => {
        forgotModal.style.display = "none";
        otpModal.style.display = "flex";
        startOtpTimer();
        generateOtp();

        // Reset button
        setTimeout(() => {
          sendOtpBtn.innerHTML = originalText;
          sendOtpBtn.disabled = false;
          forgotSuccessMessage.style.display = "none";
        }, 1000);
      }, 1500);
    }, 1500);
  } else {
    alert("Please enter your email address.");
  }
});

// Generate OTP
function generateOtp() {
  // Generate a 6-digit OTP
  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  document.getElementById("otpValue").value = otp;

  // For demo purposes, show the OTP in an alert
  console.log(`Generated OTP: ${otp}`);
  alert(`For demo purposes, your OTP is: ${otp}`);

  return otp;
}

// OTP input handling
const otpInputs = document.querySelectorAll(".otp-input");

otpInputs.forEach((input, index) => {
  // Focus on next input when current input is filled
  input.addEventListener("input", (e) => {
    if (input.value.length === 1) {
      input.classList.add("filled");

      if (index < otpInputs.length - 1) {
        otpInputs[index + 1].focus();
      }
    } else {
      input.classList.remove("filled");
    }

    // Update hidden OTP value
    updateOtpValue();
  });

  // Handle backspace
  input.addEventListener("keydown", (e) => {
    if (e.key === "Backspace" && input.value === "" && index > 0) {
      otpInputs[index - 1].focus();
    }
  });

  // Allow only numbers
  input.addEventListener("keypress", (e) => {
    if (!/^\d$/.test(e.key)) {
      e.preventDefault();
    }
  });

  // Handle paste
  input.addEventListener("paste", (e) => {
    e.preventDefault();
    const pasteData = e.clipboardData.getData("text").trim();
    if (/^\d{6}$/.test(pasteData)) {
      pasteData.split("").forEach((char, idx) => {
        if (otpInputs[idx]) {
          otpInputs[idx].value = char;
          otpInputs[idx].classList.add("filled");
        }
      });
      updateOtpValue();
      otpInputs[5].focus();
    }
  });
});

// Update hidden OTP value
function updateOtpValue() {
  let otpValue = "";
  otpInputs.forEach((input) => {
    otpValue += input.value;
  });
  document.getElementById("otpValue").value = otpValue;
}

// OTP timer
let otpTimerInterval;
function startOtpTimer() {
  let timeLeft = 120; // 2 minutes in seconds
  const otpTimer = document.getElementById("otpTimer");

  // Clear any existing timer
  if (otpTimerInterval) {
    clearInterval(otpTimerInterval);
  }

  otpTimerInterval = setInterval(() => {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    otpTimer.textContent = `(${minutes.toString().padStart(2, "0")}:${seconds
      .toString()
      .padStart(2, "0")})`;

    if (timeLeft <= 0) {
      clearInterval(otpTimerInterval);
      otpTimer.textContent = "(Expired)";
      otpTimer.style.color = "var(--danger)";
    }

    timeLeft--;
  }, 1000);
}

// Resend OTP
const resendOtp = document.getElementById("resendOtp");
resendOtp.addEventListener("click", (e) => {
  e.preventDefault();

  // Regenerate OTP
  generateOtp();

  // Reset timer
  startOtpTimer();

  // Clear OTP inputs
  otpInputs.forEach((input) => {
    input.value = "";
    input.classList.remove("filled");
  });
  updateOtpValue();

  // Focus on first input
  otpInputs[0].focus();

  // Reset timer color
  const otpTimer = document.getElementById("otpTimer");
  otpTimer.style.color = "";

  alert("New OTP has been sent to your email.");
});

// OTP form submission
const otpForm = document.getElementById("otpForm");
const otpSuccessMessage = document.getElementById("otpSuccessMessage");
const verifyOtpBtn = document.getElementById("verifyOtpBtn");

otpForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const otpValue = document.getElementById("otpValue").value;
  const newPassword = document.getElementById("newPassword").value;
  const confirmPassword = document.getElementById("confirmPassword").value;

  // Validate OTP (for demo, any 6-digit OTP is accepted)
  if (otpValue.length !== 6) {
    alert("Please enter a valid 6-digit OTP.");
    return;
  }

  if (newPassword.length < 6) {
    alert("Password must be at least 6 characters long.");
    return;
  }

  if (newPassword !== confirmPassword) {
    alert("Passwords do not match. Please try again.");
    return;
  }

  // Simulate OTP verification
  const originalText = verifyOtpBtn.innerHTML;
  verifyOtpBtn.innerHTML =
    '<i class="fas fa-spinner fa-spin"></i> Verifying...';
  verifyOtpBtn.disabled = true;

  setTimeout(() => {
    otpSuccessMessage.style.display = "block";
    verifyOtpBtn.innerHTML =
      '<i class="fas fa-check"></i> Password Reset Successful!';

    // Reset form and close modal after a delay
    setTimeout(() => {
      closeModal(otpModal);

      // Reset forms
      otpForm.reset();
      forgotForm.reset();
      loginForm.reset();

      // Clear OTP inputs
      otpInputs.forEach((input) => {
        input.value = "";
        input.classList.remove("filled");
      });

      // Reset buttons
      verifyOtpBtn.innerHTML = originalText;
      verifyOtpBtn.disabled = false;

      // Hide success messages
      otpSuccessMessage.style.display = "none";

      // Clear timer
      if (otpTimerInterval) {
        clearInterval(otpTimerInterval);
      }
    }, 2000);
  }, 1500);
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    const targetId = this.getAttribute("href");
    if (targetId === "#") return;

    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      // Close mobile menu if open
      navLinks.classList.remove("active");
      mobileToggle.innerHTML = '<i class="fas fa-bars"></i>';

      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: "smooth",
      });
    }
  });
});

// Search functionality
const searchInput = document.querySelector(".search-box input");
searchInput.addEventListener("keyup", (e) => {
  if (e.key === "Enter") {
    const query = searchInput.value.trim();
    if (query) {
      alert(
        `Searching for: "${query}". This would redirect to search results in a real implementation.`
      );
      searchInput.value = "";
    }
  }
});

// View More Buttons Functionality
const viewMoreButtons = {
  courses: document.getElementById("viewMoreCourses"),
  stories: document.getElementById("viewMoreStories"),
  reviews: document.getElementById("viewMoreReviews"),
  offers: document.getElementById("viewMoreOffers"),
  testimonials: document.getElementById("viewMoreTestimonials"),
  mentors: document.getElementById("viewMoreMentors"),
};

const showLoveBtn = document.getElementById("showLoveBtn");

// View More Courses
viewMoreButtons.courses.addEventListener("click", () => {
  const additionalCourses = [
    {
      icon: "fab fa-aws",
      title: "AWS Cloud Practitioner",
      desc: "Master Amazon Web Services fundamentals, cloud concepts, core services, and prepare for AWS certification.",
      rating: 4.7,
      students: "2,340+",
      price: "299",
    },
    {
      icon: "fas fa-mobile-alt",
      title: "Flutter Mobile Development",
      desc: "Build cross-platform mobile apps for iOS and Android using Flutter and Dart programming language.",
      rating: 4.8,
      students: "1,760+",
      price: "219",
    },
    {
      icon: "fas fa-chart-bar",
      title: "Power BI & Data Visualization",
      desc: "Create interactive dashboards and reports with Power BI, DAX, data modeling, and advanced visualization techniques.",
      rating: 4.9,
      students: "2,150+",
      price: "189",
    },
  ];

  // Simulate loading more courses
  viewMoreButtons.courses.innerHTML =
    '<i class="fas fa-spinner fa-spin"></i> Loading...';
  viewMoreButtons.courses.disabled = true;

  setTimeout(() => {
    const coursesContainer = document.querySelector(".courses-container");

    additionalCourses.forEach((course) => {
      const courseCard = document.createElement("div");
      courseCard.className = "course-card";
      courseCard.innerHTML = `
                <div class="course-icon">
                    <i class="${course.icon}"></i>
                </div>
                <div class="course-content">
                    <h3>${course.title}</h3>
                    <p>${course.desc}</p>
                    <div class="course-meta">
                        <div class="course-rating">
                            ${'<i class="fas fa-star"></i>'.repeat(5)}
                            <span>${course.rating}</span>
                        </div>
                        <div class="course-enrollment">${
                          course.students
                        } students</div>
                    </div>
                    <div class="course-price">$${course.price}</div>
                </div>
            `;
      coursesContainer.appendChild(courseCard);
    });

    viewMoreButtons.courses.innerHTML = "All Courses Loaded";
    viewMoreButtons.courses.style.opacity = "0.5";
    viewMoreButtons.courses.disabled = true;

    alert("Additional courses loaded successfully!");
  }, 1500);
});

// View More Stories
viewMoreButtons.stories.addEventListener("click", () => {
  alert(
    "Loading more success stories... This would show more photographs in a real implementation."
  );
  viewMoreButtons.stories.innerHTML = "More Stories Coming Soon";
  viewMoreButtons.stories.disabled = true;
});

// View More Reviews
viewMoreButtons.reviews.addEventListener("click", () => {
  alert(
    "Loading more Google reviews... This would fetch additional reviews in a real implementation."
  );
  viewMoreButtons.reviews.innerHTML = "All Reviews Loaded";
  viewMoreButtons.reviews.disabled = true;
});

// View More Offers
viewMoreButtons.offers.addEventListener("click", () => {
  alert(
    "Loading more special offers... This would show additional offers in a real implementation."
  );
  viewMoreButtons.offers.innerHTML = "More Offers Coming Soon";
  viewMoreButtons.offers.disabled = true;
});

// View More Testimonials
viewMoreButtons.testimonials.addEventListener("click", () => {
  alert(
    "Loading more student testimonials... This would show additional testimonials in a real implementation."
  );
  viewMoreButtons.testimonials.innerHTML = "All Testimonials Loaded";
  viewMoreButtons.testimonials.disabled = true;
});

// View More Mentors
viewMoreButtons.mentors.addEventListener("click", () => {
  alert(
    "Loading more expert mentors... This would show additional mentors in a real implementation."
  );
  viewMoreButtons.mentors.innerHTML = "More Mentors Coming Soon";
  viewMoreButtons.mentors.disabled = true;
});

// Show Your Love Button
showLoveBtn.addEventListener("click", () => {
  const originalText = showLoveBtn.innerHTML;
  showLoveBtn.innerHTML =
    '<i class="fas fa-heart"></i> Thank You for Your Love!';
  showLoveBtn.disabled = true;

  // Create floating hearts
  for (let i = 0; i < 15; i++) {
    createFloatingHeart();
  }

  setTimeout(() => {
    showLoveBtn.innerHTML = originalText;
    showLoveBtn.disabled = false;
  }, 3000);
});

// Create floating hearts animation
function createFloatingHeart() {
  const heart = document.createElement("div");
  heart.innerHTML = '<i class="fas fa-heart"></i>';
  heart.style.position = "fixed";
  heart.style.color = "#ef4444";
  heart.style.fontSize = Math.random() * 20 + 15 + "px";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.top = "100vh";
  heart.style.opacity = "0.8";
  heart.style.zIndex = "9999";
  heart.style.pointerEvents = "none";
  document.body.appendChild(heart);

  const animation = heart.animate(
    [
      { transform: "translateY(0) rotate(0deg)", opacity: 0.8 },
      {
        transform: `translateY(-${Math.random() * 300 + 200}px) rotate(${
          Math.random() * 360
        }deg)`,
        opacity: 0,
      },
    ],
    {
      duration: Math.random() * 2000 + 2000,
      easing: "cubic-bezier(0.215, 0.610, 0.355, 1)",
    }
  );

  animation.onfinish = () => heart.remove();
}

// Initialize with email tab active by default
document.getElementById("email").focus();

// Add scroll effect to header
window.addEventListener("scroll", () => {
  const header = document.querySelector("header");
  if (window.scrollY > 50) {
    header.style.boxShadow = "0 10px 30px rgba(0, 0, 0, 0.1)";
    header.style.background = "rgba(255, 255, 255, 0.95)";
    header.style.backdropFilter = "blur(10px)";
  } else {
    header.style.boxShadow = "0 4px 12px rgba(0, 0, 0, 0.05)";
    header.style.background = "white";
    header.style.backdropFilter = "none";
  }
});

// Add loading animation to buttons on click
document.querySelectorAll(".btn").forEach((button) => {
  button.addEventListener("click", function (e) {
    if (
      this.classList.contains("btn-view-more") ||
      this.classList.contains("btn-love")
    ) {
      return; // Skip for view more and love buttons
    }

    const originalText = this.innerHTML;
    this.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
    this.disabled = true;

    setTimeout(() => {
      this.innerHTML = originalText;
      this.disabled = false;
    }, 1500);
  });
});

// Keyboard shortcuts
document.addEventListener("keydown", (e) => {
  // Escape key closes modals
  if (e.key === "Escape") {
    if (loginModal.style.display === "flex") closeModal(loginModal);
    if (forgotModal.style.display === "flex") closeModal(forgotModal);
    if (otpModal.style.display === "flex") closeModal(otpModal);
  }

  // Ctrl+K opens search
  if (e.ctrlKey && e.key === "k") {
    e.preventDefault();
    searchInput.focus();
  }
});
