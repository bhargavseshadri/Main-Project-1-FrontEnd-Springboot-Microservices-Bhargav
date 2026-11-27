import React, { useState } from "react";
import axios from "../axois";

const AddProduct = () => {
  const [product, setProduct] = useState({
    name: "",
    brand: "",
    description: "",
    price: "",
    category: "",
    stockQuantity: "",
    releaseDate: "",
    productAvailable: false,
  });
  const [image, setImage] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProduct({ ...product, [name]: value });
  };

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
    // setProduct({...product, image: e.target.files[0]})
  };

  const submitHandler = async (event) => {
    event.preventDefault();
    setErrorMessage("");

    if (!image) {
      setErrorMessage("Please choose a product image.");
      return;
    }

    const formData = new FormData();
    formData.append("imageFile", image);
    const backendProduct = {
      name: product.name,
      brand: product.brand,
      desc: product.description,
      price: Number(product.price),
      category: product.category,
      quantity: Number(product.stockQuantity),
      releaseDate: product.releaseDate,
      available: product.productAvailable,
    };
    formData.append(
      "product",
      new Blob([JSON.stringify(backendProduct)], { type: "application/json" })
    );

    try {
      setIsSubmitting(true);
      const response = await axios.post("/product", formData);
      console.log("Product added successfully:", response.data);
      alert("Product added successfully");
    } catch (error) {
      console.error("Error adding product:", error);
      const backendMessage = error.response?.data;
      setErrorMessage(
        typeof backendMessage === "string"
          ? backendMessage
          : backendMessage?.message || error.message || "Could not add product."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="center-container">
      <form className="row g-3 pt-5" onSubmit={submitHandler}>
        {errorMessage && (
          <div className="col-12" role="alert" style={{ color: "#b02a37" }}>
            {errorMessage}
          </div>
        )}
        <div className="col-md-6">
          <label className="form-label">
            <h6>Name</h6>
          </label>
          <input
            type="text"
            className="form-control"
            placeholder="Product Name"
            onChange={handleInputChange}
            value={product.name}
            name="name"
          />
        </div>
        <div className="col-md-6">
          <label className="form-label">
            <h6>Brand</h6>
          </label>
          <input
            type="text"
            name="brand"
            className="form-control"
            placeholder="Enter your Brand"
            value={product.brand}
            onChange={handleInputChange}
            id="brand"
          />
        </div>
        <div className="col-12">
          <label className="form-label">
            <h6>Description</h6>
          </label>
          <input
            type="text"
            className="form-control"
            placeholder="Add product description"
            value={product.description}
            name="description"
            onChange={handleInputChange}
            id="description"
          />
        </div>
        <div className="col-5">
          <label className="form-label">
            <h6>Price</h6>
          </label>
          <input
            type="number"
            className="form-control"
            placeholder="Eg: $1000"
            onChange={handleInputChange}
            value={product.price}
            name="price"
            id="price"
          />
        </div>
        <div className="col-md-6">
          <label className="form-label">
            <h6>Category</h6>
          </label>
          <input
            type="text"
            className="form-control"
            placeholder="Eg : Fashion, Electronics etc ..."
            onChange={handleInputChange}
            value={product.category}
            name="category"
            id="category"
          />
        </div>

        <div className="col-md-4">
          <label className="form-label">
            <h6>Stock Quantity</h6>
          </label>
          <input
            type="text"
            className="form-control"
            placeholder="Stock Remaining"
            onChange={handleInputChange}
            value={product.stockQuantity}
            name="stockQuantity"
            // value={`${stockAlert}/${stockQuantity}`}
            id="stockQuantity"
          />
        </div>
        <div className="col-md-4">
          <label className="form-label">
            <h6>Release Date</h6>
          </label>
          <input
            type="date"
            className="form-control"
            value={product.releaseDate}
            name="releaseDate"
            onChange={handleInputChange}
            id="releaseDate"
          />
        </div>
        {/* <input className='image-control' type="file" name='file' onChange={(e) => setProduct({...product, image: e.target.files[0]})} />
    <button className="btn btn-primary" >Add Photo</button>  */}
        <div className="col-md-4">
          <label className="form-label">
            <h6>Image</h6>
          </label>
          <input
            className="form-control"
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            required
          />
        </div>
        <div className="col-12">
          <div className="form-check">
            <input
              className="form-check-input"
              type="checkbox"
              name="productAvailable"
              id="gridCheck"
              checked={product.productAvailable}
              onChange={(e) =>
                setProduct({ ...product, productAvailable: e.target.checked })
              }
            />
            <label className="form-check-label">Product Available</label>
          </div>
        </div>
        <div className="col-12">
          <button
            type="submit"
            className="btn btn-primary"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Submitting…" : "Submit"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddProduct;
