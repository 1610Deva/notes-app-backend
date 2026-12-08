// import express from 'express';
// import cors from 'cors';

// import router from './routes.js';

// const app = express();
// const port = 3000;
// const host = 'localhost';

// app.use(cors({
//   origin: '*'
// }));

// app.use(express.json());
// app.use('/', router);

// app.listen(port, () => {
//   console.log(`Server running at http://${host}:${port}`);
// });

import server from './server/index.js';

const host = process.env.HOST;
const port = process.env.PORT;

server.listen(port, () => {
  console.log(`Server running at http://${host}:${port}`);
});

