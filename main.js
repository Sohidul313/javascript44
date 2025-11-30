


// // this code part 1 start 



// // fetch("https://dummyjson.com/products")
// // .then((res) => {

// //     return res.json();

// // })
// // .then((data) => {

// //     return data.products;

// // })
// // .then((products) => {

// //     return products.slice(0, 10);

// // })
// // .then((slicedata) => {

// //     console.log(slicedata.slice(-1, slicedata.length));

// // })
// // .then((sigleitem) => {
// //     console.log(sigleitem);
    
// // })
// // .catch((err) => {

// //     console.log(err);

// // })

// // .finally(() => {
// //     console.log(("Im here from finally"));
    
// // })


// // this code part 1 End


// // this code part 2 start


// function fetchDatafromonline(url) {

//     return fetch(url)
//     .then((res) => {

//         if(res.ok){
//             return res.json();
//         }

//         throw new Error("Server response not OK");
//     })

//     .then((data) => {
//         return data;
//     })

//     .catch((err) => {
//         return err;
//     });



// }



// function singleProduct(pid) {
//     return new Promise((resolve, reject) => {
//         fetch( `https://dummyjson.com/products/${pid}`).then((res)=> {
//             return res.json();
        
//         })
//         .then((data) => {
//             resolve(data);
//         })
//         .catch((err) => {
//             reject(err);
//         });
//     });
// }


// function allcatagori(pid) {
//     return new Promise((resolve, reject) => {
//         fetch( `https://dummyjson.com/products`).then((res)=> {
//             return res.json();
        
//         })
//         .then((data) => {
//             resolve(data);
//         })
//         .catch((err) => {
//             reject(err);
//         });
//     });
// }

// fetchDatafromonline("https://dummyjson.com/products")
// .then((data) => {

//     return data.products;

// })

// .then((products) => {

//     const lastitem = products.slice(-1, products.length);

//     return lastitem;

// })

// .then((lastitem) => [
//    console.log(singleProduct(lastitem[0].id));
       
// ]);



// // this code part 2 end




// fetch data from online
function fetchDatafromonline(url) {
    return fetch(url)
    .then((res) => {
        if(res.ok){
            return res.json();
        }
        throw new Error("Server response not OK");
    })
    .then((data) => {
        return data;
    })
    .catch((err) => {
        return err;
    });
}

// fetch single product by id
function singleProduct(pid) {
    return new Promise((resolve, reject) => {
        fetch(`https://dummyjson.com/products/${pid}`)
        .then((res)=> res.json())
        .then((data) => {
            resolve(data);
        })
        .catch((err) => {
            reject(err);
        });
    });
}

// fetch all categories/products
function allcatagori() {
    return new Promise((resolve, reject) => {
        fetch(`https://dummyjson.com/products`)
        .then((res)=> res.json())
        .then((data) => {
            resolve(data);
        })
        .catch((err) => {
            reject(err);
        });
    });
}

// main execution
fetchDatafromonline("https://dummyjson.com/products")
.then((data) => {
    return data.products;
})
.then((products) => {
    const lastitem = products.slice(-1, products.length);
    return lastitem;
})
.then((lastitem) => {
    return singleProduct(lastitem[0].id);
})
.then((single) => {
    console.log(single);
})
.catch((err) => {
    console.log(err);
})
.finally(() => {
    console.log("Im here from finally");
});
