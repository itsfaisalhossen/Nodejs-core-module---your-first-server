import type { IncomingMessage, ServerResponse } from "http";
import { createProduct, productService } from "../service/product.service";
import type { IProduct } from "../types/products";
import { bodyParser } from "../utils/parseBody";
import { sendResponse } from "../utils/sendResponse";

const productController = async (req: IncomingMessage, res: ServerResponse) => {
  //n Products ---> GET, PUT, POST, PATCH DELETE
  const url = req.url;
  const method = req.method;

  // get single product
  // console.log(url); --> /products/1 ---> []
  const urlParams = url?.split("/");
  // console.log(urlParams); ["", "products", "1"]
  const id =
    urlParams && urlParams[1] === "products" ? Number(urlParams[2]) : null;

  // Get all products
  if (url === "/products" && method === "GET") {
    try {
      const products = productService();
      sendResponse(res, true, 200, "Products retrived successfuly!", products);
    } catch (error) {
      sendResponse(res, false, 500, "Internel Server Error");
    }

    // res.writeHead(200, { "Content-Type": "application/json" });
    // res.end(
    //   JSON.stringify({
    //     message: "Products retrived successfull!!!!",
    //     data: products,
    //   }),
    // );
  }
  // Get Single Product
  else if (method === "GET" && id !== null) {
    const products = productService(); // [{},{},{}]
    const product = products.find((p: IProduct) => p.id === id);
    if (!product) {
      return sendResponse(res, false, 404, "Product Not Found!");
    }
    try {
      sendResponse(res, true, 200, "Product retrived successfuly! ", product);
    } catch (error) {
      sendResponse(res, false, 500, "Internal Server Error", product);
    }
    // res.writeHead(200, { "Content-Type": "application/json" });
    // res.end(
    //   JSON.stringify({
    //     message: "Products retrived successfuly!",
    //     data: product,
    //   }),
    // );
  }
  // Create a Product
  else if (method === "POST" && url === "/products") {
    const body = await bodyParser(req);
    // console.log(body);
    const newProduct = {
      id: Date.now(),
      ...body,
    };
    // console.log(newProduct);
    const products = productService(); // [{},{},{}]
    products.push(newProduct); // [{},{},{}, {new product thakbe}]
    createProduct(products);
    try {
      sendResponse(res, true, 200, "Product Created successfuly!", products);
    } catch (error) {
      sendResponse(res, false, 500, "Internal Server Error", products);
    }
    // res.writeHead(201, { "Content-Type": "application/json" });
    // res.end(
    //   JSON.stringify({
    //     message: "Product Created successfuly!",
    //     data: newProduct,
    //   }),
    // );
  }
  // Update a Product
  else if (method === "PUT" && id !== null) {
    const body = await bodyParser(req);
    const products = productService(); // [{},{},{}]
    const index = products.findIndex((p: IProduct) => p.id === id);
    // if (index < 0) {
    //   res.writeHead(404, { "Content-Type": "application/json" });
    //   res.end(
    //     JSON.stringify({
    //       message: "Product NOT Found!",
    //     }),
    //   );
    // }
    if (index < 0) {
      return sendResponse(res, false, 404, "Product Not Found!");
    }
    products[index] = { id: products[index].id, ...body };
    createProduct(products);

    try {
      sendResponse(
        res,
        true,
        200,
        "Product Updated successfuly!",
        products[index],
      );
    } catch (error) {
      sendResponse(res, false, 500, "Internal Server Error", products);
    }

    // res.writeHead(200, { "Content-Type": "application/json" });
    // res.end(
    //   JSON.stringify({
    //     message: "Product Updated successfuly!",
    //     data: products[index],
    //   }),
    // );
  }
  // Delete a Product
  else if (method === "DELETE" && id !== null) {
    const products = productService(); // [{},{},{}]
    const index = products.findIndex((p: IProduct) => p.id === id);
    if (index < 0) {
      res.writeHead(404, { "Content-Type": "application/json" });
      res.end(
        JSON.stringify({
          message: "Product NOT Found!",
        }),
      );
    }
    products.splice(index, 1);
    createProduct(products);
    try {
      sendResponse(
        res,
        true,
        200,
        "Product Deleted successfuly!",
        // products[index],
      );
    } catch (error) {
      sendResponse(
        res,
        false,
        500,
        "Internal Server Error", //products
      );
    }
    // res.writeHead(200, { "Content-Type": "application/json" });
    // res.end(
    //   JSON.stringify({
    //     message: "Product Deleted successfuly!",
    //     // data: products[index],
    //   }),
    // );
  }
};

export default productController;
