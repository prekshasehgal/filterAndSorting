const products = [
  { id: 1, name: "Smart Mirror", price: 7999, category: "Electronics", description: "AI-powered mirror with voice assistant and weather updates.", image: "https://media.istockphoto.com/id/2173076097/photo/finger-touch-interaction-with-led-light-and-digital-interface-in-a-modern-bathroom-setting.jpg?s=612x612&w=0&k=20&c=0TVtPdBIkNLTYma6lEz1H1YKnpQ5BqP9-1bQjmHlAHI=" },
  { id: 2, name: "Vintage Denim Jacket", price: 2199, category: "Clothing", description: "Classic denim jacket with a modern twist.", image: "https://media.istockphoto.com/id/1699616154/photo/denim-texture-in-close-up-view-with-copy-space-isolate-on-white-background-with-clipping-path.jpg?s=612x612&w=0&k=20&c=7C0NC4D1UEFu6JM5f5mDJ6AlvwjoSM0g4dSzTxtJW-E=" },
  { id: 3, name: "The Art of Thinking Clearly", price: 499, category: "Books", description: "A deep dive into cognitive biases and human decision-making.", image: "https://media.istockphoto.com/id/2149672003/photo/woman-with-brain-overlay-and-abstract-accents-on-textured-background-conceptual-art.jpg?s=612x612&w=0&k=20&c=JcEbjOi8uzKGwPdx0FWhdCJcm2eVzUS5aAWRrllO3dE=" },
  { id: 4, name: "Robot Vacuum Cleaner", price: 12499, category: "Electronics", description: "Self-charging smart vacuum with room mapping.", image: "https://media.istockphoto.com/id/1063579066/photo/robot-vacuum-cleaner-on-wood-laminate-floor-smart-life-concepts.jpg?s=612x612&w=0&k=20&c=vhboSujEXD6XVjMBbB7hKoMmm9w1Uyr6VYnmRG4K7Hc=" },
  { id: 5, name: "Silk Pajama Set", price: 1799, category: "Clothing", description: "Luxurious silk pajamas for ultimate comfort.", image: "https://media.istockphoto.com/id/1469913683/photo/closet-full-of-mens-silk-outerwear.jpg?s=612x612&w=0&k=20&c=X3ud05gR1Nl56zsmjKFRlVjNN3Ndjgpk7Ahx30UVsDw=" },
  { id: 6, name: "Deep Work by Cal Newport", price: 349, category: "Books", description: "Learn how to focus in a distracted world.", image: "https://media.istockphoto.com/id/1466815236/photo/drone-aerial-yaquina-bay-bridge-scaffolding-restoration-newport-oregon-coast-photo-51.jpg?s=612x612&w=0&k=20&c=8_LcfVU3qCED2BuOvyGx7RgcKrAAY1jIJXwu4AzS5Qo=" },
  { id: 7, name: "Smart Air Fryer", price: 6999, category: "Home & Kitchen", description: "Oil-free cooking with app-controlled features.", image: "https://media.istockphoto.com/id/2194336331/photo/woman-using-smart-application-on-phone-to-control-smart-kitchen-appliance.jpg?s=612x612&w=0&k=20&c=UnupNA2kvTgnZTd3hLuvthA0bz9UJJZbqogwrTr0tHE=" },
  { id: 8, name: "Athletic Compression Leggings", price: 1399, category: "Clothing", description: "Breathable leggings for high-performance workouts.", image: "https://media.istockphoto.com/id/490727476/photo/athlete-runs-on-the-wet-asphalt.jpg?s=2048x2048&w=is&k=20&c=0XzQtdD8nERY166DEyWwlJa-Ows23CvnqZCfgBRbmXI=" },
  { id: 9, name: "Atomic Habits", price: 425, category: "Books", description: "Build good habits and break bad ones.", image: "https://media.istockphoto.com/id/1128503518/photo/dopamine-molecule.jpg?s=612x612&w=0&k=20&c=x2vi6eZEl0Gpsk8qfia_8_1rsHfF_v1j8n8eZ_6vkCs=" },
  { id: 10, name: "Solar Power Bank", price: 899, category: "Electronics", description: "Portable solar charger for mobile devices.", image: "https://media.istockphoto.com/id/832137630/photo/solar-power-bank-charging-smart-phone.jpg?s=612x612&w=0&k=20&c=ei_1-DDtVzxZWVFcOCijxMuOFyhJ-PlgLpT724ZbL0c=" },
  { id: 11, name: "Ceramic Plant Pots (Set of 3)", price: 799, category: "Home & Garden", description: "Minimalist planters for indoor plants.", image: "https://media.istockphoto.com/id/165886935/photo/plants-in-pots.jpg?s=612x612&w=0&k=20&c=5eQSYd5ZXaiRI1yeBcP8WbPf-0N6h90riBz_UKTmGgo=" },
  { id: 12, name: "Men's Wool Overcoat", price: 4999, category: "Clothing", description: "Elegant coat for winter wear.", image: "https://media.istockphoto.com/id/1169899398/photo/beige-wool-coat-hanging-on-clothes-hanger-on-white-background.jpg?s=612x612&w=0&k=20&c=Dboobt-wKTp_t5FLZNkluhajeh8-XcNPwIDwJEvSqO8=" },
  { id: 13, name: "The Lean Startup", price: 379, category: "Books", description: "Entrepreneurship and innovation strategies.", image: "https://media.istockphoto.com/id/851487992/photo/lean-transformation-and-management-concept.jpg?s=612x612&w=0&k=20&c=73QhenTAZpYdoLwz1X5qVSwINX8h_Ic8KTT1IkNg07Q=" },
  { id: 14, name: "Smart LED Light Strip", price: 1299, category: "Electronics", description: "Customizable lighting with music sync.", image: "https://media.istockphoto.com/id/1486369766/vector/set-movie-clapper-play-video-cinema-camera-laptop-with-4k-video-screen-tv-smart-and-icon.jpg?s=612x612&w=0&k=20&c=fgF46MvYXjNgyszvEQZXMY2ZBHdiUfhW8bBpeH1fvIA=" },
  { id: 15, name: "Yoga Mat with Alignment Lines", price: 1099, category: "Fitness", description: "Non-slip mat ideal for yoga & pilates.", image: "https://media.istockphoto.com/id/2225967586/photo/fitness-gear-ready.jpg?s=612x612&w=0&k=20&c=M9SQUKzIRjEiWE6aLRVmP7I49iQ7rWUL6M9DEAKFMqQ=" },
  { id: 16, name: "Leather Sling Bag", price: 1999, category: "Accessories", description: "Compact crossbody bag with vintage style.", image: "https://media.istockphoto.com/id/478271069/photo/leather-sling-bag.jpg?s=612x612&w=0&k=20&c=2_6LmFRUuiuvjD4hJH9oCC5uphLROtR7G5TuvY2TJmk=" }
];

    
    
    
   

  
    

    const productGrid = document.getElementById("productGrid");
    const searchInput = document.getElementById("searchInput");
    const filterCategory = document.getElementById("filterCategory");
    const sortBy = document.getElementById("sortBy");
    const toggleTheme = document.getElementById("toggleTheme");

 
    

    function renderProducts(list) {
      productGrid.innerHTML = "";
      list.forEach(product => {
        const card = document.createElement("div");
        card.className = "product-card";
        card.innerHTML = `
          <img src="${product.image}" alt="${product.name}">
          <div class="product-info">
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <div class="price">₹ ${product.price}</div>
            <button class="add-to-cart">Add to Cart</button>
          </div>
        `;
        productGrid.appendChild(card);
      });
    }

  
    
    function updateProducts() {
      let filtered = [...products];


    



      const search = searchInput.value.toLowerCase();
      filtered = filtered.filter(p => p.name.toLowerCase().includes(search));

      

      const category = filterCategory.value;
      if (category !== "all") {
        filtered = filtered.filter(p => p.category === category);
      }


      

      const sortValue = sortBy.value;
      if (sortValue === "az") {
        filtered.sort((a, b) => a.name.localeCompare(b.name));
      } else if (sortValue === "za") {
        filtered.sort((a, b) => b.name.localeCompare(a.name));
      } else if (sortValue === "lowToHigh") {
        filtered.sort((a, b) => a.price - b.price);
      } else if (sortValue === "highToLow") {
        filtered.sort((a, b) => b.price - a.price);
      }

      renderProducts(filtered);
    }


    

    searchInput.addEventListener("input", updateProducts);
    filterCategory.addEventListener("change", updateProducts);
    sortBy.addEventListener("change", updateProducts);

    toggleTheme.addEventListener("click", () => {
      document.body.classList.toggle("dark");
      toggleTheme.innerText = document.body.classList.contains("dark") ? "☀️ Light Mode" : "🌙 Dark Mode";
    });

    
    

    renderProducts(products);