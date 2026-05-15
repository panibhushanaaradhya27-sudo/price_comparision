#!/usr/bin/env python3
"""Simple HTTP server to serve the PriceLens dashboard"""

import http.server
import socketserver
import os

# Change to project directory
os.chdir('/Users/panibhushanaaradhyab/Desktop/dadv_project')

PORT = 8000
Handler = http.server.SimpleHTTPRequestHandler

with socketserver.TCPServer(("", PORT), Handler) as httpd:
    print(f"🌐 Serving PriceLens dashboard at http://localhost:{PORT}")
    print(f"Flask backend should be running at http://localhost:5001")
    print(f"📊 Open http://localhost:{PORT} in your browser")
    print()
    print("Press Ctrl+C to stop the server...")
    httpd.serve_forever()
