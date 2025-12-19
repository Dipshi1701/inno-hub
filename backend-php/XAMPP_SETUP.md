# XAMPP Setup Guide

## Step 1: Copy Backend to XAMPP

1. Copy the entire `backend-php` folder to your XAMPP `htdocs` directory:
   - Windows: `C:\xampp\htdocs\backend-php`
   - Mac/Linux: `/Applications/XAMPP/htdocs/backend-php` or `/opt/lampp/htdocs/backend-php`

## Step 2: Enable mod_rewrite in XAMPP

1. Open `httpd.conf` file (usually in `C:\xampp\apache\conf\httpd.conf`)
2. Find this line and make sure it's NOT commented (remove `#` if present):
   ```apache
   LoadModule rewrite_module modules/mod_rewrite.so
   ```
3. Find the `<Directory>` section for your htdocs and ensure `AllowOverride All`:
   ```apache
   <Directory "C:/xampp/htdocs">
       Options Indexes FollowSymLinks
       AllowOverride All
       Require all granted
   </Directory>
   ```
4. Restart Apache in XAMPP Control Panel

## Step 3: Test the Backend

Open your browser and test:
- `http://localhost/backend-php/api/health` - Should return `{"status":"healthy"}`
- `http://localhost/backend-php/` - Should return `{"message":"Inno Hub API is running"}`

## Step 4: Update Vite Proxy (if needed)

If your backend is in a different location, update `vite.config.js`:

**If backend is at:** `http://localhost/backend-php/`
```js
proxy: {
  '/api': {
    target: 'http://localhost',
    changeOrigin: true,
    secure: false,
    rewrite: (path) => path.replace(/^\/api/, '/backend-php/api')
  }
}
```

**If backend is directly in htdocs root:**
```js
proxy: {
  '/api': {
    target: 'http://localhost',
    changeOrigin: true,
    secure: false
  }
}
```

## Step 5: Verify CORS

The backend already has CORS configured for `localhost:5173`. If you're using a different port, add it to the `$allowedOrigins` array in `backend-php/index.php`.

## Troubleshooting

### Error: 404 Not Found
- Check that `backend-php` folder is in `htdocs`
- Verify `.htaccess` file exists in `backend-php` folder
- Check Apache error logs: `C:\xampp\apache\logs\error.log`

### Error: mod_rewrite not working
- Ensure `mod_rewrite` is enabled in `httpd.conf`
- Check that `AllowOverride All` is set in Apache config
- Restart Apache after changes

### Error: CORS issues
- Add your frontend URL to `$allowedOrigins` in `index.php`
- Check browser console for specific CORS error messages


