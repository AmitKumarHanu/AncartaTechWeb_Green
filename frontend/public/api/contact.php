<?php
/**
 * ============================================
 * ANCARTA TECHNOLOGIES - Contact Form Handler
 * ============================================
 * 
 * When visitor clicks "Send Message":
 * - Receives visitor's info (name, email, phone, company, message)
 * - Sends email TO: info@ancarta.co.in
 * - Sets Reply-To: visitor's email address
 */

// CORS Headers
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json; charset=UTF-8");

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Only allow POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit();
}

// ============================================
// HOSTINGER BUSINESS EMAIL CONFIGURATION
// ============================================
$SMTP_CONFIG = [
    'host'      => 'smtp.hostinger.com',
    'port'      => 465,
    'secure'    => 'ssl',
    'email'     => 'info@ancarta.co.in',
    'password'  => 'Info@2567374',
    'name'      => 'ANCARTA TECHNOLOGIES'
];

// ============================================
// GET VISITOR'S FORM DATA
// ============================================
$input = json_decode(file_get_contents('php://input'), true);

// Visitor's information from form
$visitorName    = trim($input['name'] ?? '');
$visitorEmail   = trim($input['email'] ?? '');
$visitorPhone   = trim($input['phone'] ?? 'Not provided');
$visitorCompany = trim($input['company'] ?? 'Not provided');
$visitorMessage = trim($input['message'] ?? '');

// Sanitize inputs
$visitorName    = htmlspecialchars(strip_tags($visitorName));
$visitorEmail   = filter_var($visitorEmail, FILTER_SANITIZE_EMAIL);
$visitorPhone   = htmlspecialchars(strip_tags($visitorPhone));
$visitorCompany = htmlspecialchars(strip_tags($visitorCompany));
$visitorMessage = htmlspecialchars(strip_tags($visitorMessage));

// Validate required fields
if (empty($visitorName)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Please enter your name']);
    exit();
}

if (empty($visitorEmail) || !filter_var($visitorEmail, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Please enter a valid email address']);
    exit();
}

if (empty($visitorMessage)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Please enter your message']);
    exit();
}

// ============================================
// PREPARE EMAIL CONTENT
// ============================================
$emailSubject = "Website Inquiry from {$visitorName}";
$currentDate = date('F j, Y \a\t g:i A');

// Beautiful HTML Email Template
$emailBody = <<<HTML
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>New Website Inquiry</title>
</head>
<body style="margin: 0; padding: 0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f1f5f9;">
    <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f1f5f9; padding: 20px 0;">
        <tr>
            <td align="center">
                <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
                    
                    <!-- Header -->
                    <tr>
                        <td style="background: linear-gradient(135deg, #0891b2 0%, #14b8a6 100%); padding: 30px; text-align: center;">
                            <h1 style="color: #ffffff; margin: 0; font-size: 24px; font-weight: 600;">New Website Inquiry</h1>
                            <p style="color: rgba(255,255,255,0.9); margin: 8px 0 0; font-size: 14px;">ANCARTA TECHNOLOGIES Contact Form</p>
                        </td>
                    </tr>
                    
                    <!-- Content -->
                    <tr>
                        <td style="padding: 30px;">
                            
                            <!-- Date -->
                            <p style="color: #64748b; font-size: 13px; margin: 0 0 20px; text-align: right;">
                                Received: {$currentDate}
                            </p>
                            
                            <!-- Visitor Name -->
                            <div style="margin-bottom: 20px;">
                                <p style="font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: #0891b2; font-weight: 600; margin: 0 0 8px;">Visitor Name</p>
                                <div style="padding: 12px 15px; background: #f8fafc; border-radius: 8px; border-left: 3px solid #14b8a6;">
                                    <span style="color: #1e293b; font-size: 15px;">{$visitorName}</span>
                                </div>
                            </div>
                            
                            <!-- Visitor Email -->
                            <div style="margin-bottom: 20px;">
                                <p style="font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: #0891b2; font-weight: 600; margin: 0 0 8px;">Email Address</p>
                                <div style="padding: 12px 15px; background: #f8fafc; border-radius: 8px; border-left: 3px solid #14b8a6;">
                                    <a href="mailto:{$visitorEmail}" style="color: #0891b2; font-size: 15px; text-decoration: none;">{$visitorEmail}</a>
                                </div>
                            </div>
                            
                            <!-- Visitor Phone -->
                            <div style="margin-bottom: 20px;">
                                <p style="font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: #0891b2; font-weight: 600; margin: 0 0 8px;">Phone Number</p>
                                <div style="padding: 12px 15px; background: #f8fafc; border-radius: 8px; border-left: 3px solid #14b8a6;">
                                    <span style="color: #1e293b; font-size: 15px;">{$visitorPhone}</span>
                                </div>
                            </div>
                            
                            <!-- Visitor Company -->
                            <div style="margin-bottom: 20px;">
                                <p style="font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: #0891b2; font-weight: 600; margin: 0 0 8px;">Company / Organization</p>
                                <div style="padding: 12px 15px; background: #f8fafc; border-radius: 8px; border-left: 3px solid #14b8a6;">
                                    <span style="color: #1e293b; font-size: 15px;">{$visitorCompany}</span>
                                </div>
                            </div>
                            
                            <!-- Message -->
                            <div style="margin-bottom: 25px;">
                                <p style="font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: #0891b2; font-weight: 600; margin: 0 0 8px;">Message</p>
                                <div style="padding: 15px; background: #f0fdfa; border-radius: 8px; border-left: 3px solid #0891b2;">
                                    <p style="color: #334155; font-size: 15px; margin: 0; white-space: pre-wrap; line-height: 1.6;">{$visitorMessage}</p>
                                </div>
                            </div>
                            
                            <!-- Reply Button -->
                            <div style="text-align: center; margin-top: 30px;">
                                <a href="mailto:{$visitorEmail}?subject=Re: Your inquiry to ANCARTA TECHNOLOGIES" 
                                   style="display: inline-block; padding: 14px 35px; background: linear-gradient(135deg, #0891b2 0%, #14b8a6 100%); color: #ffffff; text-decoration: none; border-radius: 8px; font-weight: 600; font-size: 14px;">
                                    Reply to {$visitorName}
                                </a>
                            </div>
                            
                        </td>
                    </tr>
                    
                    <!-- Footer -->
                    <tr>
                        <td style="background: #f8fafc; padding: 20px; text-align: center; border-top: 1px solid #e2e8f0;">
                            <p style="color: #64748b; font-size: 12px; margin: 0;">
                                This inquiry was submitted from the ANCARTA TECHNOLOGIES website contact form.
                            </p>
                            <p style="color: #94a3b8; font-size: 11px; margin: 8px 0 0;">
                                &copy; 2025 ANCARTA TECHNOLOGIES PRIVATE LIMITED | Lucknow, Uttar Pradesh
                            </p>
                        </td>
                    </tr>
                    
                </table>
            </td>
        </tr>
    </table>
</body>
</html>
HTML;

// Plain text version for email clients that don't support HTML
$textBody = <<<TEXT
NEW WEBSITE INQUIRY
===================
Received: {$currentDate}

VISITOR DETAILS:
----------------
Name: {$visitorName}
Email: {$visitorEmail}
Phone: {$visitorPhone}
Company: {$visitorCompany}

MESSAGE:
--------
{$visitorMessage}

---
To reply, send email to: {$visitorEmail}
This inquiry was sent from ANCARTA TECHNOLOGIES website.
TEXT;

// ============================================
// SEND EMAIL TO info@ancarta.co.in
// ============================================

// Email headers
$headers = [
    'MIME-Version: 1.0',
    'Content-Type: text/html; charset=UTF-8',
    'From: ' . $SMTP_CONFIG['name'] . ' <' . $SMTP_CONFIG['email'] . '>',
    'Reply-To: ' . $visitorName . ' <' . $visitorEmail . '>',
    'X-Mailer: PHP/' . phpversion(),
    'X-Priority: 1'
];

// Send email using PHP mail() function
// This works on Hostinger shared hosting
$mailSent = @mail(
    $SMTP_CONFIG['email'],      // TO: info@ancarta.co.in
    $emailSubject,               // Subject
    $emailBody,                  // HTML Body
    implode("\r\n", $headers)    // Headers with Reply-To set to visitor's email
);

// ============================================
// SEND RESPONSE TO WEBSITE
// ============================================
if ($mailSent) {
    http_response_code(200);
    echo json_encode([
        'success' => true,
        'message' => 'Thank you! Your message has been sent to ANCARTA TECHNOLOGIES. We will respond within 24 hours.'
    ]);
} else {
    // If mail() fails, try alternate method
    $altHeaders = "From: {$SMTP_CONFIG['email']}\r\n";
    $altHeaders .= "Reply-To: {$visitorEmail}\r\n";
    $altHeaders .= "Content-Type: text/html; charset=UTF-8\r\n";
    
    $altMailSent = @mail($SMTP_CONFIG['email'], $emailSubject, $emailBody, $altHeaders);
    
    if ($altMailSent) {
        http_response_code(200);
        echo json_encode([
            'success' => true,
            'message' => 'Thank you! Your message has been sent successfully.'
        ]);
    } else {
        http_response_code(500);
        echo json_encode([
            'success' => false,
            'message' => 'Could not send message. Please email us directly at info@ancarta.co.in'
        ]);
    }
}
?>
