# Inno Hub API - PHP Backend

This is a PHP backend implementation with the same functionality as the Python FastAPI backend.

## Structure

```
backend-php/
├── index.php              # Main entry point
├── config/
│   └── config.php        # Configuration and helper functions
├── data/
│   └── models.php        # Data models and database functions
├── routes/
│   ├── login.php         # Login route handler
│   ├── user.php          # User route handler
│   └── permissions.php   # Permissions route handler
├── .htaccess             # Apache rewrite rules
└── README.md             # This file
```

## API Endpoints

### Authentication
- `POST /api/login` - Authenticate user
  - Request body: `{ "username": "string", "password": "string" }`
  - Response: `{ "success": true, "user": {...} }`

### Users
- `GET /api/user?id={id}` - Get user by ID
  - Query parameter: `id` (integer)
  - Response: `{ "success": true, "user": {...} }`

### Permissions
- `GET /api/permissions?role={role}` - Get permissions for a role
  - Query parameter: `role` (string)
  - Response: `{ "success": true, "routes": [...], "tags": [...] }`

### Health Check
- `GET /health` - Health check endpoint
  - Response: `{ "status": "healthy" }`

## Setup

### Requirements
- PHP 7.4 or higher
- Apache with mod_rewrite enabled (or Nginx with appropriate configuration)

### Apache Configuration

1. Ensure mod_rewrite is enabled:
   ```bash
   sudo a2enmod rewrite
   ```

2. Make sure your Apache virtual host allows .htaccess overrides:
   ```apache
   <Directory /path/to/backend-php>
       AllowOverride All
       Require all granted
   </Directory>
   ```

3. Point your document root to the `backend-php` directory

### Nginx Configuration

If using Nginx, add this to your server block:

```nginx
location /api {
    try_files $uri $uri/ /index.php?$query_string;
}

location ~ \.php$ {
    fastcgi_pass unix:/var/run/php/php7.4-fpm.sock;
    fastcgi_index index.php;
    fastcgi_param SCRIPT_FILENAME $document_root$fastcgi_script_name;
    include fastcgi_params;
}
```

## CORS Configuration

CORS is configured in `index.php` to allow requests from:
- http://localhost:5174
- http://127.0.0.1:5174
- http://localhost:5173
- http://127.0.0.1:5173
- https://api.innovation.alphanumeric.ai
- https://innovation.alphanumeric.ai

## Testing

You can test the API using curl:

```bash
# Health check
curl http://localhost/api/health

# Login
curl -X POST http://localhost/api/login \
  -H "Content-Type: application/json" \
  -d '{"username":"employee","password":"1234"}'

# Get user
curl http://localhost/api/user?id=1

# Get permissions
curl http://localhost/api/permissions?role=Manager
```

## Notes

- This is a simple PHP implementation without a framework
- Passwords are stored in plain text (for demo purposes only)
- In production, use proper password hashing (password_hash/password_verify)
- Consider using a PHP framework like Laravel, Symfony, or Slim for production use





