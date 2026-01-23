<?php
/**
 * ============================================
 * ANCARTA TECHNOLOGIES - Contact Form Handler
 * Email: info@ancarta.co.in
 * ============================================
 * 
 * This file sends contact form submissions to your business email.
 * 
 * SETUP: Update the SMTP password below with your Hostinger email password.
 */

// CORS Headers
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json; charset=UTF-8");

// Handle preflight
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Only POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit();
}

// ============================================
// CONFIGURATION - UPDATE YOUR PASSWORD HERE
// ============================================
$CONFIG = [
    'smtp_host'     => 'smtp.hostinger.com',
    'smtp_port'     => 465,
    'to_email'      => 'info@ancarta.co.in',
    'smtp_password' => 'Info@2567374',  // <-- Your Hostinger email password
    'company_name'  => 'ANCARTA TECHNOLOGIES'
];

// ============================================
// GET FORM DATA
// ============================================
$input = json_decode(file_get_contents('php://input'), true);

$name    = trim(htmlspecialchars(strip_tags($input['name'] ?? '')));
$email   = filter_var(trim($input['email'] ?? ''), FILTER_SANITIZE_EMAIL);
$phone   = trim(htmlspecialchars(strip_tags($input['phone'] ?? 'Not provided')));
$company = trim(htmlspecialchars(strip_tags($input['company'] ?? 'Not provided')));
$message = trim(htmlspecialchars(strip_tags($input['message'] ?? '')));

// Validate
if (empty($name) || empty($email) || empty($message)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Please fill all required fields']);
    exit();
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Invalid email address']);
    exit();
}

// ============================================
// EMAIL CONTENT
// ============================================
$subject = "Website Inquiry from {$name}";
$date = date('F j, Y \a\t g:i A');

$htmlBody = <<<HTML
<!DOCTYPE html>
<html>
<head><meta charset="UTF-8"></head>
<body style="margin:0;padding:0;font-family:Arial,sans-serif;background:#f5f5f5;">
<table width="100%" cellpadding="0" cellspacing="0" style="padding:20px 0;">
<tr><td align="center">
<table width="600" cellpadding="0" cellspacing="0" style="background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 4px 20px rgba(0,0,0,0.1);">
<tr><td style="background:linear-gradient(135deg,#f59e0b,#ea580c);padding:30px;text-align:center;">
<h1 style="color:#fff;margin:0;font-size:24px;">New Website Inquiry</h1>
<p style="color:rgba(255,255,255,0.9);margin:8px 0 0;font-size:14px;">ANCARTA TECHNOLOGIES</p>
</td></tr>
<tr><td style="padding:30px;">
<p style="color:#888;font-size:12px;text-align:right;margin:0 0 20px;">Received: {$date}</p>

<div style="margin-bottom:20px;">
<p style="font-size:11px;text-transform:uppercase;color:#f59e0b;font-weight:bold;margin:0 0 6px;">Name</p>
<div style="padding:12px;background:#fafafa;border-radius:8px;border-left:3px solid #f59e0b;">{$name}</div>
</div>

<div style="margin-bottom:20px;">
<p style="font-size:11px;text-transform:uppercase;color:#f59e0b;font-weight:bold;margin:0 0 6px;">Email</p>
<div style="padding:12px;background:#fafafa;border-radius:8px;border-left:3px solid #f59e0b;"><a href="mailto:{$email}" style="color:#f59e0b;">{$email}</a></div>
</div>

<div style="margin-bottom:20px;">
<p style="font-size:11px;text-transform:uppercase;color:#f59e0b;font-weight:bold;margin:0 0 6px;">Phone</p>
<div style="padding:12px;background:#fafafa;border-radius:8px;border-left:3px solid #f59e0b;">{$phone}</div>
</div>

<div style="margin-bottom:20px;">
<p style="font-size:11px;text-transform:uppercase;color:#f59e0b;font-weight:bold;margin:0 0 6px;">Company</p>
<div style="padding:12px;background:#fafafa;border-radius:8px;border-left:3px solid #f59e0b;">{$company}</div>
</div>

<div style="margin-bottom:25px;">
<p style="font-size:11px;text-transform:uppercase;color:#f59e0b;font-weight:bold;margin:0 0 6px;">Message</p>
<div style="padding:15px;background:#fffbeb;border-radius:8px;border-left:3px solid #ea580c;white-space:pre-wrap;">{$message}</div>
</div>

<div style="text-align:center;">
<a href="mailto:{$email}?subject=Re: Your inquiry to ANCARTA TECHNOLOGIES" style="display:inline-block;padding:14px 30px;background:linear-gradient(135deg,#f59e0b,#ea580c);color:#fff;text-decoration:none;border-radius:8px;font-weight:bold;">Reply to {$name}</a>
</div>
</td></tr>
<tr><td style="background:#fafafa;padding:20px;text-align:center;border-top:1px solid #eee;">
<p style="color:#888;font-size:12px;margin:0;">Sent from ANCARTA TECHNOLOGIES website</p>
<p style="color:#aaa;font-size:11px;margin:5px 0 0;">© 2025 ANCARTA TECHNOLOGIES PRIVATE LIMITED</p>
</td></tr>
</table>
</td></tr>
</table>
</body>
</html>
HTML;

// ============================================
// SEND EMAIL
// ============================================
$headers = implode("\r\n", [
    'MIME-Version: 1.0',
    'Content-Type: text/html; charset=UTF-8',
    "From: {$CONFIG['company_name']} <{$CONFIG['to_email']}>",
    "Reply-To: {$name} <{$email}>",
    'X-Mailer: PHP/' . phpversion()
]);

$sent = @mail($CONFIG['to_email'], $subject, $htmlBody, $headers);

if ($sent) {
    http_response_code(200);
    echo json_encode([
        'success' => true,
        'message' => 'Thank you! Your message has been sent. We will respond within 24 hours.'
    ]);
} else {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Could not send message. Please email us directly at info@ancarta.co.in'
    ]);
}
?>
