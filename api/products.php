<?php
// 设置响应头，告诉浏览器返回的是JSON格式数据
header('Content-Type: application/json');
// 允许跨域访问，使小程序可以访问这个接口
header('Access-Control-Allow-Origin: *');

// 数据库连接配置
$db_config = [
    'host' => 'localhost',    // 数据库服务器地址
    'dbname' => 'milk_tea_db', // 数据库名
    'username' => 'root',     // 数据库用户名（XAMPP默认是root）
    'password' => '123456'          // 数据库密码（XAMPP默认为空）
];

try {
    // 创建数据库连接
    $dsn = "mysql:host={$db_config['host']};dbname={$db_config['dbname']};charset=utf8mb4";
    $pdo = new PDO($dsn, $db_config['username'], $db_config['password']);
    // 设置PDO错误模式为异常模式
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    // 查询分类表，获取所有分类
    $categories = $pdo->query("SELECT * FROM categories")->fetchAll(PDO::FETCH_ASSOC);
    
    // 查询产品表，获取所有产品
    $products = $pdo->query("SELECT * FROM products")->fetchAll(PDO::FETCH_ASSOC);
    
    // 将数据打包成JSON格式返回
    echo json_encode([
        'code' => 0,           // 状态码：0表示成功
        'message' => 'success', // 状态信息
        'data' => [
            'categories' => $categories, // 分类数据
            'products' => $products     // 产品数据
        ]
    ], JSON_UNESCAPED_UNICODE);  // 确保中文正常显示
    
} catch(PDOException $e) {
    // 如果发生错误，返回错误信息
    echo json_encode([
        'code' => 1,
        'message' => $e->getMessage()
    ]);
}
?>