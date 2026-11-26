// import type { IncomingMessage } from "http";

// export const bodyParser = (req: IncomingMessage): Promise<any> => {
//   let body = "";
//   return new Promise((resolve, reject) => {
//     req.on("data", (chunk) => {
//       // body = body + chunk;
//       body += chunk;
//     });
//     req.on("end", () => {
//       try {
//         resolve(JSON.parse(body));
//       } catch (error) {
//         reject(error);
//       }
//     });
//   });
// };

import type { IncomingMessage } from "http";

export const bodyParser = (req: IncomingMessage): Promise<any> => {
  let body = "";
  return new Promise((resolve, reject) => {
    req.on("data", (chunk) => {
      body += chunk.toString(); // Buffer থেকে নিরাপদে String-এ রূপান্তর
    });

    req.on("end", () => {
      try {
        // বডি খালি বা শুধু স্পেস থাকলে খালি অবজেক্ট {} রিটার্ন করবে, এরর দিবে না
        if (!body.trim()) {
          return resolve({});
        }
        resolve(JSON.parse(body));
      } catch (error) {
        reject(error);
      }
    });

    // রিকোয়েস্ট স্ট্রিমে কোনো এরর হলে হ্যান্ডেল করার জন্য
    req.on("error", (err) => {
      reject(err);
    });
  });
};
