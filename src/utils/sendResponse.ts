import type { ServerResponse } from "http";

export const sendResponse = (
  res: ServerResponse,
  success: boolean,
  statusCode: number,
  message: string,
  data?: any,
) => {
  const response = {
    success,
    message,
    data,
    // statusCode,
  };
  res.writeHead(statusCode, { "Content-Type": "application/json" });
  res.end(
    JSON.stringify(
      //   {
      //   message: "Products retrived successfuly!",
      //   data: product,
      // }
      response,
    ),
  );
};
