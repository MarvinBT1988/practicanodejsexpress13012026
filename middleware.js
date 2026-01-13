const express = require('express');
const app = express();


// First middleware
app.use((req, res, next) => {
  console.log('Middleware 1: This always runs');
  next();
});

// Second middleware
app.use((req, res, next) => {
  console.log('Middleware 2: This also always runs');
  next();
});


// Route handler
app.get('/', (req, res) => {
  console.log('endpoint get: hello world');
  res.send('Hello World!');
});



app.post('/user/perfil/update/:id', (req, res) => {
  console.log('endpoint post: update perfil'+ req.params.id);
  res.send('update perfil');
});
// Tercero middleware
app.use((req, res, next) => {
  console.log('Middleware 3: This also always runs');
  next();
});



app.get('/test', (req, res) => {
  console.log('endpoint get: test');
  res.send('test endpoint');
});


// midlleware por router 
const routerUser = express.Router();

// Router-level middleware
routerUser.use((req, res, next) => {
  console.log('Router usuario specific middleware');
  next();
});

routerUser.get('/getid/:id', (req, res) => {
  res.send('User profile get id: ' + req.params.id);
});
routerUser.put('/:id', (req, res) => {
  res.send('User profile');
});

// Add the router to the app
app.use('/api/user', routerUser);



function authenticate(req, res, next) {
  const authHeader = req.headers.authorization;
  
  if (!authHeader) {
    return res.status(401).send('Authentication required');
  }
  
  const token = authHeader;
  
  // Verify the token (simplified)
  if (token === '2026') {
    // Authentication successful
    req.user = { id: 123, username: 'john' };
    next();
  } else {
    res.status(403).send('Invalid token');
  }
}

function authenticateRol(req, res, next) {
  const authHeader = req.headers.rol;
  
  if (!authHeader) {
    return res.status(401).send('Rol required');
  }
  
  const rol = authHeader;
  
  // Verify the token (simplified)
  if (rol === 'admin') {
    // Authentication successful
    req.user = { id: 123, username: 'john' };
    next();
  } else {
    res.status(403).send('Invalid rol');
  }
}
// Apply to specific routes
app.get('/api/protected', authenticate, (req, res) => {
  res.json({ message: 'Protected data', user: req.user });
});

app.get('/api/publico' , (req, res) => {
  res.json({ message: 'publico data', user: req.user });
});

app.get('/api/protectedrol', authenticate, authenticateRol, (req, res) => {
  res.json({ message: 'Protected data', user: req.user });
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});