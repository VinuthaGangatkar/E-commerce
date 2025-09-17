// // import React, { useEffect, useState } from 'react'
// // import './Filter.css'
// // function Filter() {
// //     const[data,setData]=useState([])
// //     console.log(data)
// //     const [items,setItems]=useState(data)
// //     useEffect(()=>{
// //         let fetchData=async()=>{
// //                  try{
// //                   let response= await fetch('https://fakestoreapi.com/products')
// //                  let res=await response.json()
// //                  setData(res)
// //                  }
// //                  catch(error){
// //                     console.log("failed to fetch the data ",error)
// //                  }
// //         }
// //         fetchData()
// //     },[])
// //     const FilterItems=(catItem)=>{
// //      const UpdatedItem =data.filter((curItem)=>{
// //       return curItem.category===catItem
// //         })
// //         setItems(UpdatedItem)
// //     }
// //   return (
// //     <div >
// //         <div className='container text-center mt-5'>
// //       <h1>Example for Filtering the products</h1>
// // <button type="button" className="btn btn-success m-3"
// // onClick={()=>setItems(data)}>All Products</button>
// // <button type="button" className="btn btn-success m-3"
// // onClick={()=>FilterItems("men's clothing")}>Men's clothing</button>
// // <button type="button" className="btn btn-success m-3"
// // onClick={()=>FilterItems("jewelery")}>Jewelery</button>
// // <button type="button" className="btn btn-success m-3"
// // onClick={()=>FilterItems("electronics")}>Electronics</button>
// // <button type="button" className="btn btn-success m-3"
// // onClick={()=>FilterItems("women's clothing")}>Women's clothing</button>
// // </div>
// // <div className='row'>
// //    {items.map((ele,index)=>{
// //  return(
// //     <div className='col-md-3'>
// //         <div className="card">
// //   <img src={ele.image} className="card-img-top img-fuild" alt="..."/>
// //   <div className="card-body">
// //     <p className="card-text">{ele.title.substring(0,15)}</p>
// //     <a href="#" className="btn btn-primary">{ele.category}</a>
// //   </div>
// // </div>
// //         </div>
// //  )
// //    })}
// // </div>
// //     </div>
// //   )
// // }

// // export default Filter;
// import React, { useEffect, useState } from 'react'
// import './Filter.css'

// function Filter() {
//   const [data, setData] = useState([])
//   const [items, setItems] = useState([]) // initially empty

//   useEffect(() => {
//     let fetchData = async () => {
//       try {
//         let response = await fetch('https://fakestoreapi.com/products')
//         let res = await response.json()
//         setData(res)
//         setItems(res) // ✅ set items as well so products appear initially
//       } catch (error) {
//         console.log("failed to fetch the data ", error)
//       }
//     }
//     fetchData()
//   }, [])

//   const FilterItems = (catItem) => {
//     const UpdatedItem = data.filter((curItem) => curItem.category === catItem)
//     setItems(UpdatedItem)
//   }

//   return (
//     <div>
//       <div className='container text-center mt-5'>
//         <h1>Example for Filtering the products</h1>
//         <button
//           type="button"
//           className="btn btn-success m-3"
//           onClick={() => setItems(data)} // ✅ Reset to all products
//         >
//           All Products
//         </button>
//         <button type="button" className="btn btn-success m-3"
//           onClick={() => FilterItems("men's clothing")}>Men's clothing</button>
//         <button type="button" className="btn btn-success m-3"
//           onClick={() => FilterItems("jewelery")}>Jewelery</button>
//         <button type="button" className="btn btn-success m-3"
//           onClick={() => FilterItems("electronics")}>Electronics</button>
//         <button type="button" className="btn btn-success m-3"
//           onClick={() => FilterItems("women's clothing")}>Women's clothing</button>
//       </div>

//       <div className='row'>
//         {items.map((ele, index) => (
//           <div className='col-md-3' key={index}>
//             <div className="card">
//               <img src={ele.image} className="card-img-top img-fluid" alt={ele.title} />
//               <div className="card-body">
//                 <p className="card-text">{ele.title.substring(0, 15)}...</p>
//                 <a href="#" className="btn btn-primary">{ele.category}</a>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   )
// }

// export default Filter;

import React, { useEffect, useState } from "react";
import "./Filter.css";

function Filter() {
  const [data, setData] = useState([]);
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    let fetchData = async () => {
      try {
        let response = await fetch("https://fakestoreapi.com/products");
        let res = await response.json();
        setData(res);
        setItems(res);
      } catch (error) {
        console.log("failed to fetch the data ", error);
      }
    };
    fetchData();
  }, []);

  const FilterItems = (catItem) => {
    if (catItem === "all") {
      setItems(data);
    } else {
      const UpdatedItem = data.filter((curItem) => curItem.category === catItem);
      setItems(UpdatedItem);
    }
  };

  const handleSearch = (e) => {
    setSearch(e.target.value);
    const filtered = data.filter((item) =>
      item.title.toLowerCase().includes(e.target.value.toLowerCase())
    );
    setItems(filtered);
  };

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">🛍️ Product Store</h1>

      {/* Search bar */}
      <div className="d-flex justify-content-center mb-4">
        <input
          type="text"
          className="form-control w-50 shadow-sm"
          placeholder="🔍 Search products..."
          value={search}
          onChange={handleSearch}
        />
      </div>

      {/* Filter buttons */}
      <div className="d-flex justify-content-center flex-wrap mb-4 gap-2">
        <button className="btn btn-outline-dark" onClick={() => FilterItems("all")}>All</button>
        <button className="btn btn-outline-primary" onClick={() => FilterItems("men's clothing")}>Men's clothing</button>
        <button className="btn btn-outline-warning" onClick={() => FilterItems("jewelery")}>Jewelery</button>
        <button className="btn btn-outline-info" onClick={() => FilterItems("electronics")}>Electronics</button>
        <button className="btn btn-outline-success" onClick={() => FilterItems("women's clothing")}>Women's clothing</button>
      </div>
      {/* Product cards */}
      <div className="row g-4">
        {items.map((ele, index) => (
          <div className="col-md-3 col-sm-6" key={index}>
            <div className="card h-100 shadow-sm border-0 product-card">
              <img
                src={ele.image}
                className="card-img-top p-3"
                alt={ele.title}
                style={{ height: "200px", objectFit: "contain" }}
              />
              <div className="card-body d-flex flex-column">
                <h6 className="card-title">{ele.title.substring(0, 30)}...</h6>
                <p className="fw-bold text-success">${ele.price}</p>
                <span className="badge bg-secondary mb-2">{ele.category}</span>
                <button className="btn btn-dark mt-auto">Add to Cart</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
export default Filter;
