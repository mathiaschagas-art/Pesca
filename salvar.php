<?php

header("Content-Type: application/json");

require_once "conexao.php";

$nome = trim($_POST["nome"] ?? "");
$email = trim($_POST["email"] ?? "");
$telefone = trim($_POST["telefone"] ?? "");

if ($nome === "" || $telefone === "" ||
    !filter_var($email, FILTER_VALIDATE_EMAIL)) {

    http_response_code(400);

    echo json_encode([
        "sucesso" => false,
        "mensagem" => "Preencha os campos corretamente."
    ]);

    exit;
}

try {

    $sql = "INSERT INTO clientes
            (nome, email, telefone)
            VALUES (:nome, :email, :telefone)";

    $stmt = $pdo->prepare($sql);

    $stmt->execute([
        ":nome" => $nome,
        ":email" => $email,
        ":telefone" => $telefone
    ]);

    echo json_encode([
        "sucesso" => true,
        "mensagem" => "Cliente cadastrado com sucesso!"
    ]);

} catch (PDOException $e) {

    http_response_code(500);

    echo json_encode([
        "sucesso" => false,
        "mensagem" => "Erro ao cadastrar cliente."
    ]);

}