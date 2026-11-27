<?php

header("Content-Type: application/json");

require_once "conexao.php";

$id = filter_var(
    $_POST["id"] ?? null,
    FILTER_VALIDATE_INT
);

$nome = trim($_POST["nome"] ?? "");
$email = trim($_POST["email"] ?? "");
$telefone = trim($_POST["telefone"] ?? "");

if (!$id || $nome === "" || $telefone === "" ||
    !filter_var($email, FILTER_VALIDATE_EMAIL)) {

    http_response_code(400);

    echo json_encode([
        "sucesso" => false,
        "mensagem" => "Dados inválidos."
    ]);

    exit;
}

try {

    $sql = "UPDATE clientes
            SET nome = :nome,
                email = :email,
                telefone = :telefone
            WHERE id = :id";

    $stmt = $pdo->prepare($sql);

    $stmt->execute([
        ":nome" => $nome,
        ":email" => $email,
        ":telefone" => $telefone,
        ":id" => $id
    ]);

    echo json_encode([
        "sucesso" => true,
        "mensagem" => "Cliente atualizado com sucesso!"
    ]);

} catch (PDOException $e) {

    http_response_code(500);

    echo json_encode([
        "sucesso" => false,
        "mensagem" => "Erro ao atualizar cliente."
    ]);

}