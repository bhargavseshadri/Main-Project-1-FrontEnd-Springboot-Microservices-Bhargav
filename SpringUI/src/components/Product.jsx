import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "../axois";
const Product = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [imageUrl, setImageUrl] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    let objectUrl;
    const fetchProduct = async () => {
      try {
        setError("");
        const response = await axios.get(`/products/${id}`);
        setProduct(response.data);
        if (response.data.imageName) {
          try {
             await fetchImage();
          } catch (imageError) {
            console.error("Error fetching product image:", imageError);
          }
        }
      } catch (error) {
        console.error("Error fetching product:", error);
        setError("Could not load this product. Please try again.");
      }
    };

    const fetchImage = async () => {
      const response = await axios.get(
        `/product/${id}/image`,
        { responseType: "blob" }
      );
      objectUrl = URL.createObjectURL(response.data);
      setImageUrl(objectUrl);
    };

    setProduct(null);
    setImageUrl("");
    fetchProduct();
    return () => {
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [id]);

  console.log("URL Parameter ID:", id);
  // console.log("Product Data:", data);

  

  const deleteProduct =  () => {
    try {
       axios.delete(`http://localhost:8080/api/product/${id}`);
      navigate("/"); // Redirect to a different route after successful deletion
      console.log("Product deleted successfully");
      alert("Product deleted successfully");
    } catch (error) {
      console.error("Error deleting product:", error);
      if (error.response) {
        // Error if i am getting it from backend
        console.error("Backend error:", error.response.data);
        alert("Failed to delete product. Backend error.");
      } else if (error.request) {
        // error if network errors
        console.error("Network error:", error.request);
        alert("Failed to delete product. Network error.");
      } else {
        // error if Handle other errors
        console.error("Other error:", error.message);
        alert("Failed to delete product. Please try again.");
      }
    }
  };
  
  const handleEditClick = () => {
    navigate(`/product/update/${id}`); 
  };

  if (error) {
    return <h2 className="text-center" style={{ padding: "10rem" }}>{error}</h2>;
  }
  if (!product) {
    return (
      <h2 className="text-center" style={{ padding: "10rem" }}>
        Loading...
      </h2>
    );
  }
  return (
    <>
      <div className="containers">
        {/* <div className="left-column-img"> */}
          {imageUrl && <img
          className="left-column-img"
          src={imageUrl}
          alt={product.imageName}
        />}

        {/* </div> */}
        <div className="right-column">
          <div className="product-description">
            <span>{product.category}</span>
            <h1>{product.name}</h1>
            <h5>{product.brand}</h5>
            <p>{product.description ?? product.desc}</p>
          </div>

          <div className="product-price">
            <span>{"$" + product.price}</span>
            <a href="#" className="cart-btn">
              Add to cart
            </a>
            <h6>
              Stock Available :{" "}
              <i style={{ color: "green", fontWeight: "bold" }}>
                {product.stockQuantity ?? product.quantity}
              </i>
            </h6>
            <p className="release-date">
              <h6>Product listed on:</h6>
              <i> {new Date(product.releaseDate).toLocaleDateString()}</i>
            </p>
          </div>
          <div className="update-button ">
            <button className="btn btn-primary" type="button"  onClick={handleEditClick}>
              Update
            </button> 
            {/* <UpdateProduct product={product} onUpdate={handleUpdate} /> */}
            <button
              className="btn btn-primary"
              type="button"
              onClick={deleteProduct}
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Product;
