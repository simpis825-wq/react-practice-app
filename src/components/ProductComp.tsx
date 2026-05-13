import { useLocation } from "react-router";
import { useContext } from "react";// is to consume data
import { CreateContextObj } from "./Context";
 
function ViewProduct() {
  let { state } = useLocation(); // to navigate this 
  //the state property is a way to pass data from one route to another without putting it in the URL
  const { addToCart } = useContext(CreateContextObj);
 
  return (
    <div>
      <div className="container mt-4">
        {state ? (
          <div className="card mb-3" key={state.id}>
            <div className="row g-0">
              {/* Image Column */}
              <div className="col-md-6">
                <img
                  src={state.image} // Access properties directly from state
                  className="img-fluid rounded-start"
                  alt={state.title}
                />
              </div>
              {/* Data Column */}
              <div className="col-md-6">
                <div className="card-body">
                  <h5 className="card-title">{state.title}</h5>
                  <p className="card-text">{state.description}</p>
                  <p className="card-text">
                    <small className="text-muted">Price: ${state.price}</small>
                  </p>
 
                  <button
                    type="button"
                    className="btn btn-info"
                    onClick={() => addToCart(state)}
                  >
                    Add To Cart
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <p>No product data found.</p>
        )}
      </div>
    </div>
  );
}
 
export default ViewProduct;
 
