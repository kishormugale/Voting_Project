// const express = require('express');
// const path = require('path');
// const jwt = require('jsonwebtoken');
// require('dotenv').config();
// const cors = require('cors');
// const bcrypt = require('bcryptjs');  // For password hashing
// const mysql = require('mysql2');  // For MySQL connection

// const app = express();

// // Enable CORS for frontend access
// const corsOptions = {
//   origin: ['http://localhost:8081', 'http://127.0.0.1:8081'],
//   methods: ['GET', 'POST'],
//   allowedHeaders: ['Content-Type', 'Authorization'],
// };

// app.use(cors(corsOptions));  // Apply CORS middleware
// app.use(express.json());  // To parse JSON request bodies

// // Setup MySQL connection
// const connection = mysql.createConnection({
//   host: 'localhost',
//   user: 'root',
//   password: 'Root',  // Replace with your DB credentials
//   database: 'voter_db'
// });

// // Serve static files (like CSS, JS, and HTML) from the 'src' directory
// app.use('/css', express.static(path.join(__dirname, 'src/css')));
// app.use('/js', express.static(path.join(__dirname, 'src/js')));
// app.use('/assets', express.static(path.join(__dirname, 'src/assets')));

// // Authorization middleware
// // Updated authorization middleware
// const authorizeUser = (req, res, next) => {
//   const authHeader = req.headers['authorization'];
//   const token = authHeader?.split(' ')[1];

//   if (!token) {
//     return res.status(401).json({ 
//       message: 'Authorization token required',
//       solution: 'Include Authorization header with Bearer token'
//     });
//   }

//   jwt.verify(token, process.env.SECRET_KEY, (err, user) => {
//     if (err) return res.status(403).json({ 
//       message: 'Invalid token',
//       error: err.message
//     });
    
//     req.user = user;
//     next();
//   });
// };

// // Updated protected routes
// app.get('/admin', authorizeUser, (req, res) => {
//   console.log(`Serving admin to ${req.user.voter_id}`);
//   res.sendFile(path.join(__dirname, 'src/html/admin.html'));
// });

// app.get('/index', authorizeUser, (req, res) => {
//   console.log(`Serving index to ${req.user.voter_id}`);
//   res.sendFile(path.join(__dirname, 'src/html/index.html'));
// });

// // New token verification endpoint
// app.get('/verify-token', authorizeUser, (req, res) => {
//   res.json({ valid: true, user: req.user });
// });


// // POST route for login (now with MySQL integration)
// // Login attempt route
// app.post('/login', (req, res) => {
//   const { voter_id, password } = req.body;  // Extract voter_id and password from body
//   console.log('Login attempt with voter_id:', voter_id);  // Log the login attempt

//   // Validate user credentials with a database query
//   connection.execute(
//     'SELECT password, role FROM voters WHERE voter_id = ?',
//     [voter_id],
//     (err, results) => {
//       if (err) {
//         console.log('Database error:', err);  // Log the database error
//         return res.status(500).json({ message: 'Database error' });
//       }

//       if (results.length === 0) {
//         console.log('Invalid voter ID:', voter_id);  // Log invalid voter_id
//         return res.status(401).json({ message: 'Invalid voter ID' });
//       }

//       const storedPassword = results[0].password;
//       console.log('Stored password from DB:', storedPassword);  // Log stored password from DB

//       // Log entered password
//       console.log('Entered password:', password);

//       // Use bcrypt.compareSync to check if the entered password matches the stored hash
//       const isPasswordCorrect = bcrypt.compareSync(password, storedPassword);
//       console.log('Password comparison result:', isPasswordCorrect);  // Log password comparison result

//       if (!isPasswordCorrect) {
//         console.log('Invalid credentials for voter_id:', voter_id);  // Log invalid credentials
//         return res.status(401).json({ message: 'Invalid credentials' });
//       }

//       // Generate JWT token for the authenticated user
//       const token = jwt.sign({ voter_id: voter_id, role: results[0].role }, process.env.SECRET_KEY, { expiresIn: '1h' });
//       console.log('JWT Token generated:', token);  // Log the generated token
//       return res.json({ token, role: results[0].role });
//     }
//   );
// });

// // Static file routes for your frontend (login.html, CSS, JS, etc.)
// app.get('/', (req, res) => {
//   console.log('Serving login page');
//   res.sendFile(path.join(__dirname, 'src/html/login.html'));
// });

// // Protected Routes
// app.get('/admin.html', authorizeUser, (req, res) => {
//   console.log('Serving admin page');
//   res.sendFile(path.join(__dirname, 'src/html/admin.html'));
// });

// app.get('/index.html', authorizeUser, (req, res) => {
//   console.log('Serving index page');
//   res.sendFile(path.join(__dirname, 'src/html/index.html'));
// });

// // Start the server
// app.listen(8081, () => {
//   console.log('Server listening on http://localhost:8081');
// });

const crypto = require('crypto');
const { ethers } = require('ethers');
const express = require('express');
const path = require('path');
const jwt = require('jsonwebtoken');
require('dotenv').config();
const cors = require('cors');
const bcrypt = require('bcryptjs');
const mysql = require('mysql2');
const cookieParser = require('cookie-parser');
const rateLimit = require('express-rate-limit');

const app = express();




// Enhanced security middleware
app.use(cookieParser());
app.use(express.json({ limit: '10kb' }));

// Rate limiting for auth endpoints
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per window
  message: 'Too many login attempts, please try again later'
});

// Update login response to set cookie


// Enhanced CORS config
const corsOptions = {
  origin: ['http://localhost:8081', 'http://127.0.0.1:8081'],
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
  exposedHeaders: ['Authorization']
};

// res.cookie('jwtToken', token, {
//   httpOnly: true,
//   secure: process.env.NODE_ENV === 'production',
//   sameSite: 'strict',
//   maxAge: 3600000 // 1 hour
// });
// CORS configuration
// const corsOptions = {
//   origin: ['http://localhost:8081', 'http://127.0.0.1:8081'],
//   methods: ['GET', 'POST'],
//   allowedHeaders: ['Content-Type', 'Authorization'],
//   credentials: true,
//   exposedHeaders: ['Authorization']
// };
app.use(cors(corsOptions));

// Database connection
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'root@123',
  database: 'voter_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Serve static assets
app.use(express.static(path.join(__dirname, 'src'), {
  setHeaders: (res, path) => {
    if (path.endsWith('.html')) {
      res.set('Cache-Control', 'no-store, max-age=0');
    }
  }
}));

// Enhanced authorization middleware
const authorizeUser = (req, res, next) => {
  const tokenSources = [
    req.headers.authorization?.split(' ')[1], // Bearer token
    req.cookies?.jwtToken, // HTTP-only cookie
    req.query.token // URL parameter (fallback)
  ];

  const token = tokenSources.find(t => t !== undefined);

  if (!token) {
    return res.status(401).json({
      message: 'Authorization required',
      solutions: [
        'Include Authorization header: Bearer <token>',
        'Login again to renew session cookie'
      ]
    });
  }

  jwt.verify(token, process.env.SECRET_KEY, (err, decoded) => {
    if (err) {
      console.error(`JWT verification failed: ${err.message}`);
      return res.status(403).json({
        message: 'Invalid token',
        error: err.name,
        solution: 'Request a new token by logging in again'
      });
    }

    req.user = {
      voter_id: decoded.voter_id,
      role: decoded.role,
      sessionId: decoded.sessionId
    };

    console.log(`Authenticated ${decoded.role} ${decoded.voter_id}`);
    next();
  });
};

// Login endpoint with security enhancements
// app.post('/login', authLimiter, (req, res) => {
//   const { voter_id, password } = req.body;

//   connection.execute(
//     'SELECT password, role FROM voters WHERE voter_id = ?',
//     [voter_id],
//     async (err, results) => {
//       if (err) {
//         console.error(`Database error: ${err.stack}`);
//         return res.status(500).json({ message: 'System maintenance in progress' });
//       }

//       if (!results.length) {
//         return res.status(401).json({ message: 'Invalid credentials' });
//       }

//       const user = results[0];
      
//       try {
//         if (!bcrypt.compareSync(password, user.password)) {
//           return res.status(401).json({ message: 'Invalid credentials' });
//         }

//         // Generate session token
//         const token = jwt.sign({
//           voter_id,
//           role: user.role,
//           ip: req.ip, // Track client IP
//           sessionId: crypto.randomUUID() // Unique session ID
//         }, process.env.SECRET_KEY, { expiresIn: '1h' });

//         // Set HTTP-only cookie
//         res.cookie('jwtToken', token, {
//           httpOnly: true,
//           secure: process.env.NODE_ENV === 'production',
//           sameSite: 'strict',
//           maxAge: 3600000 // 1 hour
//         });

//         // Response with token and role
//         res.json({
//           message: 'Authentication successful',
//           role: user.role,
//           token // For clients that want to store it
//         });

//       } catch (error) {
//         console.error(`Login error: ${error.stack}`);
//         res.status(500).json({ message: 'Authentication service unavailable' });
//       }
//     }
//   );
// });
// Add at the top of your index.js


// Update your login endpoint
// app.post('/login', authLimiter, async (req, res) => {
//   const { voter_id, password, signature, eth_address } = req.body;

//   try {
//     // 1. Database Verification
//     const [rows] = await connection.promise().execute(
//       'SELECT password, role, blockchain_address FROM voters WHERE voter_id = ?',
//       [voter_id]
//     );

//     if (!rows.length) {
//       return res.status(401).json({ message: 'Invalid credentials' });
//     }

//     const user = rows[0];

//     // 2. Password Verification
//     if (!bcrypt.compareSync(password, user.password)) {
//       return res.status(401).json({ message: 'Invalid credentials' });
//     }

//     // 3. Blockchain Verification
// //     const provider = new ethers.JsonRpcProvider('http://localhost:7545');

// //     // Initialize the signer using the provider
// //     const signer = provider.getSigner(); // Get the signer from the provider
    
// //     // Get the address of the signer
// //     const signerAddress = await signer.getAddress();
    
// //     console.log("Signer address:", signerAddress);
    
// // if (signerAddress.toLowerCase() !== eth_address.toLowerCase() || 
// //     eth_address.toLowerCase() !== user.blockchain_address.toLowerCase()) {
// //   return res.status(401).json({ 
// //     message: 'Blockchain verification failed',
// //     details: {
// //       expected: user.blockchain_address,
// //       received: eth_address,
// //       signer: signerAddress
// //     }
// //   });
// // }

// const recoveredAddress = ethers.verifyMessage(voter_id, signature);

// console.log('Recovered Address:', recoveredAddress);
// console.log('Submitted Address:', eth_address);
// console.log('Stored Address:', user.blockchain_address);

// if (recoveredAddress.toLowerCase() !== eth_address.toLowerCase() || 
//     eth_address.toLowerCase() !== user.blockchain_address.toLowerCase()) {
//   return res.status(401).json({ 
//     message: 'Blockchain verification failed',
//     details: {
//       expected: user.blockchain_address,
//       received: eth_address,
//       recovered: recoveredAddress
//     }
//   });
// }

// // 3. Blockchain Verification
// // Verify the message signature using ethers
//     // 4. Generate Token
//     const token = jwt.sign({
//       voter_id,
//       role: user.role,
//       ip: req.ip,
//       sessionId: crypto.randomUUID()
//     }, process.env.SECRET_KEY, { expiresIn: '1h' });

//     // 5. Send Response
//     res.json({
//       token,
//       role: user.role,
//       blockchainAddress: eth_address
//     });

//   } catch (error) {
//     console.error('Login error:', error);
//     res.status(500).json({ 
//       message: 'Authentication failed',
//       error: error.message,
//       stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
//     });
//   }
// });
app.post('/login', authLimiter, async (req, res) => {
  const { voter_id, password } = req.body;

  try {
    // 1. Database Verification
    const [rows] = await connection.promise().execute(
      'SELECT password, role FROM voters WHERE voter_id = ?',
      [voter_id]
    );

    if (!rows.length) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const user = rows[0];

    // 2. Password Verification
    if (!bcrypt.compareSync(password, user.password)) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // 3. Generate Token
    const token = jwt.sign({
      voter_id,
      role: user.role,
      ip: req.ip,
      sessionId: crypto.randomUUID()
    }, process.env.SECRET_KEY, { expiresIn: '1h' });

    // 4. Set the cookie with the token
    res.cookie('jwtToken', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 3600000 // 1 hour
    });

    // 5. Send Response with the token and role
    res.json({
      message: 'Authentication successful',
      role: user.role,
      token // For clients that want to store it
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ 
      message: 'Authentication failed',
      error: error.message
    });
  }
});

// Protected routes - Remove authorization from HTML serving
// HTML files are public, but the JavaScript inside checks for token
app.get(['/admin.html', '/index.html'], (req, res) => {
  const filePath = path.join(__dirname, `src/html/${path.basename(req.path)}`);

  // Send the HTML file without authorization check
  // Authorization happens in JavaScript on the page
  res.sendFile(filePath, {
    headers: {
      'Cache-Control': 'no-store'  // Disable caching
    }
  });
});

app.post('/add-candidate', authorizeUser, (req, res) => {
  const { name, party } = req.body;

  if (!name || !party) {
    return res.status(400).json({ message: 'Name and Party are required' });
  }

  connection.execute(
    'INSERT INTO candidates (name, party) VALUES (?, ?)',
    [name, party],
    (err, results) => {
      if (err) {
        return res.status(500).json({ message: 'Database error' });
      }
      res.status(200).json({ message: 'Candidate added successfully' });
    }
  );
});
// Route to get all candidates
// Route to get all candidates
app.get('/get-candidates', (req, res) => {
  connection.execute('SELECT id, name, party, total_votes FROM candidates', (err, results) => {
    if (err) {
      return res.status(500).json({ message: 'Error fetching candidates' });
    }
    res.json({ candidates: results });
  });
});




// Route to cast a vote for a candidate
// app.post('/vote', (req, res) => {
//   const { candidateId } = req.body;

//   if (!candidateId) {
//     return res.status(400).json({ message: 'Candidate ID is required' });
//   }

//   connection.execute(
//     'UPDATE candidates SET total_votes = total_votes + 1 WHERE id = ?',
//     [candidateId],
//     (err, results) => {
//       if (err) {
//         return res.status(500).json({ message: 'Error casting vote' });
//       }
//       // Return the candidate's data after voting
//       connection.execute('SELECT * FROM candidates WHERE id = ?', [candidateId], (err, candidateData) => {
//         if (err) {
//           return res.status(500).json({ message: 'Error fetching candidate data' });
//         }
//         res.json({ candidate: candidateData[0] });
//       });
//     }
//   );
// });
// Route to cast a vote for a candidate
// app.post('/vote', authorizeUser, (req, res) => {
//   console.log('\n=== NEW VOTE REQUEST ===');
//   console.log('Headers:', req.headers);
//   console.log('User:', req.user);
//   console.log('Body:', req.body);

//   const { candidateId } = req.body;
  
//   // Add validation for numeric ID
//   if (!Number.isInteger(Number(candidateId))) {
//     console.error('Invalid candidate ID type:', typeof candidateId);
//     return res.status(400).json({ 
//       message: 'Candidate ID must be a number',
//       receivedType: typeof candidateId
//     });
//   }

//   // Add vote tracking in database
//   connection.beginTransaction(err => {
//     if (err) return res.status(500).json({ message: 'Transaction error' });

//     const voteQuery = `
//       UPDATE candidates SET total_votes = total_votes + 1 WHERE id = ?;
//       INSERT INTO votes (voter_id, candidate_id) VALUES (?, ?);
//     `;

//     connection.query(voteQuery, 
//       [candidateId, req.user.voter_id, candidateId],
//       (err, results) => {
//         if (err) {
//           console.error('Vote transaction error:', err);
//           return connection.rollback(() => {
//             res.status(500).json({ message: 'Vote processing failed' });
//           });
//         }

//         connection.commit(err => {
//           if (err) {
//             return connection.rollback(() => {
//               res.status(500).json({ message: 'Commit failed' });
//             });
//           }

//           console.log('Vote successfully recorded in transaction');
//           res.json({ 
//             success: true,
//             message: 'Vote recorded in blockchain and database'
//           });
//         });
//       }
//     );
//   });
// });

app.post('/vote', authorizeUser, (req, res) => {
  const { candidateId } = req.body;
  const voterId = req.user.voter_id;

  // Validate candidate ID
  if (isNaN(candidateId)) {
    return res.status(400).json({
      message: 'Invalid candidate ID format',
      received: candidateId
    });
  }

  const numericCandidateId = parseInt(candidateId);

  connection.beginTransaction(err => {
    if (err) return handleDBError(res, 'Transaction start failed', err);

    // Check existing vote
    connection.query(
      'SELECT id FROM votes WHERE voter_id = ?',
      [voterId],
      (err, results) => {
        if (err) return rollback(res, err, 'Vote check failed');
        
        if (results.length > 0) {
          return rollback(res, null, 'Already voted', 409);
        }

        // Update candidate votes
        connection.query(
          'UPDATE candidates SET total_votes = total_votes + 1 WHERE id = ?',
          [numericCandidateId],
          (err, result) => {
            if (err) return rollback(res, err, 'Candidate update failed');
            if (result.affectedRows === 0) return rollback(res, null, 'Candidate not found', 404);

            // Record vote
            connection.query(
              'INSERT INTO votes (voter_id, candidate_id) VALUES (?, ?)',
              [voterId, numericCandidateId],
              (err, result) => {
                if (err) return rollback(res, err, 'Vote recording failed');

                // Commit transaction
                connection.commit(err => {
                  if (err) return rollback(res, err, 'Commit failed');
                  
                  // Return updated candidate data
                  connection.query(
                    'SELECT * FROM candidates WHERE id = ?',
                    [numericCandidateId],
                    (err, candidateData) => {
                      if (err) console.error('Post-commit fetch error:', err);
                      
                      res.json({
                        success: true,
                        candidate: candidateData[0] || {}
                      });
                    }
                  );
                });
              }
            );
          }
        );
      }
    );
  });
});

// Helper functions
const rollback = (res, err, context, status = 500) => {
  connection.rollback(() => {
    console.error(`ROLLBACK: ${context}`, err?.message);
    res.status(status).json({
      message: context,
      error: err?.message,
      sqlError: err?.sqlMessage
    });
  });
};

const handleDBError = (res, context, err) => {
  console.error(`Database Error: ${context}`, err);
  res.status(500).json({
    message: context,
    error: err.message,
    sqlState: err.sqlState
  });
};
// In your frontend code
// Get user's blockchain account

// Add this endpoint to handle voting dates retrieval
app.get('/get-voting-dates', (req, res) => {
  connection.execute(
    'SELECT start_date, end_date FROM voting_dates ORDER BY id DESC LIMIT 1',
    (err, results) => {
      if (err) {
        console.error('Date retrieval error:', err);
        return res.status(500).json({ 
          message: 'Error fetching voting dates',
          error: err.message
        });
      }
      res.json({ dates: results[0] || null });
    }
  );
});

app.get('/get-account', authorizeUser, (req, res) => {
  const voterId = req.user.voter_id;

  connection.execute(
    'SELECT blockchain_address FROM voters WHERE voter_id = ?',
    [voterId],
    (err, results) => {
      if (err) {
        console.error('Database error:', err);
        return res.status(500).json({ 
          message: 'Error fetching account details',
          error: err.message
        });
      }

      if (!results.length) {
        return res.status(404).json({ message: 'User not found' });
      }

      res.json({ 
        address: results[0].blockchain_address,
        voterId: voterId
      });
    }
  );
});

// Route to define voting dates
app.post('/define-dates', authorizeUser, (req, res) => {
  const { startDate, endDate } = req.body;

  if (!startDate || !endDate) {
    return res.status(400).json({ message: 'Start date and End date are required' });
  }

  connection.execute(
    'INSERT INTO voting_dates (start_date, end_date) VALUES (?, ?)',
    [startDate, endDate],
    (err, results) => {
      if (err) {
        return res.status(500).json({ message: 'Database error' });
      }
      res.status(200).json({ message: 'Voting dates defined successfully' });
    }
  );
});

// End voting instantly
app.post('/end-voting', authorizeUser, (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Admin access required' });
  }

  const now = new Date();
  connection.execute(
    'UPDATE voting_dates SET end_date = ? ORDER BY id DESC LIMIT 1',
    [now],
    (err, results) => {
      if (err) {
        return res.status(500).json({ message: 'Error ending voting', error: err.message });
      }
      res.json({ 
        success: true, 
        message: 'Voting ended successfully',
        endedAt: now
      });
    }
  );
});

// Remove/Delete candidate
app.delete('/remove-candidate/:id', authorizeUser, (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Admin access required' });
  }

  const candidateId = req.params.id;

  connection.beginTransaction(err => {
    if (err) return res.status(500).json({ message: 'Transaction error' });

    // First, delete any votes for this candidate
    connection.query(
      'DELETE FROM votes WHERE candidate_id = ?',
      [candidateId],
      (err) => {
        if (err) {
          return connection.rollback(() => {
            res.status(500).json({ message: 'Error removing candidate votes' });
          });
        }

        // Then delete the candidate
        connection.query(
          'DELETE FROM candidates WHERE id = ?',
          [candidateId],
          (err, result) => {
            if (err) {
              return connection.rollback(() => {
                res.status(500).json({ message: 'Error removing candidate' });
              });
            }

            if (result.affectedRows === 0) {
              return connection.rollback(() => {
                res.status(404).json({ message: 'Candidate not found' });
              });
            }

            connection.commit(err => {
              if (err) {
                return connection.rollback(() => {
                  res.status(500).json({ message: 'Commit failed' });
                });
              }

              res.json({ 
                success: true, 
                message: 'Candidate removed successfully' 
              });
            });
          }
        );
      }
    );
  });
});

// Get voting statistics
app.get('/get-statistics', authorizeUser, (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Admin access required' });
  }

  const queries = {
    totalVoters: 'SELECT COUNT(*) as count FROM voters WHERE role = "user"',
    votedCount: 'SELECT COUNT(DISTINCT voter_id) as count FROM votes',
    totalCandidates: 'SELECT COUNT(*) as count FROM candidates',
    totalVotes: 'SELECT SUM(total_votes) as total FROM candidates'
  };

  Promise.all([
    new Promise((resolve, reject) => {
      connection.query(queries.totalVoters, (err, results) => {
        err ? reject(err) : resolve(results[0].count);
      });
    }),
    new Promise((resolve, reject) => {
      connection.query(queries.votedCount, (err, results) => {
        err ? reject(err) : resolve(results[0].count);
      });
    }),
    new Promise((resolve, reject) => {
      connection.query(queries.totalCandidates, (err, results) => {
        err ? reject(err) : resolve(results[0].count);
      });
    }),
    new Promise((resolve, reject) => {
      connection.query(queries.totalVotes, (err, results) => {
        err ? reject(err) : resolve(results[0].total || 0);
      });
    })
  ])
  .then(([totalVoters, votedCount, totalCandidates, totalVotes]) => {
    res.json({
      totalVoters,
      votedCount,
      pendingVoters: totalVoters - votedCount,
      turnoutPercentage: totalVoters > 0 ? ((votedCount / totalVoters) * 100).toFixed(2) : 0,
      totalCandidates,
      totalVotes
    });
  })
  .catch(err => {
    console.error('Statistics error:', err);
    res.status(500).json({ message: 'Error fetching statistics' });
  });
});

// Check if user has voted
app.get('/check-voted', authorizeUser, (req, res) => {
  connection.query(
    'SELECT id FROM votes WHERE voter_id = ?',
    [req.user.voter_id],
    (err, results) => {
      if (err) {
        return res.status(500).json({ message: 'Error checking vote status' });
      }
      res.json({ hasVoted: results.length > 0 });
    }
  );
});



// Token validation endpoint
app.get('/validate-token', authorizeUser, (req, res) => {
  res.json({
    valid: true,
    user: {
      voter_id: req.user.voter_id,
      role: req.user.role,
      sessionId: req.user.sessionId
    }
  });
});

// Central error handling
app.use((err, req, res, next) => {
  console.error(`Global error: ${err.stack}`);
  res.status(500).json({
    message: 'System error occurred',
    reference: req.id // Consider adding request ID tracking
  });
});
// Add this route handler ABOVE the static middleware
app.get('/', (req, res) => {
  console.log('Root route accessed, redirecting to login');
  res.sendFile(path.join(__dirname, 'src/html/login.html'));
});

// Modified static middleware (keep this AFTER the root route)
app.use(express.static(path.join(__dirname, 'src'), {
  setHeaders: (res, path) => {
    if (path.endsWith('.html')) {
      res.set('Cache-Control', 'no-store, max-age=0');
    }
  }
}));

// Server initialization
const PORT = process.env.PORT || 8081;
app.listen(PORT, () => {
  console.log(`Secure server running on port ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});