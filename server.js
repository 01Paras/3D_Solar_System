const path = require('path');
const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

app.use('/vendor/three', express.static(path.join(__dirname, 'node_modules/three')));
app.use(express.static(path.join(__dirname, 'public')));

app.listen(PORT, () => {
  console.log(`Solar system running at http://localhost:${PORT}`);
});
