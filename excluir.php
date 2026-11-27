<?php

header("Content-Type: application/json");

require_once "conexao.php";

$id = filter_var(
    $_POST["id"] ?? null,
    FILTER_VALIDATE_INT
);

if (!$id) {

    http_response_code(400);

    echo json_encode([
        "sucesso" => false,
        "mensagem" => "ID inválido."
    ]);

    exit;
}

try {

    $sql = "DELETE FROM clientes WHERE id = :id";

    $stmt = $pdo->prepare($sql);

    $stmt->execute([
        ":id" => $id
    ]);

    echo json_encode([
        "sucesso" => true,
        "mensagem" => "Cliente excluído com sucesso!"
    ]);

} catch (PDOException $e) {

    http_response_code(500);

    echo json_encode([
        "sucesso" => false,
        "mensagem" => "Erro ao excluir cliente."
    ]);

}