<?php
header('Content-Type: application/json; charset=utf-8');
if ($_SERVER['REQUEST_METHOD'] !== 'POST') { http_response_code(405); echo json_encode(['success'=>false,'message'=>'Method not allowed.']); exit; }
$name = trim($_POST['name'] ?? ''); $email = trim($_POST['email'] ?? ''); $phone = trim($_POST['phone'] ?? ''); $date = trim($_POST['date'] ?? ''); $guests = trim($_POST['guests'] ?? ''); $meal = trim($_POST['meal'] ?? ''); $requests = trim($_POST['requests'] ?? '');
if (!$name || !$email || !$phone || !$date || !$guests || !filter_var($email, FILTER_VALIDATE_EMAIL)) { http_response_code(422); echo json_encode(['success'=>false,'message'=>'Please provide valid reservation details.']); exit; }
try {
  $pdo = new PDO('mysql:host=localhost;dbname=mamanjeri_kitchen;charset=utf8mb4', 'root', '', [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC]);
  $statement = $pdo->prepare('INSERT INTO reservations (name, email, phone, reservation_date, guests, meal, special_requests) VALUES (:name, :email, :phone, :reservation_date, :guests, :meal, :special_requests)');
  $statement->execute(['name'=>$name, 'email'=>$email, 'phone'=>$phone, 'reservation_date'=>$date, 'guests'=>$guests, 'meal'=>$meal, 'special_requests'=>$requests]);
  echo json_encode(['success'=>true,'message'=>'Thank you, ' . htmlspecialchars($name, ENT_QUOTES, 'UTF-8') . '! Your reservation request has been received.']);
} catch (PDOException $exception) {
  http_response_code(500);
  echo json_encode(['success'=>false,'message'=>'We could not connect to the reservation database. Please import database/reservations.sql in XAMPP and try again.']);
}
?>
