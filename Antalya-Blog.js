      function toggleMenu(item) {
        document.querySelectorAll(".sub-menu-wrap").forEach((menu) => {
          if (menu !== item.querySelector(".sub-menu-wrap")) {
            menu.classList.remove("open-menu");
          }
        });

        const subMenu = item.querySelector(".sub-menu-wrap");
        subMenu.classList.toggle("open-menu");
      }

      const translations = {};
