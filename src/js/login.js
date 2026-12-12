// First ensure axios is available either via:
// 1. CDN script tag (see Solution 1), OR
// 2. npm install and import (see Solution 2)

const loginForm = document.getElementById('loginForm');

loginForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  const voter_id = document.getElementById('voter-id').value;
  const password = document.getElementById('password').value;

  try {
    const response = await axios.post('http://127.0.0.1:8080/login', {
      voter_id,
      password
    });

    if (response.data.token) {
      localStorage.setItem('jwtToken', response.data.token);
      
      // Set default auth header for future requests
      axios.defaults.headers.common['Authorization'] = `Bearer ${response.data.token}`;
      
      // Redirect based on role
      const redirectUrl = response.data.role === 'admin' 
        ? 'http://127.0.0.1:8080/admin.html' 
        : 'http://127.0.0.1:8080/index.html';
      
      window.location.href = redirectUrl;
    }
  } catch (error) {
    console.error('Login error:', error);
    alert(error.response?.data?.message || 'Login failed');
  }
});