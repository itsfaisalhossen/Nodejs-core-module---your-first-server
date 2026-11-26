import type { IncomingMessage, ServerResponse } from "http";
import productController from "../controllers/product.controller";

const routeHandler = (req: IncomingMessage, res: ServerResponse) => {
  const url = req.url; // "/", "/products", "/courses"
  const method = req.method; //  "GET", "POST", "PUT", "PATCH", "DELETE"

  if (url === "/" && method === "GET") {
    // console.log("This is root route");
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ message: "This is root route" }));
  } else if (url?.startsWith("/products")) {
    //n Products ---> GET, PUT, POST, PATCH
    // res.writeHead(200, { "Content-Type": "application/json" });
    // res.end(JSON.stringify({ message: "This is Products route" }));
    productController(req, res);
  } else {
    // console.log("This route is not defined");
    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ message: "This route is not Found" }));
  }
};

export default routeHandler;
