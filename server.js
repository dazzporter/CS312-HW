const express = require('express');
const app = express();
const path = require('path');

// Setup middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.set('view engine', 'ejs');

// Store posts in memory (will be lost when server restarts)
let posts = [];
let postIdCounter = 1;

// Routes

// Homepage - show all posts and create form
app.get('/', (req, res) => {
  res.render('index', { posts });
});

// Create new post
app.post('/', (req, res) => {
  const { creatorName, title, content } = req.body;
  
  if (creatorName && title && content) {
    const newPost = {
      id: postIdCounter++,
      creatorName: creatorName,
      creationTime: new Date().toLocaleString(),
      title: title,
      content: content
    };
    posts.push(newPost);
  }
  
  res.redirect('/');
});

// Show edit form
app.get('/edit/:id', (req, res) => {
  const postId = parseInt(req.params.id);
  const post = posts.find(p => p.id === postId);
  
  if (post) {
    res.render('edit', { post });
  } else {
    res.redirect('/');
  }
});

// Update post
app.post('/edit/:id', (req, res) => {
  const postId = parseInt(req.params.id);
  const { creatorName, title, content } = req.body;
  
  const postIndex = posts.findIndex(p => p.id === postId);
  
  if (postIndex !== -1 && creatorName && title && content) {
    posts[postIndex].creatorName = creatorName;
    posts[postIndex].title = title;
    posts[postIndex].content = content;
  }
  
  res.redirect('/');
});

// Delete post
app.post('/delete/:id', (req, res) => {
  const postId = parseInt(req.params.id);
  posts = posts.filter(p => p.id !== postId);
  res.redirect('/');
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
