import React, { useContext } from "react";
import { Link } from "react-router-dom";
import AppContext from "../Context/Context";

const Home = () => {
  const { data, isError } = useContext(AppContext);
  console.log(data);
  if (isError) {
    return <h2 className="text-center" style={{ padding: "10rem" }}>{isError}</h2>;
  }


  return (
    <>
      {isError && <h2>{isError}</h2>}
      

      <div className="grid">
        {data&&data.map((curProduct) => {
          const { id, brand, name, price } = curProduct;
          return (
            <div
              className="card mb-3"
              style={{
                width: "18rem",
                minHeight: "24rem",
                boxShadow: "rgba(0, 0, 0, 0.24) 0px 2px 3px",
              }}
              key={id}
            >
              <div className="card-body" style={{ position: "relative" }}>
                <Link
                  to={`/api/products/${id}`}
                  style={{ textDecoration: "none" }}
                >
                  <img
                    src={`http://localhost:8080/api/product/${id}/image`}
                    alt={name || "Product"}
                    className="product-card-image"
                    loading="lazy"
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                    }}
                  />
                  <h5 className="card-title mb-0">
                    {name?.toUpperCase()}
                  </h5>
                  <div
                    className="card-description"
                    style={{
                      marginTop: "1rem",
                    }}
                  >
                    <i className="card-brand">{"~ " + brand}</i>
                    <h5 className="card-text mb-0 " style={{ fontWeight: "600" }}>
                      {"$" + price}
                    </h5>
                  </div>
                  <div className="card-button-container">
                    <a
                      href="#"
                      className="btn btn-primary"
                      style={{ marginTop: "0.75rem" }}
                    >
                      Add to Cart
                    </a>
                  </div>
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default Home;
