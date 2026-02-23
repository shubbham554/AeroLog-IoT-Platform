<?php
/**
 * Plugin Name: AeroLog IoT Bridge
 * Description: A custom PHP plugin using Bootstrap, custom CSS, and jQuery to bridge the WordPress landing page to the React Dashboard.
 * Version: 1.0
 * Author: Your Name
 */

// 1. Use PHP to inject Bootstrap and WordPress's built-in jQuery
function aerolog_enqueue_assets() {
    // Load Bootstrap via CDN
    wp_enqueue_style('bootstrap-css', 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css');
    // Tell WordPress to load its native jQuery library
    wp_enqueue_script('jquery'); 
}
add_action('wp_enqueue_scripts', 'aerolog_enqueue_assets');

// 2. Create a Shortcode to display our custom HTML/CSS/jQuery portal
function aerolog_portal_shortcode() {
    // Start output buffering
    ob_start(); ?>

    <style>
        .aerolog-portal-card { 
            border-left: 6px solid #0d6efd; 
            background-color: #f8f9fa; 
            padding: 30px; 
            border-radius: 12px;
            margin-top: 40px;
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        }
        .aerolog-title { color: #333; font-weight: bold; }
    </style>
    
    <div class="container">
        <div class="aerolog-portal-card">
            <h2 class="aerolog-title">AeroLog Flight Telemetry Portal</h2>
            <p>Welcome to the public engineering hub. Our backend Node.js servers are currently standing by to receive live flight data.</p>
            
            <button id="pingServerBtn" class="btn btn-outline-dark mb-3">Ping IoT Servers (jQuery Action)</button>
            <div id="serverStatus" style="display:none;" class="alert alert-success">
                <strong>Success!</strong> All backend Node.js and MySQL systems are nominal. Ready for dashboard access.
            </div>
            
            <br>
            <a href="http://localhost:5173" target="_blank" class="btn btn-primary btn-lg mt-2">
                Launch Live React Dashboard &rarr;
            </a>
        </div>
    </div>

    <script>
        jQuery(document).ready(function($) {
            $('#pingServerBtn').click(function(e) {
                e.preventDefault();
                var btn = $(this);
                btn.text('Pinging Servers...');
                
                // Simulate a server check with a 1-second delay
                setTimeout(function() {
                    $('#serverStatus').slideDown();
                    btn.removeClass('btn-outline-dark').addClass('btn-success').text('Systems Online').prop('disabled', true);
                }, 1000);
            });
        });
    </script>

    <?php
    // Return the buffered HTML
    return ob_get_clean();
}
add_shortcode('aerolog_bridge', 'aerolog_portal_shortcode');