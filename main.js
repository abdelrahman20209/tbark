document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".card-btn");

  buttons.forEach((btn) => {
    btn.addEventListener("mouseenter", () => {
      buttons.forEach((other) => {
        if (other !== btn) {
          other.style.opacity = "0.7";
          other.style.filter = "grayscale(20%)";
        }
      });
    });

    btn.addEventListener("mouseleave", () => {
      buttons.forEach((other) => {
        other.style.opacity = "";
        other.style.filter = "";
      });
    });

    btn.addEventListener("click", function (e) {
      e.preventDefault();
      const target = this.href;

      const ripple = document.createElement("span");
      ripple.style.cssText = `
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 0, 0, 0.4);
        width: 10px; height: 10px;
        top: 50%; left: 50%;
        transform: translate(-50%,-50%) scale(0);
        animation: ripple-burst 0.55s ease-out forwards;
        pointer-events: none;
      `;
      this.appendChild(ripple);

      if (!document.getElementById("ripple-style")) {
        const style = document.createElement("style");
        style.id = "ripple-style";
        style.textContent = `
          @keyframes ripple-burst {
            to { transform: translate(-50%,-50%) scale(28); opacity: 0; }
          }
        `;
        document.head.appendChild(style);
      }

      setTimeout(() => {
        ripple.remove();
        window.location.href = target;
      }, 480);
    });
  });

  const logo = document.querySelector(".logo");
  if (logo) {
    logo.addEventListener("mouseenter", () => {
      logo.style.transform = "scale(1.06) rotate(-2deg)";
      logo.style.transition =
        "transform 0.4s cubic-bezier(0.34,1.56,0.64,1), filter 0.4s ease";
    });
    logo.addEventListener("mouseleave", () => {
      logo.style.transform = "";
    });
  }
});
