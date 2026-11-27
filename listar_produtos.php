<?php
    header("Content-Type: application/json");
    require_once "conexao.php";

    try {

        $sql = "SELECT * FROM produtos ORDER BY id DESC";

        $stmt = $pdo->prepare($sql);

        $produtos = $stmt ->fetchAll(PDO::FETCH_ASSOC);

        echo json_encode($produtos);
    } catch (PDOException $e) {

        http_response_code(500);

        echo json_encode([
            "mensagem" => "Erro ao listar produtos."
        ]);



    }
