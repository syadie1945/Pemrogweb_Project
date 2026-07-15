<?php
// Ambil parameter halaman saat ini
$page = $_GET['page'] ?? 'dashboard';

// Daftar judul halaman (dari config bersama, sinkron dengan topbar)
$page_titles = require __DIR__ . '/page-titles.php';

$current_title = $page_titles[$page] ?? 'Halaman Tidak Ditemukan';
?>

<?php if($page != 'dashboard'): ?>
<nav aria-label="breadcrumb" id="breadcrumb-nav" class="mb-4">
    <ol class="breadcrumb mb-0">
        <li class="breadcrumb-item">
            <a href="index.php?page=dashboard" class="text-decoration-none">
                <i class="bi bi-house-door-fill me-1"></i>Admin
            </a>
        </li>
        <?php if($page == 'input-atlet' || $page == 'daftar-atlet'): ?>
            <li class="breadcrumb-item text-muted">Data Pendaftar</li>
        <?php endif; ?>
        
        <li class="breadcrumb-item active" aria-current="page fw-bold"><?= $current_title; ?></li>
    </ol>
</nav>
<?php endif; ?>