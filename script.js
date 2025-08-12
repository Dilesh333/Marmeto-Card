const API_URL =
  "https://cdn.shopify.com/s/files/1/0637/8720/4773/files/product-data.json?v=1739283194";

const loadProductData = async () => {
  try {
    const res = await fetch(API_URL);
    const data = await res.json();
    console.log(data);

    //images fetch
    const images = data.product.images;
    //main image
    const mainImage = document.getElementById("mainImage");
    mainImage.src = images[0].src;
    
    //small image (using map)
    document.querySelector(".small-image").innerHTML = data.product.images
      .map((img) => `<img src="${img.src}" width="115px" height="115px">`)
      .join("");





    //text-area
    document.querySelector(".brand").textContent = data.product.vendor;
    document.querySelector(".title").textContent = data.product.title;

    // Convert price strings
    const compareAt = Number(data.product.compare_at_price.replace("$", ""));
    const price = Number(data.product.price.replace("$", ""));

    document.querySelector(".price").textContent = `$${price.toFixed(2)}`;
    document.querySelector(".price-mrp").textContent = `$${compareAt.toFixed(2)}`;

    if (compareAt > price) {
      const discountPrice = Math.floor(((compareAt - price) / compareAt) * 100);
      document.querySelector(".discount").textContent = discountPrice + "% OFF";
    }
  } catch (error) {
    console.error("Error fetching product data:", error);
  }
};

loadProductData();
