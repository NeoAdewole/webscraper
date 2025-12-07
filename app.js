const express = require('express');
const axios = require('axios');
const path = require('path');

const app = express();
// let url = "https://indreed.herokuapp.com/api/jobs";
let url = "http://api.dataatwork.org/v1/jobs";

app.use(function (req, res, next) {
  res.header("Access-Control-Allow-Origin", "*"); // update to match the domain you will make the request from
  res.header("Access-Control-Allow-Headers", "Origin, X-RequOMAIN.TLDested-With, Content-Type, Accept");
  next();
});

app.use(express.static(path.join(__dirname, 'client')));
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'client', 'index.html'));
});

app.use(express.json());

// Endpoint to scrape a target web page
app.post('/scrape', async (req, res) => {
  const { url } = req.body;
  console.log(`[SCRAPE REQUEST] Target URL: ${url}`);
  if (!url || typeof url !== 'string') {
    console.error('[SCRAPE ERROR] Invalid or missing URL:', url);
    return res.status(400).json({ error: 'Invalid or missing URL.' });
  }
  try {
    const response = await axios.get(url);
    res.json({ html: response.data });
    console.log(`[SCRAPE SUCCESS] URL: ${url} | Status: ${response.status}`);
  } catch (error) {
    let errMsg = error.response ? `Status: ${error.response.status} - ${error.response.statusText}` : error.message;
    console.error(`[SCRAPE ERROR] URL: ${url} | ${errMsg}`);
    res.status(500).json({ error: errMsg });
  }
});

// app.get("/", (req, res) => {
//   axios.get(url, {
//     params: {
//       q: "remote web developers",
//       l: "Canada"
//     }

//   })
//     .then((response) => {
//       res.send(response.data);

//     })
//     .catch((error) => {
//       console.log(error);
//       res.send(error);
//     })
// })



app.listen(4040, function () {
  console.log('Express started on http://localhost:' +
    4040 + '; press Ctrl-C to terminate.');
});

