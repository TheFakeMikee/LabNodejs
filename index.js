const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('Bomboclat, wallahi (slado fish [slado dih])');
});

app.listen(port, () => {
  console.log(`Applicazione di test in ascolto sulla porta ${port}`);
});
