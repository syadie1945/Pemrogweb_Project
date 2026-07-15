<?php
// Panggil konfigurasi routes
$routes = require 'routes.php';
$page_titles = require 'layout/page-titles.php';

// Ambil parameter '?page=' dari URL, default ke 'dashboard' jika kosong
$page = $_GET['page'] ?? 'dashboard';

// Deteksi apakah request ini berasal dari AJAX (klik menu sidebar lewat JS)
// atau dari load halaman penuh biasa (misal buka URL langsung / refresh manual).
$isAjax = isset($_SERVER['HTTP_X_REQUESTED_WITH'])
    && strtolower($_SERVER['HTTP_X_REQUESTED_WITH']) === 'xmlhttprequest';

// Render breadcrumb + konten halaman ke buffer dulu.
// Buffer ini dipakai baik untuk render halaman penuh (load pertama)
// maupun untuk response AJAX (perpindahan menu) - sehingga logikanya
// hanya perlu ditulis sekali.
ob_start();
include 'layout/breadcrumb.php';

if (isset($routes[$page])) {
    // Cek apakah halaman yang diminta ada di dalam routes.php
    $route = $routes[$page];
    include $route['view'];
} else {
    // Tampilan jika halaman tidak ditemukan (404), sekarang di file terpisah
    $route = null;
    include 'layout/404.php';
}

$page_content = ob_get_clean();
$page_title = $page_titles[$page] ?? 'Halaman Tidak Ditemukan';

// Kalau ini request AJAX, cukup balas potongan kontennya saja dalam JSON.
// Sidebar & layout lain TIDAK ikut dikirim ulang, jadi tidak ada refresh sidebar.
if ($isAjax) {
    header('Content-Type: application/json');
    echo json_encode([
        'page'    => $page,
        'title'   => $page_title,
        'content' => $page_content,
        'script'  => $route['script'] ?? null,
    ]);
    exit;
}
?>

<!DOCTYPE html>
<html lang="id">
<head>
    <?php include 'layout/head.php' ?>
</head>
<body>

    <div id="wrapper">
        <?php include 'layout/sidebar.php' ?>
        <div id="page-content-wrapper">
            <?php include 'layout/topbar.php' ?>
            <div class="container-fluid px-3 px-md-4 py-4 py-md-5" id="main-content">
                <?= $page_content ?>
            </div>
        </div>
    </div>

    <?php include 'partials/user/toast.php' ?>

    <?php include 'partials/user/modal-edit.php' ?>

    <?php include 'partials/user/modal-hapus.php' ?>

    <?php include 'layout/script.php' ?>

    <?php
    if (isset($route['script']) && $route['script'] != null) {
        echo "<script src='{$route['script']}'></script>";
    }
    ?>
</body>
</html>