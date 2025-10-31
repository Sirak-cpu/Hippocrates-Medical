// Wait for DOM to load
document.addEventListener("DOMContentLoaded", () => {
  const imageCards = document.querySelectorAll("#gallery .image-card");
  const overlay = document.getElementById("overlay");
  const overlayImg = document.getElementById("overlayImg");
  const overlayH3 = document.getElementById("overlayH3");
  const overlayH2 = document.getElementById("overlayH2");
  const overlayP = document.getElementById("overlayP");
  const performaPanel = document.getElementById("performaPanel");
  const performaList = document.getElementById("performaList");
  const performaBadge = document.getElementById("performaBadge");
  const performaBadgeMobile = document.getElementById("performaBadgeMobile");
  const toggleImagesBtn = document.getElementById("toggle-images");
  const slides = document.querySelectorAll("#slides .slide");
  const prevBtn = document.getElementById("prev");
  const nextBtn = document.getElementById("next");
  const indicators = document.getElementById("indicators");
  const menuBtn = document.getElementById("menu-btn");
  const menu = document.getElementById("menu");
  const mobileMenu = document.getElementById("mobile-menu");
  const sendRequestBtn = document.getElementById("sendRequestBtn");
  // const gallerySection = document.getElementById("gallerySection");
  // const galleryBtn = document.getElementById("galleryBtn");

  let currentSlide = 0;
  let allProducts = []; // Simulated product data (replace with API call if needed)

  // Simulated product data (for demonstration)
  allProducts = [
    {
      id: "1",
      title: "Chemistry Machine",
      image_url: "./Logo/10_chemistry_machine.jpg",
      description: "High-quality medical equipment.",
      price: 1200,
      availability: "In Stock",
    },
    {
      id: "2",
      title: "Ceiling OR Light",
      image_url: "./Logo/11_ceiling_or_light.jpeg",
      description: "Advanced lighting system.",
      price: 850,
      availability: "In Stock",
    },
    {
      id: "3",
      title: "Suction Machine",
      image_url: "./Logo/10_chemistry_machine.jpg",
      description: "Efficient suction device.",
      price: 450,
      availability: "Out of Stock",
    },
    {
      id: "4",
      title: "Spirometer",
      image_url: "./Logo/13_spirometer.jpg",
      description: "Portable lung function tester.",
      price: 320,
      availability: "In Stock",
    },
    {
      id: "5",
      title: "Ultrasound",
      image_url: "./Logo/14_ultrasound.jpeg",
      description: "High-resolution imaging.",
      price: 2500,
      availability: "In Stock",
    },
    {
      id: "6",
      title: "Ultrasound 2",
      image_url: "./Logo/14_ultrasound.jpeg",
      description: "Advanced portable ultrasound.",
      price: 2200,
      availability: "In Stock",
    },
    {
      id: "7",
      title: "OR Table",
      image_url: "./Logo/16_or_table_.jpg",
      description: "Adjustable operating table.",
      price: 1800,
      availability: "In Stock",
    },
    {
      id: "8",
      title: "Infant Warmer",
      image_url: "./Logo/17_infant_warmer.jpg",
      description: "Temperature-controlled warmer.",
      price: 900,
      availability: "In Stock",
    },
    {
      id: "9",
      title: "Patient Monitor",
      image_url: "./Logo/18_patient_monitor.webp",
      description: "Multi-parameter monitor.",
      price: 1500,
      availability: "In Stock",
    },
    {
      id: "10",
      title: "Nebulizer",
      image_url: "./Logo/19_nebulizer.webp",
      description: "Portable respiratory therapy.",
      price: 120,
      availability: "In Stock",
    },
    {
      id: "11",
      title: "Patient Bed",
      image_url: "./Logo/20_patient_bed.jpg",
      description: "Adjustable hospital bed.",
      price: 750,
      availability: "Out of Stock",
    },
    {
      id: "12",
      title: "Fetal Monitor",
      image_url: "./Logo/22_fetal_moniotr_.jpg",
      description: "Wireless fetal heart rate.",
      price: 1100,
      availability: "In Stock",
    },
    {
      id: "13",
      title: "Mobile OR Light 2",
      image_url: "./Logo/2_mobile_or_light.jpg",
      description: "Portable operating light.",
      price: 650,
      availability: "In Stock",
    },
    {
      id: "14",
      title: "Ultrasound",
      image_url: "./Logo/3_ultrasound.jpg",
      description: "Compact ultrasound scanner.",
      price: 2000,
      availability: "In Stock",
    },
    {
      id: "15",
      title: "CBC Machine",
      image_url: "./Logo/5_cbc.jpg",
      description: "Automated blood count analyzer.",
      price: 3800,
      availability: "In Stock",
    },
    {
      id: "16",
      title: "Ultrasound 2",
      image_url: "./Logo/6_ultrasound.png",
      description: "Color Doppler ultrasound.",
      price: 2800,
      availability: "In Stock",
    },
    {
      id: "17",
      title: "Oxygen Concentrator",
      image_url: "./Logo/7_oxygen_concentrator.jpg",
      description: "Home oxygen device.",
      price: 550,
      availability: "In Stock",
    },
    {
      id: "18",
      title: "Digital Shaker",
      image_url: "./Logo/8_digital_shaker.jpeg",
      description: "Laboratory digital shaker.",
      price: 250,
      availability: "Out of Stock",
    },
    {
      id: "19",
      title: "Mobile OR Light 3",
      image_url: "./Logo/9_mobile_or_light.jpg",
      description: "Battery-powered mobile light.",
      price: 700,
      availability: "In Stock",
    },
  ];

  // Slide show functionality
  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.remove("opacity-100");
      slide.classList.add("opacity-0");
      if (i === index) {
        slide.classList.add("opacity-100");
      }
    });
    updateIndicators();
  }

  function updateIndicators() {
    indicators.innerHTML = "";
    slides.forEach((_, i) => {
      const dot = document.createElement("div");
      dot.classList.add(
        "w-3",
        "h-3",
        "rounded-full",
        "bg-white/50",
        "cursor-pointer"
      );
      if (i === currentSlide) dot.classList.add("bg-white");
      dot.addEventListener("click", () => showSlide(i));
      indicators.appendChild(dot);
    });
  }

  prevBtn.addEventListener("click", () => {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(currentSlide);
  });

  nextBtn.addEventListener("click", () => {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
  });

  showSlide(currentSlide);
  setInterval(() => {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
  }, 5000);

  // Mobile menu toggle
  menuBtn.addEventListener("click", () => {
    const hamburgerIcon = document.getElementById("hamburger-icon");
    const closeIcon = document.getElementById("close-icon");
    const isOpen = mobileMenu.classList.contains("flex");

    if (isOpen) {
      mobileMenu.classList.remove("flex");
      mobileMenu.classList.add("hidden");
      hamburgerIcon.classList.remove("hidden");
      closeIcon.classList.add("hidden");
    } else {
      mobileMenu.classList.remove("hidden");
      mobileMenu.classList.add("flex");
      hamburgerIcon.classList.add("hidden");
      closeIcon.classList.remove("hidden");
    }
  });

  // Show details when image is clicked
  imageCards.forEach((card) => {
    const img = card.querySelector("img");
    img.addEventListener("click", () => {
      const imgSrc = img.src;
      const title = card.querySelector("h3").textContent;
      const productId = card.dataset.id;
      const product = allProducts.find((p) => p.id === productId);
      if (product) {
        overlayImg.src = imgSrc;
        overlayH3.textContent = title;
        overlayH2.textContent = "Product Details";
        overlayP.innerHTML = `
<strong>Description:</strong> ${product.description}<br>
<strong>Price:</strong> $${product.price}<br>
<strong>Availability:</strong> ${product.availability}
`;
        overlay.classList.remove("hidden");
      }
    });
  });

  // Add product to Performa when "+" button is clicked
  document.querySelectorAll("#gallery .plus-btn").forEach((button) => {
    button.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const card = button.closest(".image-card");
      const productId = card.dataset.id;
      const product = allProducts.find((p) => p.id === productId);

      if (product) {
        let addedProducts = JSON.parse(
          localStorage.getItem("addedProducts") || "[]"
        );
        if (!addedProducts.some((p) => p.id === productId)) {
          addedProducts.push({
            id: productId,
            title: product.title,
            image_url: product.image_url,
            description: product.description,
            price: product.price,
            availability: product.availability,
          });
          localStorage.setItem("addedProducts", JSON.stringify(addedProducts));
          updatePerformaBadge();
          console.log(
            `Added to Performa: ${product.title} (ID: ${productId}) - Price: $${product.price}`
          );
        }
      }
    });
  });

  // Toggle Performa Panel
  window.togglePerformaPanel = function (event) {
    event.preventDefault();
    const addedProducts = JSON.parse(
      localStorage.getItem("addedProducts") || "[]"
    );
    performaList.innerHTML = addedProducts
      .map(
        (product) => `
<li class="flex items-center justify-center px-4">
<img src="${product.image_url}" alt="${product.title}" class="w-16 h-16 object-cover rounded">
<div>
<h3 class="font-semibold">${product.title}</h3>
</div>
<button class="remove-btn bg-blue-500 text-black px-4 py-1 rounded hover:bg-red-600" onclick="removeItem('${product.id}')">Remove</button>
</li>
`
      )
      .join("");
    performaPanel.classList.toggle("hidden");
  };

  // Hide Performa Panel
  window.hidePerformaPanel = function () {
    performaPanel.classList.add("hidden");
  };

  // Hide overlay
  window.hideDetails = function () {
    overlay.classList.add("hidden");
  };

  // Remove item from Performa
  window.removeItem = function (productId) {
    let addedProducts = JSON.parse(
      localStorage.getItem("addedProducts") || "[]"
    );
    const initialLength = addedProducts.length;
    addedProducts = addedProducts.filter((p) => p.id !== productId);
    if (addedProducts.length < initialLength) {
      localStorage.setItem("addedProducts", JSON.stringify(addedProducts));
      updatePerformaBadge();
      togglePerformaPanel({ preventDefault: () => {} }); // Refresh panel
    }
  };

  // Send request (placeholder - replace with API call)
  window.sendRequest = function () {
    const addedProducts = JSON.parse(
      localStorage.getItem("addedProducts") || "[]"
    );
    if (addedProducts.length > 0) {
      // Simulate sending request (replace with fetch/post to your API)
      console.log("Sending request for:", addedProducts);
      alert(
        "Request sent for: " + addedProducts.map((p) => p.title).join(", ")
      );
      localStorage.removeItem("addedProducts"); // Clear after sending
      updatePerformaBadge();
      hidePerformaPanel();
    } else {
      alert("No items to send!");
    }
  };

  // Update Performa badge count
  function updatePerformaBadge() {
    const addedProducts = JSON.parse(
      localStorage.getItem("addedProducts") || "[]"
    );
    performaBadge.textContent = addedProducts.length;
    performaBadgeMobile.textContent = addedProducts.length;
  }

  // Toggle Gallery Section
  // Gallery Toggle (Toggle gallery section visibility)
  const galleryBtn = document.querySelectorAll("#galleryBtn");
  const gallerySection = document.getElementById("gallerySection");

  galleryBtn.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      gallerySection.classList.toggle("hidden");
      if (!gallerySection.classList.contains("hidden")) {
        gallerySection.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
  // window.toggleGallery = function (event) {
  // event.preventDefault();
  // gallerySection.classList.toggle("hidden");
  // };
  // galleryBtn.addEventListener("click", function () {
  // gallerySection.classList.remove("hidden");
  // gallerySection.scrollIntoView({ behavior: "smooth" });
  // });

  // Toggle hidden products
  toggleImagesBtn.addEventListener("click", () => {
    const hiddenCards = document.querySelectorAll(
      "#gallery .image-card.hidden"
    );
    if (hiddenCards.length > 0) {
      hiddenCards.forEach((card) => card.classList.remove("hidden"));
      toggleImagesBtn.textContent = "See Less";
    } else {
      allProducts.slice(8).forEach((product) => {
        const card = document.querySelector(
          `#gallery .image-card[data-id="${product.id}"]`
        );
        if (card) card.classList.add("hidden");
      });
      toggleImagesBtn.textContent = "See More";
    }
  });

  // Initial badge update
  updatePerformaBadge();

  // Hide Performa Panel when clicking outside
  performaPanel.addEventListener("click", (e) => {
    if (e.target === performaPanel) {
      hidePerformaPanel();
    }
  });
});
