<?php
declare(strict_types=1);

use PHPMailer\PHPMailer\Exception;
use PHPMailer\PHPMailer\PHPMailer;

require __DIR__ . '/phpmailer/PHPMailer.php';
require __DIR__ . '/phpmailer/SMTP.php';
require __DIR__ . '/phpmailer/Exception.php';

header('Content-Type: application/json; charset=utf-8');

$respond = static function (bool $success, string $message, int $status = 200): never {
    http_response_code($status);
    echo json_encode([
        'success' => $success,
        'message' => $message,
    ], JSON_UNESCAPED_UNICODE);
    exit;
};

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    $respond(false, 'Метод запроса не поддерживается.', 405);
}

$name = trim((string) ($_POST['name'] ?? ''));
$contact = trim((string) ($_POST['contact'] ?? ''));
$message = trim((string) ($_POST['message'] ?? ''));

if ($name === '' || $contact === '') {
    $respond(false, 'Заполни имя и контакт для ответа.', 422);
}

// Секреты задаются на сервере, а не хранятся в репозитории.
$smtpHost = getenv('FLICK_SMTP_HOST') ?: 'smtp.gmail.com';
$smtpUser = getenv('FLICK_SMTP_USERNAME') ?: '';
$smtpPassword = getenv('FLICK_SMTP_PASSWORD') ?: '';
$adminEmail = getenv('FLICK_ADMIN_EMAIL') ?: '';

if ($smtpUser === '' || $smtpPassword === '' || $adminEmail === '') {
    $respond(false, 'Форма подключена, но почтовый сервер ещё не настроен.', 503);
}

$safeName = htmlspecialchars($name, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$safeContact = htmlspecialchars($contact, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$safeMessage = nl2br(htmlspecialchars($message, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8'));

$mail = new PHPMailer(true);

try {
    $mail->isSMTP();
    $mail->Host = $smtpHost;
    $mail->SMTPAuth = true;
    $mail->Username = $smtpUser;
    $mail->Password = $smtpPassword;
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS;
    $mail->Port = 465;
    $mail->CharSet = 'UTF-8';
    $mail->setFrom($smtpUser, 'FLICK');
    $mail->addAddress($adminEmail);
    $mail->isHTML(true);
    $mail->Subject = 'Новая заявка FLICK';
    $mail->Body = "<h2>Новая заявка FLICK</h2>
      <p><strong>Имя:</strong> {$safeName}</p>
      <p><strong>Контакт:</strong> {$safeContact}</p>
      <p><strong>Задачи:</strong><br>{$safeMessage}</p>";
    $mail->AltBody = "Имя: {$name}\nКонтакт: {$contact}\nЗадачи: {$message}";
    $mail->send();
    $respond(true, 'Заявка отправлена. Скоро свяжемся с тобой.');
} catch (Exception $exception) {
    error_log('FLICK mail error: ' . $mail->ErrorInfo);
    $respond(false, 'Не удалось отправить заявку. Попробуй ещё раз позже.', 500);
}
