import { createServer, IncomingMessage, ServerResponse } from "http";
import routeHandler from "./routes/route";
import config from "./config";

const server = createServer((req: IncomingMessage, res: ServerResponse) => {
  // console.log("Request------>", req); "GET","POST"
  // console.log("Response------>", res);
  // console.log(req.url);
  // console.log(req.method);
  // const url = req.url; // "/", "/products", "/courses"
  // const method = req.method; //  "GET", "POST", "PUT", "PATCH", "DELETE"
  // if (url === "/" && method === "GET") {
  //   // console.log("This is root route");
  //   res.writeHead(200, { "Content-Type": "application/json" });
  //   res.end(JSON.stringify({ message: "This is root route" }));
  // } else if (url?.startsWith("/products")) {
  //   res.writeHead(200, { "Content-Type": "application/json" });
  //   res.end(JSON.stringify({ message: "This is Products route" }));
  // } else {
  //   // console.log("This route is not defined");
  //   res.writeHead(404, { "Content-Type": "application/json" });
  //   res.end(JSON.stringify({ message: "This route is not Found" }));
  // }
  routeHandler(req, res);
});

server.listen(config.port, () => {
  console.log(`Server running on the port ${config.port}`);
});
