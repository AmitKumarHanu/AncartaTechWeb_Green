<?php
/**
 * ============================================
 * ANCARTA TECHNOLOGIES - Contact Form Handler
 * Using Hostinger Business Email SMTP
 * ============================================
 * 
 * This script sends contact form submissions
 * FROM: info@ancarta.co.in
 * TO: info@ancarta.co.in
 */

// CORS Headers
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

// Handle preflight
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Only POST allowed
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit();
}

// ============================================
// HOSTINGER EMAIL CONFIGURATION
// ============================================
$config = [
    'smtp_host'     => 'smtp.hostinger.com',
    'smtp_port'     => 465,
    'smtp_secure'   => 'ssl',
    'smtp_email'    => 'info@ancarta.co.in',
    'smtp_password' => 'YOUR_EMAIL_PASSWORD_HERE',  // <-- CHANGE THIS
    'company_name'  => 'ANCARTA TECHNOLOGIES'
];

// ============================================
// Get Form Data
// ============================================
$input = json_decode(file_get_contents('php://input'), true);

$name    = htmlspecialchars(strip_tags(trim($input['name'] ?? '')));
$email   = filter_var(trim($input['email'] ?? ''), FILTER_SANITIZE_EMAIL);
$company = htmlspecialchars(strip_tags(trim($input['company'] ?? 'Not provided')));
$message = htmlspecialchars(strip_tags(trim($input['message'] ?? '')));
$phone   = htmlspecialchars(strip_tags(trim($input['phone'] ?? 'Not provided')));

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
// Email Content
// ============================================
$subject = "New Website Inquiry from {$name}";

$htmlBody = "
<!DOCTYPE html>
<html>
<head>
    <meta charset='UTF-8'>
    <style>
        body { font-family: 'Segoe UI', Arial, sans-serif; line-height: 1.6; color: #1e293b; margin: 0; padding: 0; background: #f1f5f9; }
        .wrapper { max-width: 600px; margin: 20px auto; }
        .header { background: linear-gradient(135deg, #0891b2, #14b8a6); padding: 30px; text-align: center; border-radius: 12px 12px 0 0; }
        .header h1 { color: white; margin: 0; font-size: 22px; font-weight: 600; }
        .header p { color: rgba(255,255,255,0.9); margin: 5px 0 0; font-size: 14px; }
        .content { background: white; padding: 30px; border: 1px solid #e2e8f0; border-top: none; }
        .field { margin-bottom: 20px; }
        .label { font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: #0891b2; font-weight: 600; margin-bottom: 6px; }
        .value { padding: 12px 15px; background: #f8fafc; border-radius: 8px; border-left: 3px solid #14b8a6; color: #334155; }
        .message-box { padding: 15px; background: #f0fdfa; border-radius: 8px; border-left: 3px solid #0891b2; white-space: pre-wrap; color: #334155; }
        .footer { text-align: center; padding: 20px; color: #64748b; font-size: 12px; background: #f8fafc; border-radius: 0 0 12px 12px; border: 1px solid #e2e8f0; border-top: none; }
        .reply-btn { display: inline-block; margin-top: 15px; padding: 10px 25px; background: linear-gradient(135deg, #0891b2, #14b8a6); color: white; text-decoration: none; border-radius: 6px; font-weight: 500; }
    </style>
</head>
<body>
    <div class='wrapper'>
        <div class='header'>
            <h1>New Website Inquiry</h1>
            <p>ANCARTA TECHNOLOGIES Contact Form</p>
        </div>
        <div class='content'>
            <div class='field'>
                <div class='label'>Sender Name</div>
                <div class='value'>{$name}</div>
            </div>
            <div class='field'>
                <div class='label'>Email Address</div>
                <div class='value'><a href='mailto:{$email}' style='color: #0891b2;'>{$email}</a></div>
            </div>
            <div class='field'>
                <div class='label'>Company</div>
                <div class='value'>{$company}</div>
            </div>
            <div class='field'>
                <div class='label'>Message</div>
                <div class='message-box'>{$message}</div>
            </div>
            <center>
                <a href='mailto:{$email}?subject=Re: Your inquiry to ANCARTA TECHNOLOGIES' class='reply-btn'>Reply to {$name}</a>
            </center>
        </div>
        <div class='footer'>
            This message was sent from the ANCARTA TECHNOLOGIES website contact form.<br>
            &copy; " . date('Y') . " ANCARTA TECHNOLOGIES PRIVATE LIMITED | Lucknow, Uttar Pradesh
        </div>
    </div>
</body>
</html>
";

// Plain text version
$textBody = "
NEW WEBSITE INQUIRY
===================

From: {$name}
Email: {$email}
Company: {$company}

Message:
{$message}

---
Reply to this inquiry: {$email}
Sent from ANCARTA TECHNOLOGIES website
";

// ============================================
// Send Email using SMTP
// ============================================
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\SMTP;
use PHPMailer\PHPMailer\Exception;

// Check if PHPMailer exists, if not use basic SMTP
$phpmailerPath = __DIR__ . '/PHPMailer/src/PHPMailer.php';

if (file_exists($phpmailerPath)) {
    // Use PHPMailer
    require $phpmailerPath;
    require __DIR__ . '/PHPMailer/src/SMTP.php';
    require __DIR__ . '/PHPMailer/src/Exception.php';
    
    $mail = new PHPMailer(true);
    
    try {
        // SMTP Configuration
        $mail->isSMTP();
        $mail->Host       = $config['smtp_host'];
        $mail->SMTPAuth   = true;
        $mail->Username   = $config['smtp_email'];
        $mail->Password   = $config['smtp_password'];
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS;
        $mail->Port       = $config['smtp_port'];
        
        // Email Settings
        $mail->setFrom($config['smtp_email'], $config['company_name']);
        $mail->addAddress($config['smtp_email'], $config['company_name']);
        $mail->addReplyTo($email, $name);
        
        // Content
        $mail->isHTML(true);
        $mail->Subject = $subject;
        $mail->Body    = $htmlBody;
        $mail->AltBody = $textBody;
        
        $mail->send();
        
        http_response_code(200);
        echo json_encode([
            'success' => true,
            'message' => 'Thank you! Your message has been sent successfully. We will contact you soon.'
        ]);
        
    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode([
            'success' => false,
            'message' => 'Could not send message. Please email us directly at info@ancarta.co.in',
            'error' => $mail->ErrorInfo
        ]);
    }
    
} else {
    // Fallback: Use PHP's built-in SMTP socket
    $success = sendMailViaSMTP(
        $config['smtp_host'],
        $config['smtp_port'],
        $config['smtp_email'],
        $config['smtp_password'],
        $config['smtp_email'],
        $subject,
        $htmlBody,
        $email,
        $name
    );
    
    if ($success) {
        http_response_code(200);
        echo json_encode([
            'success' => true,
            'message' => 'Thank you! Your message has been sent successfully. We will contact you soon.'
        ]);
    } else {
        http_response_code(500);
        echo json_encode([
            'success' => false,
            'message' => 'Could not send message. Please email us directly at info@ancarta.co.in'
        ]);
    }
}

// ============================================
// SMTP Function (Fallback without PHPMailer)
// ============================================
function sendMailViaSMTP($host, $port, $username, $password, $to, $subject, $body, $replyTo, $replyName) {
    $headers = [
        'MIME-Version: 1.0',
        'Content-type: text/html; charset=UTF-8',
        'From: ANCARTA TECHNOLOGIES <' . $username . '>',
        'Reply-To: ' . $replyName . ' <' . $replyTo . '>',
        'X-Mailer: PHP/' . phpversion()
    ];
    
    // Try using mail() with additional parameters for SMTP
    $additionalParams = '-f' . $username;
    
    return mail($to, $subject, $body, implode("\r\n", $headers), $additionalParams);
}
?>
