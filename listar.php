<?php

header("Content-Type: application/json");

require_once "conexao.php";

try {

    $sql = "SELECT * FROM clientes ORDER BY id DESC";

    $stmt = $pdo->query($sql);

    $clientes = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode($clientes);

} catch (PDOException $e) {

    http_response_code(500);

    echo json_encode([
        "mensagem" => "Erro ao listar clientes."
    ]);

}